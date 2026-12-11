/**
 * Display-only 繁中 overlay for the Title medal panel (medal names and descriptions).
 *
 * The online Title panel reads medal entries from the server-published presentation
 * (`state.presentation.medals`), whose name/description are baked server-side from
 * Quest.wz QuestInfo text that extraction never localizes — so they arrive in English.
 * That presentation projection is deep-frozen (read-model.js freezeView), so it cannot
 * be mutated: instead the social view-model maps each medal entry to a localized copy,
 * keyed by quest id, from a lazily-loaded overlay. Localization touches only the display
 * name/description — never ids, state, requirements, rewards, criteria or any gameplay
 * value — and leaves the frozen authority projection untouched. A missing overlay file,
 * or an id absent from it, keeps the original (English) string. Reversible; no
 * assetBuildId change.
 *
 * Item and mob display names are already 繁中 in the compiled catalog (localized at
 * extraction time by the String.wz overlay), so only quest-sourced text needs this.
 * Quest name/description come from Quest.wz, which extraction never localizes, so the
 * same overlay also localizes two separate display surfaces by quest id: the frozen
 * server medal presentation (localizeMedalEntries, copy) and the unfrozen client quest
 * catalog records that the Quest window reads (localizeQuestRecords, in-place patch of
 * display text only).
 */

const OVERLAY_URL = "/generated/tms-quest-strings.json";

// The only quest-record fields that are display text. The Quest window shows
// record.name in its list and record.info[partition] (0/1/2) as the detail
// narrative; the medal detail also uses info.summary. Every other info key
// (parent, area, order, medalCategory, viewMedalItem, …) is gameplay/structure
// metadata and is never touched.
const QUEST_INFO_FIELDS = ["0", "1", "2", "summary"];
const CJK = /[㐀-鿿豈-﫿]/;

function hasCjk(text) {
  return typeof text === "string" && CJK.test(text);
}

/** Fetch the overlay, treating absence as "no localization" rather than an error.
 * Uses a plain fetch (like the other generated UI overlays), not network.json —
 * network.json expects a resource descriptor, not a URL string. */
export async function loadQuestStringOverlay(signal) {
  try {
    const response = await fetch(OVERLAY_URL, { signal, cache: "no-store" });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

/** Localized description for a medal's current state, mirroring the server's
 * `info[state] ?? summary` precedence; null when the overlay carries neither. */
function localizedDescription(localized, state) {
  const info = localized.info;
  if (!info) return null;
  const staged = info[String(state)];
  if (typeof staged === "string" && staged) return staged;
  if (typeof info.summary === "string" && info.summary) return info.summary;
  return null;
}

/** Return medal entries with display name/description localized from the overlay.
 * Produces copies — the server presentation projection is frozen, so entries are never
 * mutated. An entry with no overlay match (or no change) is returned by reference. */
export function localizeMedalEntries(medals, overlay) {
  const quests = overlay?.quests;
  if (!Array.isArray(medals) || !quests) return medals;
  return medals.map((entry) => localizeMedalEntry(entry, quests));
}

/** Patch the Quest window's client catalog records in place with 繁中 display text
 * from the overlay, keyed by quest id. Unlike the frozen medal presentation, these
 * records are the unfrozen client catalog, so they are mutated directly. Only the
 * display name and the display info paragraphs are touched — a quest with no overlay
 * match, an absent/English overlay name, or a missing info field keeps its original
 * (English) value, and no gameplay/structure field is ever changed. Returns the
 * number of records whose name was localized (for coverage logging/tests). */
/** Overwrite only the display info paragraphs the overlay carries, in place. */
function patchQuestInfo(recordInfo, overlayInfo) {
  if (!overlayInfo || !recordInfo || typeof recordInfo !== "object") return;
  for (const field of QUEST_INFO_FIELDS) {
    const text = overlayInfo[field];
    if (typeof text === "string" && text) recordInfo[field] = text;
  }
}

export function localizeQuestRecords(records, overlay) {
  const quests = overlay?.quests;
  if (!records || !quests) return 0;
  let localizedNames = 0;
  for (const [id, record] of Object.entries(records)) {
    const localized = quests[id];
    if (!localized || !record) continue;
    if (hasCjk(localized.name)) {
      record.name = localized.name;
      localizedNames++;
    }
    patchQuestInfo(record.info, localized.info);
  }
  return localizedNames;
}

function localizeMedalEntry(entry, quests) {
  const localized = quests[entry?.questId ?? entry?.id];
  if (!localized) return entry;
  const name =
    typeof localized.name === "string" && localized.name
      ? localized.name
      : entry.name;
  const description =
    localizedDescription(localized, entry.state) ?? entry.description;
  if (name === entry.name && description === entry.description) return entry;
  return { ...entry, name, description };
}
