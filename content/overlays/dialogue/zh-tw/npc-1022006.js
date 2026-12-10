/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1022006 — Winston 溫斯頓, a
 * 勇士之村 (Perion) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1022006/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1022006 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我叫做溫斯頓，是考古學者。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "原來是上次幫我忙的年輕人啊！最近過得好嗎？不好意思，我現在有點忙，改天再見囉！",
      options: [],
    },
  ],
};
