/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012108 — Camila (卡蜜拉), a
 * 弓箭手村 (Henesys) villager. Scriptless default-talk NPC; source is the GMS v83
 * String.wz Npc.img/1012108/d0,d1, reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012108 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "你好!我叫卡蜜拉。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "啊!你不是先前幫我忙的勇士嗎?上次真是太感謝你了。",
      options: [],
    },
  ],
};
