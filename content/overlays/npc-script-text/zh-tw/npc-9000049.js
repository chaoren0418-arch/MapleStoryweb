/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9000049 — 高塔解鎖 NPC.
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
  target: { source: "original", kind: "npc", id: 9000049 },
  strings: [
    {
      from: "It looks like the Tower isn't unlocked yet. Please wait for a GM to unlock it!",
      to: "看來高塔還沒解鎖。請等待 GM 把它解鎖!",
    },
  ],
};
