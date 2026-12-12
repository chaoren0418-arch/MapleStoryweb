/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2081200 — 第四次轉職大師.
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
  target: { source: "original", kind: "npc", id: 2081200 },
  strings: [
    {
      from: "Please don't bother me right now, I am trying to concentrate.",
      to: "現在請別打擾我,我正試著集中精神。",
    },
    {
      from: "You have not yet passed my trials. I can not advance you until you do so.",
      to: "你還沒通過我的試煉。在那之前,我無法為你轉職。",
    },
    {
      from: "You did a marvellous job passing my test. Are you ready to advance to your 4th job?",
      to: "你出色地通過了我的測驗。你準備好進行第四次轉職了嗎?",
    },
    {
      from: "If I must, I can teach you the art of your class.\r\n#b#L0#Teach me the skills of my class.#l",
      to: "如果有必要,我可以傳授你本職業的技藝。\r\n#b#L0#傳授我本職業的技能。#l",
    },
    {
      from: "Please have one slot available on #bUSE#k inventory to receive a skill book.",
      to: "請在#b消耗#k道具欄空出一個位子來領取技能書。",
    },
    { from: "It is done. Leave me now.", to: "完成了。現在離開吧。" },
  ],
};
