/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2100007 — 納希皮膚護理.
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
  target: { source: "original", kind: "npc", id: 2100007 },
  strings: [
    {
      from: "Hohoh~ welcome welcome. Welcome to Ariant Skin Care. You have stepped into a renowned Skin Care shop that even the Queen herself frequents this place. If you have #bAriant skin care coupon#k with you, we'll take care of the rest. How about letting work on your skin today?",
      to: "呵呵~歡迎歡迎。歡迎光臨納希皮膚護理。你踏進的是一家赫赫有名、連女王本人都常光顧的皮膚護理店。如果你身上有#b納希皮膚護理折價券#k,剩下的就交給我們。今天要不要讓我來為你護理肌膚呢?",
    },
    {
      from: "Enjoy your new and improved skin!",
      to: "好好享受你煥然一新的肌膚吧!",
    },
    {
      from: "Hmmm... I don't think you have our Skin Care coupon with you. Without it, I can't give you the treatment",
      to: "嗯……我想你身上沒有我們的皮膚護理折價券。少了它,我沒辦法為你做療程。",
    },
  ],
};
