/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9270043 — 轉蛋機 NPC.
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
  target: { source: "original", kind: "npc", id: 9270043 },
  strings: [
    {
      from: "You may use Gachapon. Would you like to use your Gachapon ticket?",
      to: "你可以使用轉蛋機。你想使用你的轉蛋券嗎?",
    },
    {
      from: "Play Gachapon to earn rare scrolls, equipment, chairs, mastery books, and other cool items! All you need is a #bGachapon Ticket#k to be the winner of a random mix of items.",
      to: "玩轉蛋機來贏得稀有卷軸、裝備、椅子、祕笈和其他酷炫道具!你只需要一張#b轉蛋券#k,就能成為一堆隨機道具的贏家。",
    },
    {
      from: "Gachapon Tickets are available in the #rCash Shop#k and can be purchased using NX or Maple Points. Click on the red SHOP at the lower right hand corner of the screen to visit the #rCash Shop #kwhere you can purchase tickets.",
      to: "轉蛋券在#r商城#k有售,可以用 NX 或楓葉點數購買。點擊畫面右下角紅色的 SHOP,前往#r商城#k購買轉蛋券。",
    },
  ],
};
