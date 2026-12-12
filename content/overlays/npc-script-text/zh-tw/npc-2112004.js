/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2112004 — 羅密歐與茱麗葉PQ (傑努美斯).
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
  target: { source: "original", kind: "npc", id: 2112004 },
  strings: [
    {
      from: "We must keep fighting to save Juliet, please keep your pace. If you are not feeling so well to continue, your companions and I will understand... So, are you going to retreat?",
      to: "為了拯救茱麗葉,我們必須繼續奮戰,請跟上腳步。如果你狀態不佳、無法繼續,我和你的夥伴都會諒解的……那麼,你要撤退嗎?",
    },
    {
      from: "The Magatia PQ (Zenumist) has encountered an error.",
      to: "瑪迦提亞組隊任務(傑努美斯)發生了錯誤。",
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
      from: "#e#b<Party Quest: Romeo and Juliet>#k#n\r\nNot long ago, a scientist named Yulete has been banished from this town because of his researches of combined alchemies of Alcadno's and Zenumist's. Because of the immensurable amount of power coming from this combination, it is forbidden by law to study both. Yet, he ignored this law and got hands in both researches. As a result, he has been exiled.\r\nHe is now retaliating, already took my beloved one and his next target is me, as we are big pictures of Magatia, successors of both societies. But I'm not afraid. We must recover her at all costs!\r\n",
      to: "#e#b<組隊任務:羅密歐與茱麗葉>#k#n\r\n不久之前,一位名叫尤勒特的科學家因為研究艾爾卡帝諾與傑努美斯結合的鍊金術,而被逐出了這座城鎮。由於這種結合會產生難以估量的龐大力量,法律禁止同時研究兩者。然而,他無視這條法律,涉足了兩方的研究。結果,他遭到了流放。\r\n如今他正在報復,已經擄走了我的摯愛,而他的下一個目標就是我,因為我們都是瑪迦提亞的要角,兩大學會的繼承人。但我並不害怕。我們必須不惜一切把她救回來!\r\n",
    },
  ],
};
