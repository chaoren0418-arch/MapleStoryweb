/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9270038 — 新加坡機場 夏隆.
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
  target: { source: "original", kind: "npc", id: 9270038 },
  strings: [
    {
      from: "Hello, I am Shalon from Singapore Airport. I can assist you in getting you to Kerning City in no time. Do you want to go to Kerning City?\r\n#b#L0#I would like to buy a plane ticket to Kerning City\r\n#b#L1#Let me go in to the departure point.",
      to: "你好,我是新加坡機場的夏隆。我可以協助你立刻前往墮落城市。你想去墮落城市嗎?\r\n#b#L0#我想買一張到墮落城市的機票\r\n#b#L1#讓我進去登機點。",
    },
    {
      from: "The ticket will cost you 5,000 mesos. Will you purchase the ticket?",
      to: "這張票要價 5,000 楓幣。你要購買嗎?",
    },
    {
      from: "Would you like to go in now? You will lose your ticket once you go in! Thank you for choosing Wizet Airline.",
      to: "你想現在進去嗎?你一進去,票就會作廢!謝謝你選擇偉傑航空。",
    },
    {
      from: "Thank you for choosing Wizet Airline! Enjoy your flight!",
      to: "謝謝你選擇偉傑航空!祝你旅途愉快!",
    },
    {
      from: "You don't have a free slot on your ETC inventory for the ticket, please make a room beforehand.",
      to: "你的其他類道具欄沒有空位可以放票,請事先空出位子。",
    },
    {
      from: "You do not have enough mesos or you've already purchased a ticket.",
      to: "你的楓幣不夠,或是你已經買過票了。",
    },
    {
      from: "Sorry the plane has taken off, please wait a few minutes.",
      to: "抱歉,飛機已經起飛了,請稍等幾分鐘。",
    },
    {
      from: "You need a #b#t4031732##k to get on the plane!",
      to: "你需要一張#b#t4031732##k才能登機!",
    },
  ],
};
