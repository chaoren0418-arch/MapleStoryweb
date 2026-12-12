/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2010003 — 製作道具 NPC(天空之城).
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
  target: { source: "original", kind: "npc", id: 2010003 },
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
      from: "I'm afraid that substitute items are unacceptable, if you want your gloves made properly.",
      to: "恐怕替代道具是不行的,如果你想把手套做好的話。",
    },
    {
      from: "Done. If you need anything else, just ask again.",
      to: "完成了。如果還需要什麼,再問我一聲就好。",
    },
  ],
};
