/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2023000 — 頂級服務 NPC (冰原雪域).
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
  target: { source: "original", kind: "npc", id: 2023000 },
  strings: [
    {
      from: "Hmm, please think this over. It's not cheap, but you will NOT be disappointed with our premier service!",
      to: "嗯,請好好考慮一下。這可不便宜,但我們頂級的服務絕對不會讓你失望!",
    },
    {
      from: "You don't seem to have enough mesos. I am terribly sorry, but I cannot help you unless you pay up. Bring in the mesos by hunting more and come back when you have enough.",
      to: "你的楓幣似乎不夠。真的非常抱歉,但你不付錢我就幫不了你。多去狩獵賺些楓幣,湊夠了再回來吧。",
    },
  ],
};
