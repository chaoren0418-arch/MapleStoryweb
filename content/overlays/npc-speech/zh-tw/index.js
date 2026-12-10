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
// batch — 楓之谷島/菇菇村訓練營 ambient speech (client/tools/npc-speech-overlays.js)
import npcSpeech2000 from "./npc-speech-2000.js";
import npcSpeech2001 from "./npc-speech-2001.js";
import npcSpeech2002 from "./npc-speech-2002.js";
import npcSpeech2003 from "./npc-speech-2003.js";
import npcSpeech2004 from "./npc-speech-2004.js";
import npcSpeech2005 from "./npc-speech-2005.js";
import npcSpeech2100 from "./npc-speech-2100.js";
import npcSpeech2102 from "./npc-speech-2102.js";
import npcSpeech9101001 from "./npc-speech-9101001.js";
import npcSpeech9101002 from "./npc-speech-9101002.js";
import npcSpeech9101003 from "./npc-speech-9101003.js";

export const NPC_SPEECH_OVERLAYS = [
  {
    id: "npc-speech-2101",
    name: "希娜(浮動對話:楓葉島)",
    definition: npcSpeech2101,
  },
  // batch — 楓之谷島/菇菇村訓練營 (台版 v113 String.wz speak 鍵 verbatim)
  { id: "npc-speech-2000", name: "羅傑(浮動對話)", definition: npcSpeech2000 },
  { id: "npc-speech-2001", name: "桑(浮動對話)", definition: npcSpeech2001 },
  { id: "npc-speech-2002", name: "彼特(浮動對話)", definition: npcSpeech2002 },
  { id: "npc-speech-2003", name: "羅賓(浮動對話)", definition: npcSpeech2003 },
  { id: "npc-speech-2004", name: "扥德(浮動對話)", definition: npcSpeech2004 },
  { id: "npc-speech-2005", name: "桑姆(浮動對話)", definition: npcSpeech2005 },
  { id: "npc-speech-2100", name: "莎麗(浮動對話)", definition: npcSpeech2100 },
  { id: "npc-speech-2102", name: "妮娜(浮動對話)", definition: npcSpeech2102 },
  {
    id: "npc-speech-9101001",
    name: "彼特(浮動對話)",
    definition: npcSpeech9101001,
  },
  {
    id: "npc-speech-9101002",
    name: "扥德(浮動對話)",
    definition: npcSpeech9101002,
  },
  {
    id: "npc-speech-9101003",
    name: "彼特(浮動對話)",
    definition: npcSpeech9101003,
  },
];
