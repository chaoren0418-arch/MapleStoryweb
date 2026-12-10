/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012101 — Maya 瑪亞, a
 * 弓箭手村 (Henesys) scriptless default-talk NPC (any quest offers still surface as menu rows beside this talk route).
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1012101/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012101 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "咳..咳..唉~真是頭痛，沒有人願意幫我嗎？",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "上次真是太感謝你了，多虧你的幫忙我才能恢復健康！這一切都是你的功勞喔…話說回來，你有在使用我贈送你的斗笠嗎？",
      options: [],
    },
  ],
};
