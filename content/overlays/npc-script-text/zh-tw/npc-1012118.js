/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012118 — 特別訓練中心入口.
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
  target: { source: "original", kind: "npc", id: 1012118 },
  strings: [
    {
      from: "This training ground is available only for those under level 20.",
      to: "這座訓練場只開放給 20 級以下的人。",
    },
    {
      from: "Would you like to go in the special Training Center?",
      to: "你想進入特別訓練中心嗎?",
    },
    { from: "This training center is full.", to: "這座訓練中心已經滿了。" },
  ],
};
