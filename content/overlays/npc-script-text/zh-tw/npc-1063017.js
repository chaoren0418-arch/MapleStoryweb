/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1063017 — 大師試煉入口 (弓箭手修煉場).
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
  target: { source: "original", kind: "npc", id: 1063017 },
  strings: [
    {
      from: "Ahead awaits the Master himself. Are you ready to face him?",
      to: "前方等著的是大師本人。你準備好面對他了嗎?",
    },
    {
      from: "Someone is already challenging the Master. Try again later.",
      to: "已經有人正在挑戰大師了。晚點再試吧。",
    },
  ],
};
