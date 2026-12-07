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

export function exportTmsLogin({
  source,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
}) {
  const uiWz = resolveUiWz(source);
  if (!existsSync(uiWz)) throw new Error(`TMS UI.wz not found at ${uiWz}`);
  const buttons = Object.create(null);
  const images = Object.create(null);
  const report = { exported: [], missing: [] };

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

  report.exported.sort();
  report.missing.sort();
  return {
    schemaVersion: 2,
    source: `${source} (TMS v${version})`,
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
    out: { type: "string" },
    version: { type: "string", default: String(DEFAULT_VERSION) },
    iv: { type: "string", default: DEFAULT_IV },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.source || !flags.out) {
    console.log(
      "bun client/tools/tms-login-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz and writes a繁中 login-button sprite overlay\n" +
        "(inline PNG data URIs) for the runtime DOM overlay (login-tms-overlay.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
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
    version,
    iv: flags.iv.toLowerCase(),
  });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS login sprites → ${resolve(flags.out)}`);
  console.log(`  exported ${result.report.exported.length} button(s):`);
  for (const line of result.report.exported) console.log(`    ${line}`);
  if (result.report.missing.length) {
    console.log(`  missing ${result.report.missing.length}:`);
    for (const line of result.report.missing) console.log(`    ${line}`);
  }
}

if (import.meta.main) await main();
