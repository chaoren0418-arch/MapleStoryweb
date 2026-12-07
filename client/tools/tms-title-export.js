import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";
import { encodePng } from "./png-encode.js";

// ──────────────────────────────────────────────────────────────────────────
// 稱號/勳章 Title（UIWindow.img/Title）燒字繁中（獨立惰性載入管線）。
//
// Title 的 DOM 文字（勳章名稱/狀態/說明/條件、分頁 aria）已由 t.title 繁中；殘餘英文燒在：
// ① 視窗 backgrnd 頂部標題帶「MEDAL」→台版「勳章」；② 五個分頁標籤 Tab/enabled|disabled/0..4
//    (基本/職業/一般/挑戰/活動);③ 明細頁兩顆操作鈕 BtOK「CHALLENGE」→「要挑戰」、BtGiveup
//    「FORFEIT」→「放棄」。backgrnd3/backgrnd4(明細/列模板)與 BtClose(共用圖示)無字→不列。
//
// 幾何：backgrnd 台版與 v83 同尺寸(260x374)→整張 swapImageArt 乾淨換;BtOK/BtGiveup 同尺寸
// (56x16)→swapButtonArt;Tab 台版較小(enabled 27x14 / disabled 28x16 vs v83 50x19)→
// swapImageArt 於 50px 分頁槽置中吸收(socialTabs 非 native 變體)。
//
// 影像另立 client/public/generated/tms-title.json（已 gitignore、dev 直接服務），由
// ui-title-overlay.js 於稱號視窗首次開啟才 fetch+decode（惰性載入），不進啟動路徑、不膨脹
// tms-windows.json、不碰玩法權威、不動 assetBuildId。見 docs/ui-text-localization.md。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";

// swapImageArt 目標（整張背景 + 分頁標籤，由 ui-social-controls.js 以完整資產路徑查表置換）。
const IMAGE_PATHS = ["Title/backgrnd"];
for (const stateName of ["enabled", "disabled"]) {
  for (let i = 0; i < 5; i++) IMAGE_PATHS.push(`Title/Tab/${stateName}/${i}`);
}

// swapButtonArt 目標（逐狀態鈕圖）：明細頁有文字的操作鈕。台版與 v83 同尺寸(56x16)→封頂無損。
const MAX_BUTTON_H = 18;
const BUTTON_PATHS = ["Title/BtOK", "Title/BtGiveup"];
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

export function exportTmsTitle({
  source,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
}) {
  const uiWz = resolveUiWz(source);
  if (!existsSync(uiWz)) throw new Error(`TMS UI.wz not found at ${uiWz}`);

  const images = Object.create(null);
  const buttons = Object.create(null);
  const report = { images: [], buttons: [], missing: [] };

  withWzIV(iv, () => {
    const archive = new WzArchive(uiWz, version);
    try {
      const root = parseImage(archive.imageReader("UIWindow.img"));
      collectImages(root, images, report);
      collectButtons(root, buttons, report);
    } finally {
      archive.close();
    }
  });

  report.images.sort();
  report.buttons.sort();
  report.missing.sort();
  return {
    schemaVersion: 1,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    images,
    buttons,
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
      "bun client/tools/tms-title-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz UIWindow.img/Title and writes繁中 medal-window overlays:\n" +
        "the window background title band「MEDAL」→「勳章」(whole swapImageArt — geometry matches v83),\n" +
        "the five tab labels (基本/職業/一般/挑戰/活動, swapImageArt centred in the 50px slot) and the\n" +
        "detail-page CHALLENGE→要挑戰 / FORFEIT→放棄 buttons (swapButtonArt), as inline PNG data URIs,\n" +
        "for the lazy runtime swap (ui-title-overlay.js / ui-social-controls.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--out: output JSON path (client/public/generated/tms-title.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const { version, iv } = validateOptions(flags);
  const result = exportTmsTitle({ source: flags.source, version, iv });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS title overlays → ${resolve(flags.out)}`);
  console.log(`  images ${result.report.images.length}:`);
  for (const line of result.report.images) console.log(`    ${line}`);
  console.log(`  buttons ${result.report.buttons.length}:`);
  for (const line of result.report.buttons) console.log(`    ${line}`);
  if (result.report.missing.length) {
    console.log(
      `  missing ${result.report.missing.length}: ${result.report.missing.join(", ")}`,
    );
  }
}

if (import.meta.main) await main();
