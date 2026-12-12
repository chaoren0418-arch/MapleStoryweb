/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9040001 — 道具欄檢查 NPC.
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
  target: { source: "original", kind: "npc", id: 9040001 },
  strings: [
    {
      from: "It seems you don't have a free slot in either your #rEquip#k, #rUse#k or #rEtc#k inventories. Please make some room first.",
      to: "看來你的#r裝備#k、#r消耗#k或#r其他類#k道具欄沒有空位了。請先空出一些空間。",
    },
  ],
};
