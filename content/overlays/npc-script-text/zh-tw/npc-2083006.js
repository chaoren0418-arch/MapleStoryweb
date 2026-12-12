/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2083006 — 時光機 NPC (新葉城).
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
  target: { source: "original", kind: "npc", id: 2083006 },
  strings: [
    {
      from: "The time machine has not been activated yet.",
      to: "時光機還沒啟動。",
    },
    {
      from: "Prove your valor against the #bGuardian Nex#k before unlocking next Neo City maps.",
      to: "在解鎖下一批新葉城地圖之前,先向#b守護者尼克斯#k證明你的勇猛。",
    },
    { from: "Complete your mission first.", to: "請先完成你的任務。" },
  ],
};
