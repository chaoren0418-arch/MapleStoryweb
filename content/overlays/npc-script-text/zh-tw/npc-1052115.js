/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052115 — 林先生 (999號列車).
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
  target: { source: "original", kind: "npc", id: 1052115 },
  strings: [
    {
      from: "Please make room for 1 ETC slot.",
      to: "請空出 1 個其他類道具欄位子。",
    },
    { from: "Would you like to exit this place?", to: "你想離開這個地方嗎?" },
    {
      from: "My name is Mr.Lim.\r\n#b#e#L1#Enter the Dusty Platform.#l#n\r\n#L2#Head towards Train 999.#l\r\n#L3#Receive a medal of <Honorary Employee>.#l#k",
      to: "我叫林先生。\r\n#b#e#L1#進入塵土月台。#l#n\r\n#L2#前往 999 號列車。#l\r\n#L3#領取<榮譽員工>勳章。#l#k",
    },
    {
      from: "You must be in the Level Range 25-30 and be the party leader.",
      to: "你必須在 25-30 的等級範圍內,而且是隊長。",
    },
    {
      from: "The Dusty Platform is currently full at the moment.",
      to: "塵土月台目前已滿。",
    },
    {
      from: "The Train 999 is currently full at the moment",
      to: "999 號列車目前已滿。",
    },
    { from: "You do not have the Boarding Pass.", to: "你沒有登車證。" },
    { from: "Please make room.", to: "請空出位子。" },
  ],
};
