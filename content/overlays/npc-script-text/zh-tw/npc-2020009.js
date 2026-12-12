/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2020009 — 魔法師長老 (三轉).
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
  target: { source: "original", kind: "npc", id: 2020009 },
  strings: [
    { from: "Hi there.", to: "你好。" },
    { from: "Make up your mind.", to: "請你下定決心。" },
    {
      from: "Great job completing the mental part of the test. You have wisely answered all the questions correctly. I must say, I am quite impressed with the level of wisdom you have displayed there. Please hand me the necklace first, before we takeon the next step.",
      to: "智慧測驗完成得相當漂亮。你明智地答對了所有問題。我必須說,你所展現的智慧令我相當佩服。在我們進行下一步之前,請先把項鍊交給我。",
    },
    {
      from: "Okay! Now, you'll be transformed into a much more powerful adventurer through me. Before doing that, though, please make sure your SP has been thoroughly used, You'll need to use up at least all of SP's gained until level 70 to make the 3rd job advancement. Oh, and since you have already chosen your path of the occupation by the 2nd job adv., you won't have to choose again for the 3rd job adv. Do you want to do it right now?",
      to: "好!現在,我要透過我讓你蛻變成更強大的冒險家。不過在那之前,請確定你的 SP 已經徹底用完。要進行第三次轉職,你至少得用掉在 70 級前所獲得的全部 SP。喔,還有,既然你在第二次轉職時就已經選定了職業的道路,第三次轉職就不必再選一次了。你想現在就進行嗎?",
    },
    {
      from: "Please, use all your SP before continuing.",
      to: "請在繼續之前先用完你所有的 SP。",
    },
    {
      from: "You're the #bMage of Fire and Poison#k from here on out. The new skill book features new and improved fire and poison based spells, and skills such as #bElement Amplification#k (improved element-based spells) and #bSpell Booster#k (improves the overall speed of your attacking spells) will enable you to attack the monsters quickly and effectively. Defensive spells such as #bPartial Resistance#k (allows you to become stronger against certain elemental-based attacks) and #bSeal#k (seals up the monster) will help negate the one weakness Mages possess: lack of HP.",
      to: "從現在起你就是#b火毒巫師#k了。全新的技能書收錄了改良過的火屬性與毒屬性咒語,而像是#b屬性強化#k(提升屬性咒語)和#b魔法加速#k(整體加快你的攻擊咒語速度)這類技能,能讓你迅速而有效地攻擊怪物。而像#b部分抗性#k(讓你對特定屬性攻擊更具抵抗力)和#b封印#k(封印怪物)這類防禦咒語,則能彌補巫師唯一的弱點:HP 不足。",
    },
    {
      from: "You're the #bMage of Ice and Lightning#k from here on out. The new skill book features new and improved ice and lightning based spells, and skills such as #bElement Amplification#k (improved element-based spells) and #bSpell Booster#k (improves the overall speed of your attacking spells) will enable you to attack the monsters quickly and effectively. Defensive spells such as #bPartial Resistance#k (allows you to become stronger against certain elemental-based attacks) and #bSeal#k (seals up the monster) will help negate the one weakness Mages possess: lack of HP.",
      to: "從現在起你就是#b冰雷巫師#k了。全新的技能書收錄了改良過的冰屬性與雷屬性咒語,而像是#b屬性強化#k(提升屬性咒語)和#b魔法加速#k(整體加快你的攻擊咒語速度)這類技能,能讓你迅速而有效地攻擊怪物。而像#b部分抗性#k(讓你對特定屬性攻擊更具抵抗力)和#b封印#k(封印怪物)這類防禦咒語,則能彌補巫師唯一的弱點:HP 不足。",
    },
    {
      from: "You're #bPriest#k from here on out. The new skill book features new and improved holy spells such as #bShining Ray#k and #bSummon Dragon#k, and skills such as #bMystic Door#k (creates a door for the exit to the nearest town) and #bHoly Symbol#k (improves the EXP gained) can be vital to the party play. Off-beat spells such as #bDoom#k (turn monsters into snails) separates Priests from other jobs as the most different of all.",
      to: "從現在起你就是#b祭司#k了。全新的技能書收錄了改良過的神聖咒語,例如#b聖光術#k和#b召喚獸#k,而像是#b傳送門#k(開啟一扇通往最近城鎮出口的門)和#b聖言術#k(提升獲得的經驗值)這類技能,對組隊遊玩可能至關重要。而像#b變異術#k(把怪物變成蝸牛)這類別出心裁的咒語,則讓祭司成為所有職業中最與眾不同的一個。",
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
      from: "Go, talk with #b#p1032001##k and bring me #b#t4031057##k.",
      to: "去找#b#p1032001##k談談,然後把#b#t4031057##k帶回來給我。",
    },
    {
      from: "Go, talk with #b#p2030006##k and bring me #b#t4031058##k.",
      to: "去找#b#p2030006##k談談,然後把#b#t4031058##k帶回來給我。",
    },
    {
      from: "Welcome. I'm #b#p2020009##k, the chief of all magicians, ready to share my street knowledge and hard knock life to those willing to listen. You seem ready to make the leap forward, the one ready to take on the challenges of the 3rd job advancement. Too many magicians have come and gone, unable to meet the standards of achieving the 3rd job advancement. What about you? Are you ready to be tested and make the 3th job advancement?",
      to: "歡迎。我是#b#p2020009##k,所有魔法師的長老,隨時準備把我的街頭智慧與人生歷練分享給願意聆聽的人。你看起來已經準備好向前躍進,準備迎接第三次轉職的挑戰。太多魔法師來來去去,都無法達到完成第三次轉職的標準。你呢?你準備好接受考驗、進行第三次轉職了嗎?",
    },
    {
      from: "Good. You will be tested on two important aspects of a magician: strength and wisdom. I'll now explain to you the physical half of the test. Remember #b#p1032001##k from Ellinia? Go see him, and he'll give you the details on the first half of the test. Please complete the mission, and get #b#t4031057##k from #p1032001#.",
      to: "很好。你將在魔法師最重要的兩個面向上受測:力量與智慧。現在我先向你說明測驗的體能部分。還記得魔法森林的#b#p1032001##k嗎?去找他,他會告訴你前半段測驗的細節。請完成任務,並從#p1032001#那裡取得#b#t4031057##k。",
    },
    {
      from: "The mental half of the test can only start after you pass the physical part of the test. #b#t4031057##k will be the proof that you have indeed passed the test. I'll let #b#p1032001##k in advance that you're making your way there, so get ready. It won't be easy, but I have the utmost faith in you. Good luck.",
      to: "測驗的智慧部分,必須在你通過體能部分之後才能開始。#b#t4031057##k就是你確實通過測驗的證明。我會事先告訴#b#p1032001##k你正在前往的路上,所以做好準備吧。這不會輕鬆,但我對你有十足的信心。祝你好運。",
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
