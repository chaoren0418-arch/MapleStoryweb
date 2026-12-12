/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1092016 — 閃亮的石頭(鯨魚號).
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
  target: { source: "original", kind: "npc", id: 1092016 },
  strings: [
    {
      from: "It's a beautiful, shiny rock. I can feel the mysterious power surrounding it.",
      to: "這是一塊美麗又閃亮的石頭。我能感受到一股神祕的力量圍繞著它。",
    },
    {
      from: "I touched the shiny rock with my hand, and I felt a mysterious power flowing into my body.",
      to: "我用手觸碰這塊閃亮的石頭,感覺到一股神祕的力量流進我的身體。",
    },
  ],
};
