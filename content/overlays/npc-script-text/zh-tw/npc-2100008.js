/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2100008 — 納希整形外科.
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
  target: { source: "original", kind: "npc", id: 2100008 },
  strings: [
    {
      from: "Ah, welcome to the Ariant Plastic Surgery! Would you like to transform your face into something new? With a #b#t5152030##k or a #b#t5152047##k, I can make your face so much better!\r\n#L1#Plastic Surgery: #i5152030##t5152030##l\r\n#L2#Cosmetic Lens: #i5152047##t5152047##l\r\n#L3#One-time Cosmetic Lenses: #i5152101# (any color)#l",
      to: "啊,歡迎光臨納希整形外科!想不想把你的臉變成全新的模樣?只要有#b#t5152030##k或#b#t5152047##k,我就能讓你的臉好看許多!\r\n#L1#整形手術: #i5152030##t5152030##l\r\n#L2#瞳孔放大片: #i5152047##t5152047##l\r\n#L3#一次性瞳孔放大片: #i5152101# (任何顏色)#l",
    },
    {
      from: "You don't have any One-Time Cosmetic Lens to use.",
      to: "你沒有任何一次性瞳孔放大片可以使用。",
    },
    {
      from: "Enjoy your new and improved face!",
      to: "好好享受你煥然一新的臉蛋吧!",
    },
    {
      from: "Erm... You don't seem to have the exclusive coupon for this hospital. Without the coupon, I'm afraid I can't do it for you.",
      to: "呃……你似乎沒有本院專用的折價券。少了折價券,恐怕我沒辦法為你服務。",
    },
    {
      from: "Enjoy your new and improved cosmetic lenses!",
      to: "好好享受你煥然一新的瞳孔放大片吧!",
    },
    {
      from: "Hmm ... it looks like you don't have the coupon specifically for this place. Sorry to say this, but without the coupon, there's no plastic surgery for you...",
      to: "嗯……看來你沒有這裡專用的折價券。很抱歉這麼說,但少了折價券,就沒有整形手術可做了……",
    },
    {
      from: "I'm sorry, but I don't think you have our cosmetic lens coupon with you right now. Without the coupon, I'm afraid I can't do it for you..",
      to: "很抱歉,我想你現在身上沒有我們的瞳孔放大片折價券。少了折價券,恐怕我沒辦法為你服務……",
    },
  ],
};
