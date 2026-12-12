/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1061006 — 神祕雕像(睡夢森林).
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
  target: { source: "original", kind: "npc", id: 1061006 },
  strings: [
    {
      from: "You feel a mysterious force surrounding this statue.",
      to: "你感覺到一股神祕的力量圍繞著這座雕像。",
    },
    { from: "Alright, see you next time.", to: "好的,下次見。" },
  ],
};
