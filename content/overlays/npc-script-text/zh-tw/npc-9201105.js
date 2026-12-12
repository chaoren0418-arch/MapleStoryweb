/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201105 — 要塞入口守衛.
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
  target: { source: "original", kind: "npc", id: 9201105 },
  strings: [
    {
      from: "The Crimsonwood Keep lies right ahead, a great feat has been made by you this day, salute to thee. Pass through these woods to enter the gates of the Keep.",
      to: "緋紅森林要塞就在前方,你今天立下了一項偉大的功績,向你致敬。穿過這片森林,進入要塞的大門吧。",
    },
    {
      from: "So far your progress is splendid, good job. However, to make it to the Keep, you must face and accomplish this ordeal, carry on.",
      to: "目前為止你的進展出色,幹得好。不過,要抵達要塞,你必須面對並完成這項試煉,繼續吧。",
    },
  ],
};
