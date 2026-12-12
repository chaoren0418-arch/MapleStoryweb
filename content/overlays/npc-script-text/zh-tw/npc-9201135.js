/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201135 — 返程搭車 NPC (CBD/馬來西亞).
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
  target: { source: "original", kind: "npc", id: 9201135 },
  strings: [
    {
      from: "You know where to come if you need a ride!",
      to: "如果你需要搭車,就知道該來哪裡找我!",
    },
    {
      from: "Had a great time in #rMalaysia#k? I hope so, have a safe travel back!",
      to: "在#r馬來西亞#k玩得開心嗎?希望如此,祝你平安歸來!",
    },
    {
      from: "You do not seem to have enough mesos.",
      to: "你的楓幣似乎不太夠。",
    },
  ],
};
