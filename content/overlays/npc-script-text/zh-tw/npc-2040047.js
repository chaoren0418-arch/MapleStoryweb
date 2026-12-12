/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040047 — 招募地圖引導 NPC.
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
  target: { source: "original", kind: "npc", id: 2040047 },
  strings: [
    {
      from: "To return back to the recruitment map, follow this way.",
      to: "要回到招募地圖,沿著這條路走。",
    },
  ],
};
