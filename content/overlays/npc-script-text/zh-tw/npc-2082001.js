/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2082001 — 飛行船售票員 (往天空之城).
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
  target: { source: "original", kind: "npc", id: 2082001 },
  strings: [
    { from: "Do you wish to board the flight?", to: "你想登上這班飛行船嗎?" },
    {
      from: "The flight has not arrived yet. Come back soon.",
      to: "飛行船還沒抵達。請稍後再來。",
    },
    {
      from: "Make sure you got an Orbis ticket to travel in this flight. Check your inventory.",
      to: "搭乘這班飛行船請確定你有天空之城的票。檢查一下你的道具欄。",
    },
    {
      from: "Okay, talk to me if you change your mind!",
      to: "好的,要是你改變心意就來找我!",
    },
  ],
};
