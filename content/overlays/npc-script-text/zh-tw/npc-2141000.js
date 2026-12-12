/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2141000 — 克里斯頓 (粉紅豆序章).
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
  target: { source: "original", kind: "npc", id: 2141000 },
  strings: [
    {
      from: "If only I had the Mirror of Goodness then I can re-summon the Black Wizard! \r\nWait! something's not right! Why is the Black Wizard not summoned? Wait, what's this force? I feel something... totally different from the Black Wizard Ahhhhh!!!!! \r\n\r\n #b(Places a hand on the shoulder of Kryston.)",
      to: "只要我有善良之鏡,就能重新召喚黑魔導士! \r\n等等!有些不對勁!為什麼黑魔導士沒被召喚出來?等等,這股力量是什麼?我感覺到某種東西……和黑魔導士截然不同,啊啊啊啊啊!!!!! \r\n\r\n #b(把一隻手搭在克里斯頓的肩上。)",
    },
  ],
};
