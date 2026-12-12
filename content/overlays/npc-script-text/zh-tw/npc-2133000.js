/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2133000 — 艾琳森林PQ (毒霧森林).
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
  target: { source: "original", kind: "npc", id: 2133000 },
  strings: [
    {
      from: "The Ellin PQ has encountered an error.",
      to: "艾琳組隊任務發生了錯誤。",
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
      from: "#e#b<Party Quest: Forest of Poison Haze>#k#n\r\nIn this PQ, your mission is to progressively make your way through the woods, taking on all baddies in your path, solving many puzzles you encounter and rallying yourselves to take the best of teamwork to overcome time limits and powerful creatures. Clearing the final boss, your team have a chance to obtain a marble that, #bwhen dropped by the fountain at the exit map#k, will guarantee the team extra prizes. Good luck.",
      to: "#e#b<組隊任務:毒霧森林>#k#n\r\n在這個組隊任務中,你的任務是一路穿越森林,擊敗沿途所有惡徒,解開你遇到的種種謎題,並齊心協力發揮最佳的團隊合作,克服時間限制與強大的生物。擊敗最終頭目後,你的隊伍有機會獲得一顆彈珠,#b將它丟進出口地圖的噴泉#k,就能保證隊伍獲得額外的獎品。祝你好運。",
    },
    {
      from: "So, what prize do you want to obtain?\r\n#b#L0#Give me Altaire Earrings.\r\n#L1#Give me Glittering Altaire Earrings.\r\n#L2#Give me Brilliant Altaire Earrings",
      to: "那麼,你想要什麼獎品?\r\n#b#L0#給我亞泰爾耳環。\r\n#L1#給我閃耀的亞泰爾耳環。\r\n#L2#給我燦爛的亞泰爾耳環",
    },
    {
      from: "You either have Altair Earrings already or you do not have 10 Altair Fragments.",
      to: "你要嘛已經有亞泰爾耳環了,要嘛沒有 10 個亞泰爾碎片。",
    },
    {
      from: "You either don't have Altair Earrings already or you do not have 10 Altair Fragments.",
      to: "你要嘛還沒有亞泰爾耳環,要嘛沒有 10 個亞泰爾碎片。",
    },
    {
      from: "You either don't have Glittering Altair Earrings already or you do not have 10 Altair Fragments.",
      to: "你要嘛還沒有閃耀的亞泰爾耳環,要嘛沒有 10 個亞泰爾碎片。",
    },
  ],
};
