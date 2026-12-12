/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9120103 — 整形外科 (隨機,昭和村).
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
  target: { source: "original", kind: "npc", id: 9120103 },
  strings: [
    {
      from: "Hi, I pretty much shouldn't be doing this, but with a #b#t5152008##k or a #b#t5152046##k, I will do it anyways for you. But don't forget, it will be random!\r\n#L1#Plastic Surgery: #i5152008##t5152008##l\r\n#L2#Cosmetic Lens: #i5152046##t5152046##l",
      to: "嗨,我其實不太該這麼做,不過只要有#b#t5152008##k或#b#t5152046##k,我還是會幫你做的。不過別忘了,結果是隨機的!\r\n#L1#整形手術: #i5152008##t5152008##l\r\n#L2#瞳孔放大片: #i5152046##t5152046##l",
    },
    {
      from: "If you use the regular coupon, your face may transform into a random new look...do you still want to do it using #b#t5152008##k?",
      to: "如果你用普通的折價券,你的臉可能會變成隨機的新模樣……你還是想用#b#t5152008##k來做嗎?",
    },
    {
      from: "If you use the regular coupon, you'll be awarded a random pair of cosmetic lenses. Are you going to use a #b#t5152046##k and really make the change to your eyes?",
      to: "如果你用一般折價券,你會隨機得到一副瞳孔放大片。你真的要用#b#t5152046##k來改變你的眼睛嗎?",
    },
    {
      from: "Enjoy your new and improved face!",
      to: "好好享受你煥然一新的臉蛋吧!",
    },
    {
      from: "Hmm ... it looks like you don't have the coupon specifically for this place. Sorry to say this, but without the coupon, there's no plastic surgery for you...",
      to: "嗯……看來你沒有這裡專用的折價券。很抱歉這麼說,但少了折價券,就沒有整形手術可做了……",
    },
    {
      from: "Enjoy your new and improved cosmetic lenses!",
      to: "好好享受你煥然一新的瞳孔放大片吧!",
    },
  ],
};
