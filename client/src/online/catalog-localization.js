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
const NPC_NAME_OVERLAY_URL = "/generated/tms-npc-names.json";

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

/** Fetch the NPC-nameplate overlay (id→{name,func}), absence meaning "no
 * localization". Same plain-fetch convention as loadQuestStringOverlay. */
export async function loadNpcNameOverlay(signal) {
  try {
    const response = await fetch(NPC_NAME_OVERLAY_URL, {
      signal,
      cache: "no-store",
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

/** Patch a validated scene manifest's NPC nameplate text (life template `name` /
 * `function`) in place from the overlay, keyed by numeric originalId. Only the two
 * display strings are touched, and only when the overlay carries a 繁中 value — a
 * template with no overlay match, or a field the overlay omits, keeps its original
 * (English) string, and no gameplay/structure field (id, kind, actions, speech,
 * placements) is ever changed. The manifest validator returns the parsed object
 * unfrozen, so templates are mutated directly. Returns {names, funcs} localized
 * counts (for coverage logging/tests). */
export function localizeLifeTemplates(manifest, overlay) {
  const npc = overlay?.npc;
  const templates = manifest?.life?.templates;
  if (!npc || !templates) return { names: 0, funcs: 0 };
  let names = 0;
  let funcs = 0;
  for (const template of Object.values(templates)) {
    if (template?.kind !== "npc") continue;
    const localized = npc[String(Number(template.originalId))];
    if (!localized) continue;
    if (hasCjk(localized.name)) {
      template.name = localized.name;
      names++;
    }
    if (hasCjk(localized.func)) {
      template.function = localized.func;
      funcs++;
    }
  }
  return { names, funcs };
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

/** Group quest records into chains keyed by area + current (English) parent. Records
 * without a parent (standalone quests) are omitted. */
function groupQuestChains(records) {
  const groups = new Map();
  for (const [id, record] of Object.entries(records)) {
    const parent = record?.info?.parent;
    if (typeof parent !== "string" || !parent) continue;
    const key = `${String(record.info.area ?? "")}\u0000${parent}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ id, record });
  }
  return groups;
}

/** How many of a chain's members have a 繁中 overlay parent, and the distinct values. */
function chainTranslations(members, quests) {
  const targets = new Set();
  let have = 0;
  for (const { id } of members) {
    const translated = quests[id]?.parent;
    if (hasCjk(translated)) {
      have++;
      targets.add(translated);
    }
  }
  return { have, targets };
}

/** Localize the Quest window's chain-group headers (record.info.parent) in place,
 * all-or-nothing per chain so a chain never splits into a 繁中 group and an English
 * group. Records are grouped by their current (English) parent within an area; a group
 * is localized only when every member has a 繁中 overlay parent and they all agree on
 * one value. A chain with no overlay parent keeps English silently; a chain with only
 * partial or conflicting 繁中 is left English and counted inconsistent. Returns
 * {localized, inconsistent} chain counts (for coverage logging/tests). */
export function localizeQuestChainHeaders(records, overlay) {
  const quests = overlay?.quests;
  if (!records || !quests) return { localized: 0, inconsistent: 0 };
  let localized = 0;
  let inconsistent = 0;
  for (const members of groupQuestChains(records).values()) {
    const { have, targets } = chainTranslations(members, quests);
    if (have === members.length && targets.size === 1) {
      const [translated] = targets;
      for (const { record } of members) record.info.parent = translated;
      localized++;
    } else if (have > 0) {
      inconsistent++;
    }
  }
  return { localized, inconsistent };
}

/** Localize the Quest window's area headers (catalog.quests.categories.labels[area])
 * in place from the overlay's category map, keyed by category id. Only 繁中 labels
 * replace an existing English label; a missing or "empty" placeholder label keeps the
 * English header. Returns the count of localized area labels. */
export function localizeQuestCategories(categories, overlay) {
  const labels = categories?.labels;
  const source = overlay?.categories;
  if (!labels || !source) return 0;
  let localized = 0;
  for (const [id, label] of Object.entries(source)) {
    if (hasCjk(label) && typeof labels[id] === "string") {
      labels[id] = label;
      localized++;
    }
  }
  return localized;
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
