/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201069 — 新葉城整形外科.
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
  target: { source: "original", kind: "npc", id: 9201069 },
  strings: [
    {
      from: "Well, hello! Welcome to the New Leaf City Plastic Surgery! Would you like to transform your face into something new? With a #b#t5152034##k, you can let us take care of the rest and have the face you've always wanted~!\r\n#L2#Plastic Surgery: #i5152034##t5152034##l",
      to: "喔,你好!歡迎光臨新葉城整形外科!想不想把你的臉變成全新的模樣?只要一張#b#t5152034##k,剩下的交給我們,就能擁有你夢寐以求的臉蛋~!\r\n#L2#整形手術: #i5152034##t5152034##l",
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
