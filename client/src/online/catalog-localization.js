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

/** Return medal entries with display name/description localized from the overlay.
 * Produces copies — the server presentation projection is frozen, so entries are never
 * mutated. An entry with no overlay match (or no change) is returned by reference. */
export function localizeMedalEntries(medals, overlay) {
  const quests = overlay?.quests;
  if (!Array.isArray(medals) || !quests) return medals;
  return medals.map((entry) => localizeMedalEntry(entry, quests));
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
