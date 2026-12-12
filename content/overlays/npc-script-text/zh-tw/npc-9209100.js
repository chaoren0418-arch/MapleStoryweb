/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9209100 — 聖誕老人.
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
  target: { source: "original", kind: "npc", id: 9209100 },
  strings: [
    {
      from: "Hey, hey~~ Please don't go sneaking into someone else's house without permission, you don't want to get a naughty remark on Santa's list this year, do you?",
      to: "嘿、嘿~~請不要未經允許就偷溜進別人家裡喔,你也不想今年在聖誕老人的名單上被記上一筆壞孩子的評語吧?",
    },
    {
      from: "Hohoho~~ have you a Great Year full of health, realization and happiness!",
      to: "呵呵呵~~祝你有個充滿健康、夢想成真與幸福的美好一年!",
    },
  ],
};
