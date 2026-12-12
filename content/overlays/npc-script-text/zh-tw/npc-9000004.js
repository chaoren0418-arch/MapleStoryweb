/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9000004 — 活動關卡 NPC.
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
  target: { source: "original", kind: "npc", id: 9000004 },
  strings: [
    {
      from: "Please tell your #bParty-Leader#k to come talk to me",
      to: "請叫你的#b隊長#k來找我談。",
    },
    { from: "You're finished?!", to: "你完成了?!" },
    { from: "Good job! You've killed 'em!", to: "做得好!你把牠們都殺光了!" },
    {
      from: "What are you talking about? Kill those creatures!!",
      to: "你在說什麼?去殺掉那些生物啊!!",
    },
    {
      from: "You may continue to the next stage!",
      to: "你可以繼續前往下一關了!",
    },
  ],
};
