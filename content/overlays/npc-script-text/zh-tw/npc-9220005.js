/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9220005 — 飄雪器傳送員.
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
  target: { source: "original", kind: "npc", id: 9220005 },
  strings: [
    {
      from: "Talk to me again when you want to.",
      to: "想要的時候再來找我聊聊吧。",
    },
    {
      from: "Do you wish to head to where the #bSnow Sprinkler#k is?",
      to: "你想前往#b飄雪器#k所在的地方嗎?",
    },
    { from: "Do you wish to return to Happyville?", to: "你想回到幸福村嗎?" },
    { from: "You alright?", to: "你還好嗎?" },
    { from: "You alrighty?", to: "你沒事吧?" },
  ],
};
