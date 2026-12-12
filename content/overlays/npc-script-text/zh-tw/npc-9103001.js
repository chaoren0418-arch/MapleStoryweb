/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9103001 — 玩具城迷宮組隊任務 NPC.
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
  target: { source: "original", kind: "npc", id: 9103001 },
  strings: [
    {
      from: "The Ludibrium Maze PQ has encountered an error.",
      to: "玩具城迷宮組隊任務發生了錯誤。",
    },
    {
      from: "Try taking on the Maze Quest with your party.",
      to: "試著和你的隊伍一起挑戰迷宮任務吧。",
    },
    {
      from: "If you DO decide to tackle it, please have your Party Leader notify me!",
      to: "如果你真的決定要挑戰,請讓你的隊長來通知我!",
    },
    {
      from: "Another party has already entered the #rParty Quest#k in this channel. Please try another channel, or wait for the current party to finish.",
      to: "本頻道已有另一支隊伍進入#r組隊任務#k。請換一個頻道,或等目前的隊伍結束。",
    },
    {
      from: "Your party needs to consist of at least 3 members in order to tackle this maze.",
      to: "你的隊伍至少需要 3 名成員才能挑戰這座迷宮。",
    },
    {
      from: "#e#b<Party Quest: Ludibrium Maze>#k#n\r\nThis maze is available to all parties of 3 or more members, and all participants must be between Level 51~70.  You will be given 15 minutes to escape the maze.  At the center of the room, there will be a Warp Portal set up to transport you to a different room.  These portals will transport you to other rooms where you'll (hopefully) find the exit.  Pietri will be waiting at the exit, so all you need to do is talk to him, and he'll let you out.  Break all the boxes located in the room, and a monster inside the box will drop a coupon.  After escaping the maze, you will be awarded with EXP based on the coupons collected.  Additionally, if the leader possesses at least 30 coupons, then a special gift will be presented to the party.  If you cannot escape the maze within the allotted 15 minutes, you will receive 0 EXP for your time in the maze.  If you decide to log off while you're in the maze, you will be automatically kicked out of the maze.  Even if the members of the party leave in the middle of the quest, the remaining members will be able to continue on with the quest, except if they run out of the minimum amount of party members in the maze.  If you are in critical condition and unable to hunt down the monsters, you may avoid them to save yourself.  Your fighting spirit and wits will be tested!  Good luck!",
      to: "#e#b<組隊任務:玩具城迷宮>#k#n\r\n這座迷宮開放給所有 3 人以上的隊伍,所有參加者都必須介於 51~70 級之間。你有 15 分鐘的時間逃出迷宮。房間的中央會設有一個傳送門,把你傳送到不同的房間。這些傳送門會把你送往其他房間,讓你(但願能)找到出口。皮特里會在出口等著你,所以你只要跟他談話,他就會放你出去。打破房間裡所有的箱子,箱子裡的怪物會掉落折價券。逃出迷宮後,你會依照收集到的折價券獲得經驗值。此外,如果隊長持有至少 30 張折價券,隊伍還會獲得一份特別的禮物。如果你無法在規定的 15 分鐘內逃出迷宮,這段時間你將得到 0 經驗值。如果你在迷宮中選擇登出,你會被自動踢出迷宮。即使隊員在任務中途離開,剩下的成員仍能繼續進行任務,除非迷宮內的隊員人數低於最低要求。如果你陷入危急狀態、無力獵殺怪物,也可以避開牠們以求自保。你的鬥志與智慧都將受到考驗!祝你好運!",
    },
  ],
};
