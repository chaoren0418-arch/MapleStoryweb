/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9120202 — 城市解放 NPC.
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
  target: { source: "original", kind: "npc", id: 9120202 },
  strings: [
    {
      from: "If you leave now, you won't be able to return. Are you sure you want to leave?",
      to: "如果你現在離開,就無法再回來了。你確定要離開嗎?",
    },
    {
      from: "You guys did it, great job! Now our city is free from the tyranny of their mobs! As representative of the city, please accept this as a prize for your efforts, as I get you back to town.",
      to: "你們做到了,幹得好!現在我們的城市終於擺脫了那些怪物的暴政!身為城市的代表,請收下這份獎品作為對你們努力的回報,我這就送你們回城鎮。",
    },
    {
      from: "Please make room on your inventory first...",
      to: "請先在你的道具欄空出位子……",
    },
  ],
};
