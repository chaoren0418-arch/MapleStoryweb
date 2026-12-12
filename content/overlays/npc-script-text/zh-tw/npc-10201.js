/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 10201 — 魔法師職業體驗官(楓葉島).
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
  target: { source: "original", kind: "npc", id: 10201 },
  strings: [
    {
      from: "Magicians are armed with flashy element-based spells and secondary magic that aids party as a whole. After the 2nd job adv., the elemental-based magic will provide ample amount of damage to enemies of opposite element.",
      to: "魔法師以華麗的屬性魔法,以及輔助整個隊伍的次要魔法為武器。第二次轉職後,屬性魔法將對屬性相剋的敵人造成可觀的傷害。",
    },
    {
      from: "If you wish to experience what it's like to be a Magician, come see me again.",
      to: "如果你想體驗當魔法師是什麼感覺,再來找我吧。",
    },
    {
      from: "Would you like to experience what it's like to be a Magician?",
      to: "你想體驗當魔法師是什麼感覺嗎?",
    },
  ],
};
