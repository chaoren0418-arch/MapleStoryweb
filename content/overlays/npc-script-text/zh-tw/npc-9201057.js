/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201057 — 列車售票/離開 NPC.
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
  target: { source: "original", kind: "npc", id: 9201057 },
  strings: [
    {
      from: "Do you want to leave before the train start? There will be no refund.",
      to: "你想在列車發車前離開嗎?恕不退費喔。",
    },
    {
      from: "You don't have a etc. slot available.",
      to: "你沒有可用的其他(ETC)道具欄空位。",
    },
    { from: "There you go.", to: "拿去吧。" },
    { from: "You don't have enough mesos.", to: "你的楓幣不夠。" },
  ],
};
