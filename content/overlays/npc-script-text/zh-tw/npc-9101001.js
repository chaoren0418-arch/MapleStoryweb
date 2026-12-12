/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9101001 — Pete(訓練場).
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
  target: { source: "original", kind: "npc", id: 9101001 },
  strings: [
    {
      from: "You have finished all your trainings. Good job. You seem to be ready to start with the journey right away! Good, I will let you move on to the next place.",
      to: "你已經完成所有的訓練了,做得好。看來你已經準備好要立刻踏上旅程了!很好,我就送你前往下一個地方。",
    },
    {
      from: "But remember, once you get out of here, you will enter a village full with monsters. Well them, good bye!",
      to: "不過要記住,一旦離開這裡,你就會進入一個滿是怪物的村莊。那麼,再見囉!",
    },
  ],
};
