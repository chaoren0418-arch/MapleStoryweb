/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2082014 — 任務指引 NPC (船首).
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
  target: { source: "original", kind: "npc", id: 2082014 },
  strings: [
    {
      from: "We've already located the enemy's ultimate weapon! Follow along the ship's bow area ahead and you will find my sister #b#p2082013##k. Report to her for futher instructions on the mission.",
      to: "我們已經定位到敵人的終極武器了!沿著前方船首的區域走,你就會找到我妹妹#b#p2082013##k。向她回報,聽取任務的進一步指示。",
    },
  ],
};
