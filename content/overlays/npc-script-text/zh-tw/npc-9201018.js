/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201018 — 阿摩利亞整形外科.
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
  target: { source: "original", kind: "npc", id: 9201018 },
  strings: [
    {
      from: "Well, hello! Welcome to Amoria Plastic Surgery! Would you like to transform your face into something new? With a #b#t5152022##k, you can let us take care of the rest and have the face you've always wanted~!\r\n#L2#Plastic Surgery: #i5152022##t5152022##l",
      to: "嗯,你好!歡迎來到阿摩利亞整形外科!你想把你的臉變成全新的模樣嗎?只要有#b#t5152022##k,你就能把剩下的交給我們,擁有你一直想要的臉~!\r\n#L2#整形:#i5152022##t5152022##l",
    },
    {
      from: "Enjoy your new and improved face!",
      to: "好好享受你全新改良的臉吧!",
    },
    {
      from: "Hmm ... it looks like you don't have the coupon specifically for this place. Sorry to say this, but without the coupon, there's no plastic surgery for you...",
      to: "嗯……看來你沒有這裡專用的折價券。真不好意思,但沒有折價券,就沒辦法幫你整形……",
    },
  ],
};
