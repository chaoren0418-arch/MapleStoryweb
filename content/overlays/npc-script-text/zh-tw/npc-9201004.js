/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201004 — 婚禮助理 (離婚).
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
  target: { source: "original", kind: "npc", id: 9201004 },
  strings: [
    {
      from: "The #bengagement process#k is as straightforward as it can be. Starting from a prequest from the #bring maker, #p9201000##k, gather #b#t4031367#'s#k thoughout the Maple world.\r\n\r\nCompleting it, you will be able to craft an engagement ring. With one in hands, declare yourself to someone you become fond of, and hope that person feels the same way.",
      to: "#b訂婚流程#k再直截了當不過了。從戒指師#b#p9201000##k的前置任務開始,在楓之谷世界各處收集#b#t4031367##k。\r\n\r\n完成後,你就能打造一枚訂婚戒指。手握戒指,向你傾心的對象告白,並期盼對方也有同樣的心意。",
    },
    {
      from: "For the #bmarriage process#k you must be already engaged. The loving couple must choose a venue they want to hold their marriage. Amoria offers two: the #rCathedral#k and the #rChapel#k.\r\nThen, one of the partners must buy a #bWedding Ticket#k, available through the Cash Shop, and book their ceremony with the Wedding Assistant. Each partner will receive #rguest tickets#k to be distributed to their acquaintances.",
      to: "#b結婚流程#k則必須你已經訂婚才行。這對相愛的新人必須選擇一個想舉辦婚禮的場地。阿摩利亞提供兩種:#r聖堂#k與#r禮拜堂#k。\r\n接著,其中一位伴侶必須透過商城購買一張#b婚禮票券#k,並向婚禮助理預約儀式。每位伴侶都會收到#r賓客票券#k,可分發給自己的親友。",
    },
    {
      from: "There you go, I've removed your old wedding ring.",
      to: "好了,我已經把你的舊結婚戒指取下了。",
    },
    {
      from: "If you want your old wedding ring removed, please unequip it before talking to me.",
      to: "如果你想取下舊的結婚戒指,請在跟我談之前先把它卸下。",
    },
    {
      from: "You're not married to require a divorce from it.",
      to: "你並未結婚,不需要辦離婚。",
    },
    {
      from: "So, you want to divorce from your partner? Be sure, this process #bcannot be rollbacked#k by any means, it's supposed to be an ultimatum from which your ring will be destroyed as consequence. That said, do you #rreally want to divorce#k?",
      to: "所以,你想跟你的伴侶離婚?想清楚,這個流程#b無法以任何方式回復#k,它等同於最後通牒,你的戒指將因此被銷毀。話說在前頭,你#r真的想離婚#k嗎?",
    },
    {
      from: "Please unequip your ring before trying to divorce.",
      to: "試著離婚之前,請先卸下你的戒指。",
    },
    {
      from: "You have divorced from your partner.",
      to: "你已經和你的伴侶離婚了。",
    },
  ],
};
