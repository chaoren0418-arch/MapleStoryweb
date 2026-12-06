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
import rain12101 from "./npc-12101.js";
import paul9000000 from "./npc-9000000.js";
import henesysForest1012116 from "./npc-1012116.js";
import mia9010002 from "./npc-9010002.js";
import wolfSpiritRyko9010021 from "./npc-9010021.js";
import aceOfHearts2041017 from "./npc-2041017.js";
import dalair9000040 from "./npc-9000040.js";
import donationBox9000041 from "./npc-9000041.js";

export const PROJECT_ID = "zh-tw-dialogue";

export const DIALOGUE_OVERLAYS = [
  // Maple Road (楓之島 / 楓葉路)
  { id: "npc-2003", name: "羅賓(初心者協助員)", definition: robin2003 },
  { id: "npc-12101", name: "瑞恩", definition: rain12101 },
  { id: "npc-9000000", name: "珀爾(活動協助員)", definition: paul9000000 },
  // 弓箭手村 (Henesys) area — pure-dialogue residents and event NPCs
  { id: "npc-1012116", name: "弓箭手村草叢", definition: henesysForest1012116 },
  { id: "npc-9010002", name: "羅亞", definition: mia9010002 },
  { id: "npc-9010021", name: "狼魂‧萊克", definition: wolfSpiritRyko9010021 },
  { id: "npc-2041017", name: "飯輪‧鐵男", definition: aceOfHearts2041017 },
  { id: "npc-9000040", name: "達利額", definition: dalair9000040 },
  { id: "npc-9000041", name: "繳納箱", definition: donationBox9000041 },
];
