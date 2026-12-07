import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";
import { encodePng } from "./png-encode.js";

// ──────────────────────────────────────────────────────────────────────────
// 即時通 Messenger（UIWindow.img/Messenger）燒字繁中（獨立惰性載入管線）。
//
// Messenger 的 DOM 文字（說明列/參與者/邀請/送出等）已由 t.messenger 繁中；殘餘英文燒在：
// ① 三個呈現狀態背景 backgrnd(295x364 完整)、backgrnd2(295x240 精簡)、backgrnd3(184x22 最小化)
//    頂部標題帶「MAPLE MESSENGER」→台版「楓之谷訊息」；② 送出鈕 BtEnter「ENTER」→台版「輸入」。
//    NameBar/0..3 為純漸層名條（無字）→不列。BtClose/BtMin/BtMax 為 Basic.img 共用圖示鈕（無字）→不列。
//
// 幾何：台版 v113 同鍵 UIWindow.img/Messenger 與 v83 **完全同尺寸**（backgrnd 295x364、backgrnd2
// 295x240、backgrnd3 184x22、BtEnter 39x17），故背景走 **整張 swapImageArt 乾淨換**（不需裁帶，
// 與 UserList 改版背景需裁頂部帶不同），BtEnter 走逐狀態 swapButtonArt（|Δh|=0 過嚴格閘門）。
//
// 影像另立 client/public/generated/tms-messenger.json（已 gitignore、dev 直接服務），由
// ui-messenger-overlay.js 於即時通首次開啟才 fetch+decode（惰性載入），不進啟動路徑、不膨脹
// tms-windows.json、不碰玩法權威、不動 assetBuildId。見 docs/ui-text-localization.md。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";

// swapImageArt 目標（整張背景，由 ui-social-controls.js replaceSocialLayer 以完整資產路徑查表置換）。
const IMAGE_PATHS = [
  "Messenger/backgrnd",
  "Messenger/backgrnd2",
  "Messenger/backgrnd3",
];

// swapButtonArt 目標（逐狀態鈕圖）：送出鈕（有文字）。純圖示鈕不列。台版與 v83 同尺寸→封頂亦無損。
const MAX_BUTTON_H = 18;
const BUTTON_PATHS = ["Messenger/BtEnter"];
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

export function exportTmsMessenger({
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
      "bun client/tools/tms-messenger-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz UIWindow.img/Messenger and writes繁中 messenger overlays:\n" +
        "the three presentation backgrounds (full/compact/minimized, whole swapImageArt — geometry is\n" +
        "identical to v83, so the title band「楓之谷訊息」swaps cleanly) and the ENTER→輸入 send button\n" +
        "(swapButtonArt), as inline PNG data URIs, for the lazy runtime swap\n" +
        "(ui-messenger-overlay.js / ui-social-controls.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--out: output JSON path (client/public/generated/tms-messenger.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const { version, iv } = validateOptions(flags);
  const result = exportTmsMessenger({ source: flags.source, version, iv });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS messenger overlays → ${resolve(flags.out)}`);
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
