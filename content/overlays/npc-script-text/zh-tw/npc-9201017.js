/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201017 — 羅伯茲醫生 (瞳孔放大片).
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
  target: { source: "original", kind: "npc", id: 9201017 },
  strings: [
    {
      from: "Hi, there~! I'm Dr.Roberts, in charge of the cosmetic lenses here at the Amoria Plastic Surgery Shop! With #b#t5152025##k or #b#t5152026##k, you can let us take care of the rest and have the kind of beautiful look you've always craved~! Remember, the first thing everyone notices about you is the eyes, and we can help you find the cosmetic lens that most fits you! Now, what would you like to use?\r\n#L1#Cosmetic Lenses: #i5152025##t5152025##l\r\n#L2#Cosmetic Lenses: #i5152026##t5152026##l\r\n#L3#One-time Cosmetic Lenses: #i5152106# (any color)#l",
      to: "嗨,你好~!我是羅伯茲醫生,負責阿摩利亞整形外科這裡的瞳孔放大片!只要有#b#t5152025##k或#b#t5152026##k,你就能把剩下的交給我們,擁有你一直渴望的美麗眼神~!記住,大家對你的第一印象就是眼睛,我們能幫你找到最適合你的瞳孔放大片!那麼,你想使用哪一種?\r\n#L1#瞳孔放大片:#i5152025##t5152025##l\r\n#L2#瞳孔放大片:#i5152026##t5152026##l\r\n#L3#一次性瞳孔放大片:#i5152106#(任何顏色)#l",
    },
    {
      from: "If you use the regular coupon, you'll be awarded a random pair of cosmetic lenses. Are you going to use a #b#t5152025##k and really make the change to your eyes?",
      to: "如果你使用普通折價券,你會隨機獲得一副瞳孔放大片。你要使用#b#t5152025##k,真的改變你的眼睛嗎?",
    },
    {
      from: "You don't have any One-Time Cosmetic Lens to use.",
      to: "你沒有可用的一次性瞳孔放大片。",
    },
    {
      from: "Enjoy your new and improved cosmetic lenses!",
      to: "好好享受你全新改良的瞳孔放大片吧!",
    },
    {
      from: "I'm sorry, but I don't think you have our cosmetic lens coupon with you right now. Without the coupon, I'm afraid I can't do it for you..",
      to: "很抱歉,我想你現在身上沒有我們的瞳孔放大片折價券。沒有折價券,我恐怕沒辦法幫你做……",
    },
    { from: "Enjoy!", to: "好好享受吧!" },
    {
      from: "You don't have enough mesos to buy a coupon!",
      to: "你的楓幣不夠買折價券!",
    },
  ],
};
