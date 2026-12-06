import { t } from "../online/i18n.js";

/**
 * ⚠️ 已被取代（SUPERSEDED），維持停用。
 * B 類燒字精靈的繁中化已改走「台版 v113 UI.wz 圖替換」（decode-time 覆蓋，
 * extract.js 的 `--tms-ui` + client/tools/tms-ui.js），像素級還原、無須實機量測
 * 座標／底色、不會蓋到動態資料。見 docs/ui-text-localization.md 的
 * 「B 類 — 已走台版 v113 UI.wz 圖替換」。本檔的文字層疊字機制**保持停用**
 * （CAPTIONS_ENABLED = false，與現狀 byte-identical），僅作為尚無台版對應圖
 * （如 STR/DEX/INT/LUK 彩色標籤、現金商城部分燒字）時的後備疊字方案；請勿啟用。
 *
 * ── 以下為原始設計說明（保留供後備疊字參考）──────────────────────────────
 * B 類燒字精靈（UIWindow.img 等把文字燒進點陣圖的精靈：視窗標題列、分頁字、
 * STR/DEX 標籤、Bt* 按鈕字）的「文字層遷移」機制。
 *
 * 做法（見 docs/ui-text-localization.md 的建議遷移方式 (1)）：在精靈的文字區域上，
 * 用現有的 `UISurface.text()`（同一個繪製繁中道具/技能名稱的 DOM 文字層）疊一層
 * 引擎繪製的繁中文字，並以不透明底色遮住原燒字像素。字串走 `i18n.js` 的 `t.caption`。
 * 原英文精靈留在底層，作為「尚未遷移」精靈的 fallback（未註冊者不受影響）。
 *
 * ── 為何預設關閉（CAPTIONS_ENABLED = false）──────────────────────────────
 * 遮蓋需要「文字在精靈點陣圖內的像素座標」與「遮蓋底色」。這兩者都不在執行期
 * metadata（`panel.assets[path]` 只有 origin/width/height，沒有燒字的內部座標），
 * 必須進遊戲以肉眼量測；座標或底色若猜錯，輕則出現色塊，重則蓋到視窗內的動態資料
 * （例如能力值數字）。本工作階段無法實機驗證（共享的 :3102 / PostgreSQL 由協調
 * 工作階段在合併後統一實機驗證），故此機制預設關閉：關閉時行為與現狀 byte-identical
 * （只顯示原英文燒字精靈）。
 *
 * 啟用步驟（由能實機預覽的工作階段執行）：
 *   1. 進遊戲，對照各視窗量測 registry 裡每筆的 x/y/width/height 與遮蓋底色 bg。
 *   2. 把 CAPTIONS_ENABLED 改為 true（或只對已核對的視窗給 enabled，見下）。
 *   3. 逐一核對：繁中字置中、完全蓋住原燒字、未蓋到動態資料。
 */
export const CAPTIONS_ENABLED = false;

/** 在 UISurface 的某個矩形區域疊一層置中的繁中文字，並以 bg 遮住底下的燒字像素。 */
export function drawRegionCaption(surface, spec) {
  const {
    x,
    y,
    width,
    height,
    text,
    bg = null,
    color = "#ffffff",
    size = 12,
    align = "center",
    bold = false,
  } = spec;
  const element = surface.text(text, x, y, width);
  const justify =
    align === "center"
      ? "center"
      : align === "right"
        ? "flex-end"
        : "flex-start";
  element.style.cssText +=
    `height:${height}px;display:flex;align-items:center;justify-content:${justify};` +
    `line-height:${height}px;font:${bold ? "bold " : ""}${size}px Arial,sans-serif;` +
    `color:${color};text-align:${align};white-space:nowrap;overflow:hidden;` +
    `pointer-events:none;${bg ? `background:${bg};` : ""}`;
  return element;
}

/** 以 UIControl 的實際幾何（來自精靈 metadata）疊一層置中的繁中文字；不會蓋到按鈕以外的資料。 */
export function captionButton(control, text, opts = {}) {
  const { body } = control.geometry;
  return drawRegionCaption(control.panel, {
    x: control.options.x + body.left,
    y: control.options.y + body.top,
    width: body.right - body.left,
    height: body.bottom - body.top,
    text,
    color: "#000000",
    ...opts,
  });
}

/**
 * 視窗標題列覆蓋 registry：鍵 = 視窗名（panel.name），值 = 起始座標／底色。
 * 座標／bg 為「起始猜測」，務必進遊戲核對微調；enabled 省略時沿用全域 CAPTIONS_ENABLED，
 * 也可對已核對的單一視窗設 enabled:true 先行啟用。文字走 t.caption.titles[name]。
 */
export const WINDOW_TITLE_CAPTIONS = {
  Stat: { x: 7, y: 6, width: 120, height: 16, bg: "#3b3b4a" },
  Item: { x: 7, y: 6, width: 120, height: 16, bg: "#3b3b4a" },
  Skill: { x: 7, y: 6, width: 120, height: 16, bg: "#3b3b4a" },
  Equip: { x: 7, y: 6, width: 120, height: 16, bg: "#3b3b4a" },
  Shop: { x: 7, y: 6, width: 160, height: 16, bg: "#3b3b4a" },
  Trunk: { x: 7, y: 6, width: 120, height: 16, bg: "#3b3b4a" },
  Quest: { x: 7, y: 6, width: 140, height: 16, bg: "#3b3b4a" },
  UserInfo: { x: 7, y: 6, width: 140, height: 16, bg: "#3b3b4a" },
  MonsterBook: { x: 7, y: 6, width: 160, height: 16, bg: "#3b3b4a" },
  TradingRoom: { x: 7, y: 6, width: 160, height: 16, bg: "#3b3b4a" },
};

function entryEnabled(entry) {
  return entry.enabled ?? CAPTIONS_ENABLED;
}

/** layoutWindow 在畫完 `${name}/backgrnd` 後呼叫：若該視窗已註冊且啟用，疊繁中標題。 */
export function captionWindowTitle(panel) {
  const entry = WINDOW_TITLE_CAPTIONS[panel.name];
  const text = t.caption.titles[panel.name];
  if (!entry || !text || !entryEnabled(entry)) return;
  drawRegionCaption(panel, { ...entry, text });
}

/** GameMenu / ShortCut 彈出選單的單一項目：若啟用，於按鈕上疊繁中字。target 為視窗目標名。 */
export function captionMenuButton(control, target) {
  const text = t.caption.menu[target];
  if (!text || !CAPTIONS_ENABLED) return;
  captionButton(control, text, { bg: "#f1ece0", color: "#000000" });
}
