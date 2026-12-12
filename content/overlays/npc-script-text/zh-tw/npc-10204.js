/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 10204 — 海盜職業體驗官(楓葉島).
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
  target: { source: "original", kind: "npc", id: 10204 },
  strings: [
    {
      from: "Pirates are blessed with outstanding dexterity and power, utilizing their guns for long-range attacks while using their power on melee combat situations. Gunslingers use elemental-based bullets for added damage, while Infighters transform to a different being for maximum effect.",
      to: "海盜天生具備出色的敏捷與力量,用槍進行遠距離攻擊,也在近戰情境中發揮力量。神槍手使用屬性子彈增加傷害,拳霸則變身成另一種姿態以發揮最大效果。",
    },
    {
      from: "If you wish to experience what it's like to be a Pirate, come see me again.",
      to: "如果你想體驗當海盜是什麼感覺,再來找我吧。",
    },
    {
      from: "Would you like to experience what it's like to be a Pirate?",
      to: "你想體驗當海盜是什麼感覺嗎?",
    },
  ],
};
