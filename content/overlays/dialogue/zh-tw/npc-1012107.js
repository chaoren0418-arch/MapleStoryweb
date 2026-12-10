/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012107 — Utah (猶塔), a
 * 弓箭手村 (Henesys) farm hand. Scriptless default-talk NPC; source is the GMS v83
 * String.wz Npc.img/1012107/d0,d1, reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012107 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "您好!歡迎來到我們的農場。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "我要快點把事情處理完,然後再去找卡蜜拉玩!對了!如果要離開農場,出口是在左邊喔!",
      options: [],
    },
  ],
};
