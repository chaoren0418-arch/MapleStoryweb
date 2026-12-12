/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1061000 — 製鞋 NPC(睡夢森林).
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
  target: { source: "original", kind: "npc", id: 1061000 },
  strings: [
    {
      from: "Check your inventory for a free slot first.",
      to: "請先確認你的道具欄是否有空位。",
    },
    { from: "Sorry, I can only accept meso.", to: "抱歉,我只收楓幣。" },
    {
      from: "Sorry, but I have to have those items to get this exactly right. Perhaps next time.",
      to: "抱歉,我得有那些材料才能做得剛剛好。下次再說吧。",
    },
    {
      from: "There, the shoes are ready. Be careful not to trip!",
      to: "好,鞋子做好了。小心別絆倒囉!",
    },
  ],
};
