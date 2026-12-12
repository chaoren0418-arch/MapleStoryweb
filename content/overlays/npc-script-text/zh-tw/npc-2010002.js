/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2010002 — 整形外科(天空之城).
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
  target: { source: "original", kind: "npc", id: 2010002 },
  strings: [
    {
      from: "Well well well, welcome to the Orbis Plastic Surgery! Would you like to transform your face into something new? With a #b#t5152005##k, you can let us take care of the rest and have the face you've always wanted~!\r\n#L2#Plastic Surgery: #i5152005##t5152005##l",
      to: "哎呀呀,歡迎光臨天空之城整形外科!你想把你的臉變個新模樣嗎?有了#b#t5152005##k,剩下的就交給我們,讓你擁有一直夢寐以求的臉蛋~!\r\n#L2#整形: #i5152005##t5152005##l",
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
