/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2103002 — 偷戒指事件 NPC.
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
  target: { source: "original", kind: "npc", id: 2103002 },
  strings: [
    {
      from: "You have just swiped the ring. Clear the area asap!",
      to: "你剛剛偷走了戒指。盡快清空這個區域!",
    },
    {
      from: "You don't have a ETC slot available.",
      to: "你沒有可用的其他類道具欄空位。",
    },
  ],
};
