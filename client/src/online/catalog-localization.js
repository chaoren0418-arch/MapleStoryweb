/**
 * Display-only 繁中 overlay for quest text (medal names and descriptions).
 *
 * The compiled catalog already carries 繁中 item and mob names, localized at
 * extraction time by the committed String.wz overlay. Quest name/description text,
 * however, originates in Quest.wz and is never localized by extraction, so the Title
 * medal detail still shows English. This overlay closes that gap at runtime: it is
 * loaded lazily from a generated JSON and patches only display fields in place.
 *
 * It never touches ids, requirements, rewards, authority or any gameplay value — only
 * record.name and record.info display paragraphs. A missing or malformed overlay file
 * leaves the original (English) strings untouched, and an id absent from the overlay
 * simply keeps its original value. Reversible: delete the file and rebuild nothing.
 */

const OVERLAY_URL = "/generated/tms-quest-strings.json";

/** Fetch the overlay, treating absence as "no localization" rather than an error. */
export async function loadQuestStringOverlay(network, signal) {
  try {
    return await network.json(OVERLAY_URL, signal);
  } catch {
    return null;
  }
}

/** Patch quest record display strings in place. Returns the count of records touched. */
export function applyQuestStrings(catalog, overlay) {
  const quests = overlay?.quests;
  const records = catalog?.quests?.records;
  if (!quests || !records) return 0;
  let applied = 0;
  for (const [id, localized] of Object.entries(quests)) {
    const record = records[id];
    if (record && localizeRecord(record, localized)) applied++;
  }
  return applied;
}

function localizeRecord(record, localized) {
  let touched = false;
  if (typeof localized.name === "string" && localized.name) {
    record.name = localized.name;
    touched = true;
  }
  if (localized.info && record.info) {
    for (const [field, text] of Object.entries(localized.info)) {
      if (typeof text === "string" && text) {
        record.info[field] = text;
        touched = true;
      }
    }
  }
  return touched;
}

/** Load and apply the quest-string overlay onto a validated catalog, in place. */
export async function localizeQuestStrings(catalog, network, signal) {
  const overlay = await loadQuestStringOverlay(network, signal);
  return applyQuestStrings(catalog, overlay);
}
