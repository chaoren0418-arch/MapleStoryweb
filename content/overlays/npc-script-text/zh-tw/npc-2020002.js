/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2020002 — 製鞋師 (冰原雪域).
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
  target: { source: "original", kind: "npc", id: 2020002 },
  strings: [
    {
      from: "Check your inventory for a free slot first.",
      to: "請先檢查你的道具欄有沒有空位。",
    },
    {
      from: "I'm afraid you cannot afford my services.",
      to: "很抱歉,你付不起我的服務費用。",
    },
    {
      from: "I only make quality goods, which I cannot do without the proper materials.",
      to: "我只做高品質的貨品,沒有合適的材料就辦不到。",
    },
    { from: "All done. Stay warm!", to: "全部完成。注意保暖!" },
  ],
};
