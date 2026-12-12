/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1072005 — 第二轉職測驗官(魔法森林).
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
  target: { source: "original", kind: "npc", id: 1072005 },
  strings: [
    {
      from: "Ohhhhh.. you collected all 30 Dark Marbles!! It should have been difficult.. just incredible! Alright. You've passed the test and for that, I'll reward you #bThe Proof of a Hero#k. Take that and go back to Ellinia.",
      to: "噢噢噢……你收集齊了全部30顆黑暗彈珠!!這應該很困難才對……真是不可思議!好。你通過測驗了,為此我獎勵你#b英雄的證明#k。拿著它,回魔法森林去吧。",
    },
    {
      from: "You will have to collect me #b30 #t4031013##k. Good luck. \r\n#b#L1#I would like to leave#l",
      to: "你得替我收集#b30個#t4031013##k。祝你好運。 \r\n#b#L1#我想離開#l",
    },
  ],
};
