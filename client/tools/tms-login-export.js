import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { deflateSync } from "node:zlib";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode, value } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";

// ──────────────────────────────────────────────────────────────────────────
// 階段 0 試點（DOM UI 層 + i18n，方案 B：runtime DOM 影像覆蓋）。
//
// 把台版 v113 的「登入畫面按鈕」繁中精靈解碼成 PNG，連同原點/尺寸寫進單一
// JSON（內嵌 data URI），供客戶端在 runtime 以 DOM <img> 疊到既有的繁中 DOM
// 登入按鈕上（login-backdrop.js skin()/skinPage()）。
//
// 為何不需幾何閘門：每個登入按鈕各自擁有一個自適應其精靈尺寸的 DOM 元素
// （skin() 會 button.style.width = normal.width），所以換上不同尺寸的繁中圖只是
// 自然排版，不會像「疊在固定尺寸視窗底圖上的 chrome 精靈」那樣位移。見
// docs/dom-ui-feasibility.md。
//
// 與 catalog/萃取完全解耦：輸出是客戶端靜態資產（public/generated/，已 gitignore），
// 不改 assetBuildId、不經 extract.js、不動 server。只讀 WZ 顯示圖，不碰玩法權威。
// 來源 provenance 同 --tms-ui：台版 v113 UI.wz（見 docs/inputs.md、
// docs/ui-text-localization.md 的「備用遷移方式」）。只讀資料檔，絕不執行 exe/dll。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";
const STANDARD_STATES = ["normal", "mouseOver", "pressed", "disabled"];

// 按鈕根路徑鏡射 login-backdrop.js buildButtons() 的綁定。
// kind "skin"：狀態子路徑 `${state}/0`（normal/mouseOver/pressed/disabled）。
// kind "page"：兩張授權圖 `0/0`→normal、`1/0`→mouseOver（skinPage()）。
const LOGIN_BUTTONS = {
  "Title/BtLogin": "skin",
  "Title/BtNew": "skin",
  "Title/BtHomePage": "skin",
  "Title/BtQuit": "skin",
  "Title/BtLoginIDLost": "skin",
  "Title/BtPasswdLost": "skin",
  "CharSelect/BtSelect": "skin",
  "CharSelect/BtNew": "skin",
  "CharSelect/BtDelete": "skin",
  "CharSelect/pageL": "page",
  "CharSelect/pageR": "page",
  "NewChar/BtLeft": "skin",
  "NewChar/BtRight": "skin",
  "NewChar/BtNo": "skin",
  "NewChar/BtYes": "skin",
};
// 登入訊息對話框的確定/取消鈕來自 Basic.img（buildDialog() 用 basicResource）。
const BASIC_BUTTONS = { BtOK2: "skin", BtCancel2: "skin" };

// 選角資訊卷軸 CharSelect/charInfo（JOB/LV./FAME/STR/INT/DEX/LUK/WORLD RANKING 燒字）。
// 台版 183x152 比 v83 183x115 高 37px：頂部四列屬性格 + 第一條「楓之谷排行」與 v83
// 逐列逐位對齊（量測確認），差別僅台版底部多一條「伺服器排行」(y>115，v83 無)。
// 裁頂部 v83 高度 → 與 v83 版面同尺寸、零位移，runtime swapImageArt 像素對位換整張，
// 一次覆蓋全部八個英文標籤（繁中卷軸：職業/等級/名聲/力量/智力/敏捷/幸運/楓之谷排行）。
const CHARINFO = {
  path: "CharSelect/charInfo",
  key: "charInfo",
  w: 183,
  h: 115,
};

// ── 創建角色畫面的燒字標籤（NewChar，需 --gms 以 v83 為合成底，輸出與 v83 同尺寸）──
// swapImageArt 以尺寸差置中吸收；輸出與 v83 原圖同尺寸 → 零位移、就地換貼圖，版面不動。
// 台版 v113 NewChar 與 v83 同為 pre-BB 結構（實測 Login.img/NewChar 同在），但部分子元素
// 尺寸不同：charName 201x224 兩版全等（整張換）；charSet 面板框尺寸不同（只合成標題帶）；
// avatarSel 行寬 200(v83) vs 160(v113)（只合成左側標籤框）。台版缺的標籤保留英文。
const CHARNAME = { path: "NewChar/charName", key: "charName", w: 201, h: 224 };
// charSet 標題帶「設定角色」：v83 225x377、v113 201x320。以 v83 為底，只覆蓋頂部棕色
// 標題帶（v113 比 v83 高 2px，故來源 y43→放到 v83 y45）；不碰較窄的 v113 內框與內裝。
const CHARSET = {
  path: "NewChar/charSet",
  key: "charSet",
  w: 225,
  h: 377,
  tmsW: 201,
  tmsH: 320,
  bandX: 6,
  srcY: 43,
  srcH: 46,
  dstY: 45,
  tmsRightFrame: 13, // 去掉 v113 右側框釘
};
// avatarSel 行：v83 索引 → v113 索引（台版只有 6 行；髮色/膚色/性別 v113 無 → 保留英文）。
// 以 v83 行為底，只貼 v113 左側標籤框（x0..66，涵蓋 v113 中文字 + 標籤框，不進 v83 數值區 x72）。
const AVATAR_ROW_MAP = [
  [0, 0], // 臉部
  [1, 1], // 髮型
  [4, 2], // 上衣
  [5, 3], // 褲裙
  [6, 4], // 鞋子
  [7, 5], // 武器
];
const AVATAR_ROW = { w: 200, h: 17, tmsW: 160, boxW: 66 };

