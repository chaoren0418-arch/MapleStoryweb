/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1100008 — 收費搭乘 NPC(天空之城).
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
  target: { source: "original", kind: "npc", id: 1100008 },
  strings: [
    {
      from: "OK. If you ever change your mind, please let me know.",
      to: "好。如果你改變心意,再跟我說。",
    },
    {
      from: "Hmm... Are you sure you have #b1000#k Mesos? Check your Inventory and make sure you have enough. You must pay the fee or I can't let you get on...",
      to: "嗯……你確定你有#b1000#k楓幣嗎?確認一下你的道具欄,確保你帶夠了。你得付這筆費用,否則我不能讓你上去……",
    },
  ],
};
