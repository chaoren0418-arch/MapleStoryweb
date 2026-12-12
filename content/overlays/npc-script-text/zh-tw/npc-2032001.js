/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2032001 — 黑暗水晶精煉師(天空之城).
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
  target: { source: "original", kind: "npc", id: 2032001 },
  strings: [
    {
      from: "You've been so much of a help to me... If you have any Dark Crystal Ore, I can refine it for you for only #b500000 meso#k each.",
      to: "你幫了我好多忙……如果你有任何黑暗水晶礦石,我可以替你精煉,每個只要#b500000楓幣#k。",
    },
    { from: "Go away, I'm trying to meditate.", to: "走開,我正在冥想。" },
    {
      from: "I'm sorry, but I am NOT doing this for free.",
      to: "抱歉,我可不是免費做這個的。",
    },
    {
      from: "Are you having trouble with no empty slots on your inventory? Sort that out first!",
      to: "你是不是道具欄沒有空位了?先把那個處理好!",
    },
    {
      from: "I need that ore to refine the Crystal. No exceptions..",
      to: "我需要那塊礦石才能精煉水晶。沒有例外……",
    },
    { from: "Use it wisely.", to: "好好運用它。" },
  ],
};
