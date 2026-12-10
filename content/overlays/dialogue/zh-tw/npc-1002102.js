/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1002102 — Eels (伊爾斯), a
 * 維多利亞港 (Lith Harbor) odd-jobs helper. Scriptless default-talk NPC; source is
 * the GMS v83 String.wz Npc.img/1002102/d0,d1 (identical d0/d1 → single node),
 * reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1002102 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "既然決定要住在維多利亞港,就想幫大家做些雜事…但是找我幫忙的人比我想像的還多太多了?真不知道他們之前是怎麼過活的…",
      options: [],
    },
  ],
};
