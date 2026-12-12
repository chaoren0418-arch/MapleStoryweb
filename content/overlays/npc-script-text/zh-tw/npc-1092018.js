/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1092018 — 皺巴巴的紙/垃圾桶(鯨魚號).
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
  target: { source: "original", kind: "npc", id: 1092018 },
  strings: [
    {
      from: "(You retrieved a Crumpled Paper standing out of the trash can. It's content seems important.)",
      to: "(你把一張從垃圾桶裡露出來的皺巴巴的紙撿了起來。內容似乎很重要。)",
    },
    {
      from: "(You see a Crumpled Paper standing out of the trash can. It's content seems important, but you can't retrieve it since your inventory is full.)",
      to: "(你看到一張從垃圾桶裡露出來的皺巴巴的紙。內容似乎很重要,但你的道具欄滿了,沒辦法撿起來。)",
    },
  ],
};
