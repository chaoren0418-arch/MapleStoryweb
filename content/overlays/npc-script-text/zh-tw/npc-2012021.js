/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2012021 — 前往神木村的航班員.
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
  target: { source: "original", kind: "npc", id: 2012021 },
  strings: [
    { from: "Do you wish to board the flight?", to: "你想登上這班航班嗎?" },
    {
      from: "The flight has not arrived yet. Come back soon.",
      to: "航班還沒抵達。請稍後再來。",
    },
    {
      from: "Make sure you got a Leafre ticket to travel in this flight. Check your inventory.",
      to: "搭乘這班航班必須持有神木村機票。請確認你的道具欄。",
    },
    {
      from: "Okay, talk to me if you change your mind!",
      to: "好,如果你改變心意,再來跟我說!",
    },
  ],
};
