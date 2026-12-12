/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1102003 — 騎士會議廳 NPC.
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
  target: { source: "original", kind: "npc", id: 1102003 },
  strings: [
    { from: "Welcome to the Knights Chamber.", to: "歡迎來到騎士會議廳。" },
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
