/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032104 — Betty 蓓蒂, a
 * 魔法森林 (Ellinia) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1032104/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032104 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我是生物學者蓓蒂。值得研究的東西太多，而時間總是不夠啊！",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "感謝你助我進行研究，你真的幫了我大忙喔！",
      options: [],
    },
  ],
};
