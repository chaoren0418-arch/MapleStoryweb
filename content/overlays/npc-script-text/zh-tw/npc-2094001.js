/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2094001 — 獲救 NPC (海盜船).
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
  target: { source: "original", kind: "npc", id: 2094001 },
  strings: [
    {
      from: "I have been saved thanks to your efforts! Thank you, guys!",
      to: "多虧了你們的努力,我得救了!謝謝你們,各位!",
    },
    {
      from: "I have been saved thanks to your efforts! Thank you, guys! Let your party leader talk to me first before I give you your rewards...",
      to: "多虧了你們的努力,我得救了!謝謝你們,各位!在我把獎勵給你們之前,先讓你們的隊長來找我談……",
    },
    {
      from: "Thank you for saving me! How can I help you?\r\n#b#L0#Get me out of here.\r\n#L1#Give me Pirate Hat.",
      to: "謝謝你救了我!有什麼我能幫忙的?\r\n#b#L0#帶我離開這裡。\r\n#L1#給我海盜帽。",
    },
    { from: "Please make room in ETC.", to: "請在其他類道具欄空出位子。" },
    { from: "You have the best hat.", to: "你已經有最好的帽子了。" },
    { from: "I have given you the hat.", to: "我已經把帽子給你了。" },
    {
      from: "Please make room in your EQUIP inventory before receiving the hat.",
      to: "領取帽子前,請先在你的裝備道具欄空出位子。",
    },
    {
      from: "You need 20 #t4001158# to get the next hat.",
      to: "你需要 20 個#t4001158#才能拿到下一頂帽子。",
    },
  ],
};
