/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2041013 — 玩具城皮膚護理.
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
  target: { source: "original", kind: "npc", id: 2041013 },
  strings: [
    {
      from: "Oh, hello! Welcome to the Ludibrium Skin-Care! Are you interested in getting tanned and looking sexy? How about a beautiful, snow-white skin? If you have #b#t5153002##k, you can let us take care of the rest and have the kind of skin you've always dreamed of!\r\n#L2#Skin Care: #i5153002##t5153002##l",
      to: "喔,你好!歡迎光臨玩具城皮膚護理中心!你有興趣曬成古銅色、顯得性感迷人嗎?還是想要一身美麗的雪白肌膚?如果你有#b#t5153002##k,剩下的交給我們,就能擁有你一直夢想的那種膚色!\r\n#L2#皮膚護理: #i5153002##t5153002##l",
    },
    {
      from: "Enjoy your new and improved skin!",
      to: "好好享受你煥然一新的肌膚吧!",
    },
    {
      from: "Um...you don't have the skin-care coupon you need to receive the treatment. Sorry, but I am afraid we can't do it for you...",
      to: "呃……你沒有接受療程所需的皮膚護理折價券。抱歉,恐怕我們沒辦法為你服務……",
    },
  ],
};
