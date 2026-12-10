/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1022007 — Ayan 義安, a
 * 勇士之村 (Perion) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1022007/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1022007 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "你好！",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "原來是上次幫過我的那位勇者喔！真的謝謝你喔~",
      options: [],
    },
  ],
};
