/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1104102 — 黑翼軍團搜索兵.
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
  target: { source: "original", kind: "npc", id: 1104102 },
  strings: [
    {
      from: "Hello there, #h0#. Are you helping us finding the intruder? He is not in this area, I've already searched here.",
      to: "你好,#h0#。你是來幫我們找入侵者的嗎?他不在這個區域,我已經搜過這裡了。",
    },
    {
      from: "Darn, you found me! Then, there's only one way out! Let's fight, like #rBlack Wings#k should!",
      to: "可惡,你找到我了!那麼,只剩一條路可走了!來打一場吧,就像#r黑翼軍團#k該有的樣子!",
    },
  ],
};
