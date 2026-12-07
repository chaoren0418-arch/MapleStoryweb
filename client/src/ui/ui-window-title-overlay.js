/**
 * 階段 1（DOM UI 層 + i18n，方案 B 延伸到遊戲內視窗標題列）。
 *
 * 遊戲內視窗的標題燒在 `${name}/backgrnd` 點陣圖裡，無獨立精靈可換。但台版 v113
 * 同一張 backgrnd 的「標題列頂帶」與 GMS v83 同風格（銀灰漸層 + 藍框、同寬），只是
 * 把標題燒成繁中（例：Stat 台版為「角色資料」）。本模組把裁好的台版標題列，以不透明
 * DOM <img> 疊在視窗 (0,0)，取代英文標題——像素級、無縫，不是疊字色塊、不換整張底圖、
 * 不動 assetBuildId。
 *
 * 安全閘門：只在「台版標題列寬度 === 視窗實際寬度（panel.width）」時套用，寬度不符者
 * 靜默退回英文，避免台版／v83 視窗尺寸不同造成橫向錯位。close 鈕是獨立控制、繪於疊圖
 * 之上，不受影響。
 *
 * 覆蓋表由 client/tools/tms-window-export.js 產生，服務於 /generated/tms-windows.json
 * （client/public/generated/，已 gitignore，與 catalog／萃取／buildId 完全解耦）。
 * 缺檔或缺某視窗時靜默退回英文。見 docs/dom-ui-feasibility.md。
 */

const OVERLAY_URL = "/generated/tms-windows.json";

// 這些視窗的台版 backgrnd 尺寸雖與 v83 不同（台版多出底部留白），但實測內文位置與 v83
// 相同，且視窗沒有「畫在 backgrnd 上的點陣內容」（如頁籤文字），故可直接整張疊台版
// backgrnd 讓內文標籤繁中、數值仍對齊。
//
// 注意：此 DOM 疊圖位於整個光柵之上，會蓋住「畫進光柵的」頁籤文字等（Item 的
// 裝備/消耗/設置/其他/現金）。Item/UserInfo 需改為把台版圖「畫進光柵」(在頁籤之下)
// 才不會蓋到頁籤，故此處僅納入無此問題的 Stat；Item/UserInfo 待該機制再納入。
const PORTED_FULL = new Set(["Stat"]);

// 這些視窗的台版 backgrnd 與 v83 同尺寸（會觸發整張換），但標題列下方有「畫進光柵的」
// 內容（如 KeyConfig 的按鍵格），整張疊圖會蓋住它們 → 強制僅標題列，只換頂部標題。
const TITLE_STRIP_ONLY = new Set(["KeyConfig"]);

/** 把 data-URI PNG 解碼成可供 Canvas2D 光柵 drawImage 的 HTMLImageElement。 */
async function decodeImage(dataUri) {
  const image = new Image();
  image.src = dataUri;
  await image.decode();
  return image;
}

/** 解碼內文獨立精靈（如 Item 頁籤標籤）的台版繁中圖；單張失敗則該精靈退回英文。 */
async function decodeTmsTabs(tabs) {
  const out = new Map();
  for (const [path, entry] of Object.entries(tabs)) {
    try {
      out.set(path, {
        image: await decodeImage(entry.png),
        w: entry.w,
        h: entry.h,
      });
    } catch {
      // 單張解碼失敗：略過該精靈，其餘照常；該頁籤退回英文。
    }
  }
  return out.size ? out : null;
}

/**
 * 解碼右下 HUD 文字按鈕（BtShop/BtNPT/BtMenu/BtShort）各狀態的台版繁中圖，供 GPU 貼圖替換
 * （ui-surface.js swapButtonArt）。StatusBar 是 GPU 繪製、無 Canvas2D 光柵，故不走 rasterImage。
 * 回傳 `{ 按鈕: { 狀態: {image,w,h} } }`；單張失敗略過該狀態，整段缺則回 null（退回英文）。
 */
async function decodeTmsHud(hud) {
  const out = Object.create(null);
  for (const [btn, states] of Object.entries(hud)) {
    const decoded = Object.create(null);
    for (const [state, entry] of Object.entries(states)) {
      try {
        decoded[state] = {
          image: await decodeImage(entry.png),
          w: entry.w,
          h: entry.h,
        };
      } catch {
        // 單張狀態解碼失敗：該狀態保留英文，其餘照常。
      }
    }
    if (Object.keys(decoded).length) out[btn] = decoded;
  }
  return Object.keys(out).length ? out : null;
}

/**
 * 解碼 GameMenu（目錄）彈出選單文字鈕（BtChannel/BtGameOpt/BtSysOpt/BtQuit）各狀態的台版繁中圖，
 * 供 GPU 貼圖替換（swapButtonArt，幾何相符才換）。結構同 hud：`{路徑: {狀態: {image,w,h}}}`。
 */
async function decodeTmsMenu(menu) {
  const out = Object.create(null);
  for (const [path, states] of Object.entries(menu)) {
    const decoded = Object.create(null);
    for (const [state, entry] of Object.entries(states)) {
      try {
        decoded[state] = {
          image: await decodeImage(entry.png),
          w: entry.w,
          h: entry.h,
        };
      } catch {
        // 單張狀態解碼失敗：該狀態保留英文，其餘照常。
      }
    }
    if (Object.keys(decoded).length) out[path] = decoded;
  }
  return Object.keys(out).length ? out : null;
}

