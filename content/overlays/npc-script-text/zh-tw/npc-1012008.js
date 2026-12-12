/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012008 — 小遊戲道具 NPC(弓箭手村).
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
  target: { source: "original", kind: "npc", id: 1012008 },
  strings: [
    {
      from: "Hey, you look like you need a breather from all that hunting. You should be enjoying the life, just like I am. Well, if you have a couple of items, I can trade you for an item you can play minigames with. Now... what can I do for you?#b\r\n#L0#Create a minigame item#l\r\n#L1#Explain to me what the minigames are about#l#k",
      to: "嘿,看你獵怪獵得有點累了,需要喘口氣吧。你該像我一樣好好享受生活。這樣吧,如果你有幾樣道具,我可以跟你換一些能玩小遊戲的道具。那麼……需要我幫你做什麼呢?#b\r\n#L0#製作小遊戲道具#l\r\n#L1#跟我說明一下小遊戲是什麼#l#k",
    },
    {
      from: "You want to make the minigame item? Minigames aren't something you can just go ahead and play right off the bat. For each minigame, you'll need a specific set of items. Which minigame it em do you want to make?#b\r\n#L4#Omok Set#l\r\n#L5#A Set of Match Cards#l#k",
      to: "你想製作小遊戲道具?小遊戲可不是你想玩就能馬上玩的。每種小遊戲都需要一組特定的道具。你想製作哪一種小遊戲道具呢?#b\r\n#L4#五子棋組合#l\r\n#L5#配對卡組合#l#k",
    },
    {
      from: "You want to learn more about the minigames? Awesome! Ask me anything. Which minigame do you want to know more about?#b\r\n#L2#Omok#l\r\n#L3#Match Cards#l#k",
      to: "你想多了解小遊戲?太好了!儘管問我。你想多了解哪一種小遊戲呢?#b\r\n#L2#五子棋#l\r\n#L3#配對卡#l#k",
    },
    {
      from: "Here are the rules for Omok, so listen carefully. Omok is a game in which you and your opponent take turns laying a piece on the table until someone finds a way to lay 5 consecutive pieces in a line, be it horizontal, diagonal, or vertical. For starters, only the ones with an #bOmok Set#k can open a game room.",
      to: "這是五子棋的規則,仔細聽好囉。五子棋是你和對手輪流在棋盤上落子,直到有一方以橫、斜或直的方向連成5顆棋子就獲勝。首先,只有擁有#b五子棋組合#k的人才能開設遊戲房間。",
    },
    {
      from: "Here are the rules for Match Cards, so listen carefully. As the name suggests, Match Cards is simply finding a matching pair among the number of cards laid on the table. When all the matching pairs are found, then the person with more matching pairs will win the game. Just like Omok, you'll need #bA set of Match Cards#k to open the game room.",
      to: "這是配對卡的規則,仔細聽好囉。顧名思義,配對卡就是在桌上擺放的牌中找出相配的一對。當所有成對的牌都被找出後,配對數較多的人就贏得遊戲。和五子棋一樣,你需要#b配對卡組合#k才能開設遊戲房間。",
    },
    {
      from: "You want to play #bOmok#k, huh? To play it, you'll need the Omok Set. Only the ones with that item can open the room for a game of Omok, and you can play this game almost anywhere except for a few places at the market place.",
      to: "你想玩#b五子棋#k啊?要玩的話,你需要五子棋組合。只有擁有這道具的人才能開設五子棋房間,而且除了市場的少數地點之外,你幾乎在任何地方都能玩這個遊戲。",
    },
    {
      from: "You want #bA set of Match Cards#k? Hmm...to make A set of Match Cards, you'll need some #bMonster Cards#k. Monster Card can be obtained by taking out the monsters all around the island. Collect 15 Monster Cards and you can make a set of A set of Match Cards.",
      to: "你想要#b配對卡組合#k?嗯……要製作配對卡組合,你需要一些#b怪物卡#k。怪物卡可以透過擊倒島上各處的怪物取得。收集15張怪物卡,就能製作一副配對卡組合。",
    },
    {
      from: "Every game of Omok will cost you #r100 mesos#k. Even if you don't have an #bOmok Set#k, you can enter the room and play. However, if you don't possess 100 mesos, then you won't be allowed to enter in the room at all. The person opening the game room also needs 100 mesos to open the room (or else there's no game). If you run out of mesos during the game, then you're automatically kicked out of the room!",
      to: "每玩一局五子棋都要花費#r100楓幣#k。就算你沒有#b五子棋組合#k,也可以進入房間遊玩。不過,要是你連100楓幣都沒有,就根本無法進入房間。開設遊戲房間的人同樣需要100楓幣才能開房(否則就沒得玩)。要是遊戲途中楓幣用光,你會立刻被踢出房間!",
    },
    {
      from: "Every game of Match Cards will cost you #r100 mesos#k. Even if you don't have #bA set of Match Cards#k, you can enter the room and play. However, if you don't possess 100 mesos, then you won't be allowed to enter in the room at all. The person opening the game room also needs 100 mesos to open the room (or else there's no game). If you run out of mesos during the game, then you're automatically kicked out of the room!",
      to: "每玩一局配對卡都要花費#r100楓幣#k。就算你沒有#b配對卡組合#k,也可以進入房間遊玩。不過,要是你連100楓幣都沒有,就根本無法進入房間。開設遊戲房間的人同樣需要100楓幣才能開房(否則就沒得玩)。要是遊戲途中楓幣用光,你會立刻被踢出房間!",
    },
    {
      from: "Enter the room, and when you're ready to play, click on #bReady#k.\r\nOnce the visitor clicks on #bReady#k, the room owner can press #bStart#k to begin the game. If an unwanted visitor walks in, and you don't want to play with that person, the room owner has the right to kick the visitor out of the room. There will be a square box with x written on the right of that person. Click on that for a cold goodbye, okay?",
      to: "進入房間後,準備好要開始時,就點選#b準備#k。\r\n當訪客點選#b準備#k後,房主就能按下#b開始#k來展開遊戲。如果有不想一起玩的訪客闖進來,房主有權把對方踢出房間。那個人的右邊會有一個標著 x 的方框,點下去就能冷冷地跟對方說再見,懂嗎?",
    },
    {
      from: "When the first game starts, #bthe room owner goes first#k. Beward that you'll be given a time limit, and you may lose your turn if you don't make your move on time. Normally, 3 x 3 is not allowed, but if there comes a point that it's absolutely necessary to put your piece there or face ending the game, then you can put it there. 3 x 3 is allowed as the last line of defense! Oh, and it won't count if it's #r6 or 7 straight#k. Only 5!",
      to: "第一局開始時,#b由房主先手#k。要注意會有時間限制,沒在時間內落子的話可能會失去該回合。一般來說不允許「三三」,但如果到了非得落在那裡、否則就會輸掉的關頭,還是可以落子。「三三」是最後的防守手段!還有,連成#r6或7顆#k是不算的,只有剛好5顆才算!",
    },
    {
      from: "Oh, and unlike Omok, when you create the game room for Match Cards, you'll need to set your game on the number of cards you'll use for the game. There are 3 modes avaliable, 3x4, 4x5, and 5x6, which will require 12, 20, and 30 cards respectively. Remember that you won't beable to change it up once the room is open, so if you really wish to change it up, you may have to close the room and open another one.",
      to: "喔,還有,和五子棋不同,開設配對卡房間時,你得設定這局要使用的牌數。共有3種模式可選:3x4、4x5、5x6,分別需要12、20、30張牌。記住,房間一開就不能更改,所以如果真想更改,就得先關房再重新開一間。",
    },
    {
      from: "If you know your back is against the wall, you can request a #bRedo#k. If the opponent accepts your request, then you and your opponent's last moves will cancel out. If you ever feel the need to go to the bathroom, or take an extended break, you can request a #btie#k. The game will end in a tie if the opponent accepts the request. Tip: this may be a good way to keep your friendships in tact.",
      to: "如果你知道自己已經走投無路,可以要求#b重來#k。只要對手接受,你和對手的最後一步就會一起取消。要是你臨時需要上廁所,或想休息久一點,可以要求#b和局#k。只要對手接受,遊戲就會以和局結束。小提醒:這或許是維持友誼的好方法喔。",
    },
    {
      from: "When the first game starts, #bthe room owner goes first.#k Beware that you'll be given a time limit, and you may lose your turn if you don't make your move on time. When you find a matching pair on your turn, you'll get to keep your turn, as long as you keep finding a pair of matching cards. Use your memorizing skills to make a streak.",
      to: "第一局開始時,#b由房主先手。#k要注意會有時間限制,沒在時間內落子的話可能會失去該回合。輪到你時,只要找到相配的一對牌,就能繼續保有該回合,只要你持續找到成對的牌就行。好好運用你的記憶力來拉出連勝吧。",
    },
    {
      from: "When the next game starts, the loser will go first. Also, no one is allowed to leave in the middle of a game. If you do, you may need to request either a #bforfeit or tie#k. (Of course, if you request a forfeit, you'll lose the game.) And if you click on 'Leave' in the middle of the game and call to leave after the game, you'll leave the room right after the game is over. This will be a much more useful way to leave.",
      to: "下一局開始時,由輸的一方先手。另外,遊戲進行到一半時誰都不准離開。如果真要離開,可能得要求#b棄權或和局#k。(當然,如果你要求棄權,就等於輸掉這局。)而如果你在遊戲中點選「離開」並選擇結束後再離開,就會在該局結束後立刻離開房間。這是比較實用的離開方式。",
    },
    {
      from: "If you and your opponent have the same number of matched pairs, then whoever had a longer streak of matched pairs will win. If you ever feel the need to go to the bathroom, or take an extended break, you can request a #btie#k. The game will end in a tie if the opponent accepts the request. Tip: this may be a good way to keep your friendships in tact.",
      to: "如果你和對手配對的對數相同,那麼成對連勝較長的一方獲勝。要是你臨時需要上廁所,或想休息久一點,可以要求#b和局#k。只要對手接受,遊戲就會以和局結束。小提醒:這或許是維持友誼的好方法喔。",
    },
  ],
};
