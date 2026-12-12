/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2010000 — 以物易物商人(天空之城).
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
  target: { source: "original", kind: "npc", id: 2010000 },
  strings: [
    {
      from: "Hmmm...it shouldn't be a bad deal for you. Come see me at the right time and you may get a much better item to be offered. Anyway, let me know when you have a change of heart.",
      to: "嗯……這對你來說應該不算壞交易。挑對時機來找我,說不定能拿到更好的道具。總之,等你改變心意再跟我說。",
    },
    {
      from: "Hey, got a little bit of time? Well, my job is to collect items here and sell them elsewhere, but these days the monsters have become much more hostile so it's been difficult to getting good items ... What do you think? Do you want to do some business with me?",
      to: "嘿,有空嗎?嗯,我的工作是在這裡收集道具再拿到別處賣,但這陣子怪物變得凶猛許多,要弄到好道具很不容易……怎麼樣?想跟我做點生意嗎?",
    },
    {
      from: "The deal is simple. You get me something I need, I get you something you need. The problem is, I deal with a whole bunch of people, so the items I have to offer may change every time you see me. What do you think? Still want to do it?",
      to: "交易很簡單。你給我需要的東西,我給你需要的東西。問題是,我跟一大堆人打交道,所以我手上能提供的道具,每次你見到我時可能都不一樣。怎麼樣?還想做嗎?",
    },
    {
      from: "Your use and etc. inventory seems to be full. You need the free spaces to trade with me! Make room, and then find me.",
      to: "你的消耗與其他道具欄好像滿了。跟我交易需要空位喔!騰出空間後再來找我。",
    },
  ],
};
