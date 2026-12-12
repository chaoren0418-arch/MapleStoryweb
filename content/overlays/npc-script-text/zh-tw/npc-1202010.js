/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1202010 — 名人堂 NPC (艾蓮島).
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
  target: { source: "original", kind: "npc", id: 1202010 },
  strings: [
    {
      from: "Behold, the distinguished brave heroes of Rien! Those stout hearts are who have been protecting our people since long ago, our valiant comrades.",
      to: "瞧,艾蓮島這些赫赫有名的勇敢英雄!那些堅毅的心,正是自古以來守護我們子民的、我們英勇的夥伴。",
    },
    {
      from: "Sorry, you don't have enough mesos to purchase your place on the Hall of Fame.",
      to: "抱歉,你的楓幣不夠買下你在名人堂的位置。",
    },
    {
      from: "There you go! Hope you will like it.",
      to: "來,給你!希望你會喜歡。",
    },
    {
      from: "Sorry, the Hall of Fame is currently full...",
      to: "抱歉,名人堂目前已滿……",
    },
  ],
};
