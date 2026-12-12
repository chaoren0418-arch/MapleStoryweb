/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052012 — 網咖管理員.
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
  target: { source: "original", kind: "npc", id: 1052012 },
  strings: [
    {
      from: "So, are you going to use the Internet Cafe? There is a fee to use the spaces there, that is #b5,000 mesos#k. Are you going to enter the Cafe?",
      to: "那麼,你要使用網咖嗎?使用那裡的座位需要費用,也就是#b5,000 楓幣#k。你要進入網咖嗎?",
    },
    {
      from: "Oh, you don't have the money, right? Sorry, I can't let you in.",
      to: "喔,你沒錢,對吧?抱歉,我不能讓你進去。",
    },
  ],
};
