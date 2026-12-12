/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012115 — 影子偵察 NPC(弓箭手村).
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
  target: { source: "original", kind: "npc", id: 1012115 },
  strings: [
    {
      from: "It looks like there's nothing suspicious in the area.",
      to: "看來這附近沒有任何可疑之處。",
    },
    {
      from: "You have spotted the shadow! Better report to #p1103001#.",
      to: "你發現了那個影子!最好去向#p1103001#報告。",
    },
    {
      from: "The shadow has already been spotted. Better report to #p1103001#.",
      to: "那個影子已經被發現了。最好去向#p1103001#報告。",
    },
  ],
};
