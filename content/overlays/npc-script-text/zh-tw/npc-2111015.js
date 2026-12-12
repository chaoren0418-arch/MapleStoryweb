/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2111015 — 羅素隆的藥丸.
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
  target: { source: "original", kind: "npc", id: 2111015 },
  strings: [
    {
      from: "You took the pills that were laying on the desk.",
      to: "你拿走了放在桌上的藥丸。",
    },
    {
      from: "You don't have a USE slot available to get Russellon's pills.",
      to: "你沒有可用的消耗道具欄空位來拿取羅素隆的藥丸。",
    },
  ],
};