/**
 * 解碼一般 GPU 精靈標籤（WorldMap/MiniMap 標題）的台版繁中圖，供 UISurface.swapImageArt 置中換
 * 貼圖。回傳 `{ runtime鍵: {image,w,h} }`；單張失敗略過該精靈，整段缺則回 null（該標籤退回英文）。
 */
async function decodeTmsImages(images) {
  const out = Object.create(null);
  for (const [key, entry] of Object.entries(images)) {
    try {
      out[key] = {
        image: await decodeImage(entry.png),
        w: entry.w,
        h: entry.h,
      };
    } catch {
      // 單張解碼失敗：該標籤保留英文，其餘照常。
    }
  }
  return Object.keys(out).length ? out : null;
}

/**
 * 載入台版繁中覆蓋：視窗整張／標題列 backgrnd 表（windows，供 overlayWindowTitle 的 DOM
 * 疊圖）＋ 內文獨立精靈的解碼圖（tabs，供 tabLabel 的光柵逐精靈替換）＋ HUD 文字鈕（hud）
 * ＋ 一般精靈標籤（images，供 swapImageArt）＋ 提示文字（help）。缺檔／解析失敗皆靜默退回英文。
 */
export async function loadTmsOverlays(signal) {
  const empty = {
    windows: null,
    tabs: null,
    hud: null,
    menu: null,
    help: null,
    images: null,
  };
  try {
    const response = await fetch(OVERLAY_URL, { signal, cache: "no-store" });
    if (!response.ok) return empty;
    const data = await response.json();
    if (!data || !data.windows) return empty;
    const tabs = data.tabs ? await decodeTmsTabs(data.tabs) : null;
    const hud = data.hud ? await decodeTmsHud(data.hud) : null;
    const menu = data.menu ? await decodeTmsMenu(data.menu) : null;
    const images = data.images ? await decodeTmsImages(data.images) : null;
    // help 是純文字資料（ToolTipHelp Game/Button → {title,description}），無需解碼。
    const help = data.help && Object.keys(data.help).length ? data.help : null;
    return { windows: data.windows, tabs, hud, menu, help, images };
  } catch {
    return empty; // 缺檔 / 網路 / 解析失敗：退回英文
  }
}

/**
 * layoutWindow 畫完 `${name}/backgrnd` 後呼叫。依台版 backgrnd 與 v83 視窗的實際尺寸決定：
 *  - 寬＋高都相符 → 整張換台版繁中 backgrnd（全繁中視窗，所有燒字標籤一次中文化）。
 *    對經實測尺寸一致的視窗成立（Equip/Skill/Shop/Trunk/MonsterBook/TradingRoom）。
 *  - 只有寬相符（內文佈局不同，如 Stat/Item/UserInfo）→ 僅顯示頂部標題列（titleStrip 高），
 *    其餘裁掉，至少把標題換成繁中而不動內文。
 *  - 寬不符 → 靜默退回英文。
 * 疊圖蓋住 v83 光柵（backgrnd/backgrnd2/燒字），但按鈕與動態數值是稍後 append 的 DOM，仍在其上。
 *
 * options.name：覆蓋用來查 tmsWindows 的視窗名（當 panel 本身是子 layer、name 非視窗名時，
 *   如 Quest 的 "Quest list" layer，傳 name:"Quest"）。
 * options.titleOnly：強制「僅標題列」模式（即使台版尺寸與視窗全符）。用於有光柵頁籤/內容在
 *   標題列下方、整張疊圖會蓋住它們的視窗（如 Quest，頁籤為光柵精靈）。
 */
// 疊圖裁切：僅標題列 → 裁掉標題列以下；整張換但台版較高 → 裁掉超出視窗的下襬；否則不裁。
function overlayClip(entry, panel, fullSwap) {
  if (!fullSwap) {
    const keep = Math.min(entry.titleStrip || 18, entry.h);
    return `clip-path:inset(0 0 ${entry.h - keep}px 0);`;
  }
  if (entry.h > panel.height) {
    return `clip-path:inset(0 0 ${entry.h - panel.height}px 0);`;
  }
  return "";
}

export function overlayWindowTitle(
  panel,
  { name = panel.name, titleOnly = false } = {},
) {
  const entry = panel.owner.tmsWindows?.[name];
  if (!entry || entry.w !== panel.width) return;
  // 尺寸相符（assets 多已繁中，疊圖為後備），或已 port 版面座標的視窗 → 整張換台版 backgrnd。
  // titleOnly 時一律只換標題列（避免整張疊圖蓋住標題列下方的光柵頁籤/內容）。
  const fullSwap =
    !titleOnly &&
    !TITLE_STRIP_ONLY.has(name) &&
    (entry.h === panel.height || PORTED_FULL.has(name));
  const image = document.createElement("img");
  image.src = entry.png;
  image.alt = "";
  image.draggable = false;
  image.className = fullSwap ? "maple-ui-tms-backgrnd" : "maple-ui-title-strip";
  image.style.cssText =
    `position:absolute;left:0;top:0;width:${entry.w}px;height:${entry.h}px;` +
    `image-rendering:pixelated;pointer-events:none;` +
    overlayClip(entry, panel, fullSwap);
  panel.element.append(image);
}
