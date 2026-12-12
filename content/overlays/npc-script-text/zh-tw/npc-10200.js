/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 10200 — 弓箭手職業體驗官(楓葉島).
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
  target: { source: "original", kind: "npc", id: 10200 },
  strings: [
    {
      from: "Bowmen are blessed with dexterity and power, taking charge of long-distance attacks, providing support for those at the front line of the battle. Very adept at using landscape as part of the arsenal.",
      to: "弓箭手天生具備敏捷與力量,負責遠距離攻擊,為前線的戰友提供支援。他們非常擅長把地形當成武器庫的一部分來運用。",
    },
    {
      from: "If you wish to experience what it's like to be a Bowman, come see me again.",
      to: "如果你想體驗當弓箭手是什麼感覺,再來找我吧。",
    },
    {
      from: "Would you like to experience what it's like to be a Bowman?",
      to: "你想體驗當弓箭手是什麼感覺嗎?",
    },
  ],
};
