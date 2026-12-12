/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201006 — 聖堂慶功引導 NPC.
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
  target: { source: "original", kind: "npc", id: 9201006 },
  strings: [
    { from: "Goodbye then.", to: "那就再見了。" },
    {
      from: "Congratulations on your wedding. Please talk to #b#p9201007##k to start the afterparty.",
      to: "恭喜你結婚。請去找#b#p9201007##k開始慶功宴。",
    },
    {
      from: "You have already sent your wishlist...",
      to: "你已經送出你的願望清單了……",
    },
    {
      from: "You do not have the required item to continue through this wedding. Unfortunately, it's over...",
      to: "你沒有繼續這場婚禮所需的道具。很遺憾,婚禮結束了……",
    },
    {
      from: "The couple #rhas just married#k, and soon #bthey will start the afterparty#k. You should wait here for them. Are you really ready to #rquit this wedding#k and return to #bAmoria#k?",
      to: "這對新人#r才剛結婚#k,很快#b他們就會開始慶功宴#k。你應該在這裡等他們。你真的準備好要#r退出這場婚禮#k,回到#b阿摩利亞#k了嗎?",
    },
    {
      from: "Are you sure you want to #rquit this wedding#k and return to #bAmoria#k?",
      to: "你確定要#r退出這場婚禮#k,回到#b阿摩利亞#k嗎?",
    },
  ],
};
