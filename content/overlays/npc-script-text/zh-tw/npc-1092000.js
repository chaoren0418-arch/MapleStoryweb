/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1092000 — 擠牛奶任務 NPC(鯨魚號).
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
  target: { source: "original", kind: "npc", id: 1092000 },
  strings: [
    {
      from: "Okay, I'll now send you to the stable where my cows are. Watch out for the calves that drink all the milk. You don't want your effort to go to waste.",
      to: "好,我現在就把你送到我養牛的牛棚去。小心那些會把牛奶喝光的小牛。你可不想讓自己的努力白費吧。",
    },
    {
      from: "It won't be easy to tell at a glance between a calf and a cow. Those calves may only be a month or two old, but they have already grown to the size of their mother. They even look alike...even I get confused at times! Good luck!",
      to: "要一眼分辨小牛和母牛並不容易。那些小牛可能才一兩個月大,卻已經長到和母親一樣的體型。牠們連長相都很像……連我有時候都會搞混!祝你好運!",
    },
    {
      from: "I can't give you the empty bottle because your inventory is full. Please make some room in your Etc window.",
      to: "你的道具欄滿了,我沒辦法把空瓶給你。請在你的其他(ETC)視窗空出一些位置。",
    },
  ],
};
