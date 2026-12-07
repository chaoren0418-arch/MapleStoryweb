/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2004 — Todd (扥德), a Maple
 * Island beginner-town resident. Scriptless talker; source is the GMS v83
 * String.wz default-talk lines (Npc.img/2004/d0,d1). See npc-2000.js for the
 * scriptless-talker seam rationale.
 *
 * Source (GMS v83):
 *   d0 "If you don't know where to go, I will let you know."
 *   d1 "So... did you see Robin?"
 * Names reconciled to Taiwan v113 labels 扥德 / 羅賓 (Robin, NPC 2003).
 */
export default {
  target: { source: "original", kind: "npc", id: 2004 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "如果你不知道該往哪裡去,我可以告訴你。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "對了…你有見到#b羅賓#k嗎?",
      options: [],
    },
  ],
};
