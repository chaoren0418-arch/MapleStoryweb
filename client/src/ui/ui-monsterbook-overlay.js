/**
 * 怪物圖鑑 MonsterBook（UIWindow.img/MonsterBook）燒字繁中覆蓋（惰性載入）。
 *
 * 圖鑑窗的可見文字燒在 infoPage 欄位標籤、RightTab 明細分頁與 ContextMenu 封面鈕的 Canvas 裡。
 * 台版 v113 同鍵 UIWindow.img/MonsterBook 僅語言不同、幾何僅微差。本模組於圖鑑 **首次開啟** 才
 * fetch + decode 覆蓋表，交給 ui-monster-book.js 以 UISurface.swapImageArt（infoPage 裁切標籤欄、
 * RightTab 置中吸收）＋ swapButtonArt（ContextMenu 逐狀態鈕圖）置換——不進啟動路徑、不膨脹
 * tms-windows.json。
 *
 * 覆蓋表由 client/tools/tms-monsterbook-export.js 產生，服務於 /generated/tms-monsterbook.json
 * （client/public/generated/，已 gitignore，與 catalog/萃取/buildId 完全解耦）。缺檔、缺某鍵或
 * 載入失敗時靜默退回英文。文字層（搜尋/頁碼/分頁標籤/aria）另由 t.monsterBook 處理。
 * 見 docs/ui-text-localization.md。
 */

const OVERLAY_URL = "/generated/tms-monsterbook.json";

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
 * Fetch the繁中 Monster Book overlay, or null to fall back to English. Returns `{ images, buttons }`:
 * - images: 資產路徑 → `{ image, w, h }` for UISurface.swapImageArt（MonsterBook/infoPage 裁切標籤欄、
 *   MonsterBook/RightTab/<tab>/<state>/0 明細分頁）。
 * - buttons: 資產路徑 → `{ <state>: { image, w, h } }` for UISurface.swapButtonArt（ContextMenu 設定/取消封面鈕）。
 * Per-entry decode failure is skipped; a missing file or parse failure returns null.
 */
export async function loadMonsterBookOverlay(signal) {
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
    return null; // 缺檔 / 網路 / 解析失敗：退回英文怪物圖鑑，絕不破壞它
  }
}
