/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2042001 — 施皮格曼 (怪物嘉年華).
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
  target: { source: "original", kind: "npc", id: 2042001 },
  strings: [
    {
      from: "The Monster Carnival is currently unavailable.",
      to: "怪物嘉年華目前無法使用。",
    },
    {
      from: "I hope you had fun at the Monster Carnival!",
      to: "希望你在怪物嘉年華玩得開心!",
    },
    {
      from: "You need to create a party first before you can join the battle!",
      to: "參加對戰前,你必須先組一支隊伍!",
    },
    {
      from: "If you want to start the battle, let the #bParty Leader#k talk to me.",
      to: "如果你想開始對戰,讓#b隊長#k來找我談。",
    },
    {
      from: "There are some of the party members that is not on the map!",
      to: "有些隊員不在這張地圖上!",
    },
    {
      from: "All Monster Carnival fields are currently in use! Try again later.",
      to: "所有怪物嘉年華的場地目前都在使用中!請稍後再試。",
    },
    { from: "The room is currently full.", to: "房間目前已滿。" },
    {
      from: "You need at least 2 players to participate in the battle!",
      to: "你至少需要 2 名玩家才能參加對戰!",
    },
    {
      from: "You need at least 3 players to participate in the battle!",
      to: "你至少需要 3 名玩家才能參加對戰!",
    },
    {
      from: "You must be at least level 30 to participate in the Monster Carnival. Talk to me when you're strong enough.",
      to: "你至少要達到 30 級才能參加怪物嘉年華。等你夠強了再來找我。",
    },
    {
      from: "I'm sorry, but only players of level 30 ~ 50 can participate in the Monster Carnival.",
      to: "很抱歉,只有 30 ~ 50 級的玩家才能參加怪物嘉年華。",
    },
    {
      from: "What would you like to do?\r\n#b#L0# What is Monster Carnival?#l\r\n#L1# Overview of the Monster Carnival.#l\r\n#L2# Detailed information about the Monster Carnival.#l\r\n#L3# Nothing really, I've changed my mind.#l",
      to: "你想做什麼?\r\n#b#L0# 怪物嘉年華是什麼?#l\r\n#L1# 怪物嘉年華概覽。#l\r\n#L2# 怪物嘉年華的詳細資訊。#l\r\n#L3# 沒什麼,我改變心意了。#l",
    },
    {
      from: "Check and see if you are missing #b#t4001129##k or if your EQUIP inventory is full.",
      to: "檢查看看你是不是缺了#b#t4001129##k,或是你的裝備道具欄滿了。",
    },
    {
      from: "Check and see if you are missing #b#t4001129##k or if your USE inventory is full.",
      to: "檢查看看你是不是缺了#b#t4001129##k,或是你的消耗道具欄滿了。",
    },
    {
      from: "You do not have enough #b#t4001129##k, or your inventory is full. Please check again.",
      to: "你的#b#t4001129##k不夠,或是你的道具欄滿了。請再檢查一次。",
    },
    {
      from: "Haha! I am Spiegelmann, the leader of this Monster Carnival. I got the first #bMonster Carnival#k here, waiting for travelers like you to take part in this extravaganza!",
      to: "哈哈!我是施皮格曼,這座怪物嘉年華的主辦人。我在這裡辦了第一屆#b怪物嘉年華#k,等著像你這樣的旅人來參加這場盛會!",
    },
    {
      from: "#bMonster Carnival#k consists of 2 groups entering the battlefield, and dropping the monsters invoked by the other party. #bA combat brigade that determines the victor by the amount of Carnival Points (CP) received#k.",
      to: "#b怪物嘉年華#k由兩組人馬進入戰場,擊倒對方召喚出的怪物組成。#b這是一場以獲得的嘉年華點數(CP)多寡來決定勝負的戰鬥隊伍競賽#k。",
    },
    {
      from: "When you enter the Carnival Field, you will see the Monster List window appear. All you need to do is #bselect what you want to use, and press OK#k. Very easy, right?",
      to: "當你進入嘉年華場地時,會看到怪物清單視窗出現。你只需要#b選擇你想使用的,然後按下確定#k。很簡單吧?",
    },
    {
      from: "What is #bMonster Carnival#k? Hahaha! Let's say it's an experience you'll never forget! It's a battle against other travelers just like you!#k",
      to: "#b怪物嘉年華#k是什麼?哈哈哈!這麼說吧,這是一場你永生難忘的體驗!是一場對抗其他跟你一樣的旅人的戰鬥!#k",
    },
    {
      from: "When entering the Carnival Field, your task is to #breceive CP by killing the monsters from the opposite group, and using these CP's to distract the opposing group from hitting monsters#k.",
      to: "進入嘉年華場地後,你的任務是#b擊倒對方組別的怪物來獲得 CP,再用這些 CP 來干擾對方組別,阻止他們擊打怪物#k。",
    },
    {
      from: "Once you get used to the commands, try using #bTAB and F1 ~ F12#k. #bTAB toggles between Monster Invocation / Skills / Protector#k, and, #bF1 ~ F12 enables you to access one of the windows directly#k.",
      to: "等你熟悉指令後,試試用#bTAB 和 F1 ~ F12#k。#bTAB 可在怪物召喚 / 技能 / 守護者之間切換#k,而#bF1 ~ F12 讓你能直接開啟其中一個視窗#k。",
    },
    {
      from: "I know it's too dangerous for you to fight with each other using real weapons; and I would not suggest such a barbaric act. Not my friend, what I offer to the competition. The excitement of the battle and the excitement of competing against such strong and motivated people. I offer the premise that your group and the opposite group both #binvoquem the monsters, and defeat the monsters invoked by the opposing group. This is the essence of the Monster Carnival. In addition, you can use Maple Coins earned during the Monster Carnival to get new items and weapons! #k",
      to: "我知道讓你們用真正的武器互相廝殺太危險了;我也不會建議這種野蠻的行為。不,我的朋友,我提供給這場競賽的,是戰鬥的刺激,以及與這般強悍、鬥志高昂之人一較高下的興奮。我提供的前提是,你的組別和對方組別都#b召喚怪物,並擊倒對方組別召喚的怪物。這正是怪物嘉年華的精髓。此外,你還能用怪物嘉年華中賺到的楓葉硬幣來換取新道具和武器!#k",
    },
    {
      from: "There are 3 ways to distract the opposing group: #bSummoning a monster, Ability, and Protector#k. I will give you a more in-depth look if you want to know more about 'detailed instructions'!",
      to: "有 3 種方式可以干擾對方組別:#b召喚怪物、技能,以及守護者#k。如果你想了解更多,我會為你更深入地講解『詳細說明』!",
    },
    {
      from: "#bSummoning#k a Monster calls a monster that attacks the opposing party, under its control. Use CP to bring an Summoned Monster, and it will appear in the same area, attacking the opposing group.",
      to: "#b召喚#k怪物會召來一隻受你控制、攻擊對方隊伍的怪物。用 CP 召來一隻召喚怪物,牠就會出現在同一區域,攻擊對方組別。",
    },
    {
      from: "Of course, it's not that simple. There are other ways to prevent the other group from dropping monsters, and it's up to you to figure out how to do it. What do you think? Interested in a friendly competition?",
      to: "當然,沒那麼簡單。還有其他方式能阻止對方組別擊倒怪物,該怎麼做就看你自己去摸索了。你覺得如何?有興趣來場友好的競賽嗎?",
    },
    {
      from: "Please remember. It's never a good idea to keep your CP's. #bThe CPs you used will help determine the winner and loser of Monster Carnival.",
      to: "請記住。保留你的 CP 絕非明智之舉。#b你所使用的 CP 將用來決定怪物嘉年華的勝負。",
    },
    {
      from: "#bAbility#k is an option to use abilities such as Darkness, Weakness, and others to prevent the opposing group from killing other monsters. Not many CPs are needed, but it's worth it. The only problem is they do not last very long. Use this tactic wisely!",
      to: "#b技能#k是一個選項,可使用黑暗、虛弱等能力來阻止對方組別擊倒其他怪物。不需要太多 CP,但很值得。唯一的問題是它們持續時間不長。善用這個戰術吧!",
    },
    {
      from: "Oh, and do not worry about turning into a ghost. In the Monster Carnival, #byou will not lose EXP after death#k. So it's really an experience like no other!",
      to: "喔,還有,不用擔心變成幽靈。在怪物嘉年華裡,#b你死亡後不會損失經驗值#k。所以這真是一場獨一無二的體驗!",
    },
    {
      from: "#bProtector#k is basically an invoked item that drastically increases the abilities of the monsters invoked by your group. Protector works until it is demolished by the opposing group, so I'm hoping you'll summon several monsters first, and then bring the Protector.",
      to: "#b守護者#k基本上是一個召喚出的道具,能大幅提升你組別召喚怪物的能力。守護者會持續作用,直到被對方組別摧毀為止,所以我希望你先召喚幾隻怪物,再召出守護者。",
    },
    {
      from: "Lastly, while in the Monster Carnival, #byou can not use items / recovery potions that you carry around with you. #kMeanwhile, the monsters let these items fall for good. when, and when you #bget them, the item will immediately activate#k. That's why it's important to know when to get these items.",
      to: "最後,在怪物嘉年華期間,#b你無法使用隨身攜帶的道具 / 回復藥水。#k而怪物會把這些道具掉在地上。當你#b撿起它們時,道具會立即生效#k。這就是為什麼懂得何時去撿這些道具很重要。",
    },
  ],
};
