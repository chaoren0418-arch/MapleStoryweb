/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032107 — Reef 利普, a
 * 魔法森林 (Ellinia) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1032107/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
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
