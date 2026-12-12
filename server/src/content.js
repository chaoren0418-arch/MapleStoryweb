import { openOriginalContent } from "@openms/content/original";
import { prepareOnlineQuests } from "./quest-lifecycle.js";
import { localizeOnlineQuestSay } from "./quest-say-localization.js";

/** Load once before listening. No input extraction or browser/offline-release rebuild. */
export async function loadContent(options = {}) {
  const content = await openOriginalContent(options);
  await prepareOnlineQuests(content);
  // Display-only 繁中 overlay for quest dialogue (Say) text on the authoritative online
  // projection. Runtime overlay: no extraction, buildId/catalog bytes unchanged, and
  // the hash-verified original catalog is left untouched (patches deep copies). A
  // missing overlay keeps English.
  localizeOnlineQuestSay(content);
  await content.map(content.catalog.defaultMap);
  return content;
}
