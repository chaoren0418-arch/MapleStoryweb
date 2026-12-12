/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2111003 — 機械人偶.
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
  target: { source: "original", kind: "npc", id: 2111003 },
  strings: [
    {
      from: "Emotion that I feel is real? Or just illusion coming from mechanical error?",
      to: "我所感受到的情感是真實的嗎?還是只是機械故障產生的幻覺?",
    },
  ],
};
