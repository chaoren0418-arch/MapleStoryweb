/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2112013 — 信件機關 NPC.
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
  target: { source: "original", kind: "npc", id: 2112013 },
  strings: [
    {
      from: "You got a letter, however it didn't fit on your inventory, so you put it back.",
      to: "你拿到了一封信,但它放不進你的道具欄,所以你把它放了回去。",
    },
    {
      from: "You found a letter, strategically placed here as it seems.",
      to: "你發現了一封信,看來是刻意擺在這裡的。",
    },
    {
      from: "You found the trigger to the next stage.",
      to: "你找到了通往下一關的機關。",
    },
    { from: "There is nothing here.", to: "這裡什麼都沒有。" },
  ],
};
