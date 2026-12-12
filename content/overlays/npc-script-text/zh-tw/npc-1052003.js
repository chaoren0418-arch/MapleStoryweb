/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052003 — 製作道具 NPC(墮落城市).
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
  target: { source: "original", kind: "npc", id: 1052003 },
  strings: [
    {
      from: "Check your inventory for a free slot first.",
      to: "請先確認你的道具欄是否有空位。",
    },
    { from: "Cash only, no credit.", to: "只收現金,不賒帳。" },
    {
      from: "I cannot accept substitutes. If you don't have what I need, then I won't be able to help you.",
      to: "我不收替代品。你要是沒有我需要的東西,我就幫不了你。",
    },
    {
      from: "Phew... I almost didn't think that would work for a second... Well, I hope you enjoy it, anyway.",
      to: "呼……我剛才還差點以為不會成功呢……算了,總之希望你會喜歡。",
    },
  ],
};
