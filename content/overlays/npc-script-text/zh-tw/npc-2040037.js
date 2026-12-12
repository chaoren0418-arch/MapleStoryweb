/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040037 — 蒐集關卡 NPC.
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
  target: { source: "original", kind: "npc", id: 2040037 },
  strings: [
    {
      from: "Hurry, goto the next stage, the portal is open!",
      to: "快,前往下一關,傳送門開了!",
    },
    {
      from: "Good job! You have collected all 15 #b#t4001022#'s.#k",
      to: "做得好!你已經收集到全部 15 個#b#t4001022#。#k",
    },
    {
      from: "Sorry you don't have all 15 #b#t4001022#'s.#k",
      to: "抱歉,你還沒有收集到全部 15 個#b#t4001022#。#k",
    },
    {
      from: "Please tell your #bParty-Leader#k to come talk to me.",
      to: "請叫你的#b隊長#k來找我談。",
    },
  ],
};
