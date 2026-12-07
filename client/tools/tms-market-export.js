import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";
import { encodePng } from "./png-encode.js";

// ──────────────────────────────────────────────────────────────────────────
// 拍賣場 MTS（ITC.img）燒字繁中（獨立惰性載入管線，與 tms-windows.json 分離）。
//
// 拍賣場視窗（800x600）的分頁名（販售/購買/競標/我的拍賣/使用方法）、左側區塊標（我的角色/
// 等待販售/拍賣倉庫/身上道具/楓葉點數/楓幣）、分類＋欄位標頭（全部/裝備/消耗/裝飾/其他、物品
// 名稱/登記者/價格數量/結束日）、各操作鈕（購買/出價/購物車/販售登錄/搜尋/回到遊戲…）全燒在
// ITC.img 的 Canvas 裡。台版 v113 的同鍵 ITC.img 與 GMS v83 **結構與幾何完全相同**（Base/backgrnd
// 800x600、Tab 509x77、Sell/Tab 508x48、各鈕 34x17/80x17/78x46 皆一致），只是把字燒成正統繁中。
// 故於 runtime 以 swapImageArt（整張貼圖）＋ swapButtonArt（逐狀態鈕圖）置換即可，幾何相符、零位移。
//
// 影像 ~0.35 MiB base64（Base/backgrnd 大圖多為純色、壓縮佳）。拍賣場少開，故 **另立
// client/public/generated/tms-market.json**（已 gitignore、dev 直接服務），由 ui-market-overlay.js
// 於拍賣場首次開啟才 fetch+decode（惰性載入），不進啟動路徑、不膨脹 tms-windows.json。
// 只讀 WZ 顯示圖、不碰玩法權威、不動 assetBuildId。文字層（狀態列/使用方法/對話/表單）另由
// t.market（i18n.js）處理，見 ui-market.js / docs/ui-text-localization.md。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";

// swapImageArt 目標（整張貼圖）：分頁列（Tab/<active 1..5>）、分類＋欄位標頭（Sell/Tab/<category 0..4>）、
// 左側 chrome 整張（Base/backgrnd）。runtime 鍵與 WZ 路徑相同。
const IMAGE_PATHS = [
  "Base/backgrnd",
  "Tab/1",
  "Tab/2",
  "Tab/3",
  "Tab/4",
  "Tab/5",
  "Sell/Tab/0",
  "Sell/Tab/1",
  "Sell/Tab/2",
  "Sell/Tab/3",
  "Sell/Tab/4",
];

// swapButtonArt 目標（逐狀態鈕圖）：購買/出價/購物車/販售登錄/搜尋/回到遊戲。各狀態幾何與 v83 相同。
const BUTTON_PATHS = [
  "Sell/BtBuy",
  "Auction/BtBid",
  "Sell/BtShoppingBasket",
  "Sell/BtRegistration",
  "BtSearch",
  "BtExit",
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

/** Encode one Canvas as an inline PNG entry `{ w, h, png }`, or null when absent. */
function imageEntry(root, path) {
  const canvas = canvasAt(root, path);
  if (!canvas) return null;
  const decoded = decodeCanvas(canvas);
  const png = encodePng(decoded.width, decoded.height, decoded.rgba);
  return {
    w: decoded.width,
    h: decoded.height,
    png: `data:image/png;base64,${png.toString("base64")}`,
  };
}

/** Each button's present states → `{ state: { w, h, png } }`; null when no state exists. */
function buttonEntry(root, path) {
  const states = Object.create(null);
  for (const state of BUTTON_STATES) {
    const entry = imageEntry(root, `${path}/${state}/0`);
    if (entry) states[state] = entry;
  }
  return Object.keys(states).length ? states : null;
}

export function exportTmsMarket({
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
      const root = parseImage(archive.imageReader("ITC.img"));
      for (const path of IMAGE_PATHS) {
        const entry = imageEntry(root, path);
        if (entry) {
          images[path] = entry;
          report.images.push(`${path} (${entry.w}x${entry.h})`);
        } else report.missing.push(path);
      }
      for (const path of BUTTON_PATHS) {
        const entry = buttonEntry(root, path);
        if (entry) {
          buttons[path] = entry;
          report.buttons.push(`${path} (${Object.keys(entry).join("/")})`);
        } else report.missing.push(path);
      }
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
      "bun client/tools/tms-market-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz ITC.img and writes繁中 MTS overlays: chrome/tab/column images\n" +
        "(swapImageArt) and operation-button art (swapButtonArt) as inline PNG data URIs, for the\n" +
        "lazy runtime swap (ui-market-overlay.js / ui-market.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--out: output JSON path (client/public/generated/tms-market.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const { version, iv } = validateOptions(flags);
  const result = exportTmsMarket({ source: flags.source, version, iv });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS market overlays → ${resolve(flags.out)}`);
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
