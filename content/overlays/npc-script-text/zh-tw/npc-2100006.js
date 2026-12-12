/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2100006 — 美髮師 (VIP).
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
  target: { source: "original", kind: "npc", id: 2100006 },
  strings: [
    {
      from: "Hahaha... it takes a lot of style and flair for someone to pay attention to his or her hairsyle in a desert. Someone like you...If you have #bAriant hair style coupon(VIP)#k or #bAriant hair color coupon(VIP)#k, I'll give your hair a fresh new look. \r\n#L0#Haircut: #i5150027##t5150027##l\r\n#L1#Dye your hair: #i5151022##t5151022##l",
      to: "哈哈哈……能在沙漠裡還講究自己髮型的人,可得有相當的品味與格調。像你這樣的人……如果你有#b納希剪髮折價券(VIP)#k或#b納希染髮折價券(VIP)#k,我就幫你的頭髮換個全新的造型。\r\n#L0#剪髮: #i5150027##t5150027##l\r\n#L1#染髮: #i5151022##t5151022##l",
    },
    {
      from: "Enjoy your new and improved hairstyle!",
      to: "好好享受你煥然一新的髮型吧!",
    },
    {
      from: "I thought I told you, you need the coupon in order for me to work magic on your hair check again.",
      to: "我想我告訴過你,你得有折價券,我才能對你的頭髮施展魔法。再檢查一次吧。",
    },
    {
      from: "Enjoy your new and improved haircolor!",
      to: "好好享受你煥然一新的髮色吧!",
    },
  ],
};
