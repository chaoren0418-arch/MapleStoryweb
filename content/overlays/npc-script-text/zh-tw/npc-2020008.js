/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2020008 — 戰士長老 (三轉).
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
  target: { source: "original", kind: "npc", id: 2020008 },
  strings: [
    {
      from: "Form a party to start this instance.",
      to: "請組隊後再來開始這個關卡。",
    },
    {
      from: "The El Nath PQ has encountered an error.",
      to: "天空之城組隊任務發生了錯誤。",
    },
    {
      from: "Another party is already challenging this instance. Please try another channel, or wait for the current party to finish.",
      to: "已經有另一支隊伍正在挑戰這個關卡了。請換一個頻道,或等目前的隊伍結束。",
    },
    {
      from: "You cannot start this instance yet, because either your party is not in the range size, some of your party members are not eligible to attempt it or they are not in this map. If you're having trouble finding party members, try Party Search.",
      to: "你還不能開始這個關卡,原因可能是你的隊伍人數不符、部分隊員不符合挑戰資格,或他們不在這張地圖上。如果你找不到隊員,試試組隊搜尋吧。",
    },
    { from: "Hi there.", to: "你好。" },
    { from: "Make up your mind.", to: "請你下定決心。" },
    {
      from: "Great job completing the mental part of the test. You have wisely answered all the questions correctly. I must say, I am quite impressed with the level of wisdom you have displayed there. Please hand me the necklace first, before we takeon the next step.",
      to: "智慧測驗完成得相當漂亮。你明智地答對了所有問題。我必須說,你所展現的智慧令我相當佩服。在我們進行下一步之前,請先把項鍊交給我。",
    },
    {
      from: "Okay! Now, you'll be transformed into a much more powerful warrior through me. Before doing that, though, please make sure your SP has been thoroughly used, You'll need to use up at least all of SP's gained until level 70 to make the 3rd job advancement. Oh, and since you have already chosen your path of the occupation by the 2nd job adv., you won't have to choose again for the 3rd job adv. Do you want to do it right now?",
      to: "好!現在,我要透過我讓你蛻變成更強大的戰士。不過在那之前,請確定你的 SP 已經徹底用完。要進行第三次轉職,你至少得用掉在 70 級前所獲得的全部 SP。喔,還有,既然你在第二次轉職時就已經選定了職業的道路,第三次轉職就不必再選一次了。你想現在就進行嗎?",
    },
    {
      from: "Please, use all your SP before continuing.",
      to: "請在繼續之前先用完你所有的 SP。",
    },
    {
      from: "You have just become the #bCrusader#k. A number of new attacking skills such as #bShout#k and #bCombo Attack#k are devastating, while #bArmor Crash#k will put a dent on the monsters' defensive abilities. It'll be best to concentrate on acquiring skills with the weapon you mastered during the days as a Fighter.",
      to: "你剛剛成為了#b十字軍#k。像是#b吼聲#k和#b連擊#k這類全新的攻擊技能威力驚人,而#b破甲#k則能削弱怪物的防禦能力。最好專注於鑽研你身為鬥士時所精通的那把武器相關的技能。",
    },
    {
      from: "You have just become the #bWhite Knight#k. You'll be introduced to a new skill book featuring various new attacking skills as well as element-based attacks. It's recommended that the type of weapon complementary to the Page, whether it be a sword or a blunt weapon, should be continued as the White Knight. There's a skill called #bCharge#k, which adds an element of ice, fire and lightning to the weapon, making White Knight the only warrior that can perform element-based attacks. Charge up your weapon with an element that weakens the monster, and then apply massive damage with the #bCharged Blow#k. This will definitely make you a devastating force around here.",
      to: "你剛剛成為了#b騎士#k。你將接觸到一本全新的技能書,裡頭有各式各樣的新攻擊技能以及屬性攻擊。建議你延續見習騎士時所用、與之相配的武器類型,無論是劍還是鈍器,都繼續當騎士使用。有一個叫#b屬性武器#k的技能,能為武器附加冰、火、雷的屬性,讓騎士成為唯一能施展屬性攻擊的戰士。為武器充填怪物所懼的屬性,再用#b衝鋒#k造成巨大傷害。這肯定會讓你成為這一帶令人聞風喪膽的力量。",
    },
    {
      from: "You're #bDragon Knight#k from here on out. You'll be introduced to a range of new attacking skills for spears and pole arms, and whatever weapon was chosen as the Spearman should be continued as the Dragon Knigth. Skills such as #bCrusher#k (maximum damage to one monster) and #bDragon Fury#k (damage to multiple monsters) are recommended as main attacking skills of choice, while a skill called #bDragon Roar#k will damage everything on screen with devasting force. The downside is the fact that the skill uses up over half of the available HP.",
      to: "從現在起你就是#b龍騎士#k了。你將接觸到一系列給長槍與矛的新攻擊技能,凡是身為槍騎士時所選的武器,當龍騎士後都該延續使用。建議以#b粉碎#k(對單一怪物造成最大傷害)和#b龍之怒#k(對多隻怪物造成傷害)作為主要的攻擊技能,而一個叫#b龍嘯#k的技能則能以驚人的威力傷及畫面上的一切。缺點是這招會耗掉一半以上的現有 HP。",
    },
    {
      from: "I've also given you some SP and AP, which will help you get started. You have now become a powerful, powerful warrior, indeed. Remember, though, that the real world will be awaiting your arrival with even tougher obstacles to overcome. Once you feel like you cannot train yourself to reach a higher place, then, and only then, come see me. I'll be here waiting.",
      to: "我也給了你一些 SP 和 AP,好讓你有個開始。你如今確實已成為一名強大、無比強大的戰士。不過請記住,現實世界正等著你的到來,還有更嚴峻的難關等你去克服。等到你覺得再也無法把自己鍛鍊到更高境界時,到那時,也唯有到那時,再來找我。我會在這裡等你。",
    },
    {
      from: "Great job completing the physical part of the test. I knew you could do it. Now that you have passed the first half of the test, here's the second half. Please give me the necklace first.",
      to: "體能測驗完成得很棒。我就知道你辦得到。既然你已經通過了測驗的前半段,這裡是後半段。請先把項鍊交給我。",
    },
    {
      from: "Here's the 2nd half of the test. This test will determine whether you are smart enough to take the next step towards greatness. There is a dark, snow-covered area called the Holy Ground at the snowfield in Ossyria, where even the monsters can't reach. On the center of the area lies a huge stone called the Holy Stone. You'll need to offer a special item as the sacrifice, then the Holy Stone will test your wisdom right there on the spot.",
      to: "這是測驗的後半段。這場測驗將決定你是否夠聰明,足以邁向偉大的下一步。在奧斯里亞的雪域裡,有一處被白雪覆蓋、連怪物都無法進入、名為聖地的黑暗之地。該區域的中央矗立著一塊名為聖石的巨石。你必須獻上一件特殊的物品作為祭品,接著聖石就會當場測試你的智慧。",
    },
    {
      from: "You'll need to answer each and every question given to you with honesty and conviction. If you correctly answer all the questions, then the Holy Stone will formally accept you and hand you #b#t4031058##k. Bring back the necklace, and I will help you to the next step forward. Good luck.",
      to: "你必須以誠實與堅定的信念回答交付給你的每一個問題。如果你答對所有問題,聖石就會正式認可你,並交給你#b#t4031058##k。把項鍊帶回來,我會協助你邁向下一步。祝你好運。",
    },
    {
      from: "Go, talk with #b#p1022000##k and bring me #b#t4031057##k.",
      to: "去找#b#p1022000##k談談,然後把#b#t4031057##k帶回來給我。",
    },
    {
      from: "Go, talk with #b#p2030006##k and bring me #b#t4031058##k.",
      to: "去找#b#p2030006##k談談,然後把#b#t4031058##k帶回來給我。",
    },
    {
      from: "Welcome. I'm #b#p2020008##k, the chief of all warriors, in charge of bringing out the best in each and every warrior that needs my guidance. You seem like the kind of warrior that wants to make the leap forward, the one ready to take on the challenges of the 3th job advancement. But I've seen countless warriors eager to make the jump just like you, only to see them fail. What about you? Are you ready to be tested and make the 3th job advancement?",
      to: "歡迎。我是#b#p2020008##k,所有戰士的長老,負責激發每一位需要我指引的戰士發揮出最好的一面。你看起來就是那種想要向前躍進、準備好迎接第三次轉職挑戰的戰士。但我見過無數像你一樣急著一躍而上的戰士,最後卻只能看著他們失敗。你呢?你準備好接受考驗、進行第三次轉職了嗎?",
    },
    {
      from: "Good. You will be tested on two important aspects of the warrior: strength and wisdom. I'll now explain to you the physical half of the test. Remember #b#p1022000##k from Perion? Go see him, and he'll give you the details on the first half of the test. Please complete the mission, and get #b#t4031057##k from #p1022000#.",
      to: "很好。你將在戰士最重要的兩個面向上受測:力量與智慧。現在我先向你說明測驗的體能部分。還記得培倫的#b#p1022000##k嗎?去找他,他會告訴你前半段測驗的細節。請完成任務,並從#p1022000#那裡取得#b#t4031057##k。",
    },
    {
      from: "The mental half of the test can only start after you pass the physical part of the test. #b#t4031057##k will be the proof that you have indeed passed the test. I'll let #b#p1022000##k in advance that you're making your way there, so get ready. It won't be easy, but I have the utmost faith in you. Good luck.",
      to: "測驗的智慧部分,必須在你通過體能部分之後才能開始。#b#t4031057##k就是你確實通過測驗的證明。我會事先告訴#b#p1022000##k你正在前往的路上,所以做好準備吧。這不會輕鬆,但我對你有十足的信心。祝你好運。",
    },
    {
      from: "The Chief's Residence Council grants you #bconcession#k to make part of the #rcounteroffensive team against Zakum#k. Good luck on your journey ahead.",
      to: "長老議會授予你#b特許#k,讓你加入#r討伐札昆的反攻部隊#k。祝你前方的旅途一路順風。",
    },
    {
      from: "You're way too weak to make part of the #rcounteroffensive team against Zakum#k. Reach at least #blevel 50#k, then talk to me.",
      to: "你太弱了,還無法加入#r討伐札昆的反攻部隊#k。至少達到#b50 級#k,再來找我談。",
    },
  ],
};
