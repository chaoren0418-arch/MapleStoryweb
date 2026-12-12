/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2012007 — 美髮助理 林茲(天空之城).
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
  target: { source: "original", kind: "npc", id: 2012007 },
  strings: [
    {
      from: "I'm Rinz, the assistant. Do you have #b#t5154000##k, #b#t5150004##k, #b#t5150013##k or #b#t5151004##k with you? If so, what do you think about letting me take care of your hairdo? What do you want to do with your hair?\r\n#L0#Haircut: #i5154000##t5154000##l\r\n#L1#Haircut: #i5150004##t5150004##l\r\n#L2#Haircut: #i5150013##t5150013##l\r\n#L3#Dye your hair: #i5151004##t5151004##l",
      to: "我是助理林茲。你身上有#b#t5154000##k、#b#t5150004##k、#b#t5150013##k或#b#t5151004##k嗎?如果有,讓我替你弄個髮型如何?你想怎麼整理你的頭髮?\r\n#L0#剪髮: #i5154000##t5154000##l\r\n#L1#剪髮: #i5150004##t5150004##l\r\n#L2#剪髮: #i5150013##t5150013##l\r\n#L3#染髮: #i5151004##t5151004##l",
    },
    {
      from: "If you use the DRT coupon your hair will change RANDOMLY with a chance to obtain the basic styles that I came up with. Are you going to use #b#t5154000##k and really change your hairstyle?",
      to: "如果你使用基本折價券,你的髮型會隨機改變,還有機會得到我想出來的基本造型。你要使用#b#t5154000##k,真的改變你的髮型嗎?",
    },
    {
      from: "If you use the REG coupon your hair will change RANDOMLY. Are you going to use #b#t5150004##k and really change your hairstyle?",
      to: "如果你使用一般折價券,你的髮型會隨機改變。你要使用#b#t5150004##k,真的改變你的髮型嗎?",
    },
    {
      from: "If you use the EXP coupon your hair will change RANDOMLY with a chance to obtain a new experimental style that I came up with. Are you going to use #b#t5150013##k and really change your hairstyle?",
      to: "如果你使用實驗折價券,你的髮型會隨機改變,還有機會得到我想出來的全新實驗造型。你要使用#b#t5150013##k,真的改變你的髮型嗎?",
    },
    {
      from: "If you use a regular coupon your hair color will change RANDOMLY. Do you still want to use #b#t5151004##k and change it up?",
      to: "如果你使用一般折價券,你的髮色會隨機改變。你還是要使用#b#t5151004##k來換個樣子嗎?",
    },
    {
      from: "Enjoy your new and improved hairstyle!",
      to: "好好享受你煥然一新的髮型吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't give you a haircut without it. I'm sorry...",
      to: "嗯……你好像沒有我們指定的折價券……抱歉,沒有它我沒辦法替你剪髮。真不好意思……",
    },
    {
      from: "Enjoy your new and improved haircolor!",
      to: "好好享受你煥然一新的髮色吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't dye your hair without it. I'm sorry...",
      to: "嗯……你好像沒有我們指定的折價券……抱歉,沒有它我沒辦法替你染髮。真不好意思……",
    },
    { from: "Enjoy!", to: "好好享受吧!" },
    {
      from: "You don't have enough mesos to buy a coupon!",
      to: "你的楓幣不夠買折價券!",
    },
  ],
};
