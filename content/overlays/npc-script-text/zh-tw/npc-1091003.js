/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1091003 — 製作道具 NPC(鯨魚號).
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
  target: { source: "original", kind: "npc", id: 1091003 },
  strings: [
    {
      from: "Check your inventory for a free slot first.",
      to: "請先確認你的道具欄是否有空位。",
    },
    {
      from: "Check and make sure you have all the necessary items to make this. Also, make sure your Equips inventory has room. I can't give you the item if your inventory is full, you know.",
      to: "確認一下你是否備齊了製作所需的所有道具,也確認你的裝備道具欄是否還有空間。如果你的道具欄滿了,我可沒辦法把道具給你喔。",
    },
    {
      from: "All done. If you need anything else... Well, I'm not going anywhere.",
      to: "全部完成。如果還需要什麼……嗯,我哪兒都不會去。",
    },
  ],
};
