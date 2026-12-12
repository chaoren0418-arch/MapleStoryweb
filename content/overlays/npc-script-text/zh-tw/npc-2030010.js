/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2030010 — 札昆出口 NPC.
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
  target: { source: "original", kind: "npc", id: 2030010 },
  strings: [
    {
      from: "If you leave now, you'll have to start over. Are you sure you want to leave?",
      to: "如果你現在離開,就得從頭來過。你確定要離開嗎?",
    },
    {
      from: "You guys finally overthrew Zakum, what a superb feat! Congratulations! Are you sure you want to leave now?",
      to: "你們終於打倒了札昆,真是了不起的壯舉!恭喜!你確定現在要離開嗎?",
    },
  ],
};
