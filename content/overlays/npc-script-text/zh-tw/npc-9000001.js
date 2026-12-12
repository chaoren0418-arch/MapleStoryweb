/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9000001 — 活動嚮導 珍 Jean(週年活動).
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
  target: { source: "original", kind: "npc", id: 9000001 },
  strings: [
    {
      from: "Hey, I'm #bJean#k. I am waiting for my brother #bPaul#k. He is supposed to be here by now...",
      to: "嘿,我是#b珍#k。我在等我哥哥#b保羅#k,他照理說現在該到了……",
    },
    {
      from: "Hmm... What should I do? The event will start, soon... Many people went to participate in the event, so we better be hurry...",
      to: "嗯……我該怎麼辦?活動快要開始了……好多人都去參加活動了,我們最好快點……",
    },
    {
      from: "Hey... Why don't you go with me? I think my brother will come with other people.\r\n#L0##e1.#n#b What kind of an event is it?#k#l\r\n#L1##e2.#n#b Explain the event game to me.#k#l\r\n#L2##e3.#n#b Alright, let's go!#k#l",
      to: "嘿……你何不跟我一起去?我想我哥哥會和其他人一起來的。\r\n#L0##e1.#n#b這是什麼樣的活動?#k#l\r\n#L1##e2.#n#b跟我說明活動遊戲的玩法。#k#l\r\n#L2##e3.#n#b好,我們走吧!#k#l",
    },
    {
      from: "All this month, MapleStory Global is celebrating its 3rd anniversary! The GM's will be holding surprise GM Events throughout the event, so stay on your toes and make sure to participate in at least one of the events for great prizes!",
      to: "整個這個月,楓之谷都在歡慶三週年!GM 們會在活動期間舉辦各種驚喜 GM 活動,所以提高警覺,務必至少參加一場,就有機會拿到超棒獎品!",
    },
    {
      from: "There are many games for this event. It will help you a lot to know how to play the game before you play it. Choose the one you want to know more of! #b\r\n#L0# Ola Ola#l\r\n#L1# MapleStory Maple Physical Fitness Test#l\r\n#L2# Snow Ball#l\r\n#L3# Coconut Harvest#l\r\n#L4# OX Quiz#l\r\n#L5# Treasure Hunt#l#k",
      to: "這次活動有很多遊戲。開玩之前先了解玩法對你很有幫助。選一個你想多了解的吧!#b\r\n#L0#歐拉歐拉#l\r\n#L1#楓之谷體力測驗#l\r\n#L2#滾雪球#l\r\n#L3#椰子收穫祭#l\r\n#L4#OX快問快答#l\r\n#L5#尋寶#l#k",
    },
    {
      from: "Either the event has not been started, you already have the #bScroll of Secrets#k, or you have already participated in this event within the last 24 hours. Please try again later!",
      to: "可能是活動尚未開始、你已經持有#b祕密卷軸#k,或你在過去24小時內已經參加過這項活動了。請稍後再試!",
    },
    {
      from: "#b[Ola Ola]#k is a game where participants climb ladders to reach the top. Climb your way up and move to the next level by choosing the correct portal out of the numerous portals available. \r\n\r\nThe game consists of three levels, and the time limit is #b6 MINUTES#k. During [Ola Ola], you #bwon't be able to jump, teleport, haste, or boost your speed using potions or items#k. There are also trick portals that'll lead you to a strange place, so please be aware of those.",
      to: "#b〔歐拉歐拉〕#k是一種讓參加者爬梯子登頂的遊戲。一路往上爬,從眾多傳送門中選對正確的那個,前進到下一關。\r\n\r\n遊戲共三關,時間限制為#b6分鐘#k。在〔歐拉歐拉〕進行中,你#b無法跳躍、瞬間移動、加速,也無法用藥水或道具提升速度#k。還有會把你帶往奇怪地方的陷阱傳送門,請多加留意。",
    },
    {
      from: "#b[MapleStory Physical Fitness Test] is a race through an obstacle course#k much like the Forest of Patience. You can win it by overcoming various obstacles and reach the final destination within the time limit. \r\n\r\nThe game consists of four levels, and the time limit is #b15 MINUTES#k. During [MapleStory Physical Fitness Test], you won't be able to use teleport or haste.",
      to: "#b〔楓之谷體力測驗〕是一場穿越障礙賽道的競賽#k,很像忍耐的森林。你要克服各種障礙,在時限內抵達終點才能獲勝。\r\n\r\n遊戲共四關,時間限制為#b15分鐘#k。在〔楓之谷體力測驗〕進行中,你無法使用瞬間移動或加速。",
    },
    {
      from: "#b[Snowball]#k consists of two teams, Maple Team and Story Team, and the two teams duke it out to see #bwhich team rolled the snowball farther and bigger in a limited time#k. If the game cannot be decided within the time period, then the team that rolled the snowball farther wins. \r\n\r\nTo roll up the snow, attack it by pressing #bCtrl#k. All long-ranged attacks and skill-based attacks will not work here, #bonly the close-range attacks will work#k. \r\n\r\nIf a character touches the snowball, he/she'll be sent back to the starting point. Attack the snowman in front of the starting point to prevent the opposing team from rolling the snow forward. This is where a well-planned strategy works, as the team will decide whether to attack the snowball or the snowman.",
      to: "#b〔滾雪球〕#k分成楓葉隊與傳說隊兩隊,兩隊一較高下,看#b哪一隊在限定時間內把雪球滾得更遠、更大#k。如果在時限內無法分出勝負,就由把雪球滾得較遠的隊伍獲勝。\r\n\r\n要滾雪,就按#bCtrl#k攻擊它。所有遠距離攻擊和技能攻擊在這裡都無效,#b只有近距離攻擊有效#k。\r\n\r\n如果角色碰到雪球,就會被送回起點。攻擊起點前方的雪人,可以阻止對手把雪往前滾。這正是縝密策略發揮作用的地方,因為隊伍得決定要攻擊雪球還是雪人。",
    },
    {
      from: "#b[Coconut Harvest]#k consists of two teams, Maple Team and Story Team, and the two teams duke it out to see #bwhich team gathers up the most coconuts#k. The time limit is #b5 MINUTES#k. If the game ends in a tie, an additional 2 minutes will be awarded to determine the winner. If, for some reason, the score stays tied, then the game will end in a draw. \r\n\r\nAll long-range attacks and skill-based attacks will not work here, #bonly the close-range attacks will work#k. If you don't have a weapon for the close-range attacks, you can purchase them through an NPC within the event map. No matter the level of character, the weapon, or skills, all damages applied will be the same.\r\n\r\nBeware of the obstacles and traps within the map. If the character dies during the game, the character will be eliminated from the game. The player who strikes last before the coconut drops wins. Only the coconuts that hit the ground counts, which means the ones that do not fall off the tree, or the occasional explosion of the coconuts WILL NOT COUNT. There's also a hidden portal at one of the shells at the bottom of the map, so use that wisely!",
      to: "#b〔椰子收穫祭〕#k分成楓葉隊與傳說隊兩隊,兩隊一較高下,看#b哪一隊採集到最多椰子#k。時間限制為#b5分鐘#k。如果遊戲以平手結束,會追加2分鐘來決定勝負。若因故仍舊平手,遊戲就以和局收場。\r\n\r\n所有遠距離攻擊和技能攻擊在這裡都無效,#b只有近距離攻擊有效#k。如果你沒有近距離攻擊的武器,可以透過活動地圖內的NPC購買。無論角色等級、武器或技能為何,所造成的傷害都一樣。\r\n\r\n小心地圖內的障礙與陷阱。如果角色在遊戲中死亡,就會被淘汰。在椰子掉落前最後一擊的玩家獲勝。只有落地的椰子才算數,也就是說,沒從樹上掉下來的、或偶爾爆開的椰子都不算。地圖底部某個貝殼裡還藏著一個隱藏傳送門,好好善用吧!",
    },
    {
      from: "#b[OX Quiz]#k is a game of MapleStory smarts through X's and O's. Once you join the game, turn on the minimap by pressing #bM#k to see where the X and O are. A total of #r10 questions#k will be given, and the character that answers them all correctly wins the game. \r\n\r\nOnce the question is given, use the ladder to enter the area where the correct answer may be, be it X or O. If the character does not choose an answer or is hanging on the ladder past the time limit, the character will be eliminated. Please hold your position until [CORRECT] is off the screen before moving on. To prevent cheating of any kind, all types of chatting will be turned off during the OX Quiz.",
      to: "#b〔OX快問快答〕#k是一場考驗楓之谷知識的O與X遊戲。加入遊戲後,按#bM#k打開小地圖,看清楚X和O在哪裡。總共會出#r10道題目#k,全部答對的角色獲勝。\r\n\r\n題目出現後,利用梯子進入你認為是正確答案的區域,不論是X還是O。如果角色沒有選擇答案,或超過時限還掛在梯子上,就會被淘汰。在〔正確〕字樣從畫面消失之前,請守住你的位置再移動。為防止任何作弊,OX快問快答進行中將關閉所有聊天功能。",
    },
    {
      from: "#b[Treasure Hunt]#k is a game in which your goal is to find the #btreasure scrolls#k that are hidden all over the map #rin 10 minutes#k. There will be a number of mysterious treasure chests hidden away, and once you break them apart, many items will surface from the chest. Your job is to pick out the treasure scroll from those items. \r\nTreasure chests can be destroyed using #bregular attacks#k, and once you have the treasure scroll in possession, you can trade it for the Scroll of Secrets through an NPC that's in charge of trading items. The trading NPC can be found on the Treasure Hunt map, but you can also trade your scroll through #bVikin#k of Lith Harbor.\r\n\r\nThis game has its share of hidden portals and hidden teleporting spots. To use them, press the #bup arrow#k at a certain spot, and you'll be teleported to a different place. Try jumping around, for you may also run into hidden stairs or ropes. There will also be a treasure chest that'll take you to a hidden spot, and a hidden chest that can only be found through the hidden portal, so try looking around.\r\n\r\nDuring the game of Treasure Hunt, all attack skills will be #rdisabled#k, so please break the treasure chest with the regular attack.",
      to: "#b〔尋寶〕#k是一種目標在於#r10分鐘內#k找出藏在地圖各處#b寶藏卷軸#k的遊戲。地圖上會藏著數個神祕寶箱,打破它們後,箱子裡會出現許多道具。你的任務就是從中挑出寶藏卷軸。\r\n寶箱可用#b一般攻擊#k破壞,取得寶藏卷軸後,就能透過負責交換道具的NPC把它換成祕密卷軸。交換NPC位於尋寶地圖上,不過你也可以透過維多利亞港的#b維京#k交換你的卷軸。\r\n\r\n這個遊戲也有隱藏傳送門與隱藏傳送點。要使用它們,在特定地點按#b向上方向鍵#k,就會被傳送到別的地方。試著四處跳跳看,說不定還會找到隱藏的樓梯或繩索。還有一個寶箱會把你帶往隱藏地點,以及一個只能透過隱藏傳送門才找得到的隱藏寶箱,四處找找吧。\r\n\r\n尋寶遊戲進行中,所有攻擊技能都會#r被禁用#k,所以請用一般攻擊破壞寶箱。",
    },
  ],
};
