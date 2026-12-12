/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2100005 — 美髮助理 夏蒂 (一般).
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
  target: { source: "original", kind: "npc", id: 2100005 },
  strings: [
    {
      from: "I guess you aren't ready to make the change yet. Let me know when you are!",
      to: "我想你還沒準備好做改變。等你準備好了再告訴我!",
    },
    {
      from: "Hey there! I'm Shatti, and I'm Mazra's apprentice. If you have #bAriant hair style coupon(REG)#k or #bAriant hair color coupon(REG)#k with you, how about allowing me to work on your hair? \r\n#L0#Haircut: #i5150026##t5150026##l\r\n#L1#Dye your hair: #i5151021##t5151021##l",
      to: "嘿!我是夏蒂,瑪茲拉的徒弟。如果你身上有#b納希剪髮折價券(一般)#k或#b納希染髮折價券(一般)#k,不如讓我來幫你整理頭髮?\r\n#L0#剪髮: #i5150026##t5150026##l\r\n#L1#染髮: #i5151021##t5151021##l",
    },
    {
      from: "If you use the REG coupon, your hairstyle will be changed to a random new look. You'll also have access to new hairstyles I worked on that's not available for VIP coupons. Would you like to use #bAriant hair style coupon(REG)#k for a fabulous new look?",
      to: "如果你用一般折價券,你的髮型會隨機變成新的模樣。你還能體驗到我設計、VIP 折價券沒有的全新髮型。你想用#b納希剪髮折價券(一般)#k換個超讚的新造型嗎?",
    },
    {
      from: "If you use the regular coupon, your hair color will change to a random new color. Are you sure you want to use #b#t5151021##k and randomly change your hair color?",
      to: "如果你用一般折價券,你的髮色會隨機變成新的顏色。你確定要用#b#t5151021##k隨機改變你的髮色嗎?",
    },
    {
      from: "Enjoy your new and improved hairstyle!",
      to: "好好享受你煥然一新的髮型吧!",
    },
    {
      from: "I can only change your hairstyle if you bring me the coupon. You didn't forget that, did you?",
      to: "你得把折價券帶來,我才能幫你換髮型。你沒忘記吧?",
    },
    {
      from: "Enjoy your new and improved haircolor!",
      to: "好好享受你煥然一新的髮色吧!",
    },
  ],
};
