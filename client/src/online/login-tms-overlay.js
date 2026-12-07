/**
 * 階段 0 試點（DOM UI 層 + i18n，方案 B：runtime DOM 影像覆蓋）。
 *
 * 登入畫面的每個按鈕本來就是帶繁中文字的 DOM 元素（login.js），login-backdrop.js
 * 的 skin()/skinPage() 只是把英文 WZ 圖「光柵」疊上去遮住文字。本模組改成：若存在
 * 台版 v113 的繁中按鈕圖覆蓋表，就以 DOM <img> 疊上去取代那張英文圖。
 *
 * 因為每個按鈕各自擁有一個自適應其精靈尺寸的 DOM 盒（我們直接把盒設為繁中圖尺寸），
 * 換上不同尺寸的繁中圖只是自然排版，**不受 v83↔v113 幾何閘門限制**。
 *
 * 覆蓋表由 client/tools/tms-login-export.js 產生，服務於 /generated/tms-login.json
 * （client/public/generated/，已 gitignore，與 catalog/萃取/buildId 完全解耦）。
 * 缺檔、缺某鈕或載入失敗時靜默退回英文 WZ 皮膚。見 docs/dom-ui-feasibility.md。
 */

const OVERLAY_URL = "/generated/tms-login.json";

/** Fetch the繁中 login-button overlay table, or null to fall back to English. */
export async function loadLoginTmsOverlay(signal) {
  try {
    const response = await fetch(OVERLAY_URL, { signal, cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.schemaVersion !== 1 || !data.buttons) return null;
    return data.buttons;
  } catch {
    return null; // 缺檔 / 網路 / 解析失敗：退回英文，絕不破壞登入
  }
}

/**
 * Build the繁中 <img> states inside a skinned login button and size the button to
 * the normal state. Returns { wrap, images } so the caller paints and disposes it.
 * States align on the normal anchor (origin), degrading to (0,0) when origins match.
 */
export function applyLoginTmsSkin(button, entry) {
  // Idempotent: a re-entered login re-skins the same persistent button.
  button.querySelector(":scope > .online-login-tms")?.remove();
  const normal = entry.states.normal;
  const wrap = document.createElement("span");
  wrap.className = "online-login-tms";
  wrap.setAttribute("aria-hidden", "true");
  button.classList.add("online-login-skinned");
  button.style.width = `${normal.w}px`;
  button.style.height = `${normal.h}px`;
  button.title = button.getAttribute("aria-label") ?? button.textContent ?? "";
  const images = Object.create(null);
  for (const [name, state] of Object.entries(entry.states)) {
    const image = document.createElement("img");
    image.src = state.png;
    image.alt = "";
    image.draggable = false;
    image.className = "online-login-tms-state";
    image.style.left = `${normal.ox - state.ox}px`;
    image.style.top = `${normal.oy - state.oy}px`;
    image.style.width = `${state.w}px`;
    image.style.height = `${state.h}px`;
    image.hidden = name !== "normal";
    wrap.append(image);
    images[name] = image;
  }
  button.append(wrap);
  return { wrap, images };
}
