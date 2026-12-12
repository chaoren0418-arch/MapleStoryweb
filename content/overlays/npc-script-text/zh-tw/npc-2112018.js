/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2112018 — 結局 NPC (瑪迦提亞).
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
  target: { source: "original", kind: "npc", id: 2112018 },
  strings: [
    {
      from: "Thanks to you, we were capable of reunion once again. Yulete will now be forwarded to jail for attempt against the Law of Magatia. Once again, thank you.",
      to: "多虧了你們,我們才能再次團聚。尤勒特如今將因試圖違反瑪迦提亞的法律而被送進監獄。再次感謝你們。",
    },
    {
      from: "Thanks to you, we were capable of reunion once again. Yulete will now pass through rehabilitation, as his studies are invaluable for the growth of our town, and all his doings were being made because he was blinded by the greed for power, although it was for the sake of Magatia. Once again, thank you.",
      to: "多虧了你們,我們才能再次團聚。尤勒特如今將接受改過自新,因為他的研究對我們城鎮的發展極為寶貴,而他所做的一切,都是因為被對力量的貪婪蒙蔽,儘管那是為了瑪迦提亞。再次感謝你們。",
    },
    {
      from: "Please free a slot on one of your inventories before receiving your reward.",
      to: "領取獎勵前,請先在你的某個道具欄空出一個位子。",
    },
  ],
};
