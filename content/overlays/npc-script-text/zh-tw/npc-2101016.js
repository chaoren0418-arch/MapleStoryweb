/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2101016 — 競技場兌換 NPC.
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
  target: { source: "original", kind: "npc", id: 2101016 },
  strings: [
    {
      from: "Hey, I did not see you on the field during the battle in the arena! What are you doing here?",
      to: "嘿,競技場對戰時我可沒在場上看到你!你在這裡做什麼?",
    },
    {
      from: "Too bad, you did not get any jewelry!",
      to: "太可惜了,你沒拿到任何珠寶!",
    },
    {
      from: "Alright! Make me more jewels next time! Ahahahahah!",
      to: "好吧!下次給我多做點珠寶來!啊哈哈哈哈哈!",
    },
  ],
};
