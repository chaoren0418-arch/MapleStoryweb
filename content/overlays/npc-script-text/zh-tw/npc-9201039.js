/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201039 — 慶功宴美髮師.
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
  target: { source: "original", kind: "npc", id: 9201039 },
  strings: [
    {
      from: "I've already done your hair once as a trade-for-services, sport. You'll have to snag an EXP Hair coupon from the Cash Shop if you want to change it again!",
      to: "我已經以服務換取的方式幫你弄過一次頭髮了,老兄。如果你想再換,就得去商城搞一張 EXP 美髮折價券!",
    },
    {
      from: "Ready for an awesome hairdo? I think you are! Just say the word, and we'll get started!",
      to: "準備好來個超讚的髮型了嗎?我想你準備好了!只要說一聲,我們就開始!",
    },
    { from: "Ok, I'll give you a minute.", to: "好,我給你一分鐘。" },
    { from: "Here we go!", to: "開始囉!" },
    {
      from: "Not bad, if I do say so myself! I knew those books I studied would come in handy...",
      to: "還不賴,恕我自誇!我就知道我讀的那些書總會派上用場……",
    },
    {
      from: "Hmmm...are you sure you have our designated free coupon? Sorry but no haircut without it.",
      to: "嗯……你確定你有我們指定的免費折價券嗎?抱歉,沒有它就沒辦法剪髮。",
    },
  ],
};
