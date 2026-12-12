/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9200101 — 瞳孔放大片 羅姆斯博士(天空之城).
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
  target: { source: "original", kind: "npc", id: 9200101 },
  strings: [
    {
      from: "Hello, I'm Dr. Rhomes, head of the cosmetic lens department here at the Orbis Plastic Surgery Shop.\r\nMy goal here is to add personality to everyone's eyes through the wonders of cosmetic lenses, and with #b#t5152011##k or #b#t5152014##k, I can do the same for you, too! Now, what would you like to use?\r\n#L1#Cosmetic Lenses: #i5152011##t5152011##l\r\n#L2#Cosmetic Lenses: #i5152014##t5152014##l\r\n#L3#One-time Cosmetic Lenses: #i5152104# (any color)#l",
      to: "你好,我是羅姆斯博士,這裡天空之城整形外科瞳孔放大片部門的主任。\r\n我的目標是透過瞳孔放大片的奇妙效果,為每個人的眼睛增添個性,有了#b#t5152011##k或#b#t5152014##k,我也能為你做到!那麼,你想使用哪一個?\r\n#L1#瞳孔放大片: #i5152011##t5152011##l\r\n#L2#瞳孔放大片: #i5152014##t5152014##l\r\n#L3#一次性瞳孔放大片: #i5152104#(任選顏色)#l",
    },
    {
      from: "If you use the regular coupon, you'll be awarded a random pair of cosmetic lenses. Are you going to use a #b#t5152011##k and really make the change to your eyes?",
      to: "如果你使用一般折價券,會隨機得到一副瞳孔放大片。你要使用#b#t5152011##k,真的改變你的眼睛嗎?",
    },
    {
      from: "You don't have any One-Time Cosmetic Lens to use.",
      to: "你沒有任何可用的一次性瞳孔放大片。",
    },
    {
      from: "Enjoy your new and improved cosmetic lenses!",
      to: "好好享受你煥然一新的瞳孔放大片吧!",
    },
    {
      from: "I'm sorry, but I don't think you have our cosmetic lens coupon with you right now. Without the coupon, I'm afraid I can't do it for you..",
      to: "很抱歉,我想你現在身上沒有我們的瞳孔放大片折價券。沒有折價券,恐怕我沒辦法替你做……",
    },
  ],
};
