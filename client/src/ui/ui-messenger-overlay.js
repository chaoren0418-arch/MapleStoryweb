/**
 * 即時通 Messenger（UIWindow.img/Messenger）燒字繁中覆蓋（惰性載入）。
 *
 * DOM 文字已由 t.messenger 繁中；殘餘英文燒在三個呈現狀態背景頂部標題帶「MAPLE MESSENGER」與送出鈕
 * BtEnter「ENTER」。台版 v113 同鍵 UIWindow.img/Messenger 與 v83 **完全同尺寸**，故背景整張
 * swapImageArt 乾淨換（標題帶→「楓之谷訊息」），BtEnter 逐狀態 swapButtonArt（→「輸入」）。本模組於
 * 即時通 **首次開啟** 才 fetch+decode，交給 ui-social-controls.js 套用——不進啟動路徑、不膨脹
 * tms-windows.json。NameBar(純名條，無字)與 BtClose/BtMin/BtMax(共用圖示鈕)不覆蓋。
 *
 * 覆蓋表由 client/tools/tms-messenger-export.js 產生，服務於 /generated/tms-messenger.json
 * （client/public/generated/，已 gitignore）。缺檔/缺某鍵/載入失敗時靜默退回英文。
 * 見 docs/ui-text-localization.md。
 */

const OVERLAY_URL = "/generated/tms-messenger.json";

/** Decode an inline PNG data URI into an <img> for GPU texture swap; throws on failure. */
async function decodeImage(dataUri) {
  const image = new Image();
  image.src = dataUri;
  await image.decode();
  return image;
}

/** Decode the swapImageArt table: `{ path: { w,h,png } }` → `{ path: { image,w,h } }`. */
async function decodeImages(table) {
  const out = Object.create(null);
  for (const [path, entry] of Object.entries(table || {})) {
    try {
      out[path] = {
        image: await decodeImage(entry.png),
        w: entry.w,
        h: entry.h,
      };
    } catch {
      // 單張解碼失敗：該背景保留英文，其餘照常。
    }
  }
  return out;
}

/**
 * Decode the swapButtonArt table: `{ path: { state: { w,h,png } } }` →
 * `{ path: { state: { image,w,h } } }`（swapButtonArt 以狀態對位置換，幾何相符才換）。
 */
async function decodeButtons(table) {
  const out = Object.create(null);
  for (const [path, states] of Object.entries(table || {})) {
    const decoded = Object.create(null);
    for (const [state, entry] of Object.entries(states)) {
      try {
        decoded[state] = {
          image: await decodeImage(entry.png),
          w: entry.w,
          h: entry.h,
        };
      } catch {
        // 單一狀態解碼失敗：該狀態保留英文，其餘照常。
      }
    }
    if (Object.keys(decoded).length) out[path] = decoded;
  }
  return out;
}

/**
 * Fetch the繁中 Messenger overlay, or null to fall back to English. Returns `{ images, buttons }`:
 * - images: 資產路徑 → `{ image, w, h }` for UISurface.swapImageArt（Messenger/backgrnd|backgrnd2|backgrnd3）。
 * - buttons: 資產路徑 → `{ <state>: { image, w, h } }` for UISurface.swapButtonArt（Messenger/BtEnter）。
 * Per-entry decode failure is skipped; a missing file or parse failure returns null.
 */
export async function loadMessengerOverlay(signal) {
  try {
    const response = await fetch(OVERLAY_URL, { signal, cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.schemaVersion !== 1) return null;
    const images = await decodeImages(data.images);
    const buttons = await decodeButtons(data.buttons);
    if (!Object.keys(images).length && !Object.keys(buttons).length) {
      return null;
    }
    return { images, buttons };
  } catch {
    return null; // 缺檔 / 網路 / 解析失敗：退回英文即時通，絕不破壞它
  }
}
