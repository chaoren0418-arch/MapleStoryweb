import { existsSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode, value } from "../src/assets/image.js";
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
  // 其餘走 layoutWindow→overlayWindowTitle 的標準視窗（標題燒在 backgrnd）。台版實測：
  //   GameMenu(遊戲選單) 93x140→台版 93x192、SysOpt(系統選項) 299x366→台版 299x336：
  //     寬相符、高不符 → overlayWindowTitle 自動僅標題列（安全，不蓋內文）。
  //   KeyConfig(鍵盤按鍵設定) 629x373 與台版同尺寸：會觸發整張換，但內文是按鍵格，
  //     故由 overlay 端 TITLE_STRIP_ONLY 強制僅標題列。
  //   GameOpt/ShortCut 台版寬不符 → overlayWindowTitle 寬度閘門靜默退回英文，故不匯出。
  "GameMenu",
  "SysOpt",
  "KeyConfig",
];

// 「畫進光柵」的繁中圖清單（runtime 以 UISurface.rasterImage 建光柵 Sprite 取代英文，
// 不動 assetBuildId）。涵蓋兩類：
//  ① 內文獨立精靈（非燒在 backgrnd，整張疊圖無法處理）：Item 頁籤標籤
//     Item/Tab/enabled|disabled/0..4（繪於透明底、隨頁籤狀態切換，ui-layout.js tabLabel）。
//     台版繁中字較大、幾何與 v83 不符（--tms-ui 幾何閘門會拒絕），但 tabLabel 以各精靈
//     自身寬高「置中」於頁籤槽，尺寸不同仍對齊 → 逐精靈替換，置中吸收尺寸差。
//  ② local window 的 layer backgrnd（UserInfo 經 ui-userinfo.js layer.image 畫進光柵 layer，
//     不經 layoutWindow/overlayWindowTitle）：台版 UserInfo backgrnd 把欄位標籤
//     （等級/職業/名聲/公會/聯盟）燒成繁中。runtime 疊台版圖、clip 到標籤帶（避開台版
//     多出的底部 血型/生日 區與按鈕列）。
const RASTER_SPRITES = (() => {
  const paths = [];
  for (const state of ["enabled", "disabled"]) {
    for (let i = 0; i < 5; i++) paths.push(`Item/Tab/${state}/${i}`);
  }
  // Quest 頁籤（可執行／進行中／完成）：台版繁中文字精靈，幾何與 v83 不符（台版字較大），
  // 但 Quest 走 ui-quest-window.js 的 tabLabel（逐精靈置中於頁籤槽、吸收尺寸差），且 Quest
  // 不經 layoutWindow/overlayWindowTitle（compose() 提早 return），故無整張疊圖蓋住頁籤之虞。
  for (const state of ["enabled", "disabled"]) {
    for (let i = 0; i < 3; i++) paths.push(`Quest/Tab/${state}/${i}`);
  }
  for (const bg of ["backgrnd", "backgrnd2", "backgrnd5", "backgrnd7"]) {
    paths.push(`UserInfo/${bg}`);
  }
  return paths;
})();

// 右下 HUD 狀態列（StatusBar.img，GPU 繪製、無 Canvas2D 光柵，故不能用 rasterImage/DOM 疊圖）
// 的繁中文字按鈕。只有這 4 顆把英文字燒進精靈（SHOP/TRADE/MENU/SHORT-CUT）；台版 v113
// 同名精靈為繁中（購物商場／拍賣／目錄／熱鍵選項），且幾何與 v83 相同（54x34，部分狀態
// 差 1px），可於 runtime 直接替換 GPU 貼圖（ui-surface.js swapButtonArt，幾何相符才換）。
// 其餘小圖示鍵（EquipKey/InvenKey/StatKey/SkillKey/KeySet/BtClaim/QuickSlot）v83 與台版像素
// 完全相同、無文字，不匯出。來源為 StatusBar.img（非 UIWindow）。
const HUD_BUTTONS = ["BtShop", "BtNPT", "BtMenu", "BtShort"];
const HUD_STATES = ["normal", "mouseOver", "pressed", "disabled"];
const STATUS_IMAGE = "StatusBar.img";

