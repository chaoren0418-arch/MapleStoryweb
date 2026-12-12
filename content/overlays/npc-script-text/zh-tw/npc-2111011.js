/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2111011 — 蜘蛛網之牆.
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
  target: { source: "original", kind: "npc", id: 2111011 },
  strings: [
    {
      from: "Amidst the throng of spider webs, there's a wall behind it that seems to have something written on it. Perhaps you should take a closer look at the wall?",
      to: "在層層疊疊的蜘蛛網之後,有一面牆,牆上似乎寫著些什麼。或許你該靠近些仔細看看那面牆?",
    },
    {
      from: "On a wall full of graffiti, there seems to be a phrase that really stands out above the rest. #bIt's in a form of a pendant...#k What does that mean?",
      to: "在一面滿是塗鴉的牆上,似乎有一句話格外醒目,比其他的都突出。#b它呈現出墜飾的形狀……#k那是什麼意思?",
    },
  ],
};
