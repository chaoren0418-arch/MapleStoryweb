/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9030000 — 商人取回 NPC (自由市場入口).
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
  target: { source: "original", kind: "npc", id: 9030000 },
  strings: [
    { from: "You have a Merchant open.", to: "你有一個商人正在營業中。" },
    {
      from: "You don't have any items or mesos to be retrieved.",
      to: "你沒有任何可取回的道具或楓幣。",
    },
  ],
};
