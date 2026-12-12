/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2081010 — 離開區域 NPC (神木村).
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
  target: { source: "original", kind: "npc", id: 2081010 },
  strings: [
    {
      from: "Do you want to exit the area? If you quit, you will need to start this task from the scratch.",
      to: "你想離開這個區域嗎?如果你退出,就得從頭開始這項任務。",
    },
  ],
};
