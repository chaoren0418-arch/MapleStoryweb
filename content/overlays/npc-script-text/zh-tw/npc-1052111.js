/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052111 — 垃圾桶(墮落城市).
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
  target: { source: "original", kind: "npc", id: 1052111 },
  strings: [
    {
      from: "You have found a #b#t4032136##k in the trash can!   #i4032136#",
      to: "你在垃圾桶裡找到了一個#b#t4032136##k!   #i4032136#",
    },
    {
      from: "#i4032136# Not enough space in your ETC inventory.",
      to: "#i4032136# 你的其他(ETC)道具欄空間不足。",
    },
    {
      from: "Just a trash can sitting there.",
      to: "只是一個擺在那裡的垃圾桶。",
    },
  ],
};
