/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1002104 — Tru (特魯), a
 * 維多利亞港 (Lith Harbor) information broker. Scriptless default-talk NPC; source
 * is the GMS v83 String.wz Npc.img/1002104/d0,d1 (identical d0/d1 → single node),
 * reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1002104 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "是需要什麼情報才到這裡來的呢?來,別覺得難以啟齒,說說看吧。",
      options: [],
    },
  ],
};
