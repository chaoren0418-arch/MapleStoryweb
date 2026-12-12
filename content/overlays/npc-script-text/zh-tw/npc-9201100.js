/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201100 — 鴉爪傭兵團首領.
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
  target: { source: "original", kind: "npc", id: 9201100 },
  strings: [
    {
      from: "Well met, fellow clan member. If you need anything we can be of help, try talking to one of our members.",
      to: "幸會,同族的夥伴。如果你需要我們幫忙,試著找我們其中一位成員談談吧。",
    },
    {
      from: "Hello there, stranger. We are the renowned Raven Claw clan of mercenaries, and I'm their leader.",
      to: "你好啊,陌生人。我們是赫赫有名的鴉爪傭兵團,而我是他們的首領。",
    },
  ],
};
