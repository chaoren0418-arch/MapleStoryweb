/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2111000 — 瑪迦提亞長老.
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
  target: { source: "original", kind: "npc", id: 2111000 },
  strings: [
    {
      from: "Alchemy....and Alchemist.....both of them are important. But more importantly, it is the Magatia that tolerate everything. The honor of Magatia should be protected by me.",
      to: "鍊金術……還有鍊金術師……兩者都很重要。但更重要的,是包容一切的瑪迦提亞。瑪迦提亞的榮譽,應該由我來守護。",
    },
  ],
};
