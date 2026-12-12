/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9270024 — 整形外科 (選臉,CBD).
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
  target: { source: "original", kind: "npc", id: 9270024 },
  strings: [
    {
      from: "Let's see...I can totally transform your face into something new. Don't you want to try it? For #b#t5152038##k, you can get the face of your liking. Take your time in choosing the face of your preference...\r\n#L2#Let me get my dream face! (Uses #i5152038# #t5152038#)#l",
      to: "我看看……我完全可以把你的臉變成全新的模樣。你不想試試嗎?只要#b#t5152038##k,你就能擁有自己喜歡的臉。慢慢挑選你中意的臉吧……\r\n#L2#讓我換上夢想中的臉!(使用 #i5152038# #t5152038#)#l",
    },
    {
      from: "Hmm ... it looks like you don't have the coupon specifically for this place. Sorry to say this, but without the coupon, there's no plastic surgery for you...",
      to: "嗯……看來你沒有這裡專用的折價券。很抱歉這麼說,但少了折價券,就沒有整形手術可做了……",
    },
    {
      from: "Enjoy your new and improved face!",
      to: "好好享受你煥然一新的臉蛋吧!",
    },
  ],
};
