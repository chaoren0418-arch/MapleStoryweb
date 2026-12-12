/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2100009 — 整臉助理醫師.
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
  target: { source: "original", kind: "npc", id: 2100009 },
  strings: [
    {
      from: "I see...take your time, see if you really want it. Let me know when you make up your mind.",
      to: "我明白了……慢慢來,看看你是不是真的想要。等你下定決心再告訴我。",
    },
    {
      from: "Hi, I'm the face surgery assistant doctor from around here. With a #b#t5152029##k or a #b#t5152048##k, I can make it kick in just nice, trust me. Ah, don't forget, what comes next after the operation will be random! Then, what are you going for?\r\n#L1#Plastic Surgery: #i5152029##t5152029##l\r\n#L2#Cosmetic Lens: #i5152048##t5152048##l",
      to: "嗨,我是這一帶的整臉助理醫師。只要有#b#t5152029##k或#b#t5152048##k,我就能把效果做得恰到好處,相信我。啊,別忘了,手術之後的結果是隨機的!那麼,你想做哪一種?\r\n#L1#整形手術: #i5152029##t5152029##l\r\n#L2#瞳孔放大片: #i5152048##t5152048##l",
    },
    {
      from: "If you use the regular coupon, your face may transform into a random new look...do you still want to do it using #b#t5152029##k?",
      to: "如果你用普通的折價券,你的臉可能會變成隨機的新模樣……你還是想用#b#t5152029##k來做嗎?",
    },
    {
      from: "If you use the regular coupon, you'll be awarded a random pair of cosmetic lenses. Are you going to use a #b#t5152048##k and really make the change to your eyes?",
      to: "如果你用一般折價券,你會隨機得到一副瞳孔放大片。你真的要用#b#t5152048##k來改變你的眼睛嗎?",
    },
    {
      from: "Enjoy your new and improved face!",
      to: "好好享受你煥然一新的臉蛋吧!",
    },
    {
      from: "Um ... it looks like you don't have the coupon specifically for this place...sorry to say this, but without the coupon, there's no plastic surgery for you.",
      to: "呃……看來你沒有這裡專用的折價券……很抱歉這麼說,但少了折價券,就沒有整形手術可做了。",
    },
    {
      from: "Enjoy your new and improved cosmetic lenses!",
      to: "好好享受你煥然一新的瞳孔放大片吧!",
    },
    {
      from: "Hmm ... it looks like you don't have the coupon specifically for this place. Sorry to say this, but without the coupon, there's no plastic surgery for you...",
      to: "嗯……看來你沒有這裡專用的折價券。很抱歉這麼說,但少了折價券,就沒有整形手術可做了……",
    },
  ],
};
