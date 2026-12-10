/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1002103 — Captain Al 領袖阿爾, a
 * 維多利亞港 (Lith Harbor) scriptless default-talk NPC (no Family service implemented server-side, so nothing is dropped).
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1002103/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1002103 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "進行家族活動。就會知道世界有多美好…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "你好。我是領袖阿爾。負責家族首領的位子已經30年了。針對家族有疑問嗎？",
      options: [],
    },
  ],
};
