/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1061018 — 巴洛古戰場 NPC.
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
  target: { source: "original", kind: "npc", id: 1061018 },
  strings: [
    { from: "Wow! You defeated the balrog.", to: "哇!你擊敗了巴洛古。" },
    {
      from: "Are you really going to leave this battle and leave your fellow travelers to die?",
      to: "你真的要離開這場戰鬥,丟下你的旅伴們等死嗎?",
    },
    {
      from: "If you're a coward, you will leave.",
      to: "如果你是個懦夫,你就會離開。",
    },
  ],
};