// UIWindow.img 的文字鈕（各狀態原尺寸匯出，供 runtime GPU 貼圖替換）：
//  - GameMenu（目錄）四鈕：CHANGE CHANNEL/GAME OPTION/SYSTEM OPTION/QUIT GAME →
//    變更頻道/遊戲選項/系統選項/結束遊戲（皆 81x25、幾何相符 → swapButtonArt）。
//  - KeyConfig 底部四鈕：O.K/CANCEL/DEFAULT/CLEAR ALL → 確定/取消/恢復原設/全部刪除
//    （BtOK/BtCancel 幾何相符；BtDefault/BtDelete 寬不符 → runtime 改 swapImageArt 逐狀態）。
//    BtQuickSlot 台版無對應圖，未匯出（保留英文 CHANGE QUICK SLOTS）。
const MENU_BUTTONS = [
  "GameMenu/BtChannel",
  "GameMenu/BtGameOpt",
  "GameMenu/BtSysOpt",
  "GameMenu/BtQuit",
  "KeyConfig/BtOK",
  "KeyConfig/BtCancel",
  "KeyConfig/BtDefault",
  "KeyConfig/BtDelete",
  // NPC 對話（UtilDlgEx）底部 chrome 鈕：台版繁中（上頁/下頁/是/否/接受/拒絕/確認/停止對話），
  // 幾何與 v83 相符（BtClose 85x18→85x19 高差1，其餘同尺寸）→ swapButtonArt。
  "UtilDlgEx/BtPrev",
  "UtilDlgEx/BtNext",
  "UtilDlgEx/BtYes",
  "UtilDlgEx/BtNo",
  "UtilDlgEx/BtQYes",
  "UtilDlgEx/BtQNo",
  "UtilDlgEx/BtOK",
  "UtilDlgEx/BtClose",
  // 熱鍵選項（ShortCut）八個選項鈕：台版繁中（道具/裝備視窗/能力值/技能/社群/任務/怪物圖鑑/
  // 即時通訊），皆 81x25 幾何相符 → swapButtonArt（與 GameMenu 同 layoutMenu 路徑）。
  "ShortCut/BtItem",
  "ShortCut/BtEquip",
  "ShortCut/BtStat",
  "ShortCut/BtSkill",
  "ShortCut/BtComm",
  "ShortCut/BtQuest",
  "ShortCut/BtMobbook",
  "ShortCut/BtMessenger",
];

// 設定視窗底部的確定/取消鈕來自 Basic.img（非 UIWindow），SysOpt/GameOpt layoutSettings 用。
// 台版繁中 確定/取消 與 v83 皆 47x18→47x19（寬同、高差1）→ swapButtonArt。鍵入 menu 段，
// 以 "Basic/<name>" 命名空間。
const BASIC_IMAGE = "Basic.img";
const BASIC_MENU_BUTTONS = ["BtOK2", "BtCancel2"];

// 台版 String.wz 的 UI 按鈕提示（help/tooltip）：ToolTipHelp.img/Game/Button/<name>/{Title,Desc}。
// 這是「文字資料」而非 UI.wz 顯示圖，但同在台版 v113 來源目錄、同 IV，故一併在此匯出到
// tms-windows.json 的 help 段；runtime 以此覆蓋 catalog 的 index.help（game-ui prepare）使按鈕
// 提示框繁中，不動 assetBuildId、不經萃取。鍵與 ui-data.js buttonHelp 相同（v83↔台版 17 鍵一致）。
const STRING_IMAGE = "ToolTipHelp.img";

// 一般 GPU 精靈（非 backgrnd 標題帶、非 button）的台版繁中圖：以 UISurface.swapImageArt 置中換
// 貼圖（台版繁中字較 v83 英文高，例 WORLD MAP 53x5→世界地圖 56x14、MINI MAP 40x5→小地圖 47x14）。
// 供無獨立 backgrnd 標題帶、以單張精靈繪製標題的 local window（WorldMap/MiniMap）。
// 格式 [WZ 路徑(UIWindow.img 內), runtime 鍵]：WorldMap UI 於 runtime 前綴 WorldMapUI，
// 但 WZ 節點為 UIWindow.img/WorldMap（見 worldmap-data.js），故需對映。
// SysOpt 內文整張換：台版 backgrnd 299x336 缺 v83 的 VIEWING MODE 列（30px）→ 在該槽
// （台版 y300，底框之前）插 30px 米白（複製 y295 乾淨米白列）補到 v83 的 366 高。上段逐列對齊
// v83（量測確認 y0..300 像素同構）、底框落到 v83 位置。runtime 以 swapImageArt 像素對位換整張
// GPU backgrnd（控制元件在其上不被蓋，一次把所有燒字標籤＋值中文化）。VIEWING MODE 列由
// client 另疊 DOM 繁中（台版無此列、補白處為空白）。
const SYSOPT_BG = {
  path: "SysOpt/backgrnd",
  key: "SysOpt/backgrnd",
  targetH: 366,
  insertY: 300,
  fillY: 295,
};

