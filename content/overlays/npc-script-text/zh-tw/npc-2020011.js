/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2020011 — 盜賊長老 (三轉).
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
  target: { source: "original", kind: "npc", id: 2020011 },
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
      from: "You have officially been anointed as a #bHermit#k from here on out. The skill book introduces a slew of new attacking skills for Hermits using shadows as a way of duplication and replacement, including such skills as #bShadow Meso#k (replacing MP with mesos and attack monsters with the damage based on the amount of mesos thrown) and #bCopy cat#k (creating a shadow that mimics every move, enabling a Hermit to attack a monster as if two Hermits are there). Use those skills to take on the monsters that may have been difficult to conquer before.",
      to: "你正式受封為#b俠盜#k。這本技能書為俠盜引進了一連串以影子作為複製與替身手段的全新攻擊技能,包括像是#b金錢暗器#k(以金錢取代 MP,依丟出的金錢數量決定傷害來攻擊怪物)和#b分身術#k(製造一個模仿你每個動作的影子,讓俠盜能像有兩名俠盜同時出手般攻擊怪物)這類技能。用這些技能去挑戰那些以前或許難以征服的怪物吧。",
    },
    {
      from: "You have officially been anointed as a #bChief Bandit#k from here on out. One of the new additions to the skill book is a skill called #bBand of Thieves#k, in which you can summon fellow Bandits to attack multiple monsters at once. Chief Bandits can also utilize mesos in numerous ways, from attacking monsters (#bMeso Explosion#k, which explodes the mesos on the ground), to defending yourself (#bMeso Guard#k, which decreases the weapon damage).",
      to: "你正式受封為#b盜賊首領#k。技能書中的新成員之一,是一個叫#b群盜#k的技能,你能召喚盜賊同夥一次攻擊多隻怪物。盜賊首領也能以各種方式運用金錢,從攻擊怪物(#b金錢爆破#k,引爆地上的金錢),到防禦自身(#b金錢護盾#k,降低所受的武器傷害)。",
    },
    {
      from: "I've also given you some SP and AP; this should get you started. You have now become a powerful, powerful thief, indeed. Remember, though, that the real world will be awaiting your arrival with even tougher obstacles to overcome. Once you feel like you cannot train yourself to reach a higher place, then, and only then, come see me. I'll be here waiting.",
      to: "我也給了你一些 SP 和 AP;這應該能讓你有個開始。你如今確實已成為一名強大、無比強大的盜賊。不過請記住,現實世界正等著你的到來,還有更嚴峻的難關等你去克服。等到你覺得再也無法把自己鍛鍊到更高境界時,到那時,也唯有到那時,再來找我。我會在這裡等你。",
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
      from: "Go, talk with #b#p1052001##k and bring me #b#t4031057##k.",
      to: "去找#b#p1052001##k談談,然後把#b#t4031057##k帶回來給我。",
    },
    {
      from: "Go, talk with #b#p2030006##k and bring me #b#t4031058##k.",
      to: "去找#b#p2030006##k談談,然後把#b#t4031058##k帶回來給我。",
    },
    {
      from: "Welcome. I'm #b#p2020011##k, the chief of all thieves, ready to share my street knowledge and hard knock life to those willing to listen. You seem ready to make the leap forward, the one ready to take on the challenges of the 3rd job advancement. Too many thieves have come and gone, unable to meet the standards of achieving the 3rd job advancement. What about you? Are you ready to be tested and make the 3th job advancement?",
      to: "歡迎。我是#b#p2020011##k,所有盜賊的長老,隨時準備把我的街頭智慧與人生歷練分享給願意聆聽的人。你看起來已經準備好向前躍進,準備迎接第三次轉職的挑戰。太多盜賊來來去去,都無法達到完成第三次轉職的標準。你呢?你準備好接受考驗、進行第三次轉職了嗎?",
    },
    {
      from: "Good. You will be tested on two important aspects of the thief: strength and wisdom. I'll now explain to you the physical half of the test. Remember #b#p1052001##k from Kerning City? Go see him, and he'll give you the details on the first half of the test. Please complete the mission, and get #b#t4031057##k from #p1052001#.",
      to: "很好。你將在盜賊最重要的兩個面向上受測:力量與智慧。現在我先向你說明測驗的體能部分。還記得墮落城市的#b#p1052001##k嗎?去找他,他會告訴你前半段測驗的細節。請完成任務,並從#p1052001#那裡取得#b#t4031057##k。",
    },
    {
      from: "The mental half of the test can only start after you pass the physical part of the test. #b#t4031057##k will be the proof that you have indeed passed the test. I'll let #b#p1052001##k in advance that you're making your way there, so get ready. It won't be easy, but I have the utmost faith in you. Good luck.",
      to: "測驗的智慧部分,必須在你通過體能部分之後才能開始。#b#t4031057##k就是你確實通過測驗的證明。我會事先告訴#b#p1052001##k你正在前往的路上,所以做好準備吧。這不會輕鬆,但我對你有十足的信心。祝你好運。",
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
