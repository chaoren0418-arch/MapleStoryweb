/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2090104 — 實習生 諾瑪.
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
  target: { source: "original", kind: "npc", id: 2090104 },
  strings: [
    {
      from: "Hey, I'm Noma, and I am assisting Pata in changing faces and applying lenses as my internship studies. With #b#t5152027##k or #b#t5152042##k, I can change the way you look. Now, what would you like to use?\r\n#L1#Plastic Surgery: #i5152027##t5152027##l\r\n#L2#Cosmetic Lenses: #i5152042##t5152042##l",
      to: "嘿,我是諾瑪,正在實習進修,協助帕塔幫人整形和配戴放大片。只要有#b#t5152027##k或#b#t5152042##k,我就能改變你的長相。那麼,你想用哪一種?\r\n#L1#整形手術: #i5152027##t5152027##l\r\n#L2#瞳孔放大片: #i5152042##t5152042##l",
    },
    {
      from: "If you use the regular coupon, your face may transform into a random new look...do you still want to do it using #b#t5152027##k?",
      to: "如果你用普通的折價券,你的臉可能會變成隨機的新模樣……你還是想用#b#t5152027##k來做嗎?",
    },
    {
      from: "If you use the regular coupon, you'll be awarded a random pair of cosmetic lenses. Are you going to use a #b#t5152042##k and really make the change to your eyes?",
      to: "如果你用一般折價券,你會隨機得到一副瞳孔放大片。你真的要用#b#t5152042##k來改變你的眼睛嗎?",
    },
    {
      from: "Enjoy your new and improved face!",
      to: "好好享受你煥然一新的臉蛋吧!",
    },
    {
      from: "I'm sorry, but I don't think you have our plastic surgery coupon with you right now. Without the coupon, I'm afraid I can't do it for you..",
      to: "很抱歉,我想你現在身上沒有我們的整形手術折價券。少了折價券,恐怕我沒辦法為你服務……",
    },
    {
      from: "Enjoy your new and improved cosmetic lenses!",
      to: "好好享受你煥然一新的瞳孔放大片吧!",
    },
    {
      from: "I'm sorry, but I don't think you have our cosmetic lens coupon with you right now. Without the coupon, I'm afraid I can't do it for you..",
      to: "很抱歉,我想你現在身上沒有我們的瞳孔放大片折價券。少了折價券,恐怕我沒辦法為你服務……",
    },
  ],
};
