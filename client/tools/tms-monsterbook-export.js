import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";
import { encodePng } from "./png-encode.js";

// ──────────────────────────────────────────────────────────────────────────
// 怪物圖鑑 MonsterBook（UIWindow.img/MonsterBook）燒字繁中（獨立惰性載入管線）。
//
// 圖鑑窗 475x349 的可見文字燒在三處 Canvas：① 資訊頁 infoPage 的五個欄位標籤（圖鑑最高等級/
// 登錄卡片總數/特殊卡片數/一般卡片數/圖鑑封面）；② 右側明細分頁 RightTab/0..3(基本資料/故事背景/
// 戰利品/出沒地區)；③ 封面右鍵選單 ContextMenu 的設定/取消封面鈕。backgrnd 為空白書頁(無字)，
// 左側分類頁籤 LeftTab 為怪物分類圖示(無字)，皆不換。
//
// 台版 v113 同鍵 UIWindow.img/MonsterBook 的 RightTab(台版 60x39 vs v83 51x37-39)與 ContextMenu
// (85x15 vs 85x14)語言不同、幾何僅微差：RightTab 走 swapImageArt(不設閘門、置中吸收)、ContextMenu
// 走 swapButtonArt(高差 1px 在閘門內)。infoPage 台版為改版(171x232，多卡框+浮水印，與 v83 105x160
// 不同)，但五列標籤「列距」與 v83 幾乎一致——故裁台版 (0,76,115,156) 標籤欄,列心對齊 v83 的
// 8/59/92/111/148，swapImageArt 置中落位(x-5,y+2)。見 docs/ui-text-localization.md。
//
// 影像另立 client/public/generated/tms-monsterbook.json（已 gitignore、dev 直接服務），由
// ui-monsterbook-overlay.js 於圖鑑首次開啟才 fetch+decode（惰性載入），不進啟動路徑、不膨脹
// tms-windows.json、不碰玩法權威、不動 assetBuildId。文字層（搜尋/頁碼/aria/分頁標籤）另由
// t.monsterBook（i18n.js）處理，見 ui-monster-book.js。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";

// infoPage 標籤欄裁切：台版改版圖裁成對齊 v83 列位的繁中標籤欄（見檔頭幾何說明）。
const INFOPAGE = { path: "MonsterBook/infoPage", x: 0, y: 76, w: 115, h: 156 };

// swapImageArt 目標（整張貼圖，由 ui-monster-book.js 以完整資產路徑查表置換）。
// RightTab 明細分頁：每頁四態（normal/selected/disabled/mouseOver），置中吸收台版尺寸差。
const TAB_STATES = ["normal", "selected", "disabled", "mouseOver"];
const IMAGE_PATHS = [];
for (let tab = 0; tab < 4; tab++) {
  for (const state of TAB_STATES) {
    IMAGE_PATHS.push(`MonsterBook/RightTab/${tab}/${state}/0`);
  }
}

// swapButtonArt 目標（逐狀態鈕圖）：封面右鍵選單設定/取消鈕（panel.button 控制）。
const BUTTON_PATHS = [
  "MonsterBook/ContextMenu/BtRegister",
  "MonsterBook/ContextMenu/BtRelease",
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

/** Encode one Canvas as an inline PNG entry `{ w, h, png }`, or null when absent. */
function imageEntry(root, path) {
  const canvas = canvasAt(root, path);
  if (!canvas) return null;
  const decoded = decodeCanvas(canvas);
  return pngEntry(decoded.width, decoded.height, decoded.rgba);
}

/** Crop a rectangle out of a decoded Canvas as `{ w, h, png }`, or null when absent. */
function cropEntry(root, { path, x, y, w, h }) {
  const canvas = canvasAt(root, path);
  if (!canvas) return null;
  const src = decodeCanvas(canvas);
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
  return pngEntry(w, h, rgba);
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

export function exportTmsMonsterBook({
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
      const info = cropEntry(root, INFOPAGE);
      if (info) {
        images[INFOPAGE.path] = info;
        report.images.push(`${INFOPAGE.path} crop (${info.w}x${info.h})`);
      } else report.missing.push(INFOPAGE.path);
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
      "bun client/tools/tms-monsterbook-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz UIWindow.img/MonsterBook and writes繁中 Monster Book overlays:\n" +
        "the info-page label column (cropped to v83 rows), the four right detail tabs\n" +
        "(swapImageArt) and the cover context-menu buttons (swapButtonArt) as inline PNG data\n" +
        "URIs, for the lazy runtime swap (ui-monsterbook-overlay.js / ui-monster-book.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--out: output JSON path (client/public/generated/tms-monsterbook.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const { version, iv } = validateOptions(flags);
  const result = exportTmsMonsterBook({ source: flags.source, version, iv });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS monster book overlays → ${resolve(flags.out)}`);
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
