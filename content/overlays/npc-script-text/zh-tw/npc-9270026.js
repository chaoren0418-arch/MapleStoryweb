/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9270026 — 大眼睛放大片店 希克斯.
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
  target: { source: "original", kind: "npc", id: 9270026 },
  strings: [
    {
      from: "Hi, there! I'm Sixx, in charge of Da Yan Jing Lens Shop here at CBD! With #b#t5152039##k or #b#t5152040##k, you can let us take care of the rest and have the kind of beautiful look you've always craved! Remember, the first thing everyone notices about you are the eyes, and we can help you find the cosmetic lens that most fits you! Now, what would you like to use?\r\n#L1#Cosmetic Lenses: #i5152039##t5152039##l\r\n#L2#Cosmetic Lenses: #i5152040##t5152040##l\r\n#L3#One-time Cosmetic Lenses: #i5152107# (any color)#l",
      to: "嗨!我是希克斯,負責中心商務區這裡的大眼睛放大片店!只要有#b#t5152039##k或#b#t5152040##k,剩下的就交給我們,讓你擁有一直渴望的美麗外貌!記住,每個人最先注意到你的就是眼睛,我們能幫你找到最適合你的瞳孔放大片!那麼,你想用哪一種?\r\n#L1#瞳孔放大片: #i5152039##t5152039##l\r\n#L2#瞳孔放大片: #i5152040##t5152040##l\r\n#L3#一次性瞳孔放大片: #i5152107# (任何顏色)#l",
    },
    {
      from: "If you use the regular coupon, you'll be awarded a random pair of cosmetic lenses. Are you going to use a #b#t5152039##k and really make the change to your eyes?",
      to: "如果你用一般折價券,你會隨機得到一副瞳孔放大片。你真的要用#b#t5152039##k來改變你的眼睛嗎?",
    },
    {
      from: "You don't have any One-Time Cosmetic Lens to use.",
      to: "你沒有任何一次性瞳孔放大片可以使用。",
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
