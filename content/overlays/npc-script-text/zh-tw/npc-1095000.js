/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1095000 — 懸崖指引 NPC (喵怪仙人領域).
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
  target: { source: "original", kind: "npc", id: 1095000 },
  strings: [
    {
      from: "#b#p2095000##k must be some way up this cliff, according to our latest reports... Or are you saying you want to #rleave here#k?",
      to: "根據我們最新的報告,#b#p2095000##k應該就在這座懸崖上頭某處……還是說,你是想要#r離開這裡#k?",
    },
  ],
};
