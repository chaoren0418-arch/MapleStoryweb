/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012110 — Anne (小安),
 * daughter of Dr. Betty, a 弓箭手村 (Henesys) child. Scriptless default-talk NPC;
 * source is the GMS v83 String.wz Npc.img/1012110/d0,d1, reconciled to the Taiwan
 * v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012110 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我是蓓蒂博士的女兒,名字叫做小安。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "好無聊喔…你願意和我一起玩嗎?",
      options: [],
    },
  ],
};
