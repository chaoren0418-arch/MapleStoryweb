/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052014 — 橡皮擦機器 NPC.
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
  target: { source: "original", kind: "npc", id: 1052014 },
  strings: [
    {
      from: "You have set no erasers. Insert at least one to claim a prize.",
      to: "你沒有放入任何橡皮擦。至少放入一塊才能領取獎品。",
    },
    {
      from: "Operation succeeded. Click '#rBack#k' to return to the main interface.",
      to: "操作成功。點擊『#r返回#k』回到主介面。",
    },
    {
      from: "You must enter a positive number of erasers to insert. Click '#rBack#k' to return to the main interface.",
      to: "你必須輸入正整數的橡皮擦數量才能放入。點擊『#r返回#k』回到主介面。",
    },
    {
      from: "Check for an available space on your inventory before retrieving a prize.",
      to: "領取獎品前,請先確認你的道具欄有空位。",
    },
  ],
};
