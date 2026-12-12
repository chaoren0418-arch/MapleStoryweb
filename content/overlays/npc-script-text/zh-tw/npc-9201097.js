/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201097 — 收購商人 (約爾).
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
  target: { source: "original", kind: "npc", id: 9201097 },
  strings: [
    {
      from: "Hmmm...it shouldn't be a bad deal for you. Come see me at the right time and you may get a much better item to be offered. Anyway, let me know if you have a change of mind.",
      to: "嗯……這對你來說應該不算壞交易。在對的時機來找我,你或許能拿到好得多的道具。總之,要是你改變心意就告訴我。",
    },
    { from: "Hey, I'm not a bandit, ok?", to: "嘿,我可不是什麼強盜,好嗎?" },
    {
      from: "Hey, got a little bit of time? Well, my job is to collect items here and sell them elsewhere, but these days the monsters have become much more hostile so it have been difficult to get good items... What do you think? Do you want to do some business with me?",
      to: "嘿,有空嗎?我的工作是在這裡收集道具,再拿到別處去賣,但這陣子怪物變得凶猛許多,要弄到好道具變得很困難……你覺得如何?想跟我做點生意嗎?",
    },
    {
      from: "The deal is simple. You get me something I need, I get you something you need. The problem is, I deal with a whole bunch of people, so the items I have to offer may change every time you see me. What do you think? Still want to do it?",
      to: "交易很簡單。你給我我需要的東西,我給你你需要的東西。問題是,我跟一大堆人打交道,所以我能提供的道具每次你見到我時都可能不一樣。你覺得如何?還想做嗎?",
    },
    {
      from: "Your use and etc. inventory seems to be full. You need the free spaces to trade with me! Make room, and then find me.",
      to: "你的消耗和其他類道具欄似乎滿了。你得有空位才能跟我交易!空出位子,再來找我。",
    },
  ],
};
