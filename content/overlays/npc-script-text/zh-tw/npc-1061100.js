/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1061100 — 睡夢森林飯店(三溫暖).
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
  target: { source: "original", kind: "npc", id: 1061100 },
  strings: [
    {
      from: "Welcome. We're the Sleepywood Hotel. Our hotel works hard to serve you the best at all times. If you are tired and worn out from hunting, how about a relaxing stay at our hotel?",
      to: "歡迎光臨。這裡是睡夢森林飯店。本飯店時時刻刻都努力為您提供最好的服務。如果您狩獵得疲憊不堪,何不在本飯店好好放鬆、住上一晚呢?",
    },
    {
      from: "We offer other kinds of services, too, so please think carefully and then make your decision.",
      to: "我們也提供其他各種服務,請仔細考慮後再做決定。",
    },
    {
      from: "You have chosen the regular sauna. Your HP and MP will recover fast and you can even purchase some items there. Are you sure you want to go in?",
      to: "您選擇了一般三溫暖。您的HP和MP會快速恢復,您甚至可以在那裡購買一些道具。確定要進去嗎?",
    },
    {
      from: "You've chosen the VIP sauna. Your HP and MP will recover even faster than that of the regular sauna and you can even find a special item in there. Are you sure you want to go in?",
      to: "您選擇了VIP三溫暖。您的HP和MP恢復得比一般三溫暖更快,您甚至能在裡面找到特別的道具。確定要進去嗎?",
    },
  ],
};
