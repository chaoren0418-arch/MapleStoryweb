/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201042 — 阿摩利亞挑戰兌換 NPC.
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
  target: { source: "original", kind: "npc", id: 9201042 },
  strings: [
    {
      from: "Hi there, how is it going? Since you're passing by Amoria, have you heard about the instance my brother Amos is hosting? It is the #bAmorian Challenge#k, an instance for everyone above level 40.\r\n\r\nThere, you may find the #i4031543# #i4031544# #i4031545# #bWish Tickets#k that can be brought here to redeem prizes.",
      to: "嗨,你好嗎?既然你路過阿摩利亞,你聽說我哥哥阿摩斯在辦的那個關卡了嗎?那是#b阿摩利亞挑戰#k,一個開放給所有 40 級以上玩家的關卡。\r\n\r\n在那裡,你或許能找到#i4031543# #i4031544# #i4031545# #b願望票券#k,可以帶來這裡兌換獎品。",
    },
    { from: "There you go, have a good day!", to: "好了,祝你有美好的一天!" },
    {
      from: "Please have a slot available on your inventory before claiming the item.",
      to: "領取道具前,請先在你的道具欄空出位子。",
    },
  ],
};
