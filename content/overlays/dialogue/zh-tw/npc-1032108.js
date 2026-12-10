/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032108 — Reef (利普), the
 * second of the two cursed 魔法森林 (Ellinia) spirits. Scriptless default-talk NPC;
 * source is the GMS v83 String.wz Npc.img/1032108/d0,d1, reconciled to the Taiwan
 * v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032108 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "…是從什麼時候開始的呢…已經習慣於犯下罪孽…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "若我說對不起…真的會接受我的道歉嗎?",
      options: [],
    },
  ],
};
