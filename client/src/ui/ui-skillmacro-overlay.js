/**
 * 技能巨集 SkillMacro（UIWindow.img/SkillMacro）燒字繁中覆蓋（惰性載入）。
 *
 * DOM 文字已由 t.skillMacro 繁中；殘餘英文燒在 backgrnd 頂部標題帶「MACRO INVENTORY」與 macroname
 * 說明圖「CREATE MY OWN SKILL NAME / SHOUT SKILL NAME」。台版 v113 同鍵 UIWindow.img/SkillMacro 與
 * v83 完全同尺寸→兩張整張 swapImageArt 乾淨換（→「技能組合欄」/「設定技能組合」「技能組合名稱呼叫」）。
 * 本模組於巨集視窗 **首次開啟** 才 fetch+decode，交給 ui-skill-macros.js 就地置換該兩個 sprite——
 * 不進啟動路徑、不膨脹 tms-windows.json。
 *
 * 覆蓋表由 client/tools/tms-skillmacro-export.js 產生，服務於 /generated/tms-skillmacro.json
 * （client/public/generated/，已 gitignore）。缺檔/缺某鍵/載入失敗時靜默退回英文。
 * 見 docs/ui-text-localization.md。
 */

const OVERLAY_URL = "/generated/tms-skillmacro.json";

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
      // 單張解碼失敗：該背景/說明圖保留英文，其餘照常。
    }
  }
  return out;
}

/**
 * Fetch the繁中 SkillMacro overlay, or null to fall back to English. Returns `{ images }`:
 * - images: 資產路徑 → `{ image, w, h }` for UISurface.swapImageArt（SkillMacro/backgrnd、SkillMacro/macroname）。
 * Per-entry decode failure is skipped; a missing file or parse failure returns null.
 */
export async function loadSkillMacroOverlay(signal) {
  try {
    const response = await fetch(OVERLAY_URL, { signal, cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.schemaVersion !== 1) return null;
    const images = await decodeImages(data.images);
    if (!Object.keys(images).length) return null;
    return { images };
  } catch {
    return null; // 缺檔 / 網路 / 解析失敗：退回英文技能巨集視窗，絕不破壞它
  }
}
