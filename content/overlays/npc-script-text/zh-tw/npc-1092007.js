/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1092007 — 凱林的提示 NPC(鯨魚號).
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
  target: { source: "original", kind: "npc", id: 1092007 },
  strings: [
    {
      from: "Please take this #b#t2030019##k, it will make your life a lot easier.  #i2030019#",
      to: "請收下這個#b#t2030019##k,它會讓你的生活輕鬆許多。  #i2030019#",
    },
    {
      from: "No free inventory spot available. Please make room in your USE inventory first.",
      to: "沒有空的道具欄位。請先在你的消耗(USE)道具欄空出位置。",
    },
    {
      from: "The Black Magician and his followers. Kyrin and the Crew of Nautilus. \n They'll be chasing one another until one of them doesn't exist, that's for sure.",
      to: "黑魔法師和他的追隨者。凱林與鯨魚號的船員。\n 他們會互相追逐,直到其中一方不復存在為止,這是肯定的。",
    },
  ],
};
