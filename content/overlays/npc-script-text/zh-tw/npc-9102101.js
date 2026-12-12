/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9102101 — 草叢隱藏道具(寵物任務).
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
  target: { source: "original", kind: "npc", id: 9102101 },
  strings: [
    {
      from: "#b(I can see something covered in grass. Should I pull it out?)",
      to: "#b(我看到草叢裡藏著什麼東西。要把它拉出來嗎?)",
    },
    {
      from: "#b(I didn't think much of it, so I didn't touch it.)",
      to: "#b(我沒多想,所以沒去碰它。)",
    },
    { from: "#b(Yuck... it's pet poop!)", to: "#b(噁……是寵物的便便!)" },
  ],
};
