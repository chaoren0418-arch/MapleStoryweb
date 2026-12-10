/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012109 — Jay 傑伊, a
 * 弓箭手村 (Henesys) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1012109/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012109 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我好喜歡弓箭手村。要把他打造得更適合居住的地方，這就是我的夢想！",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "這不是幫忙尋找古書的人嗎？相信你的豐功偉業也將流傳千古。",
      options: [],
    },
  ],
};
