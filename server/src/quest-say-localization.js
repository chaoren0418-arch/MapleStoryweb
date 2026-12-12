import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Display-only 繁中 overlay for quest *dialogue* (Say) text, applied to the server's
 * executable online quest projection (content.onlineQuests, built by
 * prepareOnlineQuests). Quest Say text is server-authoritative: the dialogue driver
 * reads onlineQuestCatalog(content).records[id].stages[stage].say and sends view.text
 * to the client (interaction-quest-dialogue.js), so — unlike the client-only quest
 * name/description overlay (catalog-localization.js) — the Say localization must
 * happen here, on the authority side.
 *
 * It patches only page display text, keyed by quest id + stage + bucket (pages / yes /
 * no / stop branch) + page index, and only when the overlay carries a 繁中 string that
 * aligns with a Say page the projection already renders. It never touches a quest's
 * check/act authority, requirements, rewards, choice (#L) transitions, npc/ask control
 * or any structure, never adds or removes a page, and leaves the hash-verified original
 * catalog untouched (each localized record is a deep copy that replaces its entry in
 * the online projection's own records map; content.catalog.quests is never mutated).
 * A missing overlay file, an unknown id, a stage/bucket/index the overlay omits, or a
 * non-繁中 value all keep the original (English) string. The asset buildId, catalog
 * bytes and sha are unchanged — this is a runtime projection overlay, not extraction.
 *
 * Source: Taiwan v113 Quest.wz Say.img, harvested verbatim by client/tools/tms-quest-say.js.
 */

const OVERLAY_FILE = "tms-quest-say.json";
const MAX_OVERLAY_BYTES = 32 * 1024 * 1024;
const CJK = /[㐀-鿿豈-﫿]/;

function hasCjk(text) {
  return typeof text === "string" && CJK.test(text);
}

/** Load the overlay from the content root. Absence is "no localization" (silent),
 * matching the client overlay convention; a present-but-unreadable file is logged and
 * skipped rather than crashing the authoritative world. */
function loadOverlay(root) {
  const path = resolve(root, OVERLAY_FILE);
  if (!existsSync(path)) return null;
  try {
    const bytes = readFileSync(path);
    if (bytes.byteLength > MAX_OVERLAY_BYTES) {
      throw new Error("quest-say overlay exceeds byte budget");
    }
    const parsed = JSON.parse(bytes.toString("utf8"));
    return parsed?.quests && typeof parsed.quests === "object" ? parsed : null;
  } catch (error) {
    console.warn(`[quest-say] ignoring overlay at ${path}: ${error.message}`);
    return null;
  }
}

/** Overwrite the 繁中 text of every page list entry whose index the overlay carries;
 * entries the overlay omits, and non-繁中 overlay values, keep their original text.
 * Returns how many pages were localized. */
function patchBucket(pages, overlayBucket) {
  if (!Array.isArray(pages) || !overlayBucket) return 0;
  let localized = 0;
  for (const page of pages) {
    const text = overlayBucket[String(page.index)];
    if (hasCjk(text)) {
      page.text = text;
      localized++;
    }
  }
  return localized;
}

/** Patch one deep-copied record's Say pages from the overlay's per-quest table. */
function patchRecordSay(record, questOverlay) {
  const stages = questOverlay?.stages;
  if (!stages || !Array.isArray(record?.stages)) return 0;
  let localized = 0;
  record.stages.forEach((stage, stageIndex) => {
    const overlayStage = stages[String(stageIndex)];
    const say = stage?.say;
    if (!overlayStage || !say) return;
    localized += patchBucket(say.pages, overlayStage.pages);
    localized += patchBucket(say.yes, overlayStage.yes);
    localized += patchBucket(say.no, overlayStage.no);
    for (const [branch, pages] of Object.entries(say.stop ?? {})) {
      localized += patchBucket(pages, overlayStage.stop?.[branch]);
    }
  });
  return localized;
}

/**
 * Apply a parsed quest-say overlay to an online projection's `records` map in place
 * (disk-free; the unit of behaviour the tests exercise). Each localized record is
 * replaced by a deep copy so the hash-verified original catalog record — shared by
 * reference from content.catalog.quests.records — is never mutated. Returns {quests,
 * pages} localized counts.
 */
export function applyQuestSayOverlay(records, overlay) {
  if (!records || !overlay?.quests || typeof overlay.quests !== "object") {
    return { quests: 0, pages: 0 };
  }
  let quests = 0;
  let pages = 0;
  for (const [id, questOverlay] of Object.entries(overlay.quests)) {
    const record = records[id];
    if (!record) continue;
    const localized = structuredClone(record);
    const count = patchRecordSay(localized, questOverlay);
    if (count > 0) {
      records[id] = localized;
      quests++;
      pages += count;
    }
  }
  return { quests, pages };
}

/**
 * Apply the quest-say overlay to content.onlineQuests in place. Must run after
 * prepareOnlineQuests. Returns {quests, pages} localized counts for startup logging.
 */
export function localizeOnlineQuestSay(content) {
  const records = content?.onlineQuests?.records;
  if (!records) return { quests: 0, pages: 0 };
  const overlay = loadOverlay(content.root);
  if (!overlay) return { quests: 0, pages: 0 };
  return applyQuestSayOverlay(records, overlay);
}
