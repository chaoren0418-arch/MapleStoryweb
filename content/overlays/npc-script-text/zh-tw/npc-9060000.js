/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9060000 — 動物園傳送 NPC.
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
  target: { source: "original", kind: "npc", id: 9060000 },
  strings: [
    {
      from: "Wow~ You have succeeded in collecting 5 of each #b#t4031508##k and #b#t4031507##k. Okay then, I will send you to Zoo. Please talk to me again when you get there.",
      to: "哇~你成功收集到了各 5 個#b#t4031508##k和#b#t4031507##k。那好,我就送你去動物園。到了那裡再來找我談。",
    },
    {
      from: "You haven't completed the requirements. Are you sure you want to leave?",
      to: "你還沒完成要求。你確定要離開嗎?",
    },
    { from: "Well okay, I will send you back.", to: "那好吧,我送你回去。" },
  ],
};
