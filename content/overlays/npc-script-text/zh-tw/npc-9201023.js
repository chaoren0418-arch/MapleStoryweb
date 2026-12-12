/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201023 — 愛情妖精娜娜 Nana(墮落城市).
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
  target: { source: "original", kind: "npc", id: 9201023 },
  strings: [
    {
      from: "Kyaaaa~ Thank you a lot, here get the #b#t4031367##k.",
      to: "呀~~謝謝你,來,收下這個#b#t4031367##k。",
    },
    {
      from: "Please have a free ETC slot available to hold the token of love.",
      to: "請空出一個其他(ETC)道具欄的位置來裝愛情信物。",
    },
    {
      from: "Hello #b#h0##k, I'm #p9201023# the fairy of Love.",
      to: "你好#b#h0##k,我是愛情妖精#p9201023#。",
    },
    {
      from: "Are you searching for #k#t4031367#'s#k? I can share one with you, but you must do a favor for me, is that ok?",
      to: "你是在找#k#t4031367##k嗎?我可以分你一個,但你得幫我一個忙,可以嗎?",
    },
    {
      from: "Hey there. Did you get the #t4031367# from the other Nana's already?",
      to: "嘿。你已經從別的娜娜那裡拿到#t4031367#了嗎?",
    },
  ],
};
