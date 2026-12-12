/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2091005 — 桃花仙境道場守門人.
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
  target: { source: "original", kind: "npc", id: 2091005 },
  strings: [
    {
      from: "My master has requested that the dojo be #rclosed#k at this time so I can't let you in.",
      to: "我師父吩咐這段時間道場要#r關閉#k,所以我不能讓你進去。",
    },
    {
      from: "My master is the strongest person in Mu Lung, and you want to challenge him? Fine, but you'll regret it later.\r\n\r\n#b#L0#I want to challenge him alone.#l\r\n#L1#I want to challenge him with a party.#l\r\n\r\n#L2#I want to receive a belt.#l\r\n#L3#I want to reset my training points.#l\r\n#L4#I want to receive a medal.#l\r\n#L5#What is a Mu Lung Dojo?#l",
      to: "我師父是桃花仙境最強的人,而你想挑戰他?好吧,不過你之後會後悔的。\r\n\r\n#b#L0#我想單獨挑戰他。#l\r\n#L1#我想和隊伍一起挑戰他。#l\r\n\r\n#L2#我想領取腰帶。#l\r\n#L3#我想重置我的修練點數。#l\r\n#L4#我想領取勳章。#l\r\n#L5#桃花仙境道場是什麼?#l",
    },
    {
      from: "What, you're giving up? You just need to get to the next level! Do you really want to quit and leave?",
      to: "什麼,你要放棄了?你只差一關就能到下一層了!你真的要退出離開嗎?",
    },
    {
      from: "Hey! Are you mocking my master? Who do you think you are to challenge him? This is a joke! You should at least be level #b25#k.",
      to: "喂!你是在嘲笑我師父嗎?你以為你是誰,敢挑戰他?真是個笑話!你至少得達到#b25#k級。",
    },
    {
      from: "Hey there! You! This is your first time, huh? Well, my master doesn't just meet with anyone. He's a busy man. And judging by your looks, I don't think he'd bother. Ha! But, today's your lucky day... I tell you what, if you can defeat me, I'll allow you to see my Master. So what do you say?",
      to: "嘿,你!你是第一次來吧?我師父可不是隨便什麼人都見的。他是個大忙人。而且看你這副模樣,我想他也懶得搭理。哈!不過,今天是你的幸運日……這樣吧,如果你能打敗我,我就讓你見我師父。你覺得怎麼樣?",
    },
    {
      from: "Haha! Who are you trying to impress with a heart like that?\r\nGo back home where you belong!",
      to: "哈哈!憑你這種心態,是想讓誰刮目相看?\r\n回你該待的家去吧!",
    },
    {
      from: "All Dojo's are being used already. Wait for awhile before trying again.",
      to: "所有道場都已經有人在使用了。請稍等一會兒再試。",
    },
    {
      from: "Either your party is already using the Dojo or your party's allotted time on the Dojo has not expired yet. Wait for them to finish to enter.",
      to: "可能是你的隊伍已經在使用道場,或是你隊伍在道場的分配時間還沒到期。請等他們結束後再進入。",
    },
    {
      from: "Where do you think you're going? You're not even the party leader! Go tell your party leader to talk to me.",
      to: "你以為你要去哪?你根本不是隊長!去叫你的隊長來找我談。",
    },
    {
      from: "You're going to take on the challenge as a one-man party?",
      to: "你要以一人隊伍來接受挑戰嗎?",
    },
    {
      from: "Your partys level ranges are too broad to enter. Please make sure all of your party members are within #r30 levels#k of each other.",
      to: "你隊伍的等級範圍太廣,無法進入。請確保所有隊員彼此的等級都在#r30 級#k之內。",
    },
    {
      from: "Make room in your EQUIP inventory before trying to claim a belt!",
      to: "領取腰帶前,請先空出你的裝備道具欄!",
    },
    {
      from: "You do know that if you reset your training points, it returns to 0, right? Although, that's not always a bad thing. If you can start earning training points again after you reset, you can receive the belts once more. Do you want to reset your training points now?",
      to: "你知道重置修練點數後它會歸零,對吧?不過,這也不全然是壞事。如果你重置後能重新開始累積修練點數,就能再次領取腰帶。你想現在重置你的修練點數嗎?",
    },
    {
      from: "Do you need to gather yourself or something? Come back after you take a deep breath.",
      to: "你是需要整理一下心情之類的嗎?深呼吸一口氣再回來吧。",
    },
    {
      from: "There! All your training points have been reset. Think of it as a new beginning and train hard!",
      to: "好了!你所有的修練點數都已重置。把它當成全新的開始,好好修練吧!",
    },
    {
      from: "If you don't want to, that's fine.",
      to: "如果你不想,那也沒關係。",
    },
    {
      from: "You have completed all medals challenges.",
      to: "你已經完成了所有勳章的挑戰。",
    },
    {
      from: "Our master is the strongest person in Mu Lung. The place he built is called the Mu Lung Dojo, a building that is #r38 stories#k tall! You can train yourself as you go up each level. Of course, it'll be hard for someone at your level to reach the top.",
      to: "我們師父是桃花仙境最強的人。他建造的地方叫做桃花仙境道場,是一棟#r38 層樓#k高的建築!你可以邊往上爬邊鍛鍊自己。當然,以你的等級想爬到頂端是很困難的。",
    },
    {
      from: "You are not the leader! Call your party leader to talk to me if you wish to continue.",
      to: "你不是隊長!如果你想繼續,叫你的隊長來找我談。",
    },
    {
      from: "Your partys level ranges are too broad to enter. Please make sure all of your party members are within #r35 levels#k of each other.",
      to: "你隊伍的等級範圍太廣,無法進入。請確保所有隊員彼此的等級都在#r35 級#k之內。",
    },
    {
      from: "Your party already registered for the dojo. Wait for the end of the registration time to enter again.",
      to: "你的隊伍已經登記過道場了。請等登記時間結束後再次進入。",
    },
    {
      from: "So, you're giving up? You're really going to leave?",
      to: "所以,你要放棄了?你真的要離開嗎?",
    },
    {
      from: "If you record your score, you can start where you left off the next time. Isn't that convenient? Do you want to record your current score?",
      to: "如果你記錄下成績,下次就能從你停下的地方繼續。這不是很方便嗎?你想記錄你目前的成績嗎?",
    },
    {
      from: "You think you can go even higher? Good luck!",
      to: "你覺得你能爬得更高?祝你好運!",
    },
    {
      from: "Your score have already been recorded. Next time you get to challenge the Dojo, you'll be able to come back to this point.",
      to: "你的成績已經記錄下來了。下次你挑戰道場時,就能回到這個進度。",
    },
    {
      from: "I recorded your score. If you tell me the next time you go up, you'll be able to start where you left off. Note that you will have your #rrecord erased#k if you choose to #bcontinue challenging the Dojo#k, so choose carefully.",
      to: "我記下了你的成績。下次你要往上爬時告訴我,就能從你停下的地方繼續。注意,如果你選擇#b繼續挑戰道場#k,你的#r紀錄會被清除#k,所以請謹慎選擇。",
    },
    {
      from: "Stop changing your mind! Soon, you'll be crying, begging me to go back.",
      to: "別再三心二意了!要不了多久,你就會哭著求我讓你回去。",
    },
  ],
};
