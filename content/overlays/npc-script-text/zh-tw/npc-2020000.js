/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2020000 — 武器精煉師 (冰原雪域).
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
  target: { source: "original", kind: "npc", id: 2020000 },
  strings: [
    {
      from: "I'm afraid you don't have a slot available for the item in your inventory.",
      to: "很抱歉,你的道具欄沒有空位可以放這件道具。",
    },
    {
      from: "I'm afraid you cannot afford my services.",
      to: "很抱歉,你付不起我的服務費用。",
    },
    {
      from: "I can't refine anything for you without the proper items.",
      to: "沒有合適的材料,我沒辦法幫你精煉任何東西。",
    },
    {
      from: "All done. If you need anything else, just ask.",
      to: "全部完成。如果還需要什麼,儘管開口。",
    },
  ],
};
