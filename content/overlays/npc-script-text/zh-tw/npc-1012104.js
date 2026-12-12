/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012104 — 布蘭妮 Brittany(美髮助理).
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
  target: { source: "original", kind: "npc", id: 1012104 },
  strings: [
    {
      from: "I'm Brittany the assistant. If you have #b#t5150000##k, #b#t5150010##k or #b#t5151000##k by any chance, then how about letting me change your hairdo?\r\n#L0#Haircut: #i5150000##t5150000##l\r\n#L1#Haircut: #i5150010##t5150010##l\r\n#L2#Dye your hair: #i5151000##t5151000##l",
      to: "我是助理布蘭妮。如果你剛好有#b#t5150000##k、#b#t5150010##k或#b#t5151000##k,要不要讓我替你換個髮型呢?\r\n#L0#剪髮: #i5150000##t5150000##l\r\n#L1#剪髮: #i5150010##t5150010##l\r\n#L2#染髮: #i5151000##t5151000##l",
    },
    {
      from: "If you use the REG coupon your hair will change RANDOMLY with a chance to obtain a new experimental style that even you didn't think was possible. Are you going to use #b#t5150000##k and really change your hairstyle?",
      to: "使用這張一般券,你的髮型會隨機改變,有機會換到連你自己都想不到的全新實驗性造型。你真的要使用#b#t5150000##k,好好改變一下髮型嗎?",
    },
    {
      from: "If you use the EXP coupon your hair will change RANDOMLY with a chance to obtain a new experimental style that even you didn't think was possible. Are you going to use #b#t5150010##k and really change your hairstyle?",
      to: "使用這張高級券,你的髮型會隨機改變,有機會換到連你自己都想不到的全新實驗性造型。你真的要使用#b#t5150010##k,好好改變一下髮型嗎?",
    },
    {
      from: "If you use a regular coupon your hair will change RANDOMLY. Do you still want to use #b#t5151000##k and change it up?",
      to: "使用一般券,你的髮型會隨機改變。你還是想使用#b#t5151000##k來換個造型嗎?",
    },
    {
      from: "Enjoy your new and improved hairstyle!",
      to: "好好享受你煥然一新的髮型吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't give you a haircut without it. I'm sorry...",
      to: "嗯……看來你沒有我們指定的專用券……很抱歉,沒有它我沒辦法替你剪髮。真是抱歉……",
    },
    {
      from: "Enjoy your new and improved haircolor!",
      to: "好好享受你煥然一新的髮色吧!",
    },
    {
      from: "Hmmm...it looks like you don't have our designated coupon...I'm afraid I can't dye your hair without it. I'm sorry...",
      to: "嗯……看來你沒有我們指定的專用券……很抱歉,沒有它我沒辦法替你染髮。真是抱歉……",
    },
    { from: "Enjoy!", to: "好好享受吧!" },
    {
      from: "You don't have enough mesos to buy a coupon!",
      to: "你的楓幣不夠買專用券!",
    },
  ],
};
