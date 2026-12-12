/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1072008 — 結晶兌換測驗官.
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
  target: { source: "original", kind: "npc", id: 1072008 },
  strings: [
    {
      from: "You haven't brought me all the crystals yet. I'm looking forward for your progress, mate! \r\n#b#L1#I would like to leave#l",
      to: "你還沒把所有的結晶都帶來給我。我很期待你的進展,夥伴! \r\n#b#L1#我想離開#l",
    },
    {
      from: "Wow, you have brought me 15 #b#t4031856##k! Congratulations. Let me warp you out now.",
      to: "哇,你帶了15個#b#t4031856##k來給我!恭喜你。我現在就把你傳送出去。",
    },
    {
      from: "Wow, you have brought me 15 #b#t4031857##k! Congratulations. Let me warp you out now.",
      to: "哇,你帶了15個#b#t4031857##k來給我!恭喜你。我現在就把你傳送出去。",
    },
    { from: "Error. Please report this.", to: "錯誤,請回報此事。" },
  ],
};
