/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201010 — 禮拜堂慶功引導 NPC.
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
  target: { source: "original", kind: "npc", id: 9201010 },
  strings: [
    {
      from: "Are you sure you want to #rquit the stage#k and head back to #bAmoria#k? You will be #rskipping the bonus stages#k that way.",
      to: "你確定要#r退出這一關#k,回到#b阿摩利亞#k嗎?那樣你將#r跳過獎勵關卡#k。",
    },
    {
      from: "You guys totally rocked the stage!!! Go go, talk to #b#p9201007##k to start the afterparty.",
      to: "你們徹底征服了這一關!!!快去,找#b#p9201007##k開始慶功宴。",
    },
    {
      from: "You have already sent your wishlist...",
      to: "你已經送出你的願望清單了……",
    },
    {
      from: "Oh, hey, where are the credentials for the this so-lauded party? Oh man, we can't continue at this rate now... Sorry, the party is over.",
      to: "喔,嘿,這場備受讚譽的派對的憑證呢?喔天啊,照這樣下去我們沒辦法繼續了……抱歉,派對結束了。",
    },
    {
      from: "You guys didn't miss them right? Our superstars #rworked so good together#k, and soon #bthey will start the afterparty#k. Are you really going to #rdrop out of the show#k and return to #bAmoria#k?",
      to: "你們沒想念他們吧?我們的巨星#r配合得天衣無縫#k,很快#b他們就會開始慶功宴#k。你真的要#r退出表演#k,回到#b阿摩利亞#k嗎?",
    },
    {
      from: "Are you sure you want to #rquit the stage#k and head to #bAmoria#k? You will be #rskipping the bonus stages#k, fam.",
      to: "你確定要#r退出這一關#k,前往#b阿摩利亞#k嗎?那樣你將#r跳過獎勵關卡#k喔,老兄。",
    },
  ],
};