// KeyConfig 動作面板文字磚（KeyConfig/icon/<id>）：台版繁中與 v83 皆為 32x32，英文燒字
// （EQUIP MENU／CASH SHOP／ATTACK／JUMP…）→ 繁中（裝備／購物商場／攻擊／跳躍…）。幾何同尺寸、
// runtime 以 swapImageArt 逐張置換（type4 視窗動作 0-26、type5 角色動作 50-54）。27(稱號) 與
// 100-106(表情臉，無文字) 台版無對應或無在地化價值 → 不匯出、保留原圖。
const KEYCONFIG_ICON_IDS = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
  22, 23, 24, 25, 26, 50, 51, 52, 53, 54,
];

const IMAGE_SPRITES = [
  ["WorldMap/title", "WorldMapUI/title"],
  ["MiniMap/title", "MiniMap/title"],
  // MiniMap 的 WORLD(BtMap) 文字鈕：台版繁中「地圖」39x14 vs v83 36x12，寬+高都不符
  // swapButtonArt 嚴格幾何閘門（寬需相等、高差≤1）→ 改走 swapImageArt 逐狀態置中換。
  ["MiniMap/BtMap/normal/0", "MiniMap/BtMap/normal"],
  ["MiniMap/BtMap/mouseOver/0", "MiniMap/BtMap/mouseOver"],
  ["MiniMap/BtMap/pressed/0", "MiniMap/BtMap/pressed"],
  ["MiniMap/BtMap/disabled/0", "MiniMap/BtMap/disabled"],
  ...KEYCONFIG_ICON_IDS.map((id) => [
    `KeyConfig/icon/${id}`,
    `KeyConfig/icon/${id}`,
  ]),
  // 熱鍵選項（ShortCut）整張 backgrnd：台版標題「功能選項」燒在框內、寬 93 vs v83 91（差2），
  // overlayWindowTitle 寬度閘門不收 → 改走 swapImageArt 換整張 backgrnd GPU texture（八個選項鈕
  // 稍後 append、在其上不被蓋）。runtime 於 layoutMenu 置換，鍵為 "ShortCut/backgrnd"。
  ["ShortCut/backgrnd", "ShortCut/backgrnd"],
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

// String.wz 與 UI.wz 同在台版來源目錄；--source 給目錄或 UI.wz 路徑皆取其所在目錄下的 String.wz。
function resolveStringWz(source) {
  const dir = basename(source).toLowerCase().endsWith(".wz")
    ? dirname(resolve(source))
    : resolve(source);
  return resolve(dir, "String.wz");
}

// 台版 UI 按鈕提示：ToolTipHelp.img/Game/Button/<name>/{Title,Desc} → { name: { title, description } }。
function exportHelp(stringRoot, help, report) {
  if (!stringRoot) {
    report.helpMissing.push(STRING_IMAGE);
    return;
  }
  let buttons;
  try {
    buttons = resolveNode(at(stringRoot, "Game/Button"));
  } catch {
    report.helpMissing.push("Game/Button");
    return;
  }
  for (const [name, child] of Object.entries(buttons?.children || {})) {
    let node = child;
    try {
      node = resolveNode(child);
    } catch {
      // 無法解析的節點：略過，該按鈕提示退回英文。
    }
    const title = value(node, "Title", "");
    const description = value(node, "Desc", "");
    if (!title && !description) continue;
    help[name] = { title, description };
    report.help.push(name);
  }
}

function findCanvas(roots, path) {
  for (const imageName of UI_IMAGES) {
    if (!roots[imageName]) continue;
    const node = canvasAt(roots[imageName], path);
    if (node) return node;
  }
  return null;
}

function encodeCanvas(node) {
  const decoded = decodeCanvas(node);
  const png = encodePng(decoded.width, decoded.height, decoded.rgba);
  return {
    w: decoded.width,
    h: decoded.height,
    png: `data:image/png;base64,${png.toString("base64")}`,
  };
}

// 畫進光柵的繁中圖（頁籤標籤、local window layer backgrnd）：原尺寸匯出，runtime 置中／clip。
function exportTabs(roots, tabs, report) {
  for (const path of RASTER_SPRITES) {
    const node = findCanvas(roots, path);
    if (!node) {
      report.tabsMissing.push(path);
      continue;
    }
    const entry = encodeCanvas(node);
    tabs[path] = entry;
    report.tabs.push(`${path} (${entry.w}x${entry.h})`);
  }
}

// GameMenu 文字鈕（UIWindow.img）：各狀態原尺寸匯出；runtime 幾何相符才換 GPU 貼圖
// （與 hud 同結構，供 ui-surface.js swapButtonArt）。
function exportMenu(roots, menu, report) {
  for (const path of MENU_BUTTONS) {
    const states = Object.create(null);
    for (const state of HUD_STATES) {
      const node = findCanvas(roots, `${path}/${state}/0`);
      if (node) states[state] = encodeCanvas(node);
    }
    const names = Object.keys(states);
    if (!names.length) {
      report.menuMissing.push(path);
      continue;
    }
    menu[path] = states;
    report.menu.push(`${path} (${names.join("/")})`);
  }
}

// 設定視窗底部確定/取消鈕（Basic.img）：各狀態原尺寸匯出至 menu 段（"Basic/<name>"）。
function exportBasicButtons(basicRoot, menu, report) {
  if (!basicRoot) {
    report.menuMissing.push(BASIC_IMAGE);
    return;
  }
  for (const btn of BASIC_MENU_BUTTONS) {
    const states = Object.create(null);
    for (const state of HUD_STATES) {
      const node = canvasAt(basicRoot, `${btn}/${state}/0`);
      if (node) states[state] = encodeCanvas(node);
    }
    const names = Object.keys(states);
    if (!names.length) {
      report.menuMissing.push(`Basic/${btn}`);
      continue;
    }
    menu[`Basic/${btn}`] = states;
    report.menu.push(`Basic/${btn} (${names.join("/")})`);
  }
}

// HUD 文字按鈕（StatusBar.img）：各狀態原尺寸匯出；runtime 幾何相符才換 GPU 貼圖。
function exportHud(statusRoot, hud, report) {
  if (!statusRoot) {
    report.hudMissing.push(STATUS_IMAGE);
    return;
  }
  for (const btn of HUD_BUTTONS) {
    const states = Object.create(null);
    for (const state of HUD_STATES) {
      const node = canvasAt(statusRoot, `${btn}/${state}/0`);
      if (node) states[state] = encodeCanvas(node);
    }
    const names = Object.keys(states);
    if (!names.length) {
      report.hudMissing.push(btn);
      continue;
    }
    hud[btn] = states;
    report.hud.push(`${btn} (${names.join("/")})`);
  }
}

// SysOpt 內文整張 backgrnd：台版補白到 v83 高度（插 VIEWING MODE 空白列）後匯出，供 swapImageArt
// 像素對位換整張 GPU backgrnd。台版已達/超過目標高時直接原尺寸匯出（不補白）。
function exportSysOptBg(roots, images, report) {
  const node = findCanvas(roots, SYSOPT_BG.path);
  if (!node) {
    report.imagesMissing.push(SYSOPT_BG.key);
    return;
  }
  const decoded = decodeCanvas(node);
  const w = decoded.width;
  const pad = SYSOPT_BG.targetH - decoded.height;
  if (pad <= 0) {
    images[SYSOPT_BG.key] = encodeCanvas(node);
    report.images.push(`${SYSOPT_BG.key} (${w}x${decoded.height})`);
    return;
  }
  const h = SYSOPT_BG.targetH;
  const out = new Uint8ClampedArray(w * h * 4);
  const copyRow = (sy, dy) => {
    const s = sy * w * 4;
    out.set(decoded.rgba.subarray(s, s + w * 4), dy * w * 4);
  };
  for (let y = 0; y < SYSOPT_BG.insertY; y++) copyRow(y, y);
  for (let k = 0; k < pad; k++) copyRow(SYSOPT_BG.fillY, SYSOPT_BG.insertY + k);
  for (let y = SYSOPT_BG.insertY; y < decoded.height; y++) copyRow(y, y + pad);
  const png = encodePng(w, h, out);
  images[SYSOPT_BG.key] = {
    w,
    h,
    png: `data:image/png;base64,${png.toString("base64")}`,
  };
  report.images.push(`${SYSOPT_BG.key} (${w}x${h} padded)`);
}

// 一般 GPU 精靈標籤（WorldMap/MiniMap 標題）：原尺寸匯出；runtime swapImageArt 置中換、吸收尺寸差。
function exportImages(roots, images, report) {
  for (const [wzPath, key] of IMAGE_SPRITES) {
    const node = findCanvas(roots, wzPath);
    if (!node) {
      report.imagesMissing.push(key);
      continue;
    }
    const entry = encodeCanvas(node);
    images[key] = entry;
    report.images.push(`${key} (${entry.w}x${entry.h})`);
  }
}

// 視窗 backgrnd：整張匯出；runtime 寬+高都符→整張換，只有寬符→裁成頂部標題列。
function exportWindows(roots, windows, stripHeight, report) {
  for (const name of WINDOWS) {
    const node = findCanvas(roots, `${name}/backgrnd`);
    if (!node) {
      report.missing.push(name);
      continue;
    }
    const entry = encodeCanvas(node);
    windows[name] = { ...entry, titleStrip: stripHeight };
    report.exported.push(`${name} (${entry.w}x${entry.h})`);
  }
}

function emptyReport() {
  return {
    exported: [],
    missing: [],
    tabs: [],
    tabsMissing: [],
    hud: [],
    hudMissing: [],
    menu: [],
    menuMissing: [],
    help: [],
    helpMissing: [],
    images: [],
    imagesMissing: [],
  };
}

export function exportTmsWindows({
  source,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
  stripHeight = STRIP_HEIGHT,
}) {
  const uiWz = resolveUiWz(source);
  if (!existsSync(uiWz)) throw new Error(`TMS UI.wz not found at ${uiWz}`);
  const stringWz = resolveStringWz(source);

  const windows = Object.create(null);
  const tabs = Object.create(null);
  const hud = Object.create(null);
  const menu = Object.create(null);
  const help = Object.create(null);
  const images = Object.create(null);
  const report = emptyReport();

  withWzIV(iv, () => {
    const roots = Object.create(null);
    for (const imageName of UI_IMAGES) {
      roots[imageName] = openImage(uiWz, version, iv, imageName);
    }
    exportTabs(roots, tabs, report);
    exportImages(roots, images, report);
    exportSysOptBg(roots, images, report);
    exportWindows(roots, windows, stripHeight, report);
    exportMenu(roots, menu, report);
    exportBasicButtons(openImage(uiWz, version, iv, BASIC_IMAGE), menu, report);
    exportHud(openImage(uiWz, version, iv, STATUS_IMAGE), hud, report);
    exportHelp(
      existsSync(stringWz)
        ? openImage(stringWz, version, iv, STRING_IMAGE)
        : null,
      help,
      report,
    );
  });

  for (const list of Object.values(report)) list.sort();
  return {
    schemaVersion: 4,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    stripHeight,
    windows,
    tabs,
    hud,
    menu,
    help,
    images,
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
  printReport(result, resolve(flags.out));
}

function printSection(label, list, missing) {
  console.log(`  ${label} ${list.length}:`);
  for (const line of list) console.log(`    ${line}`);
  if (missing.length) {
    console.log(`  ${label} missing ${missing.length}: ${missing.join(", ")}`);
  }
}

function printReport(result, outPath) {
  const r = result.report;
  console.log(`TMS window title strips → ${outPath}`);
  printSection("windows", r.exported, r.missing);
  printSection("tab labels", r.tabs, r.tabsMissing);
  printSection("HUD buttons", r.hud, r.hudMissing);
  printSection("menu buttons", r.menu, r.menuMissing);
  printSection("help (ToolTipHelp Game/Button)", r.help, r.helpMissing);
  printSection("images", r.images, r.imagesMissing);
}

if (import.meta.main) await main();
