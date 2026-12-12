/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201016 — 美髮師西莫斯.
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
  target: { source: "original", kind: "npc", id: 9201016 },
  strings: [
    {
      from: "I'm Salon Seamus. If you have #b#t5150019##k or #b#t5151016##k by any chance, then how about letting me change your hairdo?\r\n#L1#Haircut: #i5150019##t5150019##l\r\n#L2#Dye your hair: #i5151016##t5151016##l",
      to: "我是美髮師西莫斯。如果你剛好有#b#t5150019##k或#b#t5151016##k,何不讓我幫你換個髮型?\r\n#L1#剪髮:#i5150019##t5150019##l\r\n#L2#染髮:#i5151016##t5151016##l",
    },
    {
      from: "If you use the EXP coupon your hair will change RANDOMLY with a chance to obtain a new experimental style that even you didn't think was possible. Are you going to use #b#t5150019##k and really change your hairstyle?",
      to: "如果你使用 EXP 折價券,你的頭髮會#r隨機#k變換,有機會得到連你自己都想不到的實驗性髮型。你要使用#b#t5150019##k,真的換個髮型嗎?",
    },
    {
      from: "If you use a regular coupon your hair will change RANDOMLY. Do you still want to use #b#t5150016##k and change it up?",
      to: "如果你使用普通折價券,你的頭髮會隨機變換。你還是想使用#b#t5150016##k換個髮型嗎?",
    },
    {
      from: "Enjoy your new and improved hairstyle!",
      to: "好好享受你全新改良的髮型吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't give you a haircut without it. I'm sorry...",
      to: "嗯……看來你沒有我們指定的折價券……沒有它,我恐怕不能幫你剪髮。真不好意思……",
    },
    {
      from: "Enjoy your new and improved haircolor!",
      to: "好好享受你全新改良的髮色吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't dye your hair without it. I'm sorry...",
      to: "嗯……看來你沒有我們指定的折價券……沒有它,我恐怕不能幫你染髮。真不好意思……",
    },
    { from: "Enjoy!", to: "好好享受吧!" },
    {
      from: "You don't have enough mesos to buy a coupon!",
      to: "你的楓幣不夠買折價券!",
    },
  ],
};
