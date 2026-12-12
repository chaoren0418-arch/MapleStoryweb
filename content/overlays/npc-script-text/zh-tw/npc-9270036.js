/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9270036 — 快手美髮沙龍.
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
  target: { source: "original", kind: "npc", id: 9270036 },
  strings: [
    {
      from: "Welcome to the Quick-Hand Hair-Salon!. Do you, by any chance, have #b#t5150033##k or #b#t5151028##k? If so, how about letting me take care of your hair? Please what you want to do with it.\r\n#L1#Haircut: #i5150033##t5150033##l\r\n#L2#Dye your hair: #i5151028##t5151028##l",
      to: "歡迎光臨快手美髮沙龍!你身上剛好有#b#t5150033##k或#b#t5151028##k嗎?如果有,不如讓我來幫你整理頭髮?請選擇你想怎麼處理。\r\n#L1#剪髮: #i5150033##t5150033##l\r\n#L2#染髮: #i5151028##t5151028##l",
    },
    {
      from: "Enjoy your new and improved hairstyle!",
      to: "好好享受你煥然一新的髮型吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't give you a haircut without it. I'm sorry.",
      to: "嗯……看來你沒有我們指定的折價券……少了它,恐怕我沒辦法幫你剪髮。很抱歉。",
    },
    {
      from: "Enjoy your new and improved haircolor!",
      to: "好好享受你煥然一新的髮色吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't dye your hair without it. I'm sorry.",
      to: "嗯……看來你沒有我們指定的折價券……少了它,恐怕我沒辦法幫你染髮。很抱歉。",
    },
  ],
};
