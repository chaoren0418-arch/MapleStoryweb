/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9120013 — 貓咪 NPC (炸雞/橘色彈珠).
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
  target: { source: "original", kind: "npc", id: 9120013 },
  strings: [
    {
      from: "Did you get them all? Are you going to try to answer all of my questions?",
      to: "你全都拿到了嗎?你要試著回答我所有的問題嗎?",
    },
    { from: "Meeeoooowww!", to: "喵~嗚~~!" },
    {
      from: "What? No! 300! THREE. HUNDRED. No less. Hand over more if you want, but I need at least 300. Not all of us can be as big and as fed as you...",
      to: "什麼?不對!300!三。百。不能少。你想多給也行,但我至少需要 300 個。不是我們每個都能像你這樣又大又吃得飽……",
    },
    {
      from: "Good job! Now hold on a sec... Hey look! I got some food here! Help yourselves. Okay, now it's time for me to ask you some questions. I'm sure you're aware of this, but remember, if you're wrong, it's over. It's all or nothing!",
      to: "做得好!現在等一下……嘿你看!我這裡有些食物!自己來吧。好,現在輪到我問你一些問題了。我相信你知道的,但記住,只要答錯,就結束了。要嘛全對,要嘛全盤皆輸!",
    },
    {
      from: "Hmmm...all humans make mistakes anyway! If you want to take another crack at it, then bring me 300 Fried Chicken.",
      to: "嗯……反正所有人類都會犯錯嘛!如果你想再試一次,那就帶 300 個炸雞來給我。",
    },
    {
      from: "Dang, you answered all the questions right. I may not like humans in general, but I HATE breaking a promise, so, as promised, here's the Orange Marble.",
      to: "可惡,你所有問題都答對了。我雖然一般來說不喜歡人類,但我最討厭食言,所以,如約定,這是橘色彈珠。",
    },
    {
      from: "Our business is concluded, thank you very much! You can leave now!",
      to: "我們的交易結束了,非常感謝!你現在可以走了!",
    },
  ],
};
