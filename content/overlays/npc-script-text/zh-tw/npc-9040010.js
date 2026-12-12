/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9040010 — 魯比安最終試煉 NPC.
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
  target: { source: "original", kind: "npc", id: 9040010 },
  strings: [
    {
      from: "This is your final challenge. Defeat the evil lurking within the Rubian and return it to me. That is all.",
      to: "這是你們的最終挑戰。打敗潛藏在魯比安中的邪惡,把它帶回來給我。就這樣。",
    },
    {
      from: "This is your final challenge. Defeat the evil lurking within the Rubian and let your instance leader return it to me. That is all.",
      to: "這是你們的最終挑戰。打敗潛藏在魯比安中的邪惡,讓你們的隊長把它帶回來給我。就這樣。",
    },
  ],
};
