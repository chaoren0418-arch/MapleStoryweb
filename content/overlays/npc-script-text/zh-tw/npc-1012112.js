/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012112 — 托莉 Tory(弓箭手村組隊任務).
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
  target: { source: "original", kind: "npc", id: 1012112 },
  strings: [
    {
      from: "The Henesys PQ has encountered an error.",
      to: "弓箭手村組隊任務發生了錯誤。",
    },
    {
      from: "Hi there! I'm Tory. This place is covered with mysterious aura of the full moon, and no one person can enter here by him/herself.",
      to: "嗨!我是托莉。這個地方籠罩著神祕的滿月氣息,沒有人能夠獨自一人進入這裡。",
    },
    {
      from: "If you'd like to enter here, the leader of your party will have to talk to me. Talk to your party leader about this.",
      to: "如果你想進入這裡,必須由你隊伍的隊長來跟我說話。去跟你的隊長商量這件事吧。",
    },
    {
      from: "Someone is already attempting the PQ. Please wait for them to finish, or find another channel.",
      to: "已經有人正在挑戰這個組隊任務了。請等他們完成,或是換一個頻道。",
    },
    {
      from: "You cannot start this party quest yet, because either your party is not in the range size, some of your party members are not eligible to attempt it or they are not in this map. If you're having trouble finding party members, try Party Search.",
      to: "你還不能開始這個組隊任務,可能是因為你的隊伍人數不符合規定、部分隊員不符合挑戰資格,或是他們不在這張地圖上。如果找隊員有困難,可以試試組隊搜尋。",
    },
    {
      from: "#e#b<Party Quest: Primrose Hill>#k#n\r\nCollect primrose seeds from the flowers at the bottom part of the map and drop them by the platforms above the stage. Primrose seed color must match to grow the seeds, so test until you find the correct combination. When all the seeds have been planted, that is, starting second part of the mission, scout the Moon Bunny while it prepares Rice Cakes for the hungry Growlie. Once Growlie becomes satisfied, your mission is complete.",
      to: "#e#b〈組隊任務:櫻草花之丘〉#k#n\r\n從地圖下方的花朵採集櫻草花種子,再把它們丟到舞台上方的平台旁。櫻草花種子的顏色必須正確配對才能生長,所以多多嘗試,直到找出正確的組合。當所有種子都種好後,也就是進入任務的第二階段時,趁月兔為肚子餓的葛羅利準備年糕時去偵察牠。等葛羅利吃飽了,你的任務就完成了。",
    },
    {
      from: "So you want to exchange #b20 #b#t4001158##k for the instance-designed hat?",
      to: "所以你想用#b20#b個#t4001158##k來換這個任務專屬的帽子?",
    },
    { from: "Here it is. Enjoy!", to: "拿去吧,好好享受!" },
    {
      from: "You don't have enough #t4001158# to buy it yet!",
      to: "你的#t4001158#還不夠,買不起喔!",
    },
    {
      from: "Thank you for aiding in the effort of feeding the Growlie. As a matter of fact, your team has already been rewarded for reaching this far. With this problem now solved, there is another issue happening right now, if you are interessed check #bTommy#k there for the info. So, are you returning straight to Henesys now?",
      to: "謝謝你協助餵飽葛羅利。其實,你的隊伍能走到這一步,已經獲得了獎勵。既然這個問題解決了,現在又有另一件事正在發生,有興趣的話去那邊找#b湯米#k了解詳情吧。那麼,你現在要直接回弓箭手村嗎?",
    },
    {
      from: "It seems you are short on space in one of your inventories. Please check that first to get rewarded properly.",
      to: "看來你某個道具欄的空間不足。請先確認一下,才能正確領取獎勵。",
    },
    {
      from: "So, are you returning to Henesys now?",
      to: "那麼,你現在要回弓箭手村了嗎?",
    },
  ],
};
