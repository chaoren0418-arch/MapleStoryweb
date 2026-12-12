/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9200102 — 鮑許博士 (瞳孔放大片).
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
  target: { source: "original", kind: "npc", id: 9200102 },
  strings: [
    {
      from: "Um... hi, I'm Dr. Bosch, and I am a cosmetic lens expert here at the Ludibrium Plastic Surgery Shop. I believe your eyes are the most important feature in your body, and with #b#t5152012##k or #b#t5152015##k, I can prescribe the right kind of cosmetic lenses for you. Now, what would you like to use?\r\n#L1#Cosmetic Lenses: #i5152012##t5152012##l\r\n#L2#Cosmetic Lenses: #i5152015##t5152015##l\r\n#L3#One-time Cosmetic Lenses: #i5152105# (any color)#l",
      to: "呃……你好,我是鮑許博士,玩具城整形外科這裡的瞳孔放大片專家。我相信眼睛是你全身上下最重要的部位,只要有#b#t5152012##k或#b#t5152015##k,我就能為你配上合適的瞳孔放大片。那麼,你想用哪一種?\r\n#L1#瞳孔放大片: #i5152012##t5152012##l\r\n#L2#瞳孔放大片: #i5152015##t5152015##l\r\n#L3#一次性瞳孔放大片: #i5152105# (任何顏色)#l",
    },
    {
      from: "If you use the regular coupon, you'll be awarded a random pair of cosmetic lenses. Are you going to use a #b#t5152012##k and really make the change to your eyes?",
      to: "如果你用一般折價券,你會隨機得到一副瞳孔放大片。你真的要用#b#t5152012##k來改變你的眼睛嗎?",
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
    { from: "Enjoy!", to: "好好享受吧!" },
    {
      from: "You don't have enough mesos to buy a coupon!",
      to: "你的楓幣不夠買折價券!",
    },
  ],
};
