/**
 * 好友/使用者清單 UserList（UIWindow.img/UserList）燒字繁中覆蓋（惰性載入）。
 *
 * DOM 文字已由 t.friends/t.social 繁中；殘餘英文燒在分頁標籤、組隊/黑名單標頭與 backgrnd 頂部
 * 標題/標頭。台版 v113 同鍵 UIWindow.img/UserList：Tab 與標頭僅語言不同、幾何同或微差（swapImageArt
 * 置中吸收）；backgrnd 為改版（較高），只裁頂部標題/標頭帶、runtime 以 rasterImage 疊在 v83
 * backgrnd 之上覆蓋英文（頂部結構相同→無縫）。本模組於清單 **首次開啟** 才 fetch+decode，交給
 * ui-social-controls.js 套用——不進啟動路徑、不膨脹 tms-windows.json。
 *
 * 覆蓋表由 client/tools/tms-userlist-export.js 產生，服務於 /generated/tms-userlist.json
 * （client/public/generated/，已 gitignore）。缺檔/缺某鍵/載入失敗時靜默退回英文。
 * 見 docs/ui-text-localization.md。
 */

const OVERLAY_URL = "/generated/tms-userlist.json";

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

/** Decode the overlay bands: `{ path: [{ x,y,w,h,png }] }` → `{ path: [{ image,x,y }] }`. */
async function decodeBands(table) {
  const out = Object.create(null);
  for (const [path, list] of Object.entries(table || {})) {
    const decoded = [];
    for (const band of list) {
      try {
        decoded.push({
          image: await decodeImage(band.png),
          x: band.x,
          y: band.y,
        });
      } catch {
        // 單條疊圖帶解碼失敗：該帶保留英文，其餘照常。
      }
    }
    if (decoded.length) out[path] = decoded;
  }
  return out;
}

/**
 * Fetch the繁中 UserList overlay, or null to fall back to English. Returns `{ images, buttons, bands }`:
 * - images: 資產路徑 → `{ image, w, h }` for UISurface.swapImageArt（Tab/enabled|disabled/0..4、
 *   Party/party0|4|5、BlackList/blacklist0）。
 * - buttons: 資產路徑 → `{ <state>: { image, w, h } }` for UISurface.swapButtonArt（好友/組隊/黑名單操作鈕）。
 * - bands: backgrnd 路徑 → `[{ image, x, y }]` for UISurface.rasterImage（頂部標題帶、好友管理標頭帶）。
 * Per-entry decode failure is skipped; a missing file or parse failure returns null.
 */
export async function loadUserListOverlay(signal) {
  try {
    const response = await fetch(OVERLAY_URL, { signal, cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.schemaVersion !== 1) return null;
    const images = await decodeImages(data.images);
    const buttons = await decodeButtons(data.buttons);
    const bands = await decodeBands(data.bands);
    if (
      !Object.keys(images).length &&
      !Object.keys(buttons).length &&
      !Object.keys(bands).length
    ) {
      return null;
    }
    return { images, buttons, bands };
  } catch {
    return null; // 缺檔 / 網路 / 解析失敗：退回英文使用者清單，絕不破壞它
  }
}
