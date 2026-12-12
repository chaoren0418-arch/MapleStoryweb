/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2013000 — 天空之城組隊任務入口.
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
  target: { source: "original", kind: "npc", id: 2013000 },
  strings: [
    {
      from: "The Orbis PQ has encountered an error.",
      to: "天空之城組隊任務發生了錯誤。",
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
      from: "#e#b<Party Quest: Tower of Goddess>#k#n\r\nOur goddess has been missing since some time ago, rumor has it She has been seen last time inside the Tower of Goddess. Furthermore, our sanctuary has been seized by the overwhelming forces of the pixies, those beings that are recently wandering at the outskirts of Orbis. Their leader, Papa Pixie, currently holds the throne and may know Her whereabouts, so we urge to find a composition of brave heroes to charge into and claim back our sanctuary and rescue Her. If your team is able to be a composite of every job niche available (Warrior, Magician, Bowman, Thief and Pirate), you guys will receive my blessings to aid you in battle. Will you aid us?\r\n",
      to: "#e#b〈組隊任務:女神之塔〉#k#n\r\n我們的女神不久前失蹤了,傳聞她最後一次被目擊是在女神之塔內。此外,我們的聖殿被最近在天空之城外圍遊蕩的妖精大軍壓境佔據。他們的首領妖精老爹目前佔據著王座,也許知道她的下落,因此我們急需召集一群勇敢的英雄衝入其中,奪回我們的聖殿並救出她。如果你的隊伍能湊齊每一種職業(劍士、魔法師、弓箭手、盜賊與海盜),我就會賜予你們祝福,在戰鬥中助你們一臂之力。你願意幫助我們嗎?\r\n",
    },
    {
      from: "So, what prize do you want to obtain?\r\n#b#L0#Give me Goddess Wristband.\r\n",
      to: "那麼,你想取得什麼獎品?\r\n#b#L0#給我女神手環。\r\n",
    },
    {
      from: "You either have Goddess Wristband already or you do not have 10 #t4001158#.",
      to: "你要嘛已經有女神手環,要嘛沒有10個#t4001158#。",
    },
    {
      from: "Are you going to drop out from this rescue mission?",
      to: "你要退出這場救援任務嗎?",
    },
  ],
};
