/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2012014 — 傳送石 NPC(天空之城).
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
  target: { source: "original", kind: "npc", id: 2012014 },
  strings: [
    {
      from: "You can use #b#t4001019##k to activate #b#p2012014##k. Will you teleport to where #b#p2012015##k is?",
      to: "你可以用#b#t4001019##k來啟動#b#p2012014##k。要傳送到#b#p2012015##k所在的地方嗎?",
    },
    {
      from: "There's a #b#p2012014##k that'll enable you to teleport to where #b#p2012015##k is, but you can't activate it without the scroll.",
      to: "有一座#b#p2012014##k能讓你傳送到#b#p2012015##k所在的地方,但沒有卷軸就無法啟動它。",
    },
  ],
};
