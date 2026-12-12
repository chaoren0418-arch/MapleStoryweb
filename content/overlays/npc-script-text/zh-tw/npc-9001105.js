/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9001105 — 月亮老爺爺 (救嘎嘎).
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
  target: { source: "original", kind: "npc", id: 9001105 },
  strings: [
    {
      from: "That's a shame, come back when your ready.",
      to: "真可惜,準備好了再回來吧。",
    },
    {
      from: "Did you have something to say...? #bb\r\n#L0#I want to rescue Gaga.#l\r\n",
      to: "你有什麼話想說嗎……?#bb\r\n#L0#我想救嘎嘎。#l\r\n",
    },
    {
      from: "Don't worry if you fail. You'll have 3 chances. Do you still want to give up?",
      to: "就算失敗了也別擔心。你會有 3 次機會。你還是想放棄嗎?",
    },
    {
      from: "Welcome! I heard what happened from Baby Moon Bunny I'm glad you came since I was Planning on requesting some help. Gaga is a friend of mine who has helped me before and often stops by to say hello. Unfortunately, he was kidnapped by aliens.",
      to: "歡迎!我從小月兔那裡聽說了發生的事,很高興你來了,因為我正打算請人幫忙。嘎嘎是我的朋友,他以前幫過我,也常順道來打聲招呼。不幸的是,他被外星人綁架了。",
    },
    {
      from: "At the Space Mine, you can find special ores called #bKrypto Crystals#k that contains the mysterious power of space. #bKrypto Crystals#l are usually emerald in color, but will turn brown if hit with the Spaceship's #bSpace Beam#k. Remember, in order to thwart this alien conspracy, #b10 Brown Krypto Crystal's and 10 Emerald Krypto Crystal's are needed. But since even #b1 Krypto Crystal#k can be of help, brign me as many as possible. Oh, and one more thing! The Space Mines are protected by the Space Mateons. They are extemely strong due to the power of the #Krypto Crystals#k, so don't try to defeat them. Simply concentrate on quickly collecting the crystals.",
      to: "在太空礦坑,你可以找到一種蘊含神祕太空力量的特殊礦石,叫做#b克里普托水晶#k。#b克里普托水晶#l通常是翠綠色的,但被太空船的#b太空光束#k擊中後會變成棕色。記住,想挫敗這場外星陰謀,需要#b10 顆棕色克里普托水晶和 10 顆翠綠克里普托水晶。不過既然連#b1 顆克里普托水晶#k都有幫助,盡量多帶一些給我。喔,還有一件事!太空礦坑由太空馬提恩守護。牠們因為克里普托水晶的力量而極為強悍,所以別想打敗牠們。只要專心快速收集水晶就好。",
    },
    {
      from: "If we just leave Gaga with the aliens, something terrible will happen to him! I'll let you borrow a spaceship that the Moon Bunnies use for traveling so that you can rescue Gaga.#b Although he might appear a bit indecisive, slow, and immature at times#k, he's really a nice young man. Do you want to go rescue him now?",
      to: "如果我們就這樣把嘎嘎留給外星人,他會出可怕的事的!我會借你一艘月兔用來旅行的太空船,好讓你去救嘎嘎。#b雖然他有時看起來有點優柔寡斷、遲鈍又幼稚#k,但他真的是個好青年。你想現在就去救他嗎?",
    },
    { from: "Not coded yet, f4.", to: "還沒寫好,f4。" },
    {
      from: "This event is currently unavailable.",
      to: "這個活動目前無法使用。",
    },
    {
      from: "There is currently someone in this map, come back later.",
      to: "這張地圖目前有人,晚點再來。",
    },
  ],
};
