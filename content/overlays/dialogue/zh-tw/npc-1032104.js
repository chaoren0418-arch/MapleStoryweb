/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032104 — Betty (蓓蒂), a
 * 魔法森林 (Ellinia) biologist. Scriptless default-talk NPC; source is the GMS v83
 * String.wz Npc.img/1032104/d0,d1, reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032104 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我是生物學者蓓蒂。值得研究的東西太多,而時間總是不夠啊!",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "感謝你助我進行研究,你真的幫了我大忙喔!",
      options: [],
    },
  ],
};
