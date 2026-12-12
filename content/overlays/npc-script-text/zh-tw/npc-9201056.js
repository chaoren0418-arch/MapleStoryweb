/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201056 — 收費 NPC (新葉城).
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
  target: { source: "original", kind: "npc", id: 9201056 },
  strings: [
    { from: "Alright, see you next time.", to: "好的,下次見。" },
    {
      from: "Hey, what are you trying to pull on? You don't have enough meso to pay the fee.",
      to: "喂,你想耍什麼花招?你的楓幣不夠付這筆費用。",
    },
  ],
};
