/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1061009 — 分身挑戰看守.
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
  target: { source: "original", kind: "npc", id: 1061009 },
  strings: [
    {
      from: "Someone else is already challenging the clone. Please wait until the area is cleared.",
      to: "已經有別人正在挑戰分身了。請等這個區域清空後再來。",
    },
  ],
};
