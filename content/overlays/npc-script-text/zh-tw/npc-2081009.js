/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2081009 — 訓練場入口 NPC.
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
  target: { source: "original", kind: "npc", id: 2081009 },
  strings: [
    {
      from: "Pay attention: during the time you stay inside the training ground make sure you #bhave equipped your #t1092041##k, it is of the utmost importance. Are you ready to proceed to the training area?",
      to: "請注意:待在訓練場的期間,務必確定你#b已經裝備了你的#t1092041##k,這點至關重要。你準備好前往訓練區了嗎?",
    },
    {
      from: "Only assigned personnel can access the training ground.",
      to: "只有指定人員才能進入訓練場。",
    },
    {
      from: "Have your shield equipped until the end of the quest, or else you will need to start all over again!",
      to: "請在任務結束前都裝備著你的盾牌,否則你就得從頭來過!",
    },
    {
      from: "Please equip the #r#t1092041##k before entering the training ground.",
      to: "進入訓練場前,請先裝備#r#t1092041##k。",
    },
  ],
};
