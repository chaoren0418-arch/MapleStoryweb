/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1032111 — 樹液採集(魔法森林).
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
  target: { source: "original", kind: "npc", id: 1032111 },
  strings: [
    {
      from: "You bottled up some of the clear tree sap.  #i4032142#",
      to: "你裝了一些清澈的樹液進瓶子裡。 #i4032142#",
    },
    {
      from: "Make sure you have a free spot in your ETC inventory.",
      to: "請確認你的其他(ETC)道具欄有空位。",
    },
    {
      from: "A never ending flow of sap is coming from this small tree stump.",
      to: "從這個小樹樁裡,源源不絕地流出樹液。",
    },
  ],
};
