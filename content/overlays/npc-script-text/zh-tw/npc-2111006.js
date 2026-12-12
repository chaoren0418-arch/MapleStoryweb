/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2111006 — 幽靈 NPC (瑪迦提亞).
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
  target: { source: "original", kind: "npc", id: 2111006 },
  strings: [
    {
      from: "uuuuhuk...Why only Ghost are around here?...",
      to: "嗚嗚嗚……為什麼這附近只有幽靈?……",
    },
  ],
};
