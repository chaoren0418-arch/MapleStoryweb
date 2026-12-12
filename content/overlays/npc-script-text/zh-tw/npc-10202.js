/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 10202 — 劍士職業體驗官(楓葉島).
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
  target: { source: "original", kind: "npc", id: 10202 },
  strings: [
    {
      from: "Warriors possess an enormous power with stamina to back it up, and they shine the brightest in melee combat situation. Regular attacks are powerful to begin with, and armed with complex skills, the job is perfect for explosive attacks.",
      to: "劍士擁有龐大的力量與足以支撐的耐力,在近戰情境中最為耀眼。一般攻擊本就威力十足,再配上複雜的技能,這份職業最適合爆發性的攻擊。",
    },
    {
      from: "If you wish to experience what it's like to be a Warrior, come see me again.",
      to: "如果你想體驗當劍士是什麼感覺,再來找我吧。",
    },
    {
      from: "Would you like to experience what it's like to be a Warrior?",
      to: "你想體驗當劍士是什麼感覺嗎?",
    },
  ],
};
