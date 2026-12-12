/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1002002 — 佛羅里娜海灘船夫(維多利亞港).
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
  target: { source: "original", kind: "npc", id: 1002002 },
  strings: [
    {
      from: "Have you heard of the beach with a spectacular view of the ocean called #bFlorina Beach#k, located near Lith Harbor? I can take you there right now for either #b1500 mesos#k, or if you have a #bVIP Ticket to Florina Beach#k with you, in which case you'll be there for free.\r\n\r\n#L0##b I'll pay 1500 mesos.#l\r\n#L1# I have a VIP Ticket to Florina Beach.#l\r\n#L2# What is a VIP Ticket to Florina Beach#k?#l",
      to: "你聽過位在維多利亞港附近、能飽覽壯麗海景的#b佛羅里娜海灘#k嗎?我現在就能帶你過去,費用是#b1500楓幣#k;若你持有#b佛羅里娜海灘VIP門票#k,則可以免費前往。\r\n\r\n#L0##b我付1500楓幣。#l\r\n#L1#我有佛羅里娜海灘VIP門票。#l\r\n#L2#佛羅里娜海灘VIP門票是什麼#k?#l",
    },
    {
      from: "You must have some business to take care of here. You must be tired from all that traveling and hunting. Go take some rest, and if you feel like changing your mind, then come talk to me.",
      to: "你在這裡應該有什麼事要辦吧。旅行和狩獵想必讓你累了,去休息一下吧,如果改變心意,再來跟我說。",
    },
    {
      from: "So you have a #bVIP Ticket to Florina Beach#k? You can always head over to Florina Beach with that. Alright then, but just be aware that you may be running into some monsters there too. Okay, would you like to head over to Florina Beach right now?",
      to: "所以你有#b佛羅里娜海灘VIP門票#k?憑那張票你隨時都能去佛羅里娜海灘。那好,不過要提醒你,那裡也可能會遇到怪物喔。好,你想現在就去佛羅里娜海灘嗎?",
    },
    {
      from: "You must be curious about a #bVIP Ticket to Florina Beach#k. Haha, that's very understandable. A VIP Ticket to Florina Beach is an item where as long as you have in possession, you may make your way to Florina Beach for free. It's such a rare item that even we had to buy those, but unfortunately I lost mine a few weeks ago during my precious summer break.",
      to: "你一定很好奇#b佛羅里娜海灘VIP門票#k吧。哈哈,這很正常。佛羅里娜海灘VIP門票是一種道具,只要你持有它,就能免費前往佛羅里娜海灘。它非常稀有,連我們都得花錢買,可惜我幾週前在寶貴的暑假期間把自己那張弄丟了。",
    },
    {
      from: "I came back without it, and it just feels awful not having it. Hopefully someone picked it up and put it somewhere safe. Anyway, this is my story and who knows, you may be able to pick it up and put it to good use. If you have any questions, feel free to ask.",
      to: "我沒帶著它回來,沒有它感覺真糟。希望有人撿到並妥善保管了。總之,這是我的故事,誰知道呢,說不定你能把它撿起來好好利用。有任何問題,儘管問吧。",
    },
    {
      from: "I think you're lacking mesos. There are many ways to gather up some money, you know, like... selling your armor... defeating monsters... doing quests... you know what I'm talking about.",
      to: "我想你楓幣不夠。賺錢的方法可多了,像是……賣掉你的防具……打倒怪物……做任務……你懂我的意思吧。",
    },
    {
      from: "Hmmm, so where exactly is your #bVIP Ticket to Florina\r\nBeach#k? Are you sure you have one? Please double-check.",
      to: "嗯,那你的#b佛羅里娜海灘VIP門票#k到底在哪?你確定你有一張嗎?請再仔細確認一下。",
    },
  ],
};
