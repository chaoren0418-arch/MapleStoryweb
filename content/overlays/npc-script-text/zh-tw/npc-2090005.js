/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2090005 — 委託受理 NPC(天空之城).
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
  target: { source: "original", kind: "npc", id: 2090005 },
  strings: [
    {
      from: "OK. If you ever change your mind, please let me know.",
      to: "好。如果你改變心意,再跟我說。",
    },
    { from: "Are you sure you have enough mesos?", to: "你確定你的楓幣夠嗎?" },
    {
      from: "Uh... We are currently taking requests from too many maplers right now... Please try again in a bit.",
      to: "呃……我們目前接到太多楓之谷玩家的委託了……請晚一點再試。",
    },
  ],
};
