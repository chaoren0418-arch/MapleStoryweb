/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201000 — 結婚珠寶師.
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
  target: { source: "original", kind: "npc", id: 9201000 },
  strings: [
    {
      from: "So you want to make a engagement ring, huh? Very well, I can provide one after you receive #rblessings#k from your #b#p9201003##k.",
      to: "所以你想做一枚訂婚戒指,是嗎?很好,等你得到#b#p9201003##k的#r祝福#k後,我就能提供一枚給你。",
    },
    {
      from: "Take the blessings from your #b#p9201003##k before trying to craft an engagement ring. They must be waiting for you at home, beyond #rHenesys hunting grounds#k.",
      to: "試著打造訂婚戒指之前,先去取得你#b#p9201003##k的祝福吧。他們想必正在家裡等你,就在#r海尼西斯狩獵場#k的那一頭。",
    },
    {
      from: "Sorry, you already have an engagement box. I cannot provide you more than one box per time.",
      to: "抱歉,你已經有一個訂婚盒了。每次我最多只能提供一個盒子給你。",
    },
    {
      from: "Sorry, but the ring box is currently available only for males.",
      to: "抱歉,戒指盒目前只提供給男性。",
    },
    { from: "Your ring box has been discarded.", to: "你的戒指盒已經丟棄了。" },
    { from: "You have no ring box to discard.", to: "你沒有戒指盒可以丟棄。" },
    {
      from: "Where do they live, you ask? My, it goes way back... you see, I'm a friend of theirs, and I was the one who crafted and personally delivered their engagement ring. They live beyond #rHenesys Hunting Grounds#k, I'm sure you know where it is.",
      to: "你問他們住哪裡?唉,說來話長了……你瞧,我是他們的朋友,當年就是我親手打造並親自送上他們的訂婚戒指。他們住在#r海尼西斯狩獵場#k的那一頭,我相信你知道那地方在哪裡。",
    },
    {
      from: "Check your inventory for a free slot first.",
      to: "請先檢查你的道具欄是否有空位。",
    },
    {
      from: "I'm sorry but there's a fee for my services. Please bring me the right amount of mesos here before trying to forge a ring.",
      to: "很抱歉,我的服務是要收費的。試著打造戒指之前,請先帶來正確數目的楓幣給我。",
    },
    {
      from: "Hm, it seems you're lacking some ingredients for the engagement ring. Please provide them first, will you?",
      to: "嗯,看來你做訂婚戒指的材料還缺了些。請先把材料備齊,好嗎?",
    },
    {
      from: "All done, the engagement ring came out just right. I wish you a happy engagement.",
      to: "全都好了,訂婚戒指做得恰到好處。祝你訂婚快樂。",
    },
  ],
};
