/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2041026 — 超自然監視員.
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
  target: { source: "original", kind: "npc", id: 2041026 },
  strings: [
    {
      from: "You want to hand the #r#t4220046##k to me, right? Alright, I'll take it for you.",
      to: "你想把#r#t4220046##k交給我,對吧?好,我幫你收下。",
    },
    {
      from: "Hello there! I'm #b#p2041026##k, in charge of watching and reporting any paranormal activities in this area.",
      to: "你好!我是#b#p2041026##k,負責監視並回報這個地區任何超自然的異象。",
    },
  ],
};
