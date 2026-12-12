/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052004 — 整形醫院(弓箭手村).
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
  target: { source: "original", kind: "npc", id: 1052004 },
  strings: [
    {
      from: "Well, hello! Welcome to the Henesys Plastic Surgery! Would you like to transform your face into something new? With a #b#t5152001##k, you can let us take care of the rest and have the face you've always wanted~!\r\n#L2#Plastic Surgery: #i5152001##t5152001##l",
      to: "哎呀,你好!歡迎來到弓箭手村整形醫院!想不想把你的臉變成全新的模樣呢?只要有#b#t5152001##k,剩下的就交給我們,讓你擁有一直夢寐以求的臉蛋~!\r\n#L2#整形: #i5152001##t5152001##l",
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
