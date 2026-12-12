/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9000037 — 頭目接力組隊任務 NPC (攝影區入口).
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
  target: { source: "original", kind: "npc", id: 9000037 },
  strings: [
    {
      from: "Your party completed such an astounding feat coming this far, #byou have defeated all the bosses#k, congratulations! Now I will be handing your reward as you are being transported out...",
      to: "你的隊伍一路走到這裡,完成了如此驚人的壯舉,#b你們擊敗了所有頭目#k,恭喜!現在我會在把你們傳送出去的同時交付你們的獎勵……",
    },
    {
      from: "For #bdefeating all bosses#k in this instance, congratulations! You will now receive a prize that matches your performance here as I warp you out.",
      to: "恭喜你#b擊敗了這個關卡裡的所有頭目#k!我會在把你傳送出去的同時,給你一份與你在這裡的表現相稱的獎品。",
    },
    {
      from: "Is your party ready to proceed to the next stages? Walk through the portal if you think you're done, the time is now.. Now, do you guys REALLY want to proceed?",
      to: "你的隊伍準備好前進到下一關了嗎?如果你們覺得準備好了,就穿過傳送門,就是現在……那麼,你們真的要繼續前進嗎?",
    },
    {
      from: "Please wait for your party to reassemble before proceeding.",
      to: "請等你的隊伍重新集合後再前進。",
    },
    {
      from: "Wait for your party leader to give me the signal to proceed. If you're not feeling too well and want to quit, walk through the portal and you will be transported out, and you will receive a prize for coming this far.",
      to: "請等你的隊長給我前進的信號。如果你狀態不太好、想退出,就穿過傳送門,你會被傳送出去,並獲得一份一路走到這裡的獎品。",
    },
    {
      from: "Do you wish to abandon this instance?",
      to: "你想放棄這個關卡嗎?",
    },
    {
      from: "The Boss Rush PQ has encountered an error.",
      to: "頭目接力組隊任務發生了錯誤。",
    },
    {
      from: "Please arrange a slot in all tabs of your inventory beforehand.",
      to: "請事先在你道具欄的所有分頁各空出一個位子。",
    },
    {
      from: "You can participate in the party quest only if you are in a party.",
      to: "你必須在隊伍中才能參加這個組隊任務。",
    },
    {
      from: "Your party leader must talk to me to start this party quest.",
      to: "必須由你的隊長來找我,才能開始這個組隊任務。",
    },
    {
      from: "Another party has already entered the #rParty Quest#k in this channel. Please try another channel, or wait for the current party to finish.",
      to: "本頻道已有另一支隊伍進入#r組隊任務#k。請換一個頻道,或等目前的隊伍結束。",
    },
    {
      from: "You cannot start this party quest yet, because either your party is not in the range size, some of your party members are not eligible to attempt it or they are not in this map. If you're having trouble finding party members, try Party Search.",
      to: "你還不能開始這個組隊任務,原因可能是你的隊伍人數不符、部分隊員不符合挑戰資格,或他們不在這張地圖上。如果你找不到隊員,試試組隊搜尋吧。",
    },
    {
      from: "#e#b<Party Quest: Boss Rush>#k#n\r\nBrave adventurers from all over the places travels here to test their skills and abilities in combat, as they face even more powerful bosses from MapleStory. Join forces with fellow adventurers or face all the burden by yourself and receive all the glory, it is up to you. REWARDS are given accordingly to how far the adventurers reach and extra prizes may are given to a random member of the party, all attributed at the end of an expedition.\r\n\r\nThis instance also supports #bmultiple lobbies for matchmaking several ranges of team levels#k at once: team up with players with lower level if you want better chances to swiftly set up a boss rush for your team.",
      to: "#e#b<組隊任務:頭目接力>#k#n\r\n來自各地的勇敢冒險家都會來到這裡,在戰鬥中考驗自己的技巧與能力,面對楓之谷中更為強大的頭目。與其他冒險家聯手,或是獨自扛起一切重擔、獨享所有榮耀,全由你決定。獎勵會依照冒險家挺進的程度給予,額外的獎品則可能隨機發給隊伍中的某位成員,全在一次遠征結束時結算。\r\n\r\n這個關卡也支援#b同時為多種隊伍等級區間配對的多個大廳#k:如果你想更有機會為你的隊伍迅速湊齊一場頭目接力,就和等級較低的玩家組隊吧。",
    },
  ],
};
