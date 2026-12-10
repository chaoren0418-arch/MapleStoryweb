/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012110 — Anne 小安, a
 * 弓箭手村 (Henesys) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1012110/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012110 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我是蓓蒂博士的女兒，名字叫做小安。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "好無聊喔…你願意和我一起玩嗎？",
      options: [],
    },
  ],
};
