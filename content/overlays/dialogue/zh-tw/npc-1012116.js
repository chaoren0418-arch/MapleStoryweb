/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012116 — Henesys Forest
 * (弓箭手村草叢), a hidden-street hint NPC in the 弓箭手村 (Henesys) area.
 *
 * The upstream script (infra/gameplay-definitions/npc/1012116.js) is a single
 * cm.sendNext line with no gameplay effect. One terminal node reproduces it.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012116 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "這一帶看起來沒有什麼可疑的東西。",
      options: [],
    },
  ],
};
