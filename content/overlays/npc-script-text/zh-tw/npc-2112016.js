/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2112016 — 檔案整理 NPC.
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
  target: { source: "original", kind: "npc", id: 2112016 },
  strings: [
    {
      from: "(All files have been organized. Report the found files to Yulete.)",
      to: "(所有檔案都已整理完畢。向尤勒特回報找到的檔案。)",
    },
    {
      from: "(You found a report file, but since your ETC is full you choose to put the file in the place you've found.)",
      to: "(你找到了一份報告檔案,但因為你的其他類道具欄滿了,你選擇把檔案放回原處。)",
    },
  ],
};
