/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2060005 — 守護豬任務 NPC (水之都).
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
  target: { source: "original", kind: "npc", id: 2060005 },
  strings: [
    { from: "Thanks for saving the pork.", to: "謝謝你救了那頭豬。" },
    {
      from: "Sorry, but 3rd job advancement (mount) is closed.",
      to: "抱歉,第三次轉職(騎乘寵物)目前已關閉。",
    },
    {
      from: "There is currently someone in this map, come back later.",
      to: "目前這張地圖裡有人,晚點再回來吧。",
    },
    {
      from: "Only few adventurers, from a selected public, are eligible to protect the Watch Hog.",
      to: "只有少數經過挑選的冒險家,才有資格保護守護豬。",
    },
  ],
};
