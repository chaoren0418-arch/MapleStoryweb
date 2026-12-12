/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2012009 — 隨機整形(天空之城).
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
  target: { source: "original", kind: "npc", id: 2012009 },
  strings: [
    {
      from: "Hi, I pretty much shouldn't be doing this, but with a #b#t5152004##k, I will do it anyways for you. But don't forget, it will be random!\r\n#L2#Plastic Surgery: #i5152004##t5152004##l",
      to: "嗨,我其實不該這麼做的,不過只要有#b#t5152004##k,我還是會替你做。但別忘了,結果是隨機的!\r\n#L2#整形: #i5152004##t5152004##l",
    },
    {
      from: "If you use the regular coupon, your face may transform into a random new look...do you still want to do it using #b#t5152004##k?",
      to: "如果你使用一般折價券,你的臉可能會變成隨機的新模樣……你還是要用#b#t5152004##k來做嗎?",
    },
    {
      from: "Enjoy your new and improved face!",
      to: "好好享受你煥然一新的臉蛋吧!",
    },
    {
      from: "Hmm ... it looks like you don't have the coupon specifically for this place. Sorry to say this, but without the coupon, there's no plastic surgery for you...",
      to: "嗯……你好像沒有本店專用的折價券。很抱歉,沒有折價券,就沒辦法替你整形……",
    },
  ],
};
