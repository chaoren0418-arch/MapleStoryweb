/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201061 — 瞳孔放大片 波馬克.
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
  target: { source: "original", kind: "npc", id: 9201061 },
  strings: [
    {
      from: "Hi, there~! I'm Bomack. If you have a #b#t5152035##k, I can prescribe the right kind of cosmetic lenses for you. Now, what would you like to do?\r\n#L2#Cosmetic Lens: #i5152035##t5152035##l",
      to: "嗨~!我是波馬克。如果你有#b#t5152035##k,我就能為你配上合適的瞳孔放大片。那麼,你想怎麼做?\r\n#L2#瞳孔放大片: #i5152035##t5152035##l",
    },
    {
      from: "If you use the regular coupon, you'll be awarded a random pair of cosmetic lenses. Are you going to use #b#t5152035##k and really make the change to your eyes?",
      to: "如果你用一般折價券,你會隨機得到一副瞳孔放大片。你真的要用#b#t5152035##k來改變你的眼睛嗎?",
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
