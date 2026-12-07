/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2102 — Nina (妮娜), a Maple
 * Island beginner-town resident (Sen's sister). Scriptless talker; source is the
 * GMS v83 String.wz default-talk lines (Npc.img/2102/d0,d1). See npc-2000.js for
 * the scriptless-talker seam rationale.
 *
 * Source (GMS v83):
 *   d0 "What is #b#p2001##k doing, now?..."
 *   d1 "I will make a mushroom soup for #p2001#. Is there a fresh mushroom?"
 * The dependency token #p2001# (NPC name) is inlined to the Taiwan v113 label
 * 桑 (Sen), keeping the original blue highlight via #b…#k. Name 妮娜 per v113.
 */
export default {
  target: { source: "original", kind: "npc", id: 2102 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "#b桑#k現在在做什麼呢?…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "我要為#b桑#k煮一鍋香菇湯,有沒有新鮮的香菇呢?",
      options: [],
    },
  ],
};
