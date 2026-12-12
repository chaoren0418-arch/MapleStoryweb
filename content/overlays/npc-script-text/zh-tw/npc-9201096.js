/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201096 — 打造道具 NPC.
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
  target: { source: "original", kind: "npc", id: 9201096 },
  strings: [
    { from: "Very well, see you around.", to: "很好,回頭見。" },
    {
      from: "Well, I DID say I would be needing some funds to craft it, wasn't it?",
      to: "嗯,我#b說過#k打造它需要一些資金的,不是嗎?",
    },
    {
      from: "You didn't check if you got a slot to spare on your inventory before crafting, right?",
      to: "你在打造之前沒檢查你的道具欄有沒有空位,對吧?",
    },
    {
      from: "There are not enough resources on your inventory. Please check it again.",
      to: "你的道具欄資源不足。請再檢查一次。",
    },
    {
      from: "There it is! Thanks for your cooperation.",
      to: "好了!謝謝你的配合。",
    },
  ],
};
