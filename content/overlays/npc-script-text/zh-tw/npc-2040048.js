/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040048 — 道具商 (玩具城).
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
  target: { source: "original", kind: "npc", id: 2040048 },
  strings: [
    {
      from: "You must have some buiness to take care of here. You must be tired from all that traveling and hunting. Go take some rest, and if you feel like changing your mind, then come talk to me.",
      to: "你在這裡應該有些事情要處理吧。旅行和狩獵一路下來,你肯定累了。去休息一下吧,要是你改變了心意,再來找我談。",
    },
    {
      from: "I think you're lacking mesos. There are many ways to gather up some money, you know, like ... selling your armor ... defeating the monsters ... doing quests ... you know what I'm talking about.",
      to: "我想你的楓幣不太夠。賺錢的方法可多了,你知道的,像是……賣掉你的防具……打倒怪物……做任務……你懂我的意思。",
    },
    {
      from: "I came back without it, and it just feels awful not having it. Hopefully someone picked it up and put it somewhere safe. Anyway this is my story and who knows, you may be able to pick it up and put it to good use. If you have any questions, feel free to ask",
      to: "我回來時沒帶著它,少了它感覺真的很糟。但願有人撿到它,放到安全的地方。總之這是我的故事,誰知道呢,說不定你能撿到它,好好加以利用。如果有任何問題,儘管問吧。",
    },
  ],
};
