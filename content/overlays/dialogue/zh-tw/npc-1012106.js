/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012106 — Mrs. Ming Ming 明明夫人, a
 * 弓箭手村 (Henesys) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1012106/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012106 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "再不久就是村莊的慶典，可是人數有點不足說。若是這樣只能請外地人的幫忙…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "多虧你的幫忙，慶典的準備正在如火如荼的進行中喔！真期待慶典能快點到來…",
      options: [],
    },
  ],
};
