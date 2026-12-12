/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1013104 — 蛋任務 NPC.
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
  target: { source: "original", kind: "npc", id: 1013104 },
  strings: [
    {
      from: "#b(You have obtained an Egg. Deliver it to Utah.)",
      to: "#b(你獲得了一顆蛋。把它送去給猶塔。)",
    },
    {
      from: "#b(You have already obtained an Egg. Take the Egg you have and give it to Utah.)",
      to: "#b(你已經拿到一顆蛋了。把你手上的蛋交給猶塔。)",
    },
    {
      from: "#b(You don't need to take an egg now.)#k",
      to: "#b(你現在不需要再拿蛋了。)#k",
    },
  ],
};
