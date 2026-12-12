/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012105 — 皮膚管理中心(弓箭手村).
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
  target: { source: "original", kind: "npc", id: 1012105 },
  strings: [
    {
      from: "Well, hello! Welcome to the Henesys Skin-Care! Would you like to have a firm, tight, healthy looking skin like mine?  With a #b#t5153000##k, you can let us take care of the rest and have the kind of skin you've always wanted~!\r\n#L1#Skin Care: #i5153000##t5153000##l",
      to: "哎呀,你好!歡迎來到弓箭手村皮膚管理中心!想不想擁有像我這樣緊緻、健康的好膚質呢?只要有#b#t5153000##k,剩下的就交給我們,讓你擁有一直夢寐以求的好膚質~!\r\n#L1#皮膚管理: #i5153000##t5153000##l",
    },
    {
      from: "Um... you don't have the skin-care coupon you need to receive the treatment. Sorry, but I am afraid we can't do it for you...",
      to: "呃……你沒有接受療程所需的皮膚管理券。很抱歉,恐怕我們沒辦法替你服務……",
    },
    {
      from: "Enjoy your new and improved skin!",
      to: "好好享受你煥然一新的膚質吧!",
    },
  ],
};
