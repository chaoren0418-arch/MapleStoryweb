/**
 * 拍賣場 MTS（ITC.img）燒字繁中覆蓋（惰性載入）。
 *
 * 拍賣場視窗的分頁/區塊標/分類/欄位標頭/操作鈕文字燒在 UI.wz 的 ITC.img Canvas 裡。台版 v113 的
 * 同鍵 ITC.img 與 GMS v83 **結構與幾何完全相同**，僅語言不同。本模組於拍賣場 **首次開啟** 才
 * fetch + decode 覆蓋表（~0.35 MiB），交給 ui-market.js 以 UISurface.swapImageArt（整張貼圖）＋
 * swapButtonArt（逐狀態鈕圖）置換——不進啟動路徑、不膨脹 tms-windows.json。
 *
 * 覆蓋表由 client/tools/tms-market-export.js 產生，服務於 /generated/tms-market.json
 * （client/public/generated/，已 gitignore，與 catalog/萃取/buildId 完全解耦）。缺檔、缺某鍵
 * 或載入失敗時靜默退回英文。文字層（狀態列/使用方法/對話/表單）另由 t.market 處理。
 * 見 docs/ui-text-localization.md。
 */

const OVERLAY_URL = "/generated/tms-market.json";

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
 * Fetch the繁中 MTS overlay, or null to fall back to English. Returns `{ images, buttons }`:
 * - images: ITC path → `{ image, w, h }` for UISurface.swapImageArt（Base/backgrnd、Tab/N、Sell/Tab/N）。
 * - buttons: ITC path → `{ <state>: { image, w, h } }` for UISurface.swapButtonArt（購買/出價/…）。
 * Per-entry decode failure is skipped; a missing file or parse failure returns null.
 */
export async function loadMarketOverlay(signal) {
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
    return null; // 缺檔 / 網路 / 解析失敗：退回英文拍賣場，絕不破壞它
  }
}
