/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1022101 — 魯尼 Rooney(前往快樂村).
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
  target: { source: "original", kind: "npc", id: 1022101 },
  strings: [
    {
      from: "Santa told me to go to here, only he didn't told me when...  I hope I'm here on the right time! Oh! By the way, I'm Rooney, I can take you to #bHappyVille#k. Are you ready to go?",
      to: "聖誕老人叫我來這裡,只是他沒告訴我該什麼時候來……希望我是在對的時間到!噢!對了,我是魯尼,我可以帶你去#b快樂村#k。準備好要出發了嗎?",
    },
  ],
};
