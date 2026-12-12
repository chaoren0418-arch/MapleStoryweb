/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201021 — 未馴之心傳送 NPC.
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
  target: { source: "original", kind: "npc", id: 9201021 },
  strings: [
    {
      from: "Hello, do you want to go back now? Returning here again will cost you #rother 7 keys#k.\r\n#b#L2#Please warp me back to the training grounds.#l#k",
      to: "你好,你想現在就回去嗎?再回來這裡會花掉你#r另外 7 把鑰匙#k。\r\n#b#L2#請把我傳送回訓練場。#l#k",
    },
    { from: "Goodbye then.", to: "那就再見了。" },
    {
      from: "It seems like you lost your #b#t4000313##k. I'm sorry, but I can't let you proceed to the hunting grounds without that.",
      to: "看來你弄丟了你的#b#t4000313##k。很抱歉,少了它我不能讓你前往狩獵場。",
    },
    {
      from: "It seems like you don't have 7 Keys. Kill the cakes and candles in the Untamed Heart Hunting Ground to get keys.",
      to: "看來你沒有 7 把鑰匙。在未馴之心狩獵場擊殺蛋糕和蠟燭來取得鑰匙。",
    },
    {
      from: "Goodbye. I hope you enjoyed the wedding!",
      to: "再見。希望你享受這場婚禮!",
    },
  ],
};
