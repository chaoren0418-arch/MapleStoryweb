/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052002 — 製作道具 NPC(墮落城市).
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
  target: { source: "original", kind: "npc", id: 1052002 },
  strings: [
    {
      from: "Check your inventory for a free slot first.",
      to: "請先確認你的道具欄是否有空位。",
    },
    {
      from: "I'm afraid you cannot afford my services.",
      to: "恐怕你付不起我的服務費。",
    },
    {
      from: "What are you trying to pull? I can't make anything unless you bring me what I ask for.",
      to: "你想耍什麼花招?你不把我要的東西帶來,我什麼都做不了。",
    },
    {
      from: "All done. If you need anything else... Well, I'm not going anywhere.",
      to: "全部完成。如果還需要什麼……嗯,我哪兒都不會去。",
    },
  ],
};
