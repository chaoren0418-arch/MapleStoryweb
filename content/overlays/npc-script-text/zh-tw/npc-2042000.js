/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2042000 — 怪物嘉年華 史比蓋爾曼(天空之城).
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
  target: { source: "original", kind: "npc", id: 2042000 },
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
      to: "你得先組成隊伍,才能加入戰鬥!",
    },
    {
      from: "If you want to start the battle, let the #bParty Leader#k talk to me.",
      to: "如果你想開始戰鬥,讓#b隊長#k來跟我說話。",
    },
    {
      from: "There are some of the party members that is not on the map!",
      to: "有部分隊員不在這張地圖上!",
    },
    {
      from: "All Monster Carnival fields are currently in use! Try again later.",
      to: "所有怪物嘉年華的戰場目前都在使用中!請稍後再試。",
    },
    { from: "The room is currently full.", to: "房間目前已滿。" },
    {
      from: "You need at least 2 players to participate in the battle!",
      to: "參加戰鬥至少需要2名玩家!",
    },
    {
      from: "You need at least 3 players to participate in the battle!",
      to: "參加戰鬥至少需要3名玩家!",
    },
    {
      from: "You must be at least level 30 to participate in the Monster Carnival. Talk to me when you're strong enough.",
      to: "你必須達到等級30以上才能參加怪物嘉年華。等你夠強了再來跟我說。",
    },
    {
      from: "I'm sorry, but only players of level 30 ~ 50 can participate in the Monster Carnival.",
      to: "很抱歉,只有等級30~50的玩家才能參加怪物嘉年華。",
    },
    {
      from: "What would you like to do?\r\n#b#L0# What is Monster Carnival?#l\r\n#L1# Overview of the Monster Carnival.#l\r\n#L2# Detailed information about the Monster Carnival.#l\r\n#L3# Nothing really, I've changed my mind.#l",
      to: "你想做什麼?\r\n#b#L0# 怪物嘉年華是什麼?#l\r\n#L1# 怪物嘉年華概要。#l\r\n#L2# 怪物嘉年華的詳細資訊。#l\r\n#L3# 沒事,我改變心意了。#l",
    },
    {
      from: "Check and see if you are missing #b#t4001129##k or if your EQUIP inventory is full.",
      to: "確認一下你是否缺少#b#t4001129##k,或是你的裝備(EQUIP)道具欄是否已滿。",
    },
    {
      from: "Check and see if you are missing #b#t4001129##k or if your USE inventory is full.",
      to: "確認一下你是否缺少#b#t4001129##k,或是你的消耗(USE)道具欄是否已滿。",
    },
    {
      from: "You do not have enough #b#t4001129##k, or your inventory is full. Please check again.",
      to: "你的#b#t4001129##k不夠,或是你的道具欄已滿。請再確認一下。",
    },
    {
      from: "Haha! I am Spiegelmann, the leader of this Monster Carnival. I got the first #bMonster Carnival#k here, waiting for travelers like you to take part in this extravaganza!",
      to: "哈哈!我是史比蓋爾曼,這場怪物嘉年華的主辦人。我在這裡辦了第一場#b怪物嘉年華#k,就等著像你這樣的旅行者來參加這場盛會!",
    },
    {
      from: "#bMonster Carnival#k consists of 2 groups entering the battlefield, and dropping the monsters invoked by the other party. #bA combat brigade that determines the victor by the amount of Carnival Points (CP) received#k.",
      to: "#b怪物嘉年華#k由兩組人馬進入戰場,並擊倒對方召喚出來的怪物所組成。#b這是一支靠累積嘉年華點數(CP)多寡來決定勝負的作戰隊伍#k。",
    },
    {
      from: "When you enter the Carnival Field, you will see the Monster List window appear. All you need to do is #bselect what you want to use, and press OK#k. Very easy, right?",
      to: "進入嘉年華戰場後,你會看到怪物清單視窗出現。你只要#b選擇你想使用的項目,再按確定#k就行了。很簡單吧?",
    },
    {
      from: "What is #bMonster Carnival#k? Hahaha! Let's say it's an experience you'll never forget! It's a battle against other travelers just like you!#k",
      to: "#b怪物嘉年華#k是什麼?哈哈哈!就說是一場你永生難忘的體驗吧!這是一場對抗其他跟你一樣的旅行者的戰鬥!#k",
    },
    {
      from: "When entering the Carnival Field, your task is to #breceive CP by killing the monsters from the opposite group, and using these CP's to distract the opposing group from hitting monsters#k.",
      to: "進入嘉年華戰場後,你的任務是#b擊殺對方組別的怪物來獲得CP,再用這些CP去干擾對方組別擊殺怪物#k。",
    },
    {
      from: "Once you get used to the commands, try using #bTAB and F1 ~ F12#k. #bTAB toggles between Monster Invocation / Skills / Protector#k, and, #bF1 ~ F12 enables you to access one of the windows directly#k.",
      to: "等你習慣這些指令後,試著使用#bTAB和F1~F12#k。#bTAB可在召喚怪物/能力/守護者之間切換#k,而#bF1~F12讓你能直接開啟其中一個視窗#k。",
    },
    {
      from: "I know it's too dangerous for you to fight with each other using real weapons; and I would not suggest such a barbaric act. Not my friend, what I offer to the competition. The excitement of the battle and the excitement of competing against such strong and motivated people. I offer the premise that your group and the opposite group both #binvoquem the monsters, and defeat the monsters invoked by the opposing group. This is the essence of the Monster Carnival. In addition, you can use Maple Coins earned during the Monster Carnival to get new items and weapons! #k",
      to: "我知道讓你們用真正的武器互相廝殺太危險了;我也不會建議這種野蠻的行為。不,朋友,我提供給這場競賽的,是戰鬥的刺激,以及和這麼強悍又有幹勁的人一較高下的刺激。我提出的前提是:你這組和對方那組都要#b召喚怪物,並擊倒對方召喚出來的怪物。這就是怪物嘉年華的精髓。此外,你還能用怪物嘉年華期間賺到的楓葉硬幣換取新道具和武器!#k",
    },
    {
      from: "There are 3 ways to distract the opposing group: #bSummoning a monster, Ability, and Protector#k. I will give you a more in-depth look if you want to know more about 'detailed instructions'!",
      to: "有3種方式可以干擾對方組別:#b召喚怪物、能力,以及守護者#k。如果你想進一步了解,我可以在『詳細說明』裡帶你更深入地看看!",
    },
    {
      from: "#bSummoning#k a Monster calls a monster that attacks the opposing party, under its control. Use CP to bring an Summoned Monster, and it will appear in the same area, attacking the opposing group.",
      to: "#b召喚#k怪物,會召來一隻聽你控制、攻擊對方隊伍的怪物。用CP召來一隻召喚怪物,牠就會出現在同一區域,攻擊對方組別。",
    },
    {
      from: "Of course, it's not that simple. There are other ways to prevent the other group from dropping monsters, and it's up to you to figure out how to do it. What do you think? Interested in a friendly competition?",
      to: "當然,沒那麼簡單。還有其他方法可以阻止對方組別擊倒怪物,該怎麼做就要靠你自己去摸索了。怎麼樣?有興趣來場友誼競賽嗎?",
    },
    {
      from: "Please remember. It's never a good idea to keep your CP's. #bThe CPs you used will help determine the winner and loser of Monster Carnival.",
      to: "請記住。保留你的CP絕對不是好主意。#b你用掉的CP將決定怪物嘉年華的勝負。",
    },
    {
      from: "#bAbility#k is an option to use abilities such as Darkness, Weakness, and others to prevent the opposing group from killing other monsters. Not many CPs are needed, but it's worth it. The only problem is they do not last very long. Use this tactic wisely!",
      to: "#b能力#k是一個選項,可使用黑暗、弱化等能力來阻止對方組別擊殺其他怪物。所需的CP不多,但很值得。唯一的問題是它們持續時間不長。好好運用這個戰術吧!",
    },
    {
      from: "Oh, and do not worry about turning into a ghost. In the Monster Carnival, #byou will not lose EXP after death#k. So it's really an experience like no other!",
      to: "喔對了,別擔心變成幽靈。在怪物嘉年華裡,#b你死亡後不會損失經驗值#k。所以這真是一場獨一無二的體驗!",
    },
    {
      from: "#bProtector#k is basically an invoked item that drastically increases the abilities of the monsters invoked by your group. Protector works until it is demolished by the opposing group, so I'm hoping you'll summon several monsters first, and then bring the Protector.",
      to: "#b守護者#k基本上是一種召喚道具,能大幅提升你這組所召喚怪物的能力。守護者會持續作用,直到被對方組別摧毀為止,所以我希望你先召喚幾隻怪物,再放下守護者。",
    },
    {
      from: "Lastly, while in the Monster Carnival, #byou can not use items / recovery potions that you carry around with you. #kMeanwhile, the monsters let these items fall for good. when, and when you #bget them, the item will immediately activate#k. That's why it's important to know when to get these items.",
      to: "最後,在怪物嘉年華期間,#b你無法使用隨身攜帶的道具/恢復藥水。#k與此同時,怪物會把這些道具永久掉落出來,而當你#b撿到它們時,道具會立即生效#k。這正是為什麼懂得何時去撿這些道具很重要。",
    },
  ],
};
