/**
 * zh-TW authored-dialogue overlay catalogue.
 *
 * Each record is a self-contained authoring row consumed by
 * server/tools/activate-dialogue-overlay.js: a stable content identity, a
 * human-readable name, and the closed dialogue definition validated by
 * content/src/dialogue-definition.js. The definition's `target.id` selects the
 * original NPC whose compiled English script the overlay replaces.
 *
 * Add a new NPC by dropping a `npc-<id>.js` module beside this file and
 * appending it here. Only pure-text/navigation NPCs are eligible; NPCs whose
 * upstream script warps, grants items, starts quests or opens shops must keep
 * their numeric script (see docs/i18n-npc-dialogue.md).
 */
import robin2003 from "./npc-2003.js";

export const PROJECT_ID = "zh-tw-dialogue";

export const DIALOGUE_OVERLAYS = [
  { id: "npc-2003", name: "羅賓(初心者協助員)", definition: robin2003 },
];
