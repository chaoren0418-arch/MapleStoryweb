/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012109 — Jay (傑伊), a
 * 弓箭手村 (Henesys) villager who dreams of improving the town. Scriptless
 * default-talk NPC; source is the GMS v83 String.wz Npc.img/1012109/d0,d1,
 * reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012109 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我好喜歡弓箭手村。要把它打造成更適合居住的地方,這就是我的夢想!",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "這不是幫忙尋找古書的人嗎?相信你的豐功偉業也將流傳千古。",
      options: [],
    },
  ],
};
