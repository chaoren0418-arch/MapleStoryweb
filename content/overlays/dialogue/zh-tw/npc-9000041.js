/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 9000041 — Donation Box
 * (繳納箱), placed in the 弓箭手村 (Henesys) area.
 *
 * The upstream script (infra/gameplay-definitions/npc/9000041.js) is a single
 * cm.sendOk line (the medal ranking system is disabled) with no gameplay
 * effect. One terminal node reproduces it.
 */
export default {
  target: { source: "original", kind: "npc", id: 9000041 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "勳章排行系統目前無法使用…",
      options: [],
    },
  ],
};
