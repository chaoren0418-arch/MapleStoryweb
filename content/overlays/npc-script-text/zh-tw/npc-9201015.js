/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201015 — 阿摩利亞美髮店.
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
  target: { source: "original", kind: "npc", id: 9201015 },
  strings: [
    {
      from: "Welcome to the Amoria hair shop. If you have a #b#t5150020##k, or a #b#t5151017##k, allow me to take care of your hairdo. Please choose the one you want.\r\n#L1#Haircut: #i5150020##t5150020##l\r\n#L2#Dye your hair: #i5151017##t5151017##l",
      to: "歡迎來到阿摩利亞美髮店。如果你有#b#t5150020##k或#b#t5151017##k,就讓我來為你打理髮型吧。請選擇你想要的。\r\n#L1#剪髮:#i5150020##t5150020##l\r\n#L2#染髮:#i5151017##t5151017##l",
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
