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

/** Decode an inline PNG data URI into an <img> for GPU texture swap; throws on failure. */
async function decodeImage(dataUri) {
  const image = new Image();
  image.src = dataUri;
  await image.decode();
  return image;
}

/**
 * 解碼選角資訊卷軸 charInfo 的台版繁中圖（已裁成 v83 尺寸），供 UISurface.swapImageArt
 * 像素對位換整張。單張缺/解碼失敗 → 回 null，該卷軸退回英文。
 */
async function decodeCharInfo(images) {
  const entry = images?.charInfo;
  if (!entry) return null;
  try {
    return { image: await decodeImage(entry.png), w: entry.w, h: entry.h };
  } catch {
    return null;
  }
}

/** 解碼一張 {w,h,png} 覆蓋圖為 {image,w,h}；缺/失敗回 null（該圖退回英文）。 */
async function decodeEntry(entry) {
  if (!entry?.png) return null;
  try {
    return { image: await decodeImage(entry.png), w: entry.w, h: entry.h };
  } catch {
    return null;
  }
}

/**
 * 解碼創建角色畫面的燒字標籤覆蓋（charName/charSet/avatarSel）。皆已於匯出端合成成
 * v83 原尺寸 → runtime swapImageArt 零位移換整張。鍵 rows 以 v83 行索引（台版缺的行不含）。
 * 任一張缺/解碼失敗僅該元素退回英文，不影響其餘。
 */
async function decodeCreate(images) {
  if (!images) return null;
  const rowEntries = images.avatarRows ?? {};
  const rows = Object.create(null);
  for (const key of Object.keys(rowEntries)) {
    const decoded = await decodeEntry(rowEntries[key]);
    if (decoded) rows[key] = decoded;
  }
  const charName = await decodeEntry(images.charName);
  const charSet = await decodeEntry(images.charSet);
  if (!charName && !charSet && !Object.keys(rows).length) return null;
  return { charName, charSet, rows };
}

/**
 * Fetch the繁中 login overlay, or null to fall back to English. Returns
 * `{ buttons, charInfo, create }`: buttons keyed by WZ path (DOM <img> src), charInfo the
 * decoded選角卷軸 image for GPU swap, create the創建畫面標籤覆蓋 (each null when absent).
 */
export async function loadLoginTmsOverlay(signal) {
  try {
    const response = await fetch(OVERLAY_URL, { signal, cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.schemaVersion !== 2 || !data.buttons) return null;
    return {
      buttons: data.buttons,
      charInfo: await decodeCharInfo(data.images),
      create: await decodeCreate(data.images),
    };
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
