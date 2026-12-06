/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 9010002 — Mia (羅亞),
 * placed in the 弓箭手村 (Henesys) area.
 *
 * The upstream script (infra/gameplay-definitions/npc/9010002.js) is a single
 * cm.sendNext self-introduction "Hi, I'm #p9010002#." with no gameplay effect.
 * The #p NPC-name dependency token is not allowed in overlay text, so the name
 * is inlined as 羅亞 (the active String.wz Npc name for 9010002).
 */
export default {
  target: { source: "original", kind: "npc", id: 9010002 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "嗨,我是 #b羅亞#k。",
      options: [],
    },
  ],
};
