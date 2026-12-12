/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052011 — 對外裝置/放棄離開 NPC.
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
  target: { source: "original", kind: "npc", id: 1052011 },
  strings: [
    {
      from: "This device is connected to outside.",
      to: "這個裝置與外界相連。",
    },
    { from: "Alright, see you next time.", to: "好的,下次見。" },
    {
      from: "Are you going to give up and leave this place?",
      to: "你要放棄並離開這個地方嗎?",
    },
    {
      from: "You'll have to start from scratch the next time you come in...",
      to: "下次進來時,你得從頭開始……",
    },
  ],
};
