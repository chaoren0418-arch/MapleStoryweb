/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 10203 — 盜賊職業體驗官(楓葉島).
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
  target: { source: "original", kind: "npc", id: 10203 },
  strings: [
    {
      from: "Thieves are a perfect blend of luck, dexterity, and power that are adept at the surprise attacks against helpless enemies. A high level of avoidability and speed allows Thieves to attack enemies from various angles.",
      to: "盜賊是幸運、敏捷與力量的完美結合,擅長對無力招架的敵人發動奇襲。高迴避與高速度讓盜賊能從各種角度攻擊敵人。",
    },
    {
      from: "If you wish to experience what it's like to be a Thief, come see me again.",
      to: "如果你想體驗當盜賊是什麼感覺,再來找我吧。",
    },
    {
      from: "Would you like to experience what it's like to be a Thief?",
      to: "你想體驗當盜賊是什麼感覺嗎?",
    },
  ],
};
