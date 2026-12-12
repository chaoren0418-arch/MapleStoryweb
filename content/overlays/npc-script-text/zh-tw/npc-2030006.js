/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2030006 — 聖石試煉 NPC.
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
  target: { source: "original", kind: "npc", id: 2030006 },
  strings: [
    {
      from: "Have a free ETC slot available before accepting this trial.",
      to: "接受這項試煉前,請先空出一個其他類道具欄的空位。",
    },
    {
      from: "Alright... I'll be testing out your wisdom here. Answer all the questions correctly, and you will pass the test BUT, if you even lie to me once, then you'll have to start over again ok, here we go.",
      to: "好……我要在這裡考驗你的智慧。全部答對,你就通過測驗;但只要你對我撒謊一次,就得從頭來過。好,我們開始。",
    },
    {
      from: "Bring me a #b#t4005004##k to proceed with the trial.",
      to: "帶一個#b#t4005004##k來,才能繼續這項試煉。",
    },
    { from: "You have failed the question.", to: "你答錯了這道問題。" },
    {
      from: "Alright. All your answers have been proven as the truth. Your wisdom has been proven.\r\nTake this necklace and go back.",
      to: "好。你所有的回答都已被證實為真。你的智慧已獲得證明。\r\n收下這條項鍊,回去吧。",
    },
    { from: "Unexpected branch.", to: "意外的分支。" },
  ],
};
