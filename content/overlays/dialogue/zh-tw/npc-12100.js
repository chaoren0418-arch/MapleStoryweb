/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 12100 — Mai (麥加), a Maple
 * Island trainer flavour NPC. Scriptless talker; source is the GMS v83 String.wz
 * default-talk lines (Npc.img/12100/d0,d1). See npc-2000.js for the scriptless-
 * talker seam rationale.
 *
 * Source (GMS v83):
 *   d0 "You can be much stronger, if you get to be trained by me. Come to me,
 *       whenever you are ready."
 *   d1 "How about going to the world out there?"
 * Name reconciled to the Taiwan v113 label 麥加.
 */
export default {
  target: { source: "original", kind: "npc", id: 12100 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "只要接受我的訓練,你就能變得更強。準備好了,隨時來找我吧。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "要不要到外面更廣闊的世界去看看呢?",
      options: [],
    },
  ],
};