// ── PNG 編碼（RGBA → 8-bit RGBA PNG，無過濾、zlib）。無相依、確定性。 ──
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) {
    crc = CRC_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const typeBuffer = Buffer.from(type, "latin1");
  const body = Buffer.concat([typeBuffer, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([length, body, crc]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // colour type RGBA
  ihdr[10] = 0; // deflate
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // no interlace
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter byte: none
    Buffer.from(rgba.buffer, rgba.byteOffset + y * stride, stride).copy(
      raw,
      y * (stride + 1) + 1,
    );
  }
  const idat = deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

/** Open and parse one WZ image under a scoped IV; null when absent. */
function openImage(archivePath, version, iv, imageName) {
  const read = () => {
    const archive = new WzArchive(archivePath, version);
    try {
      if (!archive.entries.has(imageName)) return null;
      return parseImage(archive.imageReader(imageName));
    } finally {
      archive.close();
    }
  };
  return iv ? withWzIV(iv, read) : read();
}

/** Resolve a Canvas leaf at an exact sub-path, following UOLs; null when absent. */
function canvasAt(root, path) {
  let node;
  try {
    node = at(root, path);
  } catch {
    return null;
  }
  try {
    node = resolveNode(node);
  } catch {
    return null;
  }
  return node?.type === "Canvas" ? node : null;
}

function resolveUiWz(source) {
  return basename(source).toLowerCase() === "ui.wz"
    ? resolve(source)
    : resolve(source, "UI.wz");
}

/** State sub-paths to probe for one button kind, as {stateKey -> wz sub-path}. */
function stateSubPaths(kind) {
  if (kind === "page") return { normal: "0/0", mouseOver: "1/0" };
  const out = {};
  for (const state of STANDARD_STATES) out[state] = `${state}/0`;
  return out;
}

/** Build the state table for one button root under an already-active IV. */
function exportButton(root, path, kind, report) {
  const states = {};
  for (const [stateKey, sub] of Object.entries(stateSubPaths(kind))) {
    const node = canvasAt(root, `${path}/${sub}`);
    if (!node) {
      const alt = canvasAt(root, `${path}/${sub.replace(/\/0$/, "")}`);
      if (!alt) continue;
      states[stateKey] = describeCanvas(alt);
      continue;
    }
    states[stateKey] = describeCanvas(node);
  }
  if (!states.normal) {
    report.missing.push(path);
    return null;
  }
  report.exported.push(`${path} (${Object.keys(states).join("+")})`);
  return { kind, states };
}

function describeCanvas(node) {
  const decoded = decodeCanvas(node);
  const origin = value(node, "origin", { x: 0, y: 0 });
  const png = encodePng(decoded.width, decoded.height, decoded.rgba);
  return {
    w: decoded.width,
    h: decoded.height,
    ox: origin.x,
    oy: origin.y,
    png: `data:image/png;base64,${png.toString("base64")}`,
  };
}

/** 裁台版 charInfo 頂部 v83 高度（去掉底部多出的「伺服器排行」），輸出與 v83 同尺寸的整張。 */
function exportCharInfo(root, images, report) {
  const node = canvasAt(root, CHARINFO.path);
  if (!node) {
    report.missing.push(CHARINFO.path);
    return;
  }
  const decoded = decodeCanvas(node);
  const w = Math.min(CHARINFO.w, decoded.width);
  const h = Math.min(CHARINFO.h, decoded.height);
  const cropped = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    const src = y * decoded.width * 4;
    cropped.set(decoded.rgba.subarray(src, src + w * 4), y * w * 4);
  }
  const png = encodePng(w, h, cropped);
  images[CHARINFO.key] = {
    w,
    h,
    png: `data:image/png;base64,${png.toString("base64")}`,
  };
  report.exported.push(`${CHARINFO.path} → images.${CHARINFO.key} (${w}x${h})`);
}

/** Decode a Canvas leaf to RGBA; null when the path is absent or not a Canvas. */
function decodeAt(root, path) {
  const node = canvasAt(root, path);
  return node ? decodeCanvas(node) : null;
}

/** Overwrite dst with src's rect {sx,sy,w,h} placed at {dx,dy}; clips to dst bounds. */
export function blit(dst, src, { sx, sy, w, h, dx, dy }) {
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tx = dx + x;
      const ty = dy + y;
      if (tx < 0 || ty < 0 || tx >= dst.width || ty >= dst.height) continue;
      const si = ((sy + y) * src.width + (sx + x)) * 4;
      const di = (ty * dst.width + tx) * 4;
      dst.rgba[di] = src.rgba[si];
      dst.rgba[di + 1] = src.rgba[si + 1];
      dst.rgba[di + 2] = src.rgba[si + 2];
      dst.rgba[di + 3] = src.rgba[si + 3];
    }
  }
}

