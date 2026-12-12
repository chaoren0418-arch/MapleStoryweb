/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9000010 — 活動落敗 NPC.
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
  target: { source: "original", kind: "npc", id: 9000010 },
  strings: [
    {
      from: "I'm sorry but I'm afraid you didn't win the event. Try it again some other time. You can return to where you were through me.",
      to: "很抱歉,你恐怕沒能贏得這個活動。改天再試一次吧。你可以透過我回到你原本所在的地方。",
    },
  ],
};
