/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1094006 — 箱子/眼鏡(鯨魚號).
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
  target: { source: "original", kind: "npc", id: 1094006 },
  strings: [
    {
      from: "Just a pile of boxes, nothing special...",
      to: "只是一堆箱子,沒什麼特別的……",
    },
    { from: "Do you want to obtain a glasses?", to: "你想取得一副眼鏡嗎?" },
    {
      from: "You #balready have#k the glasses that was here!",
      to: "你#b已經有#k這裡的眼鏡了!",
    },
  ],
};
