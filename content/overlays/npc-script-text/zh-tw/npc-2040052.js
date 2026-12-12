/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040052 — 圖書館管理員 (童話村).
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
  target: { source: "original", kind: "npc", id: 2040052 },
  strings: [
    {
      from: "#b#h ##k has not returned a single storybook yet.",
      to: "#b#h ##k還沒歸還任何一本故事書。",
    },
    {
      from: "The library is settling down now thanks chiefly to you, #b#h ##k's immense help. If the story gets mixed up once again, then I'll be counting on you to fix it once more.",
      to: "多虧了你,#b#h ##k的鼎力相助,圖書館現在終於平靜下來了。要是故事再次被攪亂,我就得再次仰賴你來收拾了。",
    },
  ],
};
