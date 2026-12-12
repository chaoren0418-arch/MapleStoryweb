/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9120200 — 藏身處出入口 NPC.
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
  target: { source: "original", kind: "npc", id: 9120200 },
  strings: [
    {
      from: "Here you are, right in front of the hideout! What? You want to\r\nreturn to #m801000000#?",
      to: "你到了,就在藏身處的正前方!怎麼?你想\r\n回到#m801000000#?",
    },
    {
      from: "If you want to return to #m801000000#, then talk to me.",
      to: "如果你想回到#m801000000#,就來找我談。",
    },
  ],
};
