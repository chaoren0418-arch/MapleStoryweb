/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9120101 — 美髮店助理 (昭和村).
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
  target: { source: "original", kind: "npc", id: 9120101 },
  strings: [
    {
      from: "Hi, I'm the assistant here. Don't worry, I'm plenty good enough for this. If you have #b#t5150008##k or #b#t5151008##k by any chance, then allow me to take care of the rest, alright?\r\n#L1#Haircut: #i5150008##t5150008##l\r\n#L2#Dye your hair: #i5151008##t5151008##l",
      to: "嗨,我是這裡的助理。別擔心,這點小事我絕對夠格。如果你剛好有#b#t5150008##k或#b#t5151008##k,那就讓我來處理剩下的,好嗎?\r\n#L1#剪髮: #i5150008##t5150008##l\r\n#L2#染髮: #i5151008##t5151008##l",
    },
    {
      from: "If you use the REG coupon your hair will change RANDOMLY with a chance to obtain a new experimental style that I came up with. Are you going to use #b#t5150008##k and really change your hairstyle?",
      to: "如果你用一般折價券,你的髮型會隨機改變,還有機會獲得我構思出的全新實驗性造型。你真的要用#b#t5150008##k來改變你的髮型嗎?",
    },
    {
      from: "If you use a regular coupon your hair will change RANDOMLY. Do you still want to use #b#t5151008##k and change it up?",
      to: "如果你用一般折價券,你的髮型會隨機改變。你還是想用#b#t5151008##k來換個造型嗎?",
    },
    {
      from: "Enjoy your new and improved hairstyle!",
      to: "好好享受你煥然一新的髮型吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't give you a haircut without it. I'm sorry...",
      to: "嗯……看來你沒有我們指定的折價券……少了它,恐怕我沒辦法幫你剪髮。很抱歉……",
    },
    {
      from: "Enjoy your new and improved haircolor!",
      to: "好好享受你煥然一新的髮色吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't dye your hair without it. I'm sorry...",
      to: "嗯……看來你沒有我們指定的折價券……少了它,恐怕我沒辦法幫你染髮。很抱歉……",
    },
    { from: "Enjoy!", to: "好好享受吧!" },
    {
      from: "You don't have enough mesos to buy a coupon!",
      to: "你的楓幣不夠買折價券!",
    },
  ],
};
