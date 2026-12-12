/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201048 — 阿摩利亞挑戰組隊任務 NPC.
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
  target: { source: "original", kind: "npc", id: 9201048 },
  strings: [
    {
      from: "The Amoria PQ has encountered an error.",
      to: "結婚小鎮組隊任務發生了錯誤。",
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
      from: "#e#b<Party Quest: Amorian Challenge>#k#n\r\nI am Amos, hoster of the well-round famed Amorian Challenge. The instance consist of many team puzzles, where cooperation is the fundamental key for progress. Team up with other players to attempt for the bonus stage, where many goodies can be obtained at the end of the instance. If an all-couple party is formed, they can get even better prizes on the extra bonus stage.",
      to: "#e#b<組隊任務:阿摩利亞挑戰>#k#n\r\n我是阿摩斯,聲名遠播的阿摩利亞挑戰的主辦人。這個關卡由許多團隊謎題組成,合作是推進的根本關鍵。與其他玩家組隊,挑戰獎勵關卡,在關卡尾聲能獲得許多好東西。如果組成全是情侶的隊伍,他們還能在額外的獎勵關卡拿到更棒的獎品。",
    },
  ],
};
