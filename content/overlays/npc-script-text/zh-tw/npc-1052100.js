/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052100 — 美容院院長 唐·喬凡尼.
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
  target: { source: "original", kind: "npc", id: 1052100 },
  strings: [
    {
      from: "Hello! I'm Don Giovanni, head of the beauty salon! If you have either #b#t5150003##k or #b#t5151003##k, why don't you let me take care of the rest? Decide what you want to do with your hair...\r\n#L1#Haircut: #i5150003##t5150003##l\r\n#L2#Dye your hair: #i5151003##t5151003##l",
      to: "你好!我是唐·喬凡尼,這家美容院的院長!如果你有#b#t5150003##k或#b#t5151003##k,何不把剩下的交給我處理?決定一下你想怎麼整理你的頭髮吧……\r\n#L1#剪髮: #i5150003##t5150003##l\r\n#L2#染髮: #i5151003##t5151003##l",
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
