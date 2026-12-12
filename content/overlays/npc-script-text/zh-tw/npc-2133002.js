/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2133002 — 離開關卡 NPC.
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
  target: { source: "original", kind: "npc", id: 2133002 },
  strings: [
    {
      from: "Would you like to exit this instance? Your party members may have to abandon it as well, so take that in mind.",
      to: "你想離開這個關卡嗎?你的隊員可能也得一併放棄,請把這點考慮進去。",
    },
  ],
};
