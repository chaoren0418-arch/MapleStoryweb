/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9120010 — 道具鑑定師 (昭和村).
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
  target: { source: "original", kind: "npc", id: 9120010 },
  strings: [
    {
      from: "Really? Let me know if you ever change your mind.",
      to: "真的嗎?如果你改變心意了再告訴我。",
    },
    {
      from: "If you're looking for someone that can pinpoint the characteristics of various items, you're looking at one right now. I'm currently looking for something. Would you like to hear my story?",
      to: "如果你在找能精準鑑定各種道具特性的人,那你眼前就有一位。我目前正在找某樣東西。你想聽聽我的故事嗎?",
    },
    {
      from: "I can't give you the reward if your equip, use, or etc. inventory is full. Please go take a look right now.",
      to: "如果你的裝備、消耗或其他類道具欄滿了,我就沒辦法把獎勵給你。請現在就去看看。",
    },
    {
      from: "Hey, what do you think you're doing? Go lie to someone that DOESN'T know what he's talking about. Not me!",
      to: "喂,你以為你在幹嘛?去騙那些搞不清楚狀況的人吧,別來騙我!",
    },
  ],
};
