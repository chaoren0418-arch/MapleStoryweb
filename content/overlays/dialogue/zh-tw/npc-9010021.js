/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 9010021 — Wolf Spirit Ryko
 * (狼魂‧萊克), placed in the 弓箭手村 (Henesys) area.
 *
 * The upstream script (infra/gameplay-definitions/npc/9010021.js) is a single
 * cm.sendOk line with no gameplay effect. One terminal node reproduces it.
 * Proper noun: Black Magician 黑魔法師 (canonical 新楓之谷).
 */
export default {
  target: { source: "original", kind: "npc", id: 9010021 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "…我從遙遠的次元而來,為了協助對抗 #r黑魔法師#k 的戰鬥。此刻我正在尋找我的主人,你有看到他嗎?",
      options: [],
    },
  ],
};
