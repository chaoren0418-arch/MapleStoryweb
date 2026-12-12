/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9105005 — 離開幸福村 NPC.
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
  target: { source: "original", kind: "npc", id: 9105005 },
  strings: [
    { from: "Do you wish to leave this place?", to: "你想離開這個地方嗎?" },
    {
      from: "Do you wish to return to #bHappyville#k?",
      to: "你想回到#b幸福村#k嗎?",
    },
  ],
};
