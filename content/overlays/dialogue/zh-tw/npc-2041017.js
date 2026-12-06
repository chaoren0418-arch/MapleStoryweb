/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2041017 — Ace of Hearts
 * (飯輪‧鐵男), Patissier, placed in the 弓箭手村 (Henesys) area.
 *
 * The upstream script (infra/gameplay-definitions/npc/2041017.js) is a single
 * cm.sendOk line with no gameplay effect (the actual crafting is handled by his
 * partner NPC). One terminal node reproduces it. The #t item-link token for
 * item 2049100 is not allowed in overlay text, so the item is inlined as its
 * active String.wz name 混沌卷軸(60%).
 */
export default {
  target: { source: "original", kind: "npc", id: 2041017 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "嘿,冒險者!這件事要保密喔?我們正用『即時生產』的行銷策略,製造所謂的 #b混沌卷軸(60%)#k。你需要嗎?我們這兒就有。我們分兩邊作業:想要一大批的話,就來找我談。流程類似 #b任務#k,不過我會需要你提供大量 #b難以取得的材料#k。每完成一次,我需要休息 #r3 天#k 才能再為你工作。\r\n來找我這邊的夥伴,他會用 #b即時合成#k 幫你做出這些卷軸,只需要一些 #b低成本的道具#k,#r隨時隨地#k 都行。",
      options: [],
    },
  ],
};
