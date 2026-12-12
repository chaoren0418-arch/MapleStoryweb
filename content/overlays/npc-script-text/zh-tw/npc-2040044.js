/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040044 — 愛麗沙頭目關卡 NPC.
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
  target: { source: "original", kind: "npc", id: 2040044 },
  strings: [
    {
      from: "Hurry, goto the next stage, the portal is open!",
      to: "快,前往下一關,傳送門開了!",
    },
    {
      from: "Hi. Welcome to the #bBOSS stage#k. Kill the Ratz on that platform to reveal the Alishar, and defeat him!",
      to: "嗨。歡迎來到#b頭目關卡#k。打倒那個平台上的拉茲,讓愛麗沙現身,再打敗牠!",
    },
    {
      from: "Please defeat Alishar and bring me his #b#t4001023#.#k",
      to: "請打敗愛麗沙,把牠的#b#t4001023#帶來給我。#k",
    },
    {
      from: "Please tell your #bParty-Leader#k to come talk to me.",
      to: "請叫你的#b隊長#k來找我談。",
    },
  ],
};
