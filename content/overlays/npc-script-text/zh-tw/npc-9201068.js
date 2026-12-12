/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201068 — 地鐵乘車 NPC (新葉城).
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
  target: { source: "original", kind: "npc", id: 9201068 },
  strings: [
    {
      from: "It seems you don't have a ticket! You can buy one from Bell.",
      to: "看來你沒有票!你可以向貝爾買一張。",
    },
    {
      from: "You must have some business to take care of here, right?",
      to: "你在這裡應該有些事情要處理吧?",
    },
    {
      from: "It looks like there's plenty of room for this ride. Please have your ticket ready so I can let you in. The ride will be long, but you'll get to your destination just fine. What do you think? Do you wants to get on this ride?",
      to: "看來這班車還有很多空位。請備好你的票,我才能讓你進去。這趟車程會很長,不過你會順利抵達目的地的。你覺得如何?你想搭這班車嗎?",
    },
    {
      from: "We will begin boarding 1 minute before the takeoff. Please be patient and wait for a few minutes. Be aware that the subway will take off right on time, and we stop receiving tickets 1 minute before that, so please make sure to be here on time.",
      to: "我們會在發車前 1 分鐘開始登車。請耐心等候幾分鐘。請注意,地鐵會準時發車,而我們在發車前 1 分鐘就停止收票,所以請務必準時到場。",
    },
    {
      from: "Sorry, you need a ticket to enter!",
      to: "抱歉,你需要一張票才能進入!",
    },
  ],
};
