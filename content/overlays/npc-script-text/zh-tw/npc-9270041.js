/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9270041 — 新加坡機場 艾琳 Irene.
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
  target: { source: "original", kind: "npc", id: 9270041 },
  strings: [
    {
      from: "Hello, I am Irene from Singapore Airport. I can assist you in getting you to Singapore in no time. Do you want to go to Singapore?\r\n#b#L0#I would like to buy a plane ticket to Singapore\r\n#b#L1#Let me go in to the departure point.",
      to: "你好,我是新加坡機場的艾琳。我可以協助你立刻前往新加坡。你想去新加坡嗎?\r\n#b#L0#我想購買前往新加坡的機票\r\n#b#L1#讓我進入出發點。",
    },
    {
      from: "The ticket will cost you 5,000 mesos. Will you purchase the ticket?",
      to: "機票要價5,000楓幣。你要購買嗎?",
    },
    {
      from: "Would you like to go in now? You will lose your ticket once you go in! Thank you for choosing Wizet Airline.",
      to: "你想現在進去嗎?一旦進去,你的機票就會消失!感謝你選擇偉傑航空。",
    },
    {
      from: "Thank you for choosing Wizet Airline! Enjoy your flight!",
      to: "感謝你選擇偉傑航空!祝你飛行愉快!",
    },
    {
      from: "You don't have a free slot on your ETC inventory for the ticket, please make a room beforehand.",
      to: "你的其他(ETC)道具欄沒有空位可放機票,請事先空出位置。",
    },
    {
      from: "You do not have enough mesos or you've already purchased a ticket.",
      to: "你的楓幣不夠,或是你已經買過機票了。",
    },
    {
      from: "Sorry the plane has taken off, please wait a few minutes.",
      to: "抱歉,飛機已經起飛了,請稍候幾分鐘。",
    },
    {
      from: "You need a #b#t4031731##k to get on the plane!",
      to: "你需要一張#b#t4031731##k才能登機!",
    },
  ],
};
