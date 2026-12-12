/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2042007 — 怪物嘉年華離場 NPC.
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
  target: { source: "original", kind: "npc", id: 2042007 },
  strings: [
    {
      from: "Alright then, I hope we can chat later next time.",
      to: "那好,希望下次還能跟你聊聊。",
    },
    {
      from: "I hope you had fun at the Monster Carnival!",
      to: "希望你在怪物嘉年華玩得開心!",
    },
  ],
};
