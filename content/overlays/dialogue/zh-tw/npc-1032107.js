/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032107 — Reef (利普), one of
 * the two cursed 魔法森林 (Ellinia) spirits. Scriptless default-talk NPC; source is
 * the GMS v83 String.wz Npc.img/1032107/d0,d1, reconciled to the Taiwan v113
 * wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032107 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "…我要詛咒你…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "我看不到任何東西…眼前只有一片漆黑…",
      options: [],
    },
  ],
};
