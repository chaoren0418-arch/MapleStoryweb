/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201014 — 婚禮禮品登記處 NPC.
 *
 * SELF-TRANSLATED (自譯, 2026-12-12 政策). Scripted (effect) NPC: the compiled
 * numeric script still runs — shop/quest/job/warp/grant unaffected — and only
 * its display text is swapped (server/src/interaction-npc.js localizeScriptText,
 * matched on exact English source). `from` is the verbatim string the script
 * hands to cm.send*; `to` is the 台版新楓之谷 localization. Dynamic/interpolated
 * lines are omitted (left English). Generated scaffold:
 * client/tools/npc-script-text-overlays.js.
 */
export default {
  target: { source: "original", kind: "npc", id: 9201014 },
  strings: [
    {
      from: "You don't have a free USE slot right now.",
      to: "你現在沒有可用的消耗道具欄空位。",
    },
    {
      from: "You must be married to claim the prize for this box.",
      to: "你必須結婚才能領取這個箱子的獎品。",
    },
    {
      from: "You don't have an Onyx Chest for Bride and Groom.",
      to: "你沒有新郎新娘專用的瑪瑙寶箱。",
    },
    { from: "You don't have an Onyx Chest.", to: "你沒有瑪瑙寶箱。" },
    {
      from: "Hi there, welcome to Amoria's Wedding Gift Registry reserve. We redistribute and tender gifts for both wedding spouses and lucky ceremonial attenders.",
      to: "你好,歡迎來到阿摩利亞婚禮禮品登記處。我們為結婚的兩位配偶以及幸運的觀禮賓客重新分配並致贈禮品。",
    },
  ],
};
