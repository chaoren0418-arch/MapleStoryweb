/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052007 — 地鐵站務員(墮落城市).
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
  target: { source: "original", kind: "npc", id: 1052007 },
  strings: [
    {
      from: "Pick your destination.\n\r\n#L0##bKerning Square Shopping Center#l\n\n\r\n#L1#Enter Contruction Site#l\r\n#L2#New Leaf City#l",
      to: "選擇你的目的地。\n\r\n#L0##b墮落城市廣場購物中心#l\n\n\r\n#L1#進入施工現場#l\r\n#L2#新葉城#l",
    },
    {
      from: "The passenger wagon is already full. Try again a bit later.",
      to: "客車廂已經滿了。請晚一點再試。",
    },
    {
      from: "It seems as though you don't have a ticket!",
      to: "你好像沒有車票!",
    },
    {
      from: "It seems you don't have a ticket! You can buy one from Bell.",
      to: "你好像沒有車票!你可以向貝爾購買。",
    },
    {
      from: "It looks like there's plenty of room for this ride. Please have your ticket ready so I can let you in. The ride will be long, but you'll get to your destination just fine. What do you think? Do you want to get on this ride?",
      to: "看來這班車還有很多空位。請備好你的車票,我好讓你上車。路途會很長,不過你會順利抵達目的地的。怎麼樣?想搭這班車嗎?",
    },
    {
      from: "We will begin boarding 1 minute before the takeoff. Please be patient and wait for a few minutes. Be aware that the subway will take off right on time, and we stop receiving tickets 1 minute before that, so please make sure to be here on time.",
      to: "我們會在發車前1分鐘開始上車。請耐心稍候幾分鐘。請注意,地鐵會準時發車,發車前1分鐘就停止收票,所以請務必準時到場。",
    },
  ],
};
