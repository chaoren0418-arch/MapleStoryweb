/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040016 — 武器精煉師 (玩具城).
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
  target: { source: "original", kind: "npc", id: 2040016 },
  strings: [
    {
      from: "I'm afraid you have no slots available for this transaction.",
      to: "很抱歉,你沒有空位可以進行這筆交易。",
    },
    {
      from: "I'm afraid you cannot afford my services.",
      to: "很抱歉,你付不起我的服務費用。",
    },
    {
      from: "Hold it, I can't finish that without all of the proper materials. Bring them first, then we'll talk.",
      to: "等等,少了所有合適的材料我可完成不了。先把它們帶來,我們再談。",
    },
    {
      from: "All done. If you need anything else, you know where to find me.",
      to: "全部完成。如果還需要什麼,你知道上哪找我。",
    },
  ],
};
