/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2111014 — 迪蘭博士的日記.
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
  target: { source: "original", kind: "npc", id: 2111014 },
  strings: [
    {
      from: "The diary of Dr. De Lang. A lot of formulas and pompous scientific texts can be found all way through the pages.",
      to: "迪蘭博士的日記。整本日記裡滿是各種公式和浮誇的科學論述。",
    },
  ],
};
