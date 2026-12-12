/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201022 — 前往愛情村/弓箭手村.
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
  target: { source: "original", kind: "npc", id: 9201022 },
  strings: [
    {
      from: "I can take you to the Amoria Village. Are you ready to go?",
      to: "我可以帶你去愛情村。準備好要出發了嗎?",
    },
    {
      from: "I can take you back to Henesys. Are you ready to go?",
      to: "我可以帶你回弓箭手村。準備好要出發了嗎?",
    },
    {
      from: "Ok, feel free to hang around until you're ready to go!",
      to: "好,在你準備好出發之前,儘管四處逛逛吧!",
    },
    {
      from: "I hope you had a great time! See you around!",
      to: "希望你玩得愉快!下次見!",
    },
  ],
};
