/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1032002 — 製作道具 NPC(魔法森林).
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
  target: { source: "original", kind: "npc", id: 1032002 },
  strings: [
    {
      from: "Check your inventory for a free slot first.",
      to: "請先確認你的道具欄是否有空位。",
    },
    {
      from: "Sorry, but all of us need money to live. Come back when you can pay my fees, yes?",
      to: "抱歉,我們都得靠賺錢過活。等你付得起我的費用時再回來吧,好嗎?",
    },
    {
      from: "Uhm... I don't keep extra material on me. Sorry. ",
      to: "呃……我身上沒有多餘的材料,抱歉。",
    },
    {
      from: "It's a success! Oh, I've never felt so alive! Please come back again!",
      to: "成功了!噢,我從沒感覺這麼有活力過!歡迎再度光臨!",
    },
  ],
};
