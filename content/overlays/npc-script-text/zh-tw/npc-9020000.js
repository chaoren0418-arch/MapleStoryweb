/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9020000 — 墮落城市組隊任務(KPQ)入口.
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
  target: { source: "original", kind: "npc", id: 9020000 },
  strings: [
    { from: "Do you wish to abandon this area?", to: "你想放棄這個區域嗎?" },
    {
      from: "The Kerning PQ has encountered an error.",
      to: "墮落城市組隊任務發生了錯誤。",
    },
    {
      from: "You can participate in the party quest only if you are in a party.",
      to: "只有在隊伍中,你才能參加組隊任務。",
    },
    {
      from: "Your party leader must talk to me to start this party quest.",
      to: "必須由你的隊長來跟我說話,才能開始這場組隊任務。",
    },
    {
      from: "Another party has already entered the #rParty Quest#k in this channel. Please try another channel, or wait for the current party to finish.",
      to: "這個頻道已經有另一支隊伍進入#r組隊任務#k了。請換一個頻道,或等目前這支隊伍結束。",
    },
    {
      from: "You cannot start this party quest yet, because either your party is not in the range size, some of your party members are not eligible to attempt it or they are not in this map. If you're having trouble finding party members, try Party Search.",
      to: "你現在還不能開始這場組隊任務,原因可能是:你的隊伍人數不符、部分隊員不符資格,或他們不在這張地圖上。如果你找不到隊員,可以試試組隊搜尋。",
    },
    {
      from: "#e#b<Party Quest: 1st Accompaniment>#k#n\r\nYour party must pass through many obstacles and puzzles while traversing the sub-objectives of this Party Quest. Coordinate with your team in order to further advance and defeat the final boss and collect the dropped item in order to access the rewards and bonus stage.",
      to: "#e#b〈組隊任務:初次同行〉#k#n\r\n你的隊伍必須在穿越這場組隊任務各個子目標的過程中,通過許多障礙與謎題。和你的隊伍合作,才能進一步前進、打倒最終頭目並撿取掉落的道具,以取得獎勵與獎勵關卡。",
    },
  ],
};