export function cloneDecoded(d) {
  return {
    width: d.width,
    height: d.height,
    rgba: new Uint8ClampedArray(d.rgba),
  };
}

function imageEntry(decoded) {
  const png = encodePng(decoded.width, decoded.height, decoded.rgba);
  return {
    w: decoded.width,
    h: decoded.height,
    png: `data:image/png;base64,${png.toString("base64")}`,
  };
}

/** 台版 charName「角色名稱」整張（v113 201x224 與 v83 全等 → 零位移換整張）。 */
function exportCharName(tmsRoot, images, report) {
  const d = decodeAt(tmsRoot, CHARNAME.path);
  if (!d) {
    report.missing.push(CHARNAME.path);
    return;
  }
  if (d.width !== CHARNAME.w || d.height !== CHARNAME.h) {
    report.skipped.push(
      `${CHARNAME.path} (v113 ${d.width}x${d.height} != v83 ${CHARNAME.w}x${CHARNAME.h})`,
    );
    return;
  }
  images[CHARNAME.key] = imageEntry(d);
  report.exported.push(`${CHARNAME.path} → images.${CHARNAME.key} (整張)`);
}

/** charSet：v83 為底，只覆蓋頂部標題帶（台版「設定角色」），輸出 v83 尺寸。需 --gms。
 * base 為已在預設 IV 下解碼的 v83 RGBA（v83 canvas 用 GMS keystream，不可在 v113 scope 解）。 */
function exportCharSet(base, tmsRoot, images, report) {
  const tms = decodeAt(tmsRoot, CHARSET.path);
  if (!base || !tms) {
    report.missing.push(CHARSET.path);
    return;
  }
  if (
    base.width !== CHARSET.w ||
    base.height !== CHARSET.h ||
    tms.width !== CHARSET.tmsW ||
    tms.height !== CHARSET.tmsH
  ) {
    report.skipped.push(
      `${CHARSET.path} (v83 ${base.width}x${base.height} / v113 ${tms.width}x${tms.height} 與預期不符)`,
    );
    return;
  }
  const out = cloneDecoded(base);
  blit(out, tms, {
    sx: CHARSET.bandX,
    sy: CHARSET.srcY,
    w: tms.width - CHARSET.bandX - CHARSET.tmsRightFrame,
    h: CHARSET.srcH,
    dx: CHARSET.bandX,
    dy: CHARSET.dstY,
  });
  images[CHARSET.key] = imageEntry(out);
  report.exported.push(`${CHARSET.path} → images.${CHARSET.key} (標題帶合成)`);
}

/** avatarSel：v83 行為底，貼 v113 左側標籤框。鍵為 v83 行索引。需 --gms。
 * gmsBases 為已在預設 IV 下解碼的 v83 行 RGBA（對應 AVATAR_ROW_MAP 順序）。 */
function exportAvatarRows(gmsBases, tmsRoot, images, report) {
  const rows = Object.create(null);
  for (let i = 0; i < AVATAR_ROW_MAP.length; i++) {
    const [v83Index, tmsIndex] = AVATAR_ROW_MAP[i];
    const base = gmsBases[i];
    const tms = decodeAt(tmsRoot, `NewChar/avatarSel/${tmsIndex}/normal`);
    const path = `NewChar/avatarSel/${v83Index}`;
    if (!base || !tms) {
      report.missing.push(path);
      continue;
    }
    if (
      base.width !== AVATAR_ROW.w ||
      base.height !== AVATAR_ROW.h ||
      tms.width !== AVATAR_ROW.tmsW ||
      tms.height !== AVATAR_ROW.h
    ) {
      report.skipped.push(
        `${path} (v83 ${base.width}x${base.height} / v113 ${tms.width}x${tms.height} 與預期不符)`,
      );
      continue;
    }
    const out = cloneDecoded(base);
    blit(out, tms, {
      sx: 0,
      sy: 0,
      w: AVATAR_ROW.boxW,
      h: AVATAR_ROW.h,
      dx: 0,
      dy: 0,
    });
    rows[String(v83Index)] = imageEntry(out);
    report.exported.push(
      `${path} → images.avatarRows.${v83Index} (標籤框合成)`,
    );
  }
  if (Object.keys(rows).length) images.avatarRows = rows;
}

