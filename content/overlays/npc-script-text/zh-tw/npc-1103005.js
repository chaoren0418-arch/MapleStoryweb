/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1103005 — 轉職官 (皇家騎士團).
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
  target: { source: "original", kind: "npc", id: 1103005 },
  strings: [
    {
      from: "Becoming a Knight of Cygnus requires talent, faith, courage, and will power... and it looks like you are more than qualified to become a Knight of Cygnus. What do you think? If you wish to become one right this minute, I'll take you straight to Erev. Would you like to head over to Erev right now?",
      to: "成為皇家騎士團的騎士需要天賦、信念、勇氣與意志力……而看來你綽綽有餘,足以成為皇家騎士團的騎士。你覺得如何?如果你想此刻就成為騎士,我會直接帶你前往艾蕾普。你想現在就前往艾蕾普嗎?",
    },
  ],
};
