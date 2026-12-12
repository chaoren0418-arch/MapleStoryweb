/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201131 — 紋章入口看守(維多利亞港).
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
  target: { source: "original", kind: "npc", id: 9201131 },
  strings: [
    {
      from: "The entrance is blocked by a force that can only be lifted by those holding an emblem.",
      to: "入口被一股力量封住了,只有持有紋章的人才能解除。",
    },
    {
      from: "The entrance is blocked by a strange force.",
      to: "入口被一股奇怪的力量封住了。",
    },
  ],
};
