/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2083001 — 黑龍王組隊任務 NPC.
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
  target: { source: "original", kind: "npc", id: 2083001 },
  strings: [
    {
      from: "The Horntail PQ has encountered an error.",
      to: "黑龍王組隊任務發生了錯誤。",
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
      from: "Either I cannot accept some members of your party inside the cave or you team is lacking. Solve this problem then talk to me!",
      to: "我無法讓你隊伍中的某些成員進入洞穴,或是你的隊伍人數不足。解決這個問題再來找我談!",
    },
    {
      from: "#e#b<Party Quest: Horntail Trial Grounds>#k#n\r\nAs the gatekeeper of Horntail's lair, I will grant access #bjust to those worthy#k of his presence. Even for those people, the path inside is that of a maze, full of branches and trials. However, those #radept at fighting squad bosses#k have a better chance to stand to our leader, although those #rof our kind#k have a shabby chance as well.",
      to: "#e#b<組隊任務:黑龍王試煉之地>#k#n\r\n身為黑龍王巢穴的守門人,我只會#b讓那些有資格#k見牠的人進入。即便是那些人,裡頭的路也是一座迷宮,充滿岔路與試煉。不過,那些#r擅長對付組隊頭目的人#k更有機會對抗我們的首領,雖然#r我們這一族#k的勝算也很渺茫。",
    },
    {
      from: "Only your party leader is allowed to interact with the Schedule.",
      to: "只有你的隊長才能與行程表互動。",
    },
    {
      from: "You don't have all the keys needed to proceed.",
      to: "你沒有繼續前進所需的全部鑰匙。",
    },
    {
      from: "Check if you have got all 6 Red keys and 1 Blue key with you.",
      to: "檢查你是不是備齊了全部 6 把紅鑰匙和 1 把藍鑰匙。",
    },
  ],
};
