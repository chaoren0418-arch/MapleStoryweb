/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2012008 — 皮膚科(天空之城).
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
  target: { source: "original", kind: "npc", id: 2012008 },
  strings: [
    {
      from: "Well, hello! Welcome to the Orbis Skin-Care~! Would you like to have a firm, tight, healthy looking skin like mine?  With #b#t5153001##k, you can let us take care of the rest and have the kind of skin you've always wanted~!\r\n#L2#Skin Care: #i5153001##t5153001##l",
      to: "哎呀,你好!歡迎光臨天空之城皮膚科~!你想擁有像我這樣緊實、健康的肌膚嗎?有了#b#t5153001##k,剩下的就交給我們,讓你擁有一直夢寐以求的肌膚~!\r\n#L2#皮膚護理: #i5153001##t5153001##l",
    },
    {
      from: "Enjoy your new and improved skin!",
      to: "好好享受你煥然一新的肌膚吧!",
    },
    {
      from: "Um...you don't have the skin-care coupon you need to receive the treatment. Sorry, but I am afraid we can't do it for you...",
      to: "嗯……你沒有接受護理所需的皮膚護理折價券。抱歉,恐怕我們沒辦法替你做……",
    },
  ],
};
