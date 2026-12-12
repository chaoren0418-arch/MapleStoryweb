/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2111023 — 法陣碎片 NPC.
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
  target: { source: "original", kind: "npc", id: 2111023 },
  strings: [
    {
      from: "(As you place the shards a light shines over the circle, repelling whatever omens were brewing inside the artifact.)",
      to: "(當你放上碎片,一道光芒照耀整個法陣,驅散了神器內醞釀的一切凶兆。)",
    },
  ],
};
