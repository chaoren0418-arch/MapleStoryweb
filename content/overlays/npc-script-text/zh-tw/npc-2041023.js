/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2041023 — 屬性塔納托斯組隊任務 NPC.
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
  target: { source: "original", kind: "npc", id: 2041023 },
  strings: [
    {
      from: "You seems to have no reason to meet element-based Thanatos.",
      to: "你似乎沒有理由去面對屬性塔納托斯。",
    },
    {
      from: "The Elemental Battle has encountered an error.",
      to: "屬性戰鬥發生了錯誤。",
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
      from: "#e#b<Party Quest: Elemental Thanatos>#k#n\r\n Team up with another mage with #rdifferent elemental affinity#k before entering the stage. This team aspect is crucial to overcome the elementals inside.",
      to: "#e#b<組隊任務:屬性塔納托斯>#k#n\r\n 進入關卡前,請與另一位#r屬性相剋不同#k的魔法師組隊。這種團隊搭配對於克服裡頭的屬性生物至關重要。",
    },
  ],
};
