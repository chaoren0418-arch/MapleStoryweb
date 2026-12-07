import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";
import { encodePng } from "./png-encode.js";

// ──────────────────────────────────────────────────────────────────────────
// 技能巨集 SkillMacro（UIWindow.img/SkillMacro）燒字繁中（獨立惰性載入管線）。
//
// SkillMacro 的 DOM 文字（巨集名稱輸入 aria、喊話核取、儲存/取消鈕）已由 t.skillMacro 繁中；殘餘
// 英文燒在兩張 Canvas：① backgrnd 頂部標題帶「MACRO INVENTORY」→台版「技能組合欄」；② macroname
// 說明圖「CREATE MY OWN SKILL NAME」「SHOUT SKILL NAME」→台版「設定技能組合」「技能組合名稱呼叫」。
// macroslot/1/2(格背景,僅數字 1 2 3 或空白)、line01/02(1px 分隔線)無英文→不列;BtOK2/BtCancel2
// 為 Basic.img 共用鈕(非 SkillMacro 子節點)→不列。
//
// 幾何：台版 v113 同鍵 UIWindow.img/SkillMacro 與 v83 **完全同尺寸**（backgrnd 207x289、macroname
// 164x57），故兩張皆整張 swapImageArt 乾淨換。此視窗非社交原件,背景/說明圖於 layout 一次性繪製,
// runtime 持有該兩個 sprite 參照、覆蓋載入完成後就地 swap（見 ui-skill-macros.js）。
//
// 影像另立 client/public/generated/tms-skillmacro.json（已 gitignore、dev 直接服務），由
// ui-skillmacro-overlay.js 於巨集視窗首次開啟才 fetch+decode（惰性載入），不進啟動路徑、不膨脹
// tms-windows.json、不碰玩法權威、不動 assetBuildId。見 docs/ui-text-localization.md。
// ──────────────────────────────────────────────────────────────────────────

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";

// swapImageArt 目標（整張背景 + 說明圖，由 ui-skill-macros.js 以完整資產路徑查表就地置換）。
const IMAGE_PATHS = ["SkillMacro/backgrnd", "SkillMacro/macroname"];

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

/** Encode one whole Canvas as `{ w, h, png }`, or null when absent. */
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

function collectImages(root, images, report) {
  for (const path of IMAGE_PATHS) {
    const entry = imageEntry(root, path);
    if (entry) {
      images[path] = entry;
      report.images.push(`${path} (${entry.w}x${entry.h})`);
    } else report.missing.push(path);
  }
}

export function exportTmsSkillMacro({
  source,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
}) {
  const uiWz = resolveUiWz(source);
  if (!existsSync(uiWz)) throw new Error(`TMS UI.wz not found at ${uiWz}`);

  const images = Object.create(null);
  const report = { images: [], missing: [] };

  withWzIV(iv, () => {
    const archive = new WzArchive(uiWz, version);
    try {
      const root = parseImage(archive.imageReader("UIWindow.img"));
      collectImages(root, images, report);
    } finally {
      archive.close();
    }
  });

  report.images.sort();
  report.missing.sort();
  return {
    schemaVersion: 1,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    images,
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
      "bun client/tools/tms-skillmacro-export.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz UIWindow.img/SkillMacro and writes繁中 skill-macro overlays:\n" +
        "the window background title band「MACRO INVENTORY」→「技能組合欄」and the macroname instruction\n" +
        "image「CREATE MY OWN SKILL NAME / SHOUT SKILL NAME」→「設定技能組合 / 技能組合名稱呼叫」(both\n" +
        "whole swapImageArt — geometry matches v83), as inline PNG data URIs, for the lazy runtime swap\n" +
        "(ui-skillmacro-overlay.js / ui-skill-macros.js).\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--out: output JSON path (client/public/generated/tms-skillmacro.json to serve it in dev).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const { version, iv } = validateOptions(flags);
  const result = exportTmsSkillMacro({ source: flags.source, version, iv });
  await Bun.write(resolve(flags.out), JSON.stringify(result) + "\n");
  console.log(`TMS skill macro overlays → ${resolve(flags.out)}`);
  console.log(`  images ${result.report.images.length}:`);
  for (const line of result.report.images) console.log(`    ${line}`);
  if (result.report.missing.length) {
    console.log(
      `  missing ${result.report.missing.length}: ${result.report.missing.join(", ")}`,
    );
  }
}

if (import.meta.main) await main();
