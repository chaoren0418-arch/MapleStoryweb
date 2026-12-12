/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9200100 — 蕾努博士 Dr. Lenu(瞳孔變色片).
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
  target: { source: "original", kind: "npc", id: 9200100 },
  strings: [
    {
      from: "Hi, there~! I'm Dr. Lenu, in charge of the cosmetic lenses here at the Henesys Plastic Surgery Shop! With #b#t5152010##k or #b#t5152013##k, you can let us take care of the rest and have the kind of beautiful look you've always craved~! Remember, the first thing everyone notices about you is the eyes, and we can help you find the cosmetic lens that most fits you! Now, what would you like to use?\r\n#L1#Cosmetic Lenses: #i5152010##t5152010##l\r\n#L2#Cosmetic Lenses: #i5152013##t5152013##l\r\n#L3#One-time Cosmetic Lenses: #i5152103# (any color)#l",
      to: "嗨~!我是蕾努博士,負責弓箭手村整形醫院這裡的瞳孔變色片!只要有#b#t5152010##k或#b#t5152013##k,剩下的就交給我們,讓你擁有一直渴望的美麗眼神~!記住,別人第一眼注意到的就是眼睛,我們能幫你找到最適合你的瞳孔變色片!那麼,你想使用哪一種呢?\r\n#L1#瞳孔變色片: #i5152010##t5152010##l\r\n#L2#瞳孔變色片: #i5152013##t5152013##l\r\n#L3#一次性瞳孔變色片: #i5152103# (任選顏色)#l",
    },
    {
      from: "If you use the regular coupon, you'll be awarded a random pair of cosmetic lenses. Are you going to use a #b#t5152010##k and really make the change to your eyes?",
      to: "如果你使用一般券,會得到一副隨機的瞳孔變色片。你要使用#b#t5152010##k,真的改變一下你的眼睛嗎?",
    },
    {
      from: "You don't have any One-Time Cosmetic Lens to use.",
      to: "你沒有任何可使用的一次性瞳孔變色片。",
    },
    {
      from: "Enjoy your new and improved cosmetic lenses!",
      to: "好好享受你煥然一新的瞳孔變色片吧!",
    },
    {
      from: "I'm sorry, but I don't think you have our cosmetic lens coupon with you right now. Without the coupon, I'm afraid I can't do it for you..",
      to: "很抱歉,你現在身上好像沒有我們的瞳孔變色片優惠券。沒有優惠券,恐怕我沒辦法替你服務……",
    },
    { from: "Enjoy!", to: "好好享受吧!" },
    {
      from: "You don't have enough mesos to buy a coupon!",
      to: "你的楓幣不夠買優惠券!",
    },
  ],
};
