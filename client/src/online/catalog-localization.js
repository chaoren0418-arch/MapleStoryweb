/**
 * Display-only 繁中 overlay for the Title medal panel (medal names and descriptions).
 *
 * The online Title panel reads medal entries from the server-published presentation
 * (`state.presentation.medals`), whose name/description are baked server-side from
 * Quest.wz QuestInfo text that extraction never localizes — so they arrive in English.
 * This module patches those display fields in place on the client after each
 * presentation update, keyed by quest id, from a lazily-loaded overlay. It never
 * touches ids, state, requirements, rewards, criteria or any gameplay value, and it
 * leaves the server authority untouched. A missing overlay file, or an id absent from
 * it, simply keeps the original (English) string. Reversible; no assetBuildId change.
 *
 * Item and mob display names are already 繁中 in the compiled catalog (localized at
 * extraction time by the String.wz overlay), so only quest-sourced text needs this.
 */

const OVERLAY_URL = "/generated/tms-quest-strings.json";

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

/** Patch server-published medal entries' display name/description in place.
 * @returns {number} entries touched */
export function localizeMedals(medals, overlay) {
  const quests = overlay?.quests;
  if (!Array.isArray(medals) || !quests) return 0;
  let applied = 0;
  for (const entry of medals) {
    const localized = quests[entry?.questId ?? entry?.id];
    if (localized && localizeMedalEntry(entry, localized)) applied++;
  }
  return applied;
}

function localizeMedalEntry(entry, localized) {
  let touched = false;
  if (typeof localized.name === "string" && localized.name) {
    entry.name = localized.name;
    touched = true;
  }
  const description = localizedDescription(localized, entry.state);
  if (description) {
    entry.description = description;
    touched = true;
  }
  return touched;
}
