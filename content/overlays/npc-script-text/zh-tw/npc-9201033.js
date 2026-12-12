/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201033 — 夏隆神殿傳送員.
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
  target: { source: "original", kind: "npc", id: 9201033 },
  strings: [
    {
      from: "Let me know if you've changed your mind!",
      to: "如果你改變心意了,再告訴我一聲!",
    },
    {
      from: "The Shalom Temple is unlike any other place in Happyville, would you like to head to #bShalom Temple#k?",
      to: "夏隆神殿和幸福村其他地方都不一樣,你想前往#b夏隆神殿#k嗎?",
    },
    {
      from: "Would you like to head back to Happyville?",
      to: "你想回到幸福村嗎?",
    },
  ],
};
