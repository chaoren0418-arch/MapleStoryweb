/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052005 — 整形醫院 隨機券(弓箭手村).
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
  target: { source: "original", kind: "npc", id: 1052005 },
  strings: [
    {
      from: "Hi, I pretty much shouldn't be doing this, but with a #b#t5152000##k, I will do it anyways for you. But don't forget, it will be random!\r\n#L2#Plastic Surgery: #i5152000##t5152000##l",
      to: "嗨,我其實不太該這麼做,不過只要有#b#t5152000##k,我還是會替你弄。但別忘了,結果是隨機的喔!\r\n#L2#整形: #i5152000##t5152000##l",
    },
    {
      from: "If you use the regular coupon, your face may transform into a random new look...do you still want to do it using #b#t5152000##k?",
      to: "如果你使用一般券,你的臉可能會變成隨機的全新模樣……你還是想用#b#t5152000##k嗎?",
    },
    {
      from: "Enjoy your new and improved face!",
      to: "好好享受你煥然一新的臉蛋吧!",
    },
    {
      from: "Hmm ... it looks like you don't have the coupon specifically for this place. Sorry to say this, but without the coupon, there's no plastic surgery for you...",
      to: "嗯……看來你沒有這裡專用的優惠券。很抱歉,沒有優惠券,就沒辦法替你整形……",
    },
  ],
};
