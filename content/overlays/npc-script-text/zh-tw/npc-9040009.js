/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9040009 — 雕像圖樣試煉 NPC.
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
  target: { source: "original", kind: "npc", id: 9040009 },
  strings: [
    {
      from: "Excellent work. You may proceed to the next stage.",
      to: "做得好。你們可以前往下一關了。",
    },
    {
      from: "In this challenge, I shall show a pattern on the statues around me. When I give the word, repeat the pattern to me to proceed.",
      to: "在這項挑戰中,我會在我周圍的雕像上顯示一個圖樣。當我下令時,把圖樣重現給我看以繼續。",
    },
    {
      from: "I shall now present a more difficult puzzle for you. Good luck.",
      to: "現在我要出一道更難的謎題給你們。祝你好運。",
    },
    {
      from: "Very good. You still have more to complete, however. Talk to me again when you're ready.",
      to: "很好。不過你們還有更多要完成的。準備好了再來跟我談。",
    },
    { from: "You have failed this test.", to: "你們沒能通過這項考驗。" },
    {
      from: "The statues are working on the pattern. Please wait.",
      to: "雕像正在排列圖樣。請稍候。",
    },
    {
      from: "I need the leader of this instance to speak with me, nobody else.",
      to: "我需要這個關卡的隊長來跟我談,其他人都不行。",
    },
  ],
};
