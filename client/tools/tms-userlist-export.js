import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";
import { encodePng } from "./png-encode.js";

// ──────────────────────────────────────────────────────────────────────────
// 好友/使用者清單 UserList（UIWindow.img/UserList）燒字繁中（獨立惰性載入管線）。
//
// UserList 的 DOM 文字（各鈕/清單/計數）已由 t.friends/t.social 繁中；殘餘英文燒在三處 Canvas：
// ① 五個分頁標籤 Tab/enabled|disabled/0..4(好友/組隊/公會/公會聯盟/黑名單)；② 組隊/黑名單區段
// 標頭 Party/party0(隊伍開放)、party4(隊伍關閉)、party5(名稱/職業/等級)、BlackList/blacklist0
// (黑名單)；③ 視窗 backgrnd 頂部標題帶「使用者列表與公會」與 backgrnd3 的「好友管理」標頭。
//
// 幾何：Tab 台版 27-51px vs v83 28-52px（swapImageArt 置中吸收）。Party/BlackList 標頭台版與 v83
// 同尺寸(281x27/279x18)→swapImageArt 乾淨換。backgrnd 台版為改版(312x415 vs v83 312x389，高 +26
// 在清單區；寬同)，整張換會把頂部標題/標頭上移錯位，故 **不整張換**：只裁台版頂部「標題帶」與
// backgrnd3「好友管理標頭帶」兩條，runtime 以 rasterImage **疊在 v83 backgrnd 之上**（頂部對位，
// 台版與 v83 頂部結構相同、僅文字不同→無縫覆蓋英文）。
//
// 影像另立 client/public/generated/tms-userlist.json（已 gitignore、dev 直接服務），由
// ui-userlist-overlay.js 於清單首次開啟才 fetch+decode（惰性載入），不進啟動路徑、不膨脹
// tms-windows.json、不碰玩法權威、不動 assetBuildId。見 docs/ui-text-localization.md。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";

// swapImageArt 目標（整張貼圖，由 ui-social-controls.js 以完整資產路徑查表置換）。
const IMAGE_PATHS = [];
for (const state of ["enabled", "disabled"]) {
  for (let i = 0; i < 5; i++) IMAGE_PATHS.push(`UserList/Tab/${state}/${i}`);
}
IMAGE_PATHS.push(
  "UserList/Party/party0",
  "UserList/Party/party4",
  "UserList/Party/party5",
  "UserList/BlackList/blacklist0",
);

// rasterImage 疊圖帶（裁台版 backgrnd 頂部，疊在 v83 backgrnd 之上覆蓋英文）。每條 { x,y,w,h }。
const TITLE_BAND = { x: 0, y: 0, w: 312, h: 18 };
const HEADING_BAND = { x: 0, y: 52, w: 312, h: 28 };
const BAND_SOURCES = {
  "UserList/backgrnd": [TITLE_BAND],
  "UserList/backgrnd2": [TITLE_BAND],
  "UserList/backgrnd3": [TITLE_BAND, HEADING_BAND],
};

// swapButtonArt 目標（逐狀態鈕圖）：好友/組隊/黑名單面板內「有文字」的操作鈕（台版繁中）。純圖示
// 鈕（無字）不列。台版鈕高 18-19px vs v83 17-18px；匯出時把高度封頂 18（置中裁，≤1px）使
// swapButtonArt 嚴格閘門(|Δh|≤1)過關，寬差 ≤1px 由 runtime allowResize 吸收、位置不變。
const MAX_BUTTON_H = 18;
const BUTTON_PATHS = [
  // 好友頁（上排三鈕 + 群組/成員操作鈕）
  "UserList/Friend/BtAddFriend",
  "UserList/Friend/BtAddGroup",
  "UserList/Friend/BtShowAll",
  "UserList/Friend/BtShowOnline",
  "UserList/Friend/BtGroupWhisper",
  "UserList/Friend/BtMod",
  "UserList/Friend/BtDelete",
  "UserList/Friend/BtChat",
  "UserList/Friend/BtWhisper",
  "UserList/Friend/BtMessage",
  "UserList/Friend/BtParty",
  "UserList/Friend/BtBlock",
  "UserList/Friend/BtUnBlock",
  // 組隊頁
  "UserList/Party/BtCreate",
  "UserList/Party/BtInvite",
  "UserList/Party/BtKick",
  "UserList/Party/BtWithdraw",
  "UserList/Party/BtWhisper",
  "UserList/Party/BtChat",
  "UserList/Party/BtChangeBoss",
  "UserList/Party/BtHP",
  "UserList/Party/BtSearch",
  // 黑名單頁
  "UserList/BlackList/BtAdd",
  "UserList/BlackList/BtDelete",
];
const BUTTON_STATES = ["normal", "mouseOver", "pressed", "disabled"];

function resolveUiWz(source) {
  return basename(source).toLowerCase() === "ui.wz"
    ? resolve(source)
    : resolve(source, "UI.wz");
}

/** Resolve a Canvas at path, descending into /0 when the node is a frame container; null otherwise. */
function canvasAt(root, path) {
  try {
    let node = resolveNode(at(root, path));
    if (node.type !== "Canvas") node = resolveNode(at(node, "0"));
    return node.type === "Canvas" ? node : null;
  } catch {
    return null;
  }
}

/** Encode decoded RGBA as an inline PNG entry `{ w, h, png }`. */
function pngEntry(width, height, rgba) {
  const png = encodePng(width, height, rgba);
  return {
    w: width,
    h: height,
    png: `data:image/png;base64,${png.toString("base64")}`,
  };
}

