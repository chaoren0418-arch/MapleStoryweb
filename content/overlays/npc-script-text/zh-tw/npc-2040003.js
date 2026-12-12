/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040003 — 時間神殿入口 NPC.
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
  target: { source: "original", kind: "npc", id: 2040003 },
  strings: [
    { from: "Access is restricted to the public.", to: "此處禁止一般人進入。" },
    {
      from: "Are you ready to enter #b#m922000000##k?",
      to: "你準備好進入#b#m922000000##k了嗎?",
    },
    {
      from: "Are you ready to leave this place?",
      to: "你準備好離開這個地方了嗎?",
    },
    {
      from: "Someone else is already gathering some parts for me. Please wait until the area is cleared.",
      to: "已經有其他人在幫我收集零件了。請等到該區域清空再來。",
    },
  ],
};
