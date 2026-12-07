import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../src/assets/image.js";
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
// 不動 assetBuildId。懸浮提示的點名（spot tooltip，來自 String.wz:Map.img catalog）屬重萃取
// 範疇，不在本管線。見 docs/ui-text-localization.md。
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

function baseImgCanvas(archive, name) {
  const entry = `WorldMap/${name}.img`;
  if (!archive.entries.has(entry)) return null;
  let node;
  try {
    node = resolveNode(at(parseImage(archive.imageReader(entry)), "BaseImg/0"));
  } catch {
    return null;
  }
  return node?.type === "Canvas" ? node : null;
}

export function exportTmsWorldMap({
  source,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
}) {
  const mapWz = resolveMapWz(source);
  if (!existsSync(mapWz)) throw new Error(`TMS Map.wz not found at ${mapWz}`);

  const maps = Object.create(null);
  const report = { exported: [], missing: [] };

  withWzIV(iv, () => {
    const archive = new WzArchive(mapWz, version);
    try {
      for (const name of MAP_NAMES) {
        const node = baseImgCanvas(archive, name);
        if (!node) {
          report.missing.push(name);
          continue;
        }
        const decoded = decodeCanvas(node);
        const png = encodePng(decoded.width, decoded.height, decoded.rgba);
        maps[name] = {
          w: decoded.width,
          h: decoded.height,
          png: `data:image/png;base64,${png.toString("base64")}`,
        };
        report.exported.push(`${name} (${decoded.width}x${decoded.height})`);
      }
    } finally {
      archive.close();
    }
  });

  report.exported.sort();
  report.missing.sort();
  return {
    schemaVersion: 1,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    maps,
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
        "Reads a Taiwan (TMS) Map.wz and writes繁中 world-map BaseImg overlays (inline PNG\n" +
        "data URIs) for the lazy runtime GPU swap (ui-worldmap-overlay.js / ui-worldmap.js).\n" +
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
  if (result.report.missing.length) {
    console.log(
      `  missing ${result.report.missing.length}: ${result.report.missing.join(", ")}`,
    );
  }
}

if (import.meta.main) await main();
