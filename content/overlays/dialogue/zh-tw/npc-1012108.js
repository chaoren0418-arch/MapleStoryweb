/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012108 — Camila 卡蜜拉, a
 * 弓箭手村 (Henesys) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1012108/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012108 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "你好！我叫卡蜜拉。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "啊！你不是先前幫我忙的勇士嗎？上次真是太感謝你了。",
      options: [],
    },
  ],
};
