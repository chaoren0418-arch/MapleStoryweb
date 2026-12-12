/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2111025 — 自動保全系統控制裝置.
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
  target: { source: "original", kind: "npc", id: 2111025 },
  strings: [
    {
      from: "You can operate the automated security system using the control unit. Would you like to deactivate the automated security system?",
      to: "你可以用控制裝置操作自動保全系統。你想關閉自動保全系統嗎?",
    },
  ],
};
