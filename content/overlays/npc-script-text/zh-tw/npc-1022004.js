/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1022004 — 製作道具學徒(勇士之村).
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
  target: { source: "original", kind: "npc", id: 1022004 },
  strings: [
    {
      from: "Check your inventory for a free slot first.",
      to: "請先確認你的道具欄是否有空位。",
    },
    {
      from: "I may still be an apprentice, but I do need to earn a living.",
      to: "我雖然還是個學徒,但也得餬口過活啊。",
    },
    {
      from: "I'm still an apprentice, I don't know if I can substitute other items in yet... Can you please bring what the recipe calls for?",
      to: "我還只是個學徒,還不確定能不能用其他道具替代……可以請你把配方指定的材料帶來嗎?",
    },
    {
      from: "Did that come out right? Come by me again if you have anything for me to practice on.",
      to: "這樣做得對嗎?如果還有什麼能讓我練手的,再來找我吧。",
    },
  ],
};
