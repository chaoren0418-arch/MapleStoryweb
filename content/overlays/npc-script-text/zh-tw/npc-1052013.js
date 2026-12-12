/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052013 — 頂級大道PQ NPC.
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
  target: { source: "original", kind: "npc", id: 1052013 },
  strings: [
    {
      from: "Your team collected all the needed coupons, good work!",
      to: "你的隊伍收集齊了所有需要的折價券,幹得好!",
    },
    {
      from: "Please make a room on your ETC inventory to receive the prize.",
      to: "請在你的其他類道具欄空出位子來領取獎品。",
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
      from: "#e#b<Party Quest: Premium Road>#k#n\r\nOn the maps ahead, you will face many common-leveled mobs to face on. Grind all the required coupons from them and give it to me. All members will then receive a eraser, corresponding with the level faced. Insert on the machine #bmany of the same eraser or multiple different ones#k to have a better chance on greater prizes.",
      to: "#e#b<組隊任務:頂級大道>#k#n\r\n在前方的地圖上,你會遇到許多等級相近的怪物。從牠們身上刷取所有需要的折價券,再交給我。所有成員接著都會獲得一塊與所面對等級相應的橡皮擦。把#b許多相同的橡皮擦或多個不同的橡皮擦#k放進機器,就有更高的機率獲得更棒的獎品。",
    },
  ],
};
