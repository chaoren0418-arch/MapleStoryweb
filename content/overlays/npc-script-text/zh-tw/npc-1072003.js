/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1072003 — 盜賊第二轉職測驗官.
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
  target: { source: "original", kind: "npc", id: 1072003 },
  strings: [
    { from: "You're truly a hero!", to: "你真是個英雄!" },
    {
      from: "Alright I'll let you in! Defeat the monsters inside, collect 30 Dark Marbles, then strike up a conversation with a colleague of mine inside. He'll give you #bThe Proof of a Hero#k, the proof that you've passed the test. Best of luck to you.",
      to: "好,我讓你進去!打倒裡面的怪物,收集30顆黑暗彈珠,然後和裡面我的一位同伴交談。他會給你#b英雄的證明#k,也就是你通過測驗的證明。祝你好運。",
    },
    {
      from: "Oh, isn't this a letter from the #bDark Lord#k?",
      to: "喔,這不是#b黑暗之主#k寫的信嗎?",
    },
    {
      from: "I can show you the way once your ready for it.",
      to: "等你準備好了,我就帶你過去。",
    },
    {
      from: "So you want to prove your skills? Very well...",
      to: "所以你想證明自己的實力?很好……",
    },
    {
      from: "I will give you a chance if you're ready.",
      to: "等你準備好了,我就給你一次機會。",
    },
    {
      from: "You will have to collect me #b30 #t4031013##k. Good luck.",
      to: "你得替我收集#b30個#t4031013##k。祝你好運。",
    },
  ],
};
