/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2082002 — 飛行船下船 NPC.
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
  target: { source: "original", kind: "npc", id: 2082002 },
  strings: [
    { from: "Do you wish to leave the flight?", to: "你想離開這班飛行船嗎?" },
    {
      from: "Alright, see you next time. Take care.",
      to: "好的,下次見。保重。",
    },
  ],
};
