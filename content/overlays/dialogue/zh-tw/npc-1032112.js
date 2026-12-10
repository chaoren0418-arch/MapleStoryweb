/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032112 — Talking Tree
 * (說話的樹), a 魔法森林 (Ellinia) curiosity. Scriptless default-talk NPC; source is
 * the GMS v83 String.wz Npc.img/1032112/d0,d1 (identical d0/d1 → single node),
 * reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032112 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "雖然我會說話是事實,但別這樣一直跟我交談。因為覺得神奇而不斷跟我講話這種事,我已經感到厭煩了。",
      options: [],
    },
  ],
};
