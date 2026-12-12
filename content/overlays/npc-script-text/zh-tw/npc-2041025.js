/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2041025 — 逃生傳送 NPC.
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
  target: { source: "original", kind: "npc", id: 2041025 },
  strings: [
    {
      from: "Beep... beep... you can make your escape to a safer place through me. Beep... beep... would you like to leave this place?",
      to: "嗶……嗶……你可以透過我逃到更安全的地方。嗶……嗶……你想離開這個地方嗎?",
    },
  ],
};
