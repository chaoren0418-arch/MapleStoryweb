/**
 * 世界地圖燒字繁中覆蓋（惰性載入）。
 *
 * 各世界地圖的地名燒在 Map.wz 的 `WorldMap/<name>.img/BaseImg/0` 大圖裡。台版 v113 的同鍵
 * BaseImg 與 GMS v83 地理佈局完全相同（已逐張比對），僅地名語言不同。本模組於世界地圖
 * **首次開啟**才 fetch + decode 覆蓋表（~6 MiB），交給 ui-worldmap.js 以 UISurface.swapImageArt
 * 把 BaseImg 精靈的 GPU 貼圖換成台版繁中整張——不進啟動路徑、不膨脹 tms-windows.json。
 *
 * 覆蓋表由 client/tools/tms-worldmap-export.js 產生，服務於 /generated/tms-worldmap.json
 * （client/public/generated/，已 gitignore，與 catalog/萃取/buildId 完全解耦）。缺檔、缺某鍵
 * 或載入失敗時靜默退回英文 BaseImg。見 docs/ui-text-localization.md。
 */

const OVERLAY_URL = "/generated/tms-worldmap.json";

/** Decode an inline PNG data URI into an <img> for GPU texture swap; throws on failure. */
async function decodeImage(dataUri) {
  const image = new Image();
  image.src = dataUri;
  await image.decode();
  return image;
}

/**
 * Fetch the繁中 world-map overlay, or null to fall back to English. Returns a map keyed by
 * world-map name (`WorldMap`, `WorldMap010`, …) → `{ image, w, h }` for UISurface.swapImageArt.
 * Per-map decode failure is skipped; a missing file or parse failure returns null.
 */
export async function loadWorldMapOverlay(signal) {
  try {
    const response = await fetch(OVERLAY_URL, { signal, cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.schemaVersion !== 1 || !data.maps) return null;
    const out = Object.create(null);
    for (const [name, entry] of Object.entries(data.maps)) {
      try {
        out[name] = {
          image: await decodeImage(entry.png),
          w: entry.w,
          h: entry.h,
        };
      } catch {
        // 單張解碼失敗：該地圖保留英文 BaseImg，其餘照常。
      }
    }
    return Object.keys(out).length ? out : null;
  } catch {
    return null; // 缺檔 / 網路 / 解析失敗：退回英文 BaseImg，絕不破壞世界地圖
  }
}
