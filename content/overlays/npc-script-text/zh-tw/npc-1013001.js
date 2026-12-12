/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1013001 — 龍之大師引導 NPC.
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
  target: { source: "original", kind: "npc", id: 1013001 },
  strings: [
    {
      from: "You, who are destined to be a Dragon Master... You have finally arrived.",
      to: "你,命中注定將成為龍之大師的人……你終於來了。",
    },
    {
      from: "Go and fulfill your duties as the Dragon Master...",
      to: "去吧,善盡你身為龍之大師的職責……",
    },
  ],
};
