/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201062 — 瞳孔放大片 J.J..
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
  target: { source: "original", kind: "npc", id: 9201062 },
  strings: [
    {
      from: "Hey, there~! I'm J.J.! I'm in charge of the cosmetic lenses here at NLC Shop! If you have a #b#t5152036##k, I can get you the best cosmetic lenses you have ever had! Now, what would you like to do?\r\n#L2#Cosmetic Lenses: #i5152036##t5152036##l\r\n#L3#One-time Cosmetic Lenses: #i5152107# (any color)#l",
      to: "嘿~!我是 J.J.!我負責新葉城這家店的瞳孔放大片!如果你有#b#t5152036##k,我就能幫你弄到你有史以來最棒的瞳孔放大片!那麼,你想怎麼做?\r\n#L2#瞳孔放大片: #i5152036##t5152036##l\r\n#L3#一次性瞳孔放大片: #i5152107# (任何顏色)#l",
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
