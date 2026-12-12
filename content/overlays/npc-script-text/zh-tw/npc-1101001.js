/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1101001 — 祝福 NPC (艾蕾普).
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
  target: { source: "original", kind: "npc", id: 1101001 },
  strings: [
    {
      from: "Let me cast you my blessings, my Knight. Please protect the world of Maple....",
      to: "讓我為你獻上祝福,我的騎士。請守護楓之谷的世界……",
    },
    {
      from: "Don't stop training. Every ounce of your energy is required to protect the world of Maple....",
      to: "別停止鍛鍊。守護楓之谷的世界,需要你每一分的力量……",
    },
  ],
};
