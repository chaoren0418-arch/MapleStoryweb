/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012117 — 造型師(弓箭手村).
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
  target: { source: "original", kind: "npc", id: 1012117 },
  strings: [
    {
      from: "Hi, I'm #p1012117#, the most charming and stylish stylist around. If you're looking for the best looking hairdos around, look no further!\r\n#L0##i5150040##t5150040##l\r\n#L1##i5150044##t5150044##l",
      to: "嗨,我是#p1012117#,這一帶最迷人、最時尚的造型師。如果你想找最好看的髮型,別再找了,就是這裡!\r\n#L0##i5150040##t5150040##l\r\n#L1##i5150044##t5150044##l",
    },
    {
      from: "If you use this REGULAR coupon, your hair may transform into a random new look...do you still want to do it using #b#t5150040##k, I will do it anyways for you. But don't forget, it will be random!",
      to: "如果你使用這張一般券,你的髮型可能會變成隨機的全新造型……你還是想用#b#t5150040##k來試試嗎?我當然會替你弄,不過別忘了,結果是隨機的喔!",
    },
    {
      from: "Enjoy your new and improved hairstyle!",
      to: "好好享受你煥然一新的髮型吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't give you a haircut without it. I'm sorry...",
      to: "嗯……看來你沒有我們指定的專用券……很抱歉,沒有它我沒辦法替你剪髮。真是抱歉……",
    },
  ],
};
