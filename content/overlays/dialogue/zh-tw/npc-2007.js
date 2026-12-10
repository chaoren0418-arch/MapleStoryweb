/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2007 — 楓之谷管理者
 * (MapleStory Administrator), placed on Maple Road.
 *
 * WARP-EFFECT PILOT. The upstream script
 * (infra/gameplay-definitions/npc/2007.js) asks a yes/no question and, on yes,
 * runs `cm.warp(104000000, 0)` — a field transition to 維多利亞港 (Lith Harbor,
 * map 104000000, portal 0). It is the first overlay to carry a gameplay effect:
 * the warp option declares `effect: { kind:"warp", mapId, portal }`, which the
 * server re-validates against the live catalog and commits through the same
 * field-transition authority the numeric script uses. Declining reproduces the
 * script's "Enjoy your trip." goodbye line. See docs/i18n-npc-dialogue.md
 * (Effects schema).
 */
export default {
  target: { source: "original", kind: "npc", id: 2007 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "要跳過新手教學,直接前往#b維多利亞港#k嗎?",
      options: [
        {
          label: "好,送我過去",
          next: null,
          effect: { kind: "warp", mapId: 104000000, portal: 0 },
        },
        { label: "再待一會兒", next: 1 },
      ],
    },
    {
      id: 1,
      text: "祝你旅途愉快。",
      options: [],
    },
  ],
};
