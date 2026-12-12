/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9270018 — 機上廣播員 (新加坡↔墮落城市).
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
  target: { source: "original", kind: "npc", id: 9270018 },
  strings: [
    {
      from: "Please hold on for a sec, and we're reaching Singapore! Thanks for your patience.",
      to: "請稍候片刻,我們就快抵達新加坡了!謝謝你的耐心等候。",
    },
    {
      from: "Please hold on for a sec, and we're reaching Kerning City! Thanks for your patience.",
      to: "請稍候片刻,我們就快抵達墮落城市了!謝謝你的耐心等候。",
    },
    {
      from: "The plane is taking off soon, are you sure you want to leave now? The ticket is not refundable.",
      to: "飛機即將起飛,你確定現在要離開嗎?機票是不退費的。",
    },
    {
      from: "We're reaching Kerning City in a minute, please sit down and wait.",
      to: "我們再過一分鐘就會抵達墮落城市,請坐好等候。",
    },
    {
      from: "We're reaching Singapore in a minute, please sit down and wait.",
      to: "我們再過一分鐘就會抵達新加坡,請坐好等候。",
    },
    { from: "Hope to see you again soon!", to: "希望很快能再見到你!" },
  ],
};
