/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2000 — Roger (羅傑),
 * the Maple Island beginner helper a brand-new character meets first.
 *
 * Roger has no server script under infra/gameplay-definitions/npc/ — he is a
 * "scriptless talker": his only conversation source is the GMS v83 String.wz
 * default-talk lines (Npc.img/2000/d0,d1), which the original client cycles as
 * sequential pages (Cosmic/LifeFactory298-300 reduces this to the single d0, and
 * openms currently makes a scriptless no-shop NPC a click no-op — see
 * server/src/interaction-npc.js). This overlay restores the original client's
 * d0→d1 page talk in 繁中; there is no gameplay effect to drop.
 *
 * Source (GMS v83 Npc.img/2000):
 *   d0 "Hey, nice weather, isn't it?"
 *   d1 "Did it help you a lot? Farewell my dear Mapler!"
 * Name reconciled to the Taiwan v113 String.wz label 羅傑. Only the renderer's
 * dependency-free colour codes are used; no #p/#m/#t dependency tokens appear.
 */
export default {
  target: { source: "original", kind: "npc", id: 2000 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "嘿,今天天氣很好,對吧?",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "這對你幫助很大吧?再會了,我親愛的楓之谷冒險者!",
      options: [],
    },
  ],
};
