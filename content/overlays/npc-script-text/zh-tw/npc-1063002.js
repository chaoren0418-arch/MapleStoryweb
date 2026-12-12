/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1063002 — 採集 NPC(睡夢森林).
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
  target: { source: "original", kind: "npc", id: 1063002 },
  strings: [
    {
      from: "Check for a available slot on your ETC inventory.",
      to: "請確認你的其他(ETC)道具欄是否有空位。",
    },
  ],
};
