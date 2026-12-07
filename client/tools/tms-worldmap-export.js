import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode, value } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";
import { encodePng } from "./png-encode.js";

// ──────────────────────────────────────────────────────────────────────────
// 世界地圖燒字繁中（獨立惰性載入管線，與 tms-windows.json 分離）。
//
// 各世界地圖的地名（Maple Island / Victoria Island / Henesys…）燒在 Map.wz 的
// `WorldMap/<name>.img/BaseImg/0`（640x470 大圖）裡，沒有獨立精靈可換。台版 v113 的
// 同鍵 BaseImg 與 GMS v83 **地理佈局完全相同**（已逐張比對 21 鍵，16 張一致），只是把
// 地名燒成正統繁中（楓之島 / 維多利亞島 / 弓箭手村 / 墮落城市 / 武陵桃園 / 納希沙漠…）。
// 因此於 runtime 以 UISurface.swapImageArt 把 BaseImg 精靈的 GPU 貼圖換成台版繁中整張即可，
// 幾何多為 640x470 相符（090 台版 644x473、080/000 微差數 px → swapImageArt 置中吸收）。
//
// 台版 v113 缺的 5 鍵（WorldMap013 Kerning Square / 051 Neo City / 140 Amoria / 141 /
// 142 Haunted House，皆 GMS/較新內容，2010 的 v113 無此鍵）→ 不匯出、保留英文。
//
// 16 張 BaseImg ≈ 6 MiB base64，故 **另立 client/public/generated/tms-worldmap.json**
// （已 gitignore、dev 直接服務），由 ui-worldmap-overlay.js 於世界地圖首次開啟才 fetch+decode
// （惰性載入），不進啟動路徑、不膨脹 tms-windows.json。只讀 WZ 顯示圖、不碰玩法權威、
// 不動 assetBuildId。
//
// 同檔同管線還帶（schemaVersion 3）：
//  - 懸浮文字：各 spot 的 title/desc（維多利亞島中央地城／弓箭手村東側草叢…，以首個 mapNo 當鍵）
//    ＋各 MapLink 的 toolTip（導覽區標，Sleepywood→奇幻村，以 target linkMap 當鍵）。
//  - MapLink 高亮貼圖 linkImages：hover 大陸時地圖上亮起的那張 bitmap（繁中地名燒在圖裡，
//    Minar Forest→米納爾森林），以 target 當鍵，含 origin（ox/oy，隨尺寸差變動）。
// 台版 WorldMap.img 本就有繁中 title/desc/toolTip/linkImg，與 BaseImg 同一來源，故無需 String.wz
// 重萃取。runtime 於 spotLabel／drawLinks 以繁中覆蓋英文（文字）、以 origin 差定位換高亮貼圖
// （swapLinkArt，非置中），缺則退回英文。spot 的 field 名（mapName(id)）另來自 String.wz:Map.img
// catalog（已繁中），不在本管線。見 docs/ui-text-localization.md。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";

// 台版 v113 與 GMS v83 地理一致、可安全置換的 16 個世界地圖鍵（逐張目視比對確認）。
const MAP_NAMES = [
  "WorldMap",
  "WorldMap000",
  "WorldMap010",
  "WorldMap011",
  "WorldMap012",
  "WorldMap020",
  "WorldMap021",
  "WorldMap030",
  "WorldMap031",
  "WorldMap040",
  "WorldMap050",
  "WorldMap060",
  "WorldMap070",
  "WorldMap080",
  "WorldMap090",
  "WorldMap100",
];

function resolveMapWz(source) {
  return basename(source).toLowerCase() === "map.wz"
    ? resolve(source)
    : resolve(source, "Map.wz");
}

function canvasAt(root, path) {
  let node;
  try {
    node = resolveNode(at(root, path));
  } catch {
    return null;
  }
  return node?.type === "Canvas" ? node : null;
}

function tryNode(root, path) {
  try {
    return resolveNode(at(root, path));
  } catch {
    return null;
  }
}

/** First mapNo of a spot node (the representative field id), the繁中 spot key; null when absent. */
function firstMapNo(node) {
  const children = tryNode(node, "mapNo")?.children;
  const first = children && Object.values(children)[0];
  if (!first) return null;
  const id = Number(resolveNode(first)?.value);
  return Number.isSafeInteger(id) ? id : null;
}

/**
 * MapLink 的高亮貼圖（hover 大陸時地圖上亮起的那張 bitmap，繁中地名燒在圖裡）：取 link/linkImg
 * canvas + origin（原點隨尺寸差變動，客戶端需以 origin 差定位、非置中）。null 表無此圖（純發光
 * 或缺）。origin 置於 ox/oy（可為負）。
 */
function linkImageEntry(linkNode) {
  const canvas = tryNode(linkNode, "link/linkImg");
  if (canvas?.type !== "Canvas") return null;
  const decoded = decodeCanvas(canvas);
  const png = encodePng(decoded.width, decoded.height, decoded.rgba);
  // origin 是 Canvas 的子 Vector2D 節點（座標在 .value，非屬性）；隨尺寸差變動，
  // 客戶端以 v83↔台版 origin 差定位換圖。
  const origin = tryNode(canvas, "origin")?.value || { x: 0, y: 0 };
  return {
    w: decoded.width,
    h: decoded.height,
    ox: Math.trunc(origin.x),
    oy: Math.trunc(origin.y),
    png: `data:image/png;base64,${png.toString("base64")}`,
  };
}

