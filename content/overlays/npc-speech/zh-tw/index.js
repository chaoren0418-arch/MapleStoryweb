/**
 * zh-TW ambient NPC-speech overlay catalogue.
 *
 * Each record is a self-contained authoring row consumed by
 * server/tools/activate-dialogue-overlay.js (which seats the dialogue and
 * ambient-speech overlays in one world release): a stable content identity, a
 * human-readable name, and the closed npc-speech definition validated by
 * content/src/npc-speech-definition.js. The definition's `target.id` selects
 * the original NPC whose extracted English floating-bubble lines the overlay
 * replaces, index for index.
 *
 * Add a new NPC by dropping a `npc-speech-<id>.js` module beside this file and
 * appending it here. Ids are namespaced `npc-speech-<id>` so an NPC can carry
 * both a dialogue overlay (`npc-<id>`) and an ambient-speech overlay without a
 * release-selection collision. Text must be copied verbatim from the Taiwan
 * v113 String.wz Npc.img/<id> speak keys; never invent lines.
 */
import npcSpeech2101 from "./npc-speech-2101.js";

export const NPC_SPEECH_OVERLAYS = [
  {
    id: "npc-speech-2101",
    name: "希娜(浮動對話:楓葉島)",
    definition: npcSpeech2101,
  },
];
