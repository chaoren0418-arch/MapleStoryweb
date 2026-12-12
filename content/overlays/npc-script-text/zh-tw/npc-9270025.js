/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9270025 — 蓮花花皮膚護理.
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
  target: { source: "original", kind: "npc", id: 9270025 },
  strings: [
    {
      from: "Well, hello! Welcome to the Lian Hua Hua Skin-Care! Would you like to have a firm, tight, healthy looking skin like mine?  With #b#tCBD Skin Coupon##k, you can let us take care of the rest and have the kind of skin you've always wanted!\r\n#L1#Sounds Good! (uses #i5153010# #t5153010#)#l",
      to: "喔,你好!歡迎光臨蓮花花皮膚護理!想不想擁有像我這樣緊實、健康的膚質?只要有#b#tCBD Skin Coupon##k,剩下的交給我們,就能擁有你一直想要的那種膚色!\r\n#L1#聽起來不錯!(使用 #i5153010# #t5153010#)#l",
    },
    {
      from: "It looks like you don't have the coupon you need to receive the treatment. I'm sorry but it looks like we cannot do it for you.",
      to: "看來你沒有接受療程所需的折價券。很抱歉,看來我們沒辦法為你服務。",
    },
    {
      from: "Enjoy your new and improved skin!",
      to: "好好享受你煥然一新的肌膚吧!",
    },
  ],
};