/**
 * 讀一張 WorldMap.img 的繁中 spot/link 文字 + MapLink 高亮貼圖：
 * spots — 各 MapList 項的 title/desc（有字者才收），以首個 mapNo 當鍵（地理一致、客戶端可對位）。
 * links — 各 MapLink 項的 toolTip（導覽區標，如 Sleepywood→奇幻村），以 target(linkMap) 當鍵。
 * linkImages — 各 MapLink 的高亮貼圖（繁中地名燒字），同以 target 當鍵。
 * 單一節點讀取失敗略過該筆，不影響整張。
 */
function readSpots(root, spots) {
  const mapList = tryNode(root, "MapList");
  for (const node of Object.values(mapList?.children || {})) {
    const resolved = resolveNode(node);
    const title = value(resolved, "title", "");
    const desc = value(resolved, "desc", "");
    if (!title && !desc) continue;
    const key = firstMapNo(resolved);
    if (key === null) continue;
    spots[key] = { title, desc };
  }
}

function readLinks(root, links, linkImages) {
  const mapLink = tryNode(root, "MapLink");
  for (const node of Object.values(mapLink?.children || {})) {
    const resolved = resolveNode(node);
    const target = value(tryNode(resolved, "link"), "linkMap", null);
    if (!target) continue;
    const toolTip = value(resolved, "toolTip", "");
    if (toolTip) links[target] = toolTip;
    const img = linkImageEntry(resolved);
    if (img) linkImages[target] = img;
  }
}

function readMapText(root) {
  const spots = Object.create(null);
  const links = Object.create(null);
  const linkImages = Object.create(null);
  readSpots(root, spots);
  readLinks(root, links, linkImages);
  return { spots, links, linkImages };
}

/** Export one WorldMap.img: BaseImg PNG + spot/link繁中 text, or record it missing. */
function exportOneMap(archive, name, out, report) {
  const entry = `WorldMap/${name}.img`;
  if (!archive.entries.has(entry)) {
    report.missing.push(name);
    return;
  }
  const root = parseImage(archive.imageReader(entry));
  const base = canvasAt(root, "BaseImg/0");
  if (!base) {
    report.missing.push(name);
    return;
  }
  const decoded = decodeCanvas(base);
  const png = encodePng(decoded.width, decoded.height, decoded.rgba);
  out.maps[name] = {
    w: decoded.width,
    h: decoded.height,
    png: `data:image/png;base64,${png.toString("base64")}`,
  };
  report.exported.push(`${name} (${decoded.width}x${decoded.height})`);
  const text = readMapText(root);
  const spotCount = Object.keys(text.spots).length;
  const linkCount = Object.keys(text.links).length;
  const imgCount = Object.keys(text.linkImages).length;
  if (spotCount) out.spots[name] = text.spots;
  if (linkCount) out.links[name] = text.links;
  if (imgCount) out.linkImages[name] = text.linkImages;
  if (spotCount || linkCount || imgCount) {
    report.text.push(
      `${name} (spots ${spotCount}, links ${linkCount}, linkImg ${imgCount})`,
    );
  }
}

export function exportTmsWorldMap({
  source,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
}) {
  const mapWz = resolveMapWz(source);
  if (!existsSync(mapWz)) throw new Error(`TMS Map.wz not found at ${mapWz}`);

  const maps = Object.create(null);
  const spots = Object.create(null);
  const links = Object.create(null);
  const linkImages = Object.create(null);
  const report = { exported: [], missing: [], text: [] };

  withWzIV(iv, () => {
    const archive = new WzArchive(mapWz, version);
    try {
      for (const name of MAP_NAMES) {
        exportOneMap(archive, name, { maps, spots, links, linkImages }, report);
      }
    } finally {
      archive.close();
    }
  });

  report.exported.sort();
  report.missing.sort();
  report.text.sort();
  return {
    schemaVersion: 3,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    maps,
    spots,
    links,
    linkImages,
    report,
  };
}

function validateOptions(flags) {
  const version = Number(flags.version);
  if (!Number.isInteger(version) || version < 1 || version > 1000) {
    throw new Error(`Invalid --version ${flags.version}`);
  }
  if (!/^[0-9a-fA-F]{8}$/.test(flags.iv)) {
    throw new Error(`Invalid --iv ${flags.iv} (expected eight hex digits)`);
  }
  return { version, iv: flags.iv.toLowerCase() };
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    source: { type: "string" },
    out: { type: "string" },
    version: { type: "string", default: String(DEFAULT_VERSION) },
    iv: { type: "string", default: DEFAULT_IV },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.source || !flags.out) {
    console.log(
      "bun client/tools/tms-worldmap-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) Map.wz and writes繁中 world-map overlays: BaseImg (inline PNG\n" +
        "data URIs) plus spot title/desc and MapLink toolTips, for the lazy runtime swap\n" +
        "(ui-worldmap-overlay.js / ui-worldmap.js).\n" +
        "--source: Taiwan client dir containing Map.wz (or the .wz path itself).\n" +
        "--out: output JSON path (client/public/generated/tms-worldmap.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const { version, iv } = validateOptions(flags);
  const result = exportTmsWorldMap({ source: flags.source, version, iv });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS world-map overlays → ${resolve(flags.out)}`);
  console.log(`  maps ${result.report.exported.length}:`);
  for (const line of result.report.exported) console.log(`    ${line}`);
  console.log(`  spot/link text ${result.report.text.length}:`);
  for (const line of result.report.text) console.log(`    ${line}`);
  if (result.report.missing.length) {
    console.log(
      `  missing ${result.report.missing.length}: ${result.report.missing.join(", ")}`,
    );
  }
}

if (import.meta.main) await main();
