/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1104201 — 女皇 (前往修煉場的路).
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
  target: { source: "original", kind: "npc", id: 1104201 },
  strings: [
    {
      from: "... Hnngh... #b#h0##k, is that you...? #r#p1104002##k... She's already here... #b#h0##k, I'm truly sorry I can't help you right now in this state, just when a bigger threat appeared I could do nothing for my people.... Please I beg you, please defeat her, #b#h0##k!! ....",
      to: "……唔嗯……#b#h0##k,是你嗎……?#r#p1104002##k……她已經來了……#b#h0##k,我真的很抱歉,這種狀態下我現在幫不了你,偏偏在更大的威脅出現時,我卻無力保護我的子民……求求你,拜託你,請打敗她,#b#h0##k!!……",
    },
    { from: "...", to: "……" },
  ],
};