/** Encode one whole Canvas as `{ w, h, png }`, or null when absent. */
function imageEntry(root, path) {
  const canvas = canvasAt(root, path);
  if (!canvas) return null;
  const decoded = decodeCanvas(canvas);
  return pngEntry(decoded.width, decoded.height, decoded.rgba);
}

/** Crop `{ x, y, w, h }` out of a Canvas as `{ x, y, w, h, png }` (x,y = runtime overlay offset). */
function bandEntry(root, path, band) {
  const canvas = canvasAt(root, path);
  if (!canvas) return null;
  const src = decodeCanvas(canvas);
  const { x, y, w, h } = band;
  const rgba = new Uint8Array(w * h * 4);
  for (let row = 0; row < h; row++) {
    const sy = y + row;
    if (sy < 0 || sy >= src.height) continue;
    for (let col = 0; col < w; col++) {
      const sx = x + col;
      if (sx < 0 || sx >= src.width) continue;
      const si = (sy * src.width + sx) * 4;
      const di = (row * w + col) * 4;
      rgba[di] = src.rgba[si];
      rgba[di + 1] = src.rgba[si + 1];
      rgba[di + 2] = src.rgba[si + 2];
      rgba[di + 3] = src.rgba[si + 3];
    }
  }
  const png = encodePng(w, h, rgba);
  return { x, y, w, h, png: `data:image/png;base64,${png.toString("base64")}` };
}

/** Encode a button-state Canvas with its height capped at MAX_BUTTON_H (centre-trim); null when absent. */
function buttonStateEntry(root, path) {
  const canvas = canvasAt(root, path);
  if (!canvas) return null;
  const src = decodeCanvas(canvas);
  if (src.height <= MAX_BUTTON_H) {
    return pngEntry(src.width, src.height, src.rgba);
  }
  const h = MAX_BUTTON_H;
  const top = Math.floor((src.height - h) / 2);
  const rgba = new Uint8Array(src.width * h * 4);
  for (let row = 0; row < h; row++) {
    const si = (top + row) * src.width * 4;
    rgba.set(src.rgba.subarray(si, si + src.width * 4), row * src.width * 4);
  }
  return pngEntry(src.width, h, rgba);
}

/** Each button's present states → `{ state: { w, h, png } }`; null when no state exists. */
function buttonEntry(root, path) {
  const states = Object.create(null);
  for (const state of BUTTON_STATES) {
    const entry = buttonStateEntry(root, `${path}/${state}/0`);
    if (entry) states[state] = entry;
  }
  return Object.keys(states).length ? states : null;
}

function collectImages(root, images, report) {
  for (const path of IMAGE_PATHS) {
    const entry = imageEntry(root, path);
    if (entry) {
      images[path] = entry;
      report.images.push(`${path} (${entry.w}x${entry.h})`);
    } else report.missing.push(path);
  }
}

function collectButtons(root, buttons, report) {
  for (const path of BUTTON_PATHS) {
    const entry = buttonEntry(root, path);
    if (!entry) {
      report.missing.push(path);
      continue;
    }
    buttons[path] = entry;
    const geom = Object.entries(entry)
      .map(([state, e]) => `${state} ${e.w}x${e.h}`)
      .join(", ");
    report.buttons.push(`${path} (${geom})`);
  }
}

function collectBands(root, bands, report) {
  for (const [path, list] of Object.entries(BAND_SOURCES)) {
    const entries = [];
    for (const band of list) {
      const entry = bandEntry(root, path, band);
      if (entry) entries.push(entry);
      else report.missing.push(`${path}@${band.y}`);
    }
    if (!entries.length) continue;
    bands[path] = entries;
    report.bands.push(
      `${path} (${entries.map((e) => `${e.w}x${e.h}@${e.y}`).join(", ")})`,
    );
  }
}

export function exportTmsUserList({
  source,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
}) {
  const uiWz = resolveUiWz(source);
  if (!existsSync(uiWz)) throw new Error(`TMS UI.wz not found at ${uiWz}`);

  const images = Object.create(null);
  const buttons = Object.create(null);
  const bands = Object.create(null);
  const report = { images: [], buttons: [], bands: [], missing: [] };

  withWzIV(iv, () => {
    const archive = new WzArchive(uiWz, version);
    try {
      const root = parseImage(archive.imageReader("UIWindow.img"));
      collectImages(root, images, report);
      collectButtons(root, buttons, report);
      collectBands(root, bands, report);
    } finally {
      archive.close();
    }
  });

  report.images.sort();
  report.buttons.sort();
  report.bands.sort();
  report.missing.sort();
  return {
    schemaVersion: 1,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    images,
    buttons,
    bands,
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
      "bun client/tools/tms-userlist-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz UIWindow.img/UserList and writes繁中 friend-list overlays:\n" +
        "the five tab labels and the party/blacklist section headers (swapImageArt) plus the\n" +
        "window title band and the MANAGE BUDDIES heading band (rasterImage overlay crops), as\n" +
        "inline PNG data URIs, for the lazy runtime swap (ui-userlist-overlay.js / ui-social-controls.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--out: output JSON path (client/public/generated/tms-userlist.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const { version, iv } = validateOptions(flags);
  const result = exportTmsUserList({ source: flags.source, version, iv });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS user list overlays → ${resolve(flags.out)}`);
  console.log(`  images ${result.report.images.length}:`);
  for (const line of result.report.images) console.log(`    ${line}`);
  console.log(`  buttons ${result.report.buttons.length}:`);
  for (const line of result.report.buttons) console.log(`    ${line}`);
  console.log(`  bands ${result.report.bands.length}:`);
  for (const line of result.report.bands) console.log(`    ${line}`);
  if (result.report.missing.length) {
    console.log(
      `  missing ${result.report.missing.length}: ${result.report.missing.join(", ")}`,
    );
  }
}

if (import.meta.main) await main();
