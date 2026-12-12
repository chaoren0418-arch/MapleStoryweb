/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1032001 — 魔法師轉職官(魔法森林).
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
  target: { source: "original", kind: "npc", id: 1032001 },
  strings: [
    {
      from: "I see you have done well. I will allow you to take the next step on your long road.",
      to: "我看你表現得很好。我允許你在這條漫長的道路上邁出下一步。",
    },
    { from: "Go and see the #b#p1072001##k.", to: "去找#b#p1072001##k吧。" },
    {
      from: "The progress you have made is astonishing.",
      to: "你的進步實在驚人。",
    },
    {
      from: "There you are. A few days ago, #b#p2020009##k of Ossyria talked to me about you. I see that you are interested in making the leap to the enlightened of the third job advancement for magicians. To archieve that goal, I will have to test your strength in order to see whether you are worthy of the advancement. There is an opening in the middle of a deep forest of evil in Victoria Island, where it'll lead you to a secret passage. Once inside, you'll face a clone of myself. Your task is to defeat him and bring #b#t4031059##k back with you.",
      to: "你來啦。幾天前,奧斯里亞的#b#p2020009##k跟我提起了你。我知道你有意邁向魔法師第三次轉職那開悟的境界。為了達成這個目標,我必須測試你的實力,看看你是否配得上這次轉職。在維多利亞島一座邪惡深林的中央有個開口,會通往一條祕密通道。進去之後,你會面對我的一個分身。你的任務是打敗他,並把#b#t4031059##k帶回來給我。",
    },
    {
      from: "Please, bring me the #b#t4031059##k from my clone. You can find him inside a hole in space which is deep in a forest of evil.",
      to: "請從我的分身那裡把#b#t4031059##k帶來給我。你可以在邪惡森林深處的一個空間裂縫裡找到他。",
    },
    {
      from: "Nice work. You have defeated my clone and brought #b#t4031059##k back safely. You have now proven yourself worthy of the 3rd job advancement from the physical standpoint. Now you should give this necklace to #b#p2020011##k in Ossyria to take on the second part of the test. Good luck. You'll need it.",
      to: "幹得好。你打敗了我的分身,並把#b#t4031059##k平安帶了回來。你已經在實力上證明了自己配得上第三次轉職。現在,你應該把這條項鍊交給奧斯里亞的#b#p2020011##k,去進行測驗的第二階段。祝你好運,你會需要的。",
    },
    { from: "You have chosen wisely.", to: "你做了明智的選擇。" },
    {
      from: "Sorry, you don't have enough mesos to purchase your place on the Hall of Fame.",
      to: "抱歉,你的楓幣不足,無法買下名人堂的位置。",
    },
    {
      from: "There you go! Hope you will like it.",
      to: "拿去吧!希望你會喜歡。",
    },
    {
      from: "Sorry, the Hall of Fame is currently full...",
      to: "抱歉,名人堂目前已經額滿了……",
    },
    {
      from: "You know there is no other choice...",
      to: "你知道,沒有別的選擇了……",
    },
    {
      from: "Oh...! You look like someone that can definitely be a part of us... all you need is a little sinister mind, and... yeah... so, what do you think? Wanna be the Magician?",
      to: "喔……!你看起來正是能加入我們的人……你只需要一點點陰暗的心思,還有……對……那麼,你覺得如何?想成為魔法師嗎?",
    },
    {
      from: "Train a bit more until you reach the base requirements and I can show you the way of the #rMagician#k.",
      to: "再多鍛鍊一下,等你達到基本條件,我就能帶你走上#r魔法師#k之路。",
    },
    {
      from: "Alright, from here out, you are a part of us! You'll be living the life of a wanderer at ..., but just be patient as soon, you'll be living the high life. Alright, it ain't much, but I'll give you some of my abilities... HAAAHHH!!!",
      to: "好,從現在起,你就是我們的一份子了!你將過著漫遊者的生活,不過再忍耐一下,很快你就能過上好日子。好啦,雖然不多,但我把我的一些能力傳給你……哈啊啊啊!!!",
    },
    {
      from: "Make some room in your inventory and talk back to me.",
      to: "把道具欄空出一些位置,再回來跟我說話。",
    },
    {
      from: "You've gotten much stronger now. Plus every single one of your inventories have added slots. A whole row, to be exact. Go see for it yourself. I just gave you a little bit of #bSP#k. When you open up the #bSkill#k menu on the lower left corner of the screen, there are skills you can learn by using SP's. One warning, though: You can't raise it all together all at once. There are also skills you can acquire only after having learned a couple of skills first.",
      to: "你現在變強了不少。而且你每一個道具欄都多了格子,整整一排喔,自己去看看吧。我剛剛給了你一點#bSP#k。當你打開畫面左下角的#b技能#k視窗,就會看到一些可以用SP學習的技能。不過有一點要提醒你:你沒辦法一次把它們全部點滿。有些技能也必須先學會前幾個技能後才能習得。",
    },
    {
      from: "But remember, skills aren't everything. Your stats should support your skills as a Magician, also. Magicians use INT as their main stat, and LUK as their secondary stat. If raising stats is difficult, just use #bAuto-Assign#k",
      to: "但記住,技能並不是一切。身為魔法師,你的能力值也要能支撐你的技能。魔法師以智力(INT)為主屬性、幸運(LUK)為次屬性。如果不知道怎麼分配能力值,就使用#b自動分配#k吧。",
    },
    {
      from: "Now, one more word of warning to you. If you fail in battle from this point on, you will lose a portion of your total EXP. Be extra mindful of this, since you have less HP than most.",
      to: "還有一個提醒。從現在起,如果你在戰鬥中倒下,會失去一部分的總經驗值。你的HP比大多數人都低,這點要格外當心。",
    },
    {
      from: "This is all I can teach you. Good luck on your journey, young Magician.",
      to: "我能教你的就這些了。祝你旅途順利,年輕的魔法師。",
    },
    {
      from: "Alright, when you have made your decision, click on [I'll choose my occupation] at the bottom.#b\r\n#L0#Please explain to me what being the Wizard (Fire / Poison) is all about.\r\n#L1#Please explain to me what being the Wizard (Ice / Lighting) is all about.\r\n#L2#Please explain to me what being the Cleric is all about.\r\n#L3#I'll choose my occupation!",
      to: "好,等你做好決定後,點選下方的〔我要選擇我的職業〕。#b\r\n#L0#請向我說明「巫師(火、毒)」是怎樣的職業。\r\n#L1#請向我說明「巫師(冰、雷)」是怎樣的職業。\r\n#L2#請向我說明「僧侶」是怎樣的職業。\r\n#L3#我要選擇我的職業!",
    },
    {
      from: "Good decision. You look strong, but I need to see if you really are strong enough to pass the test, it's not a difficult test, so you'll do just fine. Here, take my letter first... make sure you don't lose it!",
      to: "好決定。你看起來很強,不過我得確認你是不是真的夠強、能通過測驗,這不是什麼難的測驗,你一定沒問題。來,先收下我的信……可別弄丟了!",
    },
    {
      from: "Please get this letter to #b#p1072001##k who's around #b#m101020000##k near Ellinia. He is taking care of the job of an instructor in place of me. Give him the letter and he'll test you in place of me. Best of luck to you.",
      to: "請把這封信送去給在魔法森林附近#b#m101020000##k一帶的#b#p1072001##k。他代替我擔任指導員的工作。把信交給他,他會替我測試你。祝你好運。",
    },
    {
      from: "Please, make some space in your inventory.",
      to: "請把道具欄空出一些位置。",
    },
    {
      from: "Magicians that master #rFire/Poison-based magic#k.\r\n\r\n#bWizards#k are a active class that deal magical, elemental damage. These abilities grants them a significant advantage against enemies weak to their element. With their skills #rMeditation#k and #rSlow#k, #bWizards#k can increase their magic attack and reduce the opponent's mobility. #bFire/Poison Wizards#k contains a powerful flame arrow attack and poison attack.",
      to: "精通#r火、毒系魔法#k的魔法師。\r\n\r\n#b巫師#k是施展魔法屬性傷害的主動型職業。這些能力讓他們在面對屬性相剋的敵人時佔有明顯優勢。透過#r冥想術#k與#r緩慢術#k,#b巫師#k能提升自身的魔法攻擊力並降低對手的行動力。#b火、毒巫師#k擁有強力的火焰箭攻擊與毒攻擊。",
    },
    {
      from: "Magicians that master #rIce/Lightning-based magic#k.\r\n\r\n#bWizards#k are a active class that deal magical, elemental damage. These abilities grants them a significant advantage against enemies weak to their element. With their skills #rMeditation#k and #rSlow#k, #bWizards#k can increase their magic attack and reduce the opponent's mobility. #bIce/Lightning Wizards#k have a freezing ice attack and a striking lightning attack.",
      to: "精通#r冰、雷系魔法#k的魔法師。\r\n\r\n#b巫師#k是施展魔法屬性傷害的主動型職業。這些能力讓他們在面對屬性相剋的敵人時佔有明顯優勢。透過#r冥想術#k與#r緩慢術#k,#b巫師#k能提升自身的魔法攻擊力並降低對手的行動力。#b冰、雷巫師#k擁有冰凍的寒冰攻擊與震擊的閃電攻擊。",
    },
    {
      from: "Magicians that master #rHoly magic#k.\r\n\r\n#bClerics#k are a powerful supportive class, bound to be accepted into any Party. That's because the have the power to #rHeal#k themselves and others in their party. Using #rBless#k, #bClerics#k can buff the attributes and reduce the amount of damage taken. This class is on worth going for if you find it hard to survive. #bClerics#k are especially effective against undead monsters.",
      to: "精通#r神聖魔法#k的魔法師。\r\n\r\n#b僧侶#k是強大的輔助型職業,在任何隊伍裡都廣受歡迎。這是因為他們擁有為自己與隊友#r治癒#k的力量。透過#r祝福術#k,#b僧侶#k能強化屬性並減少所受的傷害。如果你覺得難以生存,這個職業很值得考慮。#b僧侶#k對不死系怪物尤其有效。",
    },
    {
      from: "Now... have you made up your mind? Please choose the job you'd like to select for your 2nd job advancement. #b\r\n#L0#Wizard (Fire / Poison)\r\n#L1#Wizard (Ice / Lighting)\r\n#L2#Cleric",
      to: "那麼……你決定好了嗎?請選擇你第二次轉職想選的職業。#b\r\n#L0#巫師(火、毒)\r\n#L1#巫師(冰、雷)\r\n#L2#僧侶",
    },
    {
      from: "I have also given you a little bit of #bSP#k. Open the #bSkill Menu#k located at the bottomleft corner. you'll be able to boost up the newer acquired 2nd level skills. A word of warning, though. You can't boost them up all at once. Some of the skills are only available after you have learned other skills. Make sure you remember that.",
      to: "我也給了你一點#bSP#k。打開畫面左下角的#b技能視窗#k,你就能強化剛習得的第二轉職技能。不過有一點要提醒你,你沒辦法一次全部點滿。有些技能必須先學會其他技能後才能使用,這點務必記住。",
    },
    {
      from: "Since he is a clone of myself, you can expect a tough battle ahead. He uses a number of special attacking skills unlike any you have ever seen, and it is your task to successfully take him one on one. There is a time limit in the secret passage, so it is crucial that you defeat him within the time limit. I wish you the best of luck, and I hope you bring the #b#t4031059##k with you.",
      to: "既然他是我的分身,你可以預期會是一場硬仗。他會使出一連串你前所未見的特殊攻擊技能,而你的任務就是成功地一對一擊敗他。祕密通道裡有時間限制,所以務必在時限內打敗他。祝你好運,也希望你能把#b#t4031059##k帶回來。",
    },
  ],
};
