import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";
import { encodePng } from "./png-encode.js";

// ──────────────────────────────────────────────────────────────────────────
// 現金商城 / 購物商場 CashShop（CashShop.img）燒字繁中（獨立惰性載入管線）。
//
// 分頁式現金商城（800x600）的視窗 chrome（Base/backgrnd*，含左側點數/角色區段標題、右側
// 熱門道具欄）、上方分類分頁列（CSTab/Tab/<cashTab 1..9>：主選單/活動/裝備/消耗/安裝/其他/
// 寵物/套裝/願望清單）、商品列框（CSList/Base）、空狀態圖（PicturePlate/NoItem）與各操作鈕
// （購買/贈送/預約/移除、儲值/查詢/序號/離開、搜尋、背包擴充…）的文字都燒在 CashShop.img 的
// Canvas 裡。台版 v113 的同鍵 CashShop.img 大多與 GMS v83 幾何一致（backgrnd 800x600、
// CSTab/Tab 508x78、CSList 系列鈕 37x19、CSStatus 41x41/168x49、CSItemSearch 89x22、
// CSInventory 64x22 皆相同），僅語言不同；故 runtime 以 swapImageArt（整張貼圖）＋
// swapButtonArt（逐狀態鈕圖）置換。
//
// 少數鈕幾何不同（CSChar/BtDefaultAvatar、BtTakeoffAvatar 台版為 36px 的不同設計）由
// swapButtonArt 嚴格幾何閘門自動略過（保留英文、不會錯位）；本工具仍一併輸出，交由 runtime
// 決定。影像另立 client/public/generated/tms-cashshop.json（已 gitignore、dev 直接服務），由
// ui-cashshop-overlay.js 於現金商城首次開啟才 fetch+decode（惰性載入），不進啟動路徑、不膨脹
// tms-windows.json、不碰玩法權威、不動 assetBuildId。文字層（價格/數量/對話框/aria）另由
// t.cashShop（i18n.js）處理，見 ui-cash-shop.js / docs/ui-text-localization.md。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";

// swapImageArt 目標（整張貼圖）：視窗 chrome（職業別三張）、分類分頁列（九個選中態）、商品列框、空狀態圖。
const IMAGE_PATHS = [
  "Base/backgrnd",
  "Base/backgrnd1",
  "Base/backgrnd2",
  "CSTab/Tab/1",
  "CSTab/Tab/2",
  "CSTab/Tab/3",
  "CSTab/Tab/4",
  "CSTab/Tab/5",
  "CSTab/Tab/6",
  "CSTab/Tab/7",
  "CSTab/Tab/8",
  "CSTab/Tab/9",
  "CSList/Base",
  "PicturePlate/NoItem",
  // 主分頁「現金道具使用方法」整頁說明圖（台版全繁中）。台版 406x401 vs v83 406x404（高差 3px，
  // swapImageArt 置中吸收 ~1-2px，可忽略）。HowToGift 台版缺，故送禮子頁仍保留 v83 英文。
  "PicturePlate/HowTo",
  // 身上道具面板分類頁籤（裝備/消耗/安裝/其他/現金，燒字）。台版 ~26-27px vs v83 不等寬，
  // swapImageArt 置中吸收。每頁籤有選中(Enable)/未選(Disable)兩態。
  "Base/Tab2/Enable/0",
  "Base/Tab2/Enable/1",
  "Base/Tab2/Enable/2",
  "Base/Tab2/Enable/3",
  "Base/Tab2/Enable/4",
  "Base/Tab2/Disable/0",
  "Base/Tab2/Disable/1",
  "Base/Tab2/Disable/2",
  "Base/Tab2/Disable/3",
  "Base/Tab2/Disable/4",
];

// swapButtonArt 目標（逐狀態鈕圖）。幾何不符者由 runtime 嚴格閘門自動略過。
const BUTTON_PATHS = [
  "CSList/BtBuy",
  "CSList/BtGift",
  "CSList/BtReserve",
  "CSList/BtRemove",
  "CSChar/BtBuyAvatar",
  "CSChar/BtDefaultAvatar",
  "CSChar/BtTakeoffAvatar",
  "CSStatus/BtCharge",
  "CSStatus/BtCheck",
  "CSStatus/BtCoupon",
  "CSStatus/BtExit",
  "CSItemSearch/BtSearch",
  "CSInventory/BtExEquip",
  "CSInventory/BtExConsume",
  "CSInventory/BtExInstall",
  "CSInventory/BtExEtc",
  "CSInventory/BtExTrunk",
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

export function exportTmsCashShop({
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
      const root = parseImage(archive.imageReader("CashShop.img"));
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
          const geom = Object.entries(entry)
            .map(([state, e]) => `${state} ${e.w}x${e.h}`)
            .join(", ");
          report.buttons.push(`${path} (${geom})`);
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
      "bun client/tools/tms-cashshop-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz CashShop.img and writes繁中 CashShop overlays: window chrome,\n" +
        "category tabs and the commodity/empty frames (swapImageArt) and operation-button art\n" +
        "(swapButtonArt) as inline PNG data URIs, for the lazy runtime swap\n" +
        "(ui-cashshop-overlay.js / ui-cash-shop.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--out: output JSON path (client/public/generated/tms-cashshop.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const { version, iv } = validateOptions(flags);
  const result = exportTmsCashShop({ source: flags.source, version, iv });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS cash shop overlays → ${resolve(flags.out)}`);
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
