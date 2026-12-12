/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1209000 — 阿蘭序章 NPC.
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
  target: { source: "original", kind: "npc", id: 1209000 },
  strings: [
    {
      from: "Aran, you're awake! How are you feeling? Hm? You want to know what's been going on?",
      to: "阿蘭,你醒了!感覺怎麼樣?嗯?你想知道發生了什麼事?",
    },
    {
      from: "We're almost done preparing for the escape. You don't have to worry. Everyone I could possibly find has boarded the ark, and Shinsoo has agreed to guide the way. We'll head to Victoria Island as soon as we finish the remaining preparations.",
      to: "我們幾乎已經準備好要逃走了。你不必擔心。所有我能找到的人都已經登上方舟,神獸也答應為我們引路。等剩下的準備一完成,我們就立刻前往維多利亞島。",
    },
    {
      from: "The other heroes? They've left to fight the Black Mage. They're buying us time to escape. What? You want to fight with them? No! You can't! You're hurt. You must leave with us!",
      to: "其他英雄?他們已經去跟黑魔法師戰鬥了。他們正在為我們爭取逃走的時間。什麼?你想跟他們一起戰鬥?不行!你不能!你受傷了。你必須跟我們一起離開!",
    },
  ],
};
