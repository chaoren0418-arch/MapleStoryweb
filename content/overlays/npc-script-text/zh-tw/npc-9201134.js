/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201134 — 斯卡利恩/塔卡 NPC.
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
  target: { source: "original", kind: "npc", id: 9201134 },
  strings: [
    {
      from: "If you leave now, you won't be able to return. Are you sure you want to leave?",
      to: "如果你現在離開,就無法再回來了。你確定要離開嗎?",
    },
    {
      from: "You guys defeated both Scarlion and Targa! Wonderful! Take this memento as a prize for your bravery.",
      to: "你們打敗了斯卡利恩和塔卡!太棒了!拿去這份紀念物,作為你們勇氣的獎勵。",
    },
    {
      from: "Please make room on your inventory first!",
      to: "請先在你的道具欄空出位子!",
    },
  ],
};
