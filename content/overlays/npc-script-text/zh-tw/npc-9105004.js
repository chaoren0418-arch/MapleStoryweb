/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9105004 — 假期PQ (幸福村).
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
  target: { source: "original", kind: "npc", id: 9105004 },
  strings: [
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
      from: "#e#b<Party Quest: Holiday>#k#n\r\n\r\nJoin in with your team to build up the Snowman that will protect Happyville from the misdoings of Scrooge. While inside, work out with your team to protect it at any means necessary while collecting Snow Vigor that will help on the build up of the Snowman.",
      to: "#e#b<組隊任務:假期>#k#n\r\n\r\n與你的隊伍齊心協力,堆起守護幸福村、對抗史古基惡行的巨大雪人。進行期間,與隊伍合作,盡一切所能保護它,同時收集有助於堆高雪人的雪之活力。",
    },
    {
      from: "#b#h0##k... you're finally here. This is the place where the residents of Happyville build the giant snowman. But Scrooge's subordinates are attacking it right now. Now Hurry! Our mission is for you and your party to protect the snowman from Scrooge's men within the time limit. If you eliminate them, then they'll drop an item called Snow Vigor. Gather them up and drop them on the snowman, and you'll literally see it grow. Once it returns to its original size, then your task is complete. Just beware of one thing. Some of the subordinates may drop a fake Snow Vigor. A fake Snow Vigor will actually cause the snowman to melt even faster than usual. Best of luck to you.",
      to: "#b#h0##k……你終於來了。這裡是幸福村居民堆巨大雪人的地方。但史古基的手下正在攻擊它。快!我們的任務,是讓你和你的隊伍在時限內保護雪人不受史古基的手下破壞。如果你消滅牠們,牠們就會掉落一種叫雪之活力的道具。收集它們,丟到雪人身上,你就會親眼看到它長大。等它回復到原本的大小,你的任務就完成了。只要留意一件事:有些手下可能會掉落假的雪之活力。假的雪之活力反而會害雪人融化得比平常更快。祝你好運。",
    },
    {
      from: "Please, defeat Scrooge's underlings and make the snowman grow, so that Scrooge has no other way to avoid showing himself up.",
      to: "請打敗史古基的爪牙,讓雪人長大,好讓史古基別無選擇只能現身。",
    },
    {
      from: "Awesome! Just as I expected, you managed to defeat Scrooge's subordinates. Thank you so much! (Stands silent for a while...) Unfortunately, Scrooge doesn't seem like he's going to stop right here. One of his men have already told him what happened, which means... he'll show up soon. Please keep fighting, and again, best of luck to you.",
      to: "太棒了!正如我所料,你成功打敗了史古基的手下。太感謝你了!(沉默了一會兒……)不幸的是,史古基看起來不像是會就此罷手。他的一名手下已經把發生的事告訴他了,也就是說……他很快就會現身。請繼續奮戰,再次祝你好運。",
    },
    {
      from: "Please defeat the Scrooge, so our Maplemas keeps safe from harm!",
      to: "請打敗史古基,讓我們的楓葉聖誕免於災禍!",
    },
    {
      from: "Wow!! You defeated Scrooge! Thank you so much! You have managed to make this Maplemas safe and sound! Thanks!!",
      to: "哇!!你打敗了史古基!太感謝你了!你成功守住了這個平安祥和的楓葉聖誕!謝謝!!",
    },
    {
      from: "Please let your party leader talk to me for further details on the mission.",
      to: "請讓你的隊長來跟我談,了解任務的進一步細節。",
    },
    {
      from: "Here's your Maplemas gift. Enjoy~",
      to: "這是你的楓葉聖誕禮物。好好享受~",
    },
    { from: "Happy Maplemas!!", to: "楓葉聖誕快樂!!" },
    {
      from: "Please make sure you have room in your EQUIP and USE inventories before proceeding.",
      to: "繼續之前,請確認你的裝備和消耗道具欄有空位。",
    },
    {
      from: "Please make sure you have room in your EQUIP, USE and ETC inventories before proceeding.",
      to: "繼續之前,請確認你的裝備、消耗和其他類道具欄有空位。",
    },
  ],
};
