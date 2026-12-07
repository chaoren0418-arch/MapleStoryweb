// 比對 GMS v83（openms 來源）與台版 v113 UI.wz 的視窗元素繪製尺寸，找出哪些
// sprite 幾何相符（可整張／逐精靈以台版繁中圖替換）、哪些不符（內文佈局不同）。
//
// 這支工具只讀 WZ 顯示圖的 metadata（Canvas 的 width/height/origin），不解碼像素、
// 不碰玩法權威，確定性且節點有界。它回答「為什麼某些視窗 UI 無法直接替換」：
// 答案是 tms-ui.js 的幾何閘門（寬高須完全相等）對該視窗的 backgrnd 不成立。
//
// 用法:
//   bun docs/tools/ui-dim-compare.js --v83 <dir> --v113 <dir> [--windows Stat,Equip,...]
// 例:
//   bun docs/tools/ui-dim-compare.js --v83 "D:/楓之谷web/Maplestory-Client" \
//     --v113 "D:/楓之谷web/v113"
// 見 docs/ui-text-localization.md、client/tools/tms-ui.js（幾何閘門）、
// client/tools/tms-window-export.js（runtime 整張 backgrnd 覆蓋）。

import { withWzIV } from "../../client/src/assets/crypto.js";
import { parseImage, at, resolveNode } from "../../client/src/assets/image.js";
import { WzArchive } from "../../client/src/assets/wz.js";
import { parseFlags } from "../../client/tools/source-options.js";

const GMS_IV = "4d23c72b"; // GMS v83 預設 IV
const TMS_IV = "b97d63e9"; // 台版 v113 IV
const UI_IMAGES = ["UIWindow.img", "UIWindow2.img"];
const DEFAULT_WINDOWS = [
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

function openImage(dir, version, iv, imageName) {
  return withWzIV(iv, () => {
    const archive = new WzArchive(`${dir}/UI.wz`, version);
    try {
      if (!archive.entries.has(imageName)) return null;
      return parseImage(archive.imageReader(imageName));
    } finally {
      archive.close();
    }
  });
}

function nodeAt(root, path) {
  try {
    return resolveNode(at(root, path));
  } catch {
    return null;
  }
}

function originOf(node) {
  const o = node?.children?.origin;
  return o?.value ? `${o.value.x},${o.value.y}` : "-";
}

// 迭代式（禁用同步遞迴，見 docs/coding-style.md）收集某節點下所有 Canvas 子孫。
function canvasDescendants(root) {
  const out = [];
  const stack = [{ node: root, prefix: "", depth: 0 }];
  while (stack.length) {
    const { node, prefix, depth } = stack.pop();
    if (!node || depth > 3) continue;
    for (const [name, child] of Object.entries(node.children || {})) {
      let c = child;
      try {
        c = resolveNode(child);
      } catch {
        /* unresolved UOL */
      }
      const path = prefix ? `${prefix}/${name}` : name;
      if (c?.type === "Canvas" && c.width) {
        out.push({ path, w: c.width, h: c.height, o: originOf(c) });
      }
      stack.push({ node: c, prefix: path, depth: depth + 1 });
    }
  }
  return out;
}

function collectWindow(src, window) {
  for (const img of UI_IMAGES) {
    const root = openImage(src.dir, src.version, src.iv, img);
    if (!root) continue;
    const wnode = nodeAt(root, window);
    if (!wnode) continue;
    const out = canvasDescendants(wnode);
    if (out.length) return { img, canvases: out };
  }
  return null;
}

function size(canvas) {
  return canvas ? `${canvas.w}x${canvas.h}` : "(none)";
}

function printSummary(results, windows) {
  console.log("WINDOW            | v83 backgrnd  | v113 backgrnd | match?");
  console.log("------------------|---------------|---------------|-------");
  for (const window of windows) {
    const bg83 = results[window].v83?.canvases.find(
      (c) => c.path === "backgrnd",
    );
    const bg113 = results[window].v113?.canvases.find(
      (c) => c.path === "backgrnd",
    );
    const match =
      bg83 && bg113 && bg83.w === bg113.w && bg83.h === bg113.h ? "YES" : "NO";
    console.log(
      `${window.padEnd(17)} | ${size(bg83).padEnd(13)} | ${size(bg113).padEnd(13)} | ${match}`,
    );
  }
}

function fmtCanvas(canvas) {
  return canvas ? `${canvas.w}x${canvas.h}@${canvas.o}` : "(absent)";
}

function fmtFlag(pair) {
  if (!pair.v83 || !pair.v113) return "  ?";
  return pair.v83.w === pair.v113.w && pair.v83.h === pair.v113.h
    ? "  ="
    : " !=";
}

function mergeByPath(result) {
  const byPath = new Map();
  const a = result.v83 ? result.v83.canvases : [];
  const b = result.v113 ? result.v113.canvases : [];
  for (const c of a) byPath.set(c.path, { v83: c });
  for (const c of b) {
    byPath.set(c.path, { ...(byPath.get(c.path) || {}), v113: c });
  }
  return byPath;
}

function printWindowDetail(window, result) {
  const byPath = mergeByPath(result);
  const img83 = result.v83 ? result.v83.img : "-";
  const img113 = result.v113 ? result.v113.img : "-";
  console.log(`\n### ${window}  (v83 img=${img83}, v113 img=${img113})`);
  for (const [path, pair] of byPath) {
    const x = fmtCanvas(pair.v83);
    const y = fmtCanvas(pair.v113);
    console.log(
      `  ${fmtFlag(pair)} ${path.padEnd(22)} v83 ${x.padEnd(22)} v113 ${y}`,
    );
  }
}

function usage(exit) {
  console.log(
    "bun docs/tools/ui-dim-compare.js --v83 <GMS dir> --v113 <TMS dir> [--windows Stat,Equip,...]\n" +
      "Compares UIWindow sprite geometry (width x height @ origin) between GMS v83 and TMS v113.\n" +
      "'match? YES' means the backgrnd geometry is identical → tms-ui.js gate accepts a full swap.",
  );
  if (exit) process.exitCode = 1;
}

function main() {
  const flags = parseFlags(process.argv.slice(2), {
    v83: { type: "string" },
    v113: { type: "string" },
    windows: { type: "string", default: DEFAULT_WINDOWS.join(",") },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.v83 || !flags.v113) {
    usage(!flags.help);
    return;
  }
  const v83 = { dir: flags.v83, iv: GMS_IV, version: 83 };
  const v113 = { dir: flags.v113, iv: TMS_IV, version: 113 };
  const windows = flags.windows
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const results = {};
  for (const window of windows) {
    results[window] = {
      v83: collectWindow(v83, window),
      v113: collectWindow(v113, window),
    };
  }
  printSummary(results, windows);
  for (const window of windows) printWindowDetail(window, results[window]);
}

main();
