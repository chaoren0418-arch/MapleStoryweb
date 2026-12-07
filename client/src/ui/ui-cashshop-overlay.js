/**
 * 現金商城 / 購物商場 CashShop（CashShop.img）燒字繁中覆蓋（惰性載入）。
 *
 * 分頁式現金商城的視窗 chrome、分類分頁、商品列框、空狀態圖與各操作鈕的文字燒在 UI.wz 的
 * CashShop.img Canvas 裡。台版 v113 的同鍵 CashShop.img 大多與 GMS v83 幾何一致，僅語言不同。
 * 本模組於現金商城 **首次開啟** 才 fetch + decode 覆蓋表，交給 ui-cash-shop.js 以
 * UISurface.swapImageArt（整張貼圖）＋ swapButtonArt（逐狀態鈕圖，嚴格幾何閘門）置換——不進
 * 啟動路徑、不膨脹 tms-windows.json。
 *
 * 覆蓋表由 client/tools/tms-cashshop-export.js 產生，服務於 /generated/tms-cashshop.json
 * （client/public/generated/，已 gitignore，與 catalog/萃取/buildId 完全解耦）。缺檔、缺某鍵
 * 或載入失敗時靜默退回英文。文字層（價格/數量/對話框/aria）另由 t.cashShop 處理。
 * 見 docs/ui-text-localization.md。
 */

const OVERLAY_URL = "/generated/tms-cashshop.json";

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
      // 單張解碼失敗：該貼圖保留英文，其餘照常。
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
 * Fetch the繁中 CashShop overlay, or null to fall back to English. Returns `{ images, buttons }`:
 * - images: CashShop path → `{ image, w, h }` for UISurface.swapImageArt（Base/backgrnd*、CSTab/Tab/N、CSList/Base…）。
 * - buttons: CashShop path → `{ <state>: { image, w, h } }` for UISurface.swapButtonArt（購買/贈送/儲值/…）。
 * Per-entry decode failure is skipped; a missing file or parse failure returns null.
 */
export async function loadCashShopOverlay(signal) {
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
    return null; // 缺檔 / 網路 / 解析失敗：退回英文現金商城，絕不破壞它
  }
}
