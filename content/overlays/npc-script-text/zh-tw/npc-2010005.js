/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2010005 — 佛羅里娜海灘船夫(天空之城).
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
  target: { source: "original", kind: "npc", id: 2010005 },
  strings: [
    {
      from: "You must have some business to take care of here. You must be tired from all that travelling and hunting. Go take some rest, and if you feel like changing your mind, then come talk to me.",
      to: "你在這裡應該有什麼事要辦吧。旅行和狩獵想必讓你累了,去休息一下吧,如果改變心意,再來跟我說。",
    },
    {
      from: "I think you're lacking mesos. There are many ways to gather up some money, you know, like ... selling your armor ... defeating the monsters ... doing quests ... you know what I'm talking about.",
      to: "我想你楓幣不夠。賺錢的方法可多了,像是……賣掉你的防具……打倒怪物……做任務……你懂我的意思吧。",
    },
    {
      from: "I came back without it, and it just feels awful not having it. Hopefully someone picked it up and put it somewhere safe. Anyway this is my story and who knows, you may be able to pick it up and put it to good use. If you have any questions, feel free to ask",
      to: "我沒帶著它回來,沒有它感覺真糟。希望有人撿到並妥善保管了。總之,這是我的故事,誰知道呢,說不定你能把它撿起來好好利用。有任何問題,儘管問吧。",
    },
  ],
};
