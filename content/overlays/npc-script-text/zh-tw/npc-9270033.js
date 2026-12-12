/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9270033 — 拉塔尼卡船長關 NPC.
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
  target: { source: "original", kind: "npc", id: 9270033 },
  strings: [
    {
      from: "Are you ready to leave this place?",
      to: "你準備好離開這個地方了嗎?",
    },
    {
      from: "You have defeated Capt. Latanica, well done! Are you ready to leave this place?",
      to: "你打敗了拉塔尼卡船長,幹得好!你準備好離開這個地方了嗎?",
    },
    {
      from: "Please make a room on your inventory to receive the loot.",
      to: "請在你的道具欄空出位子來領取戰利品。",
    },
  ],
};
