/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2093004 — 搭乘服務 NPC.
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
  target: { source: "original", kind: "npc", id: 2093004 },
  strings: [
    {
      from: "Hmmm ... too busy to do it right now? If you feel like doing it, though, come back and find me.",
      to: "嗯……現在太忙沒空做嗎?不過要是你想做了,再回來找我。",
    },
    {
      from: "I don't think you have enough money...",
      to: "我想你的錢不太夠……",
    },
  ],
};
