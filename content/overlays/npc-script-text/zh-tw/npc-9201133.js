/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201133 — 毒氣通道看守(睡夢森林).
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
  target: { source: "original", kind: "npc", id: 9201133 },
  strings: [
    {
      from: "The path ahead has a weird stench... Equip the #rgas mask#k before entering.",
      to: "前方的路有股怪味……進入前請裝備#r防毒面具#k。",
    },
    {
      from: "The entrance is blocked by a strange force.",
      to: "入口被一股奇怪的力量封住了。",
    },
    {
      from: "Would you like to #bexit this place#k?",
      to: "你想#b離開這裡#k嗎?",
    },
  ],
};