/**
 * 合成並輸出創建角色畫面標籤覆蓋（charName/charSet/avatarSel）。
 * v83 canvas 以 GMS keystream 解碼，須在預設 IV（非 v113 scope）下先解好 base，再進
 * v113 scope 解台版並合成；合成本身是純陣列運算、與 IV 無關。
 */
function exportCreateScreens({ uiWz, gmsWz, version, iv, images, report }) {
  const gmsRoot = openImage(gmsWz, 83, null, "Login.img");
  const tmsRoot = withWzIV(iv, () => openImage(uiWz, version, iv, "Login.img"));
  if (!tmsRoot || !gmsRoot) {
    report.missing.push("Login.img for create-screen composite");
    return;
  }
  const gmsCharSet = decodeAt(gmsRoot, CHARSET.path);
  const gmsRows = AVATAR_ROW_MAP.map(([v83Index]) =>
    decodeAt(gmsRoot, `NewChar/avatarSel/${v83Index}/normal`),
  );
  withWzIV(iv, () => {
    exportCharName(tmsRoot, images, report);
    exportCharSet(gmsCharSet, tmsRoot, images, report);
    exportAvatarRows(gmsRows, tmsRoot, images, report);
  });
}

export function exportTmsLogin({
  source,
  gms = null,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
}) {
  const uiWz = resolveUiWz(source);
  if (!existsSync(uiWz)) throw new Error(`TMS UI.wz not found at ${uiWz}`);
  const gmsWz = gms ? resolveUiWz(gms) : null;
  if (gmsWz && !existsSync(gmsWz)) {
    throw new Error(`GMS UI.wz not found at ${gmsWz}`);
  }
  const buttons = Object.create(null);
  const images = Object.create(null);
  const report = { exported: [], missing: [], skipped: [] };

  for (const [imageName, spec] of [
    ["Login.img", LOGIN_BUTTONS],
    ["Basic.img", BASIC_BUTTONS],
  ]) {
    const root = withWzIV(iv, () => openImage(uiWz, version, iv, imageName));
    if (!root) {
      report.missing.push(`${imageName} (image absent)`);
      continue;
    }
    withWzIV(iv, () => {
      for (const [path, kind] of Object.entries(spec)) {
        const entry = exportButton(root, path, kind, report);
        if (entry) buttons[path] = entry;
      }
      if (imageName === "Login.img") exportCharInfo(root, images, report);
    });
  }

  // 創建角色畫面標籤（charName/charSet/avatarSel）需同時讀 v83（合成底）→ 要 --gms。
  if (gmsWz) {
    exportCreateScreens({ uiWz, gmsWz, version, iv, images, report });
  }

  report.exported.sort();
  report.missing.sort();
  report.skipped.sort();
  return {
    schemaVersion: 2,
    source: `${source} (TMS v${version})`,
    gms: gms ?? null,
    iv,
    version,
    buttons,
    images,
    report,
  };
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    source: { type: "string" },
    gms: { type: "string" },
    out: { type: "string" },
    version: { type: "string", default: String(DEFAULT_VERSION) },
    iv: { type: "string", default: DEFAULT_IV },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.source || !flags.out) {
    console.log(
      "bun client/tools/tms-login-export.js --source DIR --out FILE [--gms DIR] [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz and writes a繁中 login-button sprite overlay\n" +
        "(inline PNG data URIs) for the runtime DOM overlay (login-tms-overlay.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--gms: GMS v83 client dir containing UI.wz; enables the create-screen label\n" +
        "       overlays (charName/charSet/avatarSel), composited onto the v83 base.\n" +
        "--out: output JSON path (client/public/generated/tms-login.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const version = Number(flags.version);
  if (!Number.isInteger(version) || version < 1 || version > 1000) {
    throw new Error(`Invalid --version ${flags.version}`);
  }
  if (!/^[0-9a-fA-F]{8}$/.test(flags.iv)) {
    throw new Error(`Invalid --iv ${flags.iv} (expected eight hex digits)`);
  }
  const result = exportTmsLogin({
    source: flags.source,
    gms: flags.gms ?? null,
    version,
    iv: flags.iv.toLowerCase(),
  });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS login sprites → ${resolve(flags.out)}`);
  printReport(result.report);
}

/** Print the exported/skipped/missing summary lines. */
function printReport(report) {
  const section = (label, lines) => {
    if (!lines?.length) return;
    console.log(`  ${label} ${lines.length}:`);
    for (const line of lines) console.log(`    ${line}`);
  };
  section("exported", report.exported);
  section("skipped (geometry)", report.skipped);
  section("missing", report.missing);
}

if (import.meta.main) await main();
