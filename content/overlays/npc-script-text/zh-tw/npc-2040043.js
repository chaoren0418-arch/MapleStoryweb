/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040043 — 箱子謎題關卡 NPC.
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
  target: { source: "original", kind: "npc", id: 2040043 },
  strings: [
    {
      from: "Hurry, goto the next stage, the portal is open!",
      to: "快,前往下一關,傳送門開了!",
    },
    {
      from: "It looks like you haven't found the 5 boxes just yet. Please think of a different combination of boxes. Only 5 are allowed to stand on boxes, and if you move it may not count as an answer, so please keep that in mind. Keep going!",
      to: "看來你還沒找出那 5 個箱子。請想一個不同的箱子組合。只允許 5 個站在箱子上,而且一旦移動就可能不算答案,所以請記住這點。繼續加油!",
    },
    {
      from: "Please tell your #bParty-Leader#k to come talk to me.",
      to: "請叫你的#b隊長#k來找我談。",
    },
  ],
};
