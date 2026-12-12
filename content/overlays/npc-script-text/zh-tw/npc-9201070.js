/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201070 — 整形外科 (隨機,新葉城).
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
  target: { source: "original", kind: "npc", id: 9201070 },
  strings: [
    {
      from: "Hi, I pretty much shouldn't be doing this, but with a #b#t5152033##k, I will do it anyways for you. But don't forget, it will be random!\r\n#L2#Plastic Surgery: #i5152033##t5152033##l",
      to: "嗨,我其實不太該這麼做,不過只要有#b#t5152033##k,我還是會幫你做的。不過別忘了,結果是隨機的!\r\n#L2#整形手術: #i5152033##t5152033##l",
    },
    {
      from: "If you use the regular coupon, your face may transform into a random new look...do you still want to do it using #b#t5152033##k?",
      to: "如果你用普通的折價券,你的臉可能會變成隨機的新模樣……你還是想用#b#t5152033##k來做嗎?",
    },
    {
      from: "Enjoy your new and improved face!",
      to: "好好享受你煥然一新的臉蛋吧!",
    },
    {
      from: "Hmm ... it looks like you don't have the coupon specifically for this place. Sorry to say this, but without the coupon, there's no plastic surgery for you...",
      to: "嗯……看來你沒有這裡專用的折價券。很抱歉這麼說,但少了折價券,就沒有整形手術可做了……",
    },
  ],
};
