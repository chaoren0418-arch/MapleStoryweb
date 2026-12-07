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
 * Decode the per-map MapLink 高亮貼圖 table (hover-highlight bitmaps with 繁中 地名
 * 燒在圖裡). Shape in → out: `{ <map>: { <target>: { w,h,ox,oy,png } } }` →
 * `{ <map>: { <target>: { image, w, h, ox, oy } } }`. `ox/oy` 是台版 linkImg origin
 * （客戶端以 v83 origin 差定位、非置中）。單張解碼失敗略過該筆，缺鍵回 null。
 */
async function decodeLinkImages(table) {
  if (!table) return null;
  const out = Object.create(null);
  for (const [map, links] of Object.entries(table)) {
    const decoded = Object.create(null);
    for (const [target, entry] of Object.entries(links)) {
      try {
        decoded[target] = {
          image: await decodeImage(entry.png),
          w: entry.w,
          h: entry.h,
          ox: entry.ox,
          oy: entry.oy,
        };
      } catch {
        // 單張解碼失敗：該連結保留英文高亮圖，其餘照常。
      }
    }
    if (Object.keys(decoded).length) out[map] = decoded;
  }
  return Object.keys(out).length ? out : null;
}

/**
 * Fetch the繁中 world-map overlay, or null to fall back to English. Returns
 * `{ maps, spots, links, linkImages }`:
 * - maps: world-map name → `{ image, w, h }` BaseImg for UISurface.swapImageArt.
 * - spots: world-map name → `{ <firstMapNo>: { title, desc } }` 繁中 spot text.
 * - links: world-map name → `{ <targetMap>: toolTip }` 繁中 navigation labels.
 * - linkImages: world-map name → `{ <targetMap>: { image, w, h, ox, oy } }` 繁中
 *   MapLink 高亮貼圖，含 origin（客戶端以 origin 差定位換圖、不動命中用的 v83 mask）。
 * Per-map decode failure is skipped; a missing file or parse failure returns null.
 */
export async function loadWorldMapOverlay(signal) {
  try {
    const response = await fetch(OVERLAY_URL, { signal, cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.schemaVersion !== 3 || !data.maps) return null;
    const maps = Object.create(null);
    for (const [name, entry] of Object.entries(data.maps)) {
      try {
        maps[name] = {
          image: await decodeImage(entry.png),
          w: entry.w,
          h: entry.h,
        };
      } catch {
        // 單張解碼失敗：該地圖保留英文 BaseImg，其餘照常。
      }
    }
    if (!Object.keys(maps).length) return null;
    return {
      maps,
      spots: data.spots ?? null,
      links: data.links ?? null,
      linkImages: await decodeLinkImages(data.linkImages),
    };
  } catch {
    return null; // 缺檔 / 網路 / 解析失敗：退回英文世界地圖，絕不破壞它
  }
}
