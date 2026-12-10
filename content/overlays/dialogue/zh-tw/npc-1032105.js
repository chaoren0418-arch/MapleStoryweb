/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032105 — Estelle 艾斯達, a
 * 魔法森林 (Ellinia) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1032105/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032105 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我叫艾斯達，我很喜歡料理東西喔！",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "我上次給你的醬料還可以嗎？不曉得對你料理東西是否有幫助。",
      options: [],
    },
  ],
};
