/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1022000 — 劍士轉職官(勇士之村).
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
  target: { source: "original", kind: "npc", id: 1022000 },
  strings: [
    {
      from: "Oh... you came back safe! I knew you'd breeze through. I'll admit, you are a strong, formidable Warrior! Alright, I'll make you an even stronger Warrior than you already are. But before that, you need to choose one of the three paths that you'll be given. It isn't going to be easy, so if you have and questions, feel free to ask.",
      to: "喔……你平安回來了!我就知道你能輕鬆過關。我承認,你是個強大又可畏的劍士!好,我會讓你變成比現在更強的劍士。不過在那之前,你得從眼前的三條路中選擇一條。這不會是容易的決定,所以如果有任何問題,儘管問吧。",
    },
    { from: "Go and see the #b#p1072000##k.", to: "去找#b#p1072000##k吧。" },
    {
      from: "The progress you have made is astonishing.",
      to: "你的進步實在驚人。",
    },
    {
      from: "I was waiting for you. Few days ago, I heard about you from #b#p2020008##k in Ossyria. Well... I'd like to test your strength. There is a secret passage near the ant tunnel. Nobody but you can go into that passage. If you go into the passage, you will meat my the other self. Beat him and bring #b#t4031059##k to me.",
      to: "我一直在等你。幾天前,我從奧斯里亞的#b#p2020008##k那裡聽說了你。嗯……我想測試一下你的實力。螞蟻洞附近有一條祕密通道,除了你之外沒人能進去。進入那條通道後,你會遇見我的分身。打敗他,把#b#t4031059##k帶來給我。",
    },
    {
      from: "Please, bring me the #b#t4031059##k.",
      to: "請把#b#t4031059##k帶來給我。",
    },
    {
      from: "Wow... You beat my the other self and brought #b#t4031059##k to me. Good! this surely proves your strength. In terms of strength, you are ready to advance to 3th job. As I promised, I will give #b#t4031057##k to you. Give this necklace to #b#p2020008##k in Ossyria and you will be able to take second test of 3rd job advancement. Good Luck~",
      to: "哇……你打敗了我的分身,還把#b#t4031059##k帶來給我。很好!這確實證明了你的實力。就實力而言,你已經準備好進行第三次轉職了。如同我答應過的,我把#b#t4031057##k給你。把這條項鍊交給奧斯里亞的#b#p2020008##k,你就能接受第三次轉職的第二階段測驗。祝你好運~",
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
      from: "Make up your mind and visit me again.",
      to: "想清楚之後再來找我吧。",
    },
    {
      from: "It is an important and final choice. You will not be able to turn back.",
      to: "這是個重要且最終的選擇,你將無法回頭。",
    },
    {
      from: "Train a bit more until you reach the base requirements and I can show you the way of the #rWarrior#k.",
      to: "再多鍛鍊一下,等你達到基本條件,我就能帶你走上#r劍士#k之路。",
    },
    {
      from: "From here on out, you are going to the Warrior path. This is not an easy job, but if you have discipline and confidence in your own body and skills, you will overcome any difficulties in your path. Go, young Warrior!",
      to: "從現在起,你要走上劍士之路了。這不是一份輕鬆的職業,但只要你有紀律,並對自己的身體與技術有信心,就能克服路上的任何困難。去吧,年輕的劍士!",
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
      from: "Now a reminder. Once you have chosen, you cannot change up your mind and try to pick another path. Go now, and live as a proud Warrior.",
      to: "再提醒你一次。一旦選擇了,你就不能改變心意去選另一條路。去吧,以身為劍士為傲地活下去。",
    },
    {
      from: "Alright, when you have made your decision, click on [I'll choose my occupation] at the bottom.#b\r\n#L0#Please explain to me what being the Fighter is all about.\r\n#L1#Please explain to me what being the Page is all about.\r\n#L2#Please explain to me what being the Spearman is all about.\r\n#L3#I'll choose my occupation!",
      to: "好,等你做好決定後,點選下方的〔我要選擇我的職業〕。#b\r\n#L0#請向我說明「鬥士」是怎樣的職業。\r\n#L1#請向我說明「騎士」是怎樣的職業。\r\n#L2#請向我說明「槍騎士」是怎樣的職業。\r\n#L3#我要選擇我的職業!",
    },
    {
      from: "Good decision. You look strong, but I need to see if you really are strong enough to pass the test, it's not a difficult test, so you'll do just fine. Here, take my letter first... make sure you don't lose it!",
      to: "好決定。你看起來很強,不過我得確認你是不是真的夠強、能通過測驗,這不是什麼難的測驗,你一定沒問題。來,先收下我的信……可別弄丟了!",
    },
    {
      from: "Please get this letter to #b#p1072000##k who's around #b#m102020300##k near Perion. He is taking care of the job of an instructor in place of me. Give him the letter and he'll test you in place of me. Best of luck to you.",
      to: "請把這封信送去給在勇士之村附近#b#m102020300##k一帶的#b#p1072000##k。他代替我擔任指導員的工作。把信交給他,他會替我測試你。祝你好運。",
    },
    {
      from: "Please, make some space in your inventory.",
      to: "請把道具欄空出一些位置。",
    },
    {
      from: "Warriors that master #rSwords or Axes#k.\r\n\r\n#rFighters#k get #bRage#k, which boosts your party's weapon attack by 10. During 2nd job this is strongly appreciated, as it is free (except for -10 wep def, which is not going to impact the damage you take much at all), takes no Use slots and increases each party member's damage (except Mages) by several hundreds. The other classes can give themselves a weapon attack boost as well, but need items to do so. #rFighters#k also get #bPower Guard#k, reducing touch damage by 40% and deals it back to the monster. This is the main reason why #rFighters#k are considered soloers is because this reduces pot costs immensely.",
      to: "精通#r劍或斧#k的劍士。\r\n\r\n#r鬥士#k能學到#b憤怒#k,可讓隊伍的武器攻擊力提升10。在二轉階段這非常受用,因為它免費(除了-10武器防禦,但那幾乎不影響你受到的傷害)、不佔使用道具欄,還能讓每位隊員(魔法師除外)的傷害提升數百點。其他職業雖然也能自行提升武器攻擊力,卻需要道具才行。#r鬥士#k還能學到#b強力防禦#k,可減少40%的接觸傷害並反彈給怪物。這正是#r鬥士#k被視為單練職業的主因,因為它大幅降低了補品花費。",
    },
    {
      from: "Warriors that master #rSwords or Maces/Blunt weapons#k.\r\n\r\n#rPages#k get #bThreaten#k, a skill that lowers the enemies' weapon defense and weapon attack by 20; this is mostly used to lower damage dealt to you. Pages also get #bPower Guard#k, reducing touch damage by 40% and deals it back to the monster. This is one of the main reason why #bPages/WKs#k are considered soloers, that's because this reduces pot costs immensely. Of course, constant KB and #bIce Charge#k helps also to the soloing factor.",
      to: "精通#r劍或鈍器#k的劍士。\r\n\r\n#r騎士#k能學到#b威嚇#k,可降低敵人的武器防禦與武器攻擊各20;這主要用來降低你所受的傷害。騎士同樣能學到#b強力防禦#k,減少40%接觸傷害並反彈給怪物。這也是#b騎士/白騎士#k被視為單練職業的主因之一,因為它大幅降低了補品花費。當然,持續的擊退與#b冰屬性攻擊#k也有助於單練。",
    },
    {
      from: "Warriors that master #rSpears or Polearms#k.\r\n\r\n#rSpearmen#k get #bHyper Body#k, which boosts your max HP/MP and that of your party by 60% when maxed. This skill is particularly useful for helping partied Thieves, Archers, and Mages to survive more hits from enemies and/or PQ bosses. They also get #bIron Will#k which gives +20 wep def and +20 mag def for 300 sec. It is basically a nerfed Bless with 100 seconds more duration but gives no accuracy or avoidability bonus. Even with this skill maxed, it isn't even close to being in the same league as Power Guard and is why Spearmen/Dark Knights are not considered a soloing class.",
      to: "精通#r槍或矛#k的劍士。\r\n\r\n#r槍騎士#k能學到#b超越肉體#k,點滿時可讓你與隊伍的最大HP/MP提升60%。這個技能對於幫助隊伍中的盜賊、弓箭手與魔法師多承受幾下敵人或組隊任務頭目的攻擊特別有用。他們還能學到#b鋼鐵意志#k,在300秒內提供+20武器防禦與+20魔法防禦。它基本上是削弱版的祝福術,持續時間多100秒,但不提供命中或迴避加成。就算點滿,也遠遠比不上強力防禦,這也是槍騎士/龍騎士不被視為單練職業的原因。",
    },
    {
      from: "Now... have you made up your mind? Please choose the job you'd like to select for your 2nd job advancement. #b\r\n#L0#Fighter\r\n#L1#Page\r\n#L2#Spearman",
      to: "那麼……你決定好了嗎?請選擇你第二次轉職想選的職業。#b\r\n#L0#鬥士\r\n#L1#騎士\r\n#L2#槍騎士",
    },
    {
      from: "Alright, you have now become the #bFighter#k. A fighter strives to become the strongest of the strong, and never stops fighting. Don't ever lose that will to fight, and push forward 24/7. I'll help you become even stronger than you already are.",
      to: "好,你現在成為#b鬥士#k了。鬥士追求成為強者中的強者,永不停止戰鬥。別失去那份戰鬥的意志,全天候勇往直前。我會幫你變得比現在更強。",
    },
    {
      from: "Alright, you have now become a #bPage#k! Pages have high intelligence and bravery, which I hope you'll employ throughout your journey to the right path. I'll help you become much stronger than you already are.",
      to: "好,你現在成為#b騎士#k了!騎士擁有高度的智慧與勇氣,希望你在踏上正道的旅途中能善加運用。我會幫你變得比現在更強。",
    },
    {
      from: "Alright, you have now become the #bSpearman#k. The Spearman use the power of darkness to take out the enemies, always in shadows... Please believe in yourself and your awesome power as you go in your journey. I'll help you become much stronger than you are right now.",
      to: "好,你現在成為#b槍騎士#k了。槍騎士運用黑暗的力量擊倒敵人,始終身處暗影之中……在旅途中請相信自己與你那份強大的力量。我會幫你變得比現在更強。",
    },
    {
      from: "I have also given you a little bit of #bSP#k. Open the #bSkill Menu#k located at the bottomleft corner. you'll be able to boost up the newer acquired 2nd level skills. A word of warning, though. You can't boost them up all at once. Some of the skills are only available after you have learned other skills. Make sure yo remember that.",
      to: "我也給了你一點#bSP#k。打開畫面左下角的#b技能視窗#k,你就能強化剛習得的第二轉職技能。不過有一點要提醒你,你沒辦法一次全部點滿。有些技能必須先學會其他技能後才能使用,這點務必記住。",
    },
    {
      from: "My the other self is quite strong. He uses many special skills and you should fight with him 1 on 1. However, people cannot stay long in the secret passage, so it is important to beat him ASAP. Well... Good luck I will look forward to you bringing #b#t4031059##k to me.",
      to: "我的分身相當強大。他會使出許多特殊技能,而你必須和他一對一戰鬥。不過,人無法在祕密通道裡久留,所以盡快打敗他很重要。那麼……祝你好運,我會期待你把#b#t4031059##k帶來給我。",
    },
  ],
};
