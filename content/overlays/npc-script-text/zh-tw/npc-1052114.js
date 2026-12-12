/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052114 — 特別訓練中心(墮落城市).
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
  target: { source: "original", kind: "npc", id: 1052114 },
  strings: [
    {
      from: "This training ground is available only for those under level 20.",
      to: "這個訓練場只開放給等級20以下的玩家。",
    },
    { from: "This training center is full.", to: "這個訓練中心已經滿了。" },
  ],
};
