/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9000020 — 日本旅行返回 NPC.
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
  target: { source: "original", kind: "npc", id: 9000020 },
  strings: [
    {
      from: "Alright. I'll take you back to where you were before the visit to Japan. If you ever feel like traveling again down the road, please let me know!",
      to: "好的,我會帶你回到你去日本旅行之前所在的地方。如果你以後想再去旅行,隨時告訴我一聲!",
    },
    {
      from: "OK. If you ever change your mind, please let me know.",
      to: "好的,如果你改變心意,隨時告訴我。",
    },
    {
      from: "You don't have enough mesos to take the travel.",
      to: "你的楓幣不夠支付旅費。",
    },
  ],
};
