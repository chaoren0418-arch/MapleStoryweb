import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";
import { encodePng } from "./png-encode.js";

// ──────────────────────────────────────────────────────────────────────────
// 階段 1（DOM UI 層 + i18n，方案 B 延伸到遊戲內視窗標題列）。
//
// 遊戲內視窗的標題（如 Stat 的「CHARACTER STAT」）燒在 `${name}/backgrnd` 點陣圖裡，
// 沒有獨立精靈可換；但台版 v113 的同一張 backgrnd 的「標題列頂帶」與 GMS v83
// 風格完全相同（同一條銀灰漸層 + 藍框，寬度同為 175），只是把標題燒成繁中
// （例：Stat 台版為「角色資料」）。因此裁下台版 backgrnd 的頂部標題列，當成不透明
// DOM <img> 疊在 v83 視窗的 (0,0)，即可像素級、無縫地把英文標題換成台版繁中——
// 不是疊字色塊、不換整張底圖（避免 v83/v113 內文佈局差異），也不動 assetBuildId。
//
// 只裁「標題列」高度（STRIP_HEIGHT），不含內文：台版與 v83 的內文佈局不同，故不可
// 往下多裁。close 鈕是獨立精靈、繪於疊圖之上，不受影響。輸出為客戶端靜態資產
// client/public/generated/tms-windows.json（已 gitignore、dev 直接服務），由工具重生。
// 只讀 WZ 顯示圖，不碰玩法權威。來源 provenance 同 --tms-ui（台版 v113 UI.wz）。
// 見 docs/dom-ui-feasibility.md、docs/ui-text-localization.md。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";
// 標題列頂帶高度（像素）。UIWindow 視窗標題列約 17–18px；進遊戲核對後可調。
const STRIP_HEIGHT = 18;
// 台版 UIWindow 影像檔（v113 可能分 UIWindow.img / UIWindow2.img）。
const UI_IMAGES = ["UIWindow.img", "UIWindow2.img"];
// 目標視窗（panel.name）；標題燒在 backgrnd、台版有對應繁中者。
const WINDOWS = [
  "Stat",
  "Equip",
  "Skill",
  "Item",
  "Shop",
  "Trunk",
  "Quest",
  "UserInfo",
  "MonsterBook",
  "TradingRoom",
];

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

export function exportTmsWindows({
  source,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
  stripHeight = STRIP_HEIGHT,
}) {
  const uiWz = resolveUiWz(source);
  if (!existsSync(uiWz)) throw new Error(`TMS UI.wz not found at ${uiWz}`);

  const windows = Object.create(null);
  const report = { exported: [], missing: [] };

  withWzIV(iv, () => {
    const roots = Object.create(null);
    for (const imageName of UI_IMAGES) {
      roots[imageName] = openImage(uiWz, version, iv, imageName);
    }
    for (const name of WINDOWS) {
      let node = null;
      for (const imageName of UI_IMAGES) {
        if (!roots[imageName]) continue;
        node = canvasAt(roots[imageName], `${name}/backgrnd`);
        if (node) break;
      }
      if (!node) {
        report.missing.push(name);
        continue;
      }
      // 匯出「整張」台版 backgrnd（含所有繁中標籤），不再只裁標題列：
      // runtime 若視窗寬+高都相符即整張換（全繁中視窗）；只有寬相符時再裁成
      // 頂部標題列（titleStrip）。stripHeight 只決定後者的裁切高度。
      const decoded = decodeCanvas(node);
      const png = encodePng(decoded.width, decoded.height, decoded.rgba);
      windows[name] = {
        w: decoded.width,
        h: decoded.height,
        titleStrip: stripHeight,
        png: `data:image/png;base64,${png.toString("base64")}`,
      };
      report.exported.push(`${name} (${decoded.width}x${decoded.height})`);
    }
  });

  report.exported.sort();
  report.missing.sort();
  return {
    schemaVersion: 1,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    stripHeight,
    windows,
    report,
  };
}

function validateOptions(flags) {
  const version = Number(flags.version);
  if (!Number.isInteger(version) || version < 1 || version > 1000) {
    throw new Error(`Invalid --version ${flags.version}`);
  }
  const height = Number(flags.height);
  if (!Number.isInteger(height) || height < 1 || height > 64) {
    throw new Error(`Invalid --height ${flags.height}`);
  }
  if (!/^[0-9a-fA-F]{8}$/.test(flags.iv)) {
    throw new Error(`Invalid --iv ${flags.iv} (expected eight hex digits)`);
  }
  return { version, iv: flags.iv.toLowerCase(), stripHeight: height };
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    source: { type: "string" },
    out: { type: "string" },
    version: { type: "string", default: String(DEFAULT_VERSION) },
    iv: { type: "string", default: DEFAULT_IV },
    height: { type: "string", default: String(STRIP_HEIGHT) },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.source || !flags.out) {
    console.log(
      "bun client/tools/tms-window-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9] [--height 18]\n" +
        "Reads a Taiwan (TMS) UI.wz and writes繁中 window title-bar strip overlays\n" +
        "(inline PNG data URIs) for the runtime DOM overlay (ui-window-title-overlay.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--out: output JSON path (client/public/generated/tms-windows.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const { version, iv, stripHeight } = validateOptions(flags);
  const result = exportTmsWindows({
    source: flags.source,
    version,
    iv,
    stripHeight,
  });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS window title strips → ${resolve(flags.out)}`);
  console.log(`  exported ${result.report.exported.length}:`);
  for (const line of result.report.exported) console.log(`    ${line}`);
  if (result.report.missing.length) {
    console.log(
      `  missing ${result.report.missing.length}: ${result.report.missing.join(", ")}`,
    );
  }
}

if (import.meta.main) await main();
