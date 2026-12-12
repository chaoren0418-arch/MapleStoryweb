/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1022003 — 製作道具 NPC(勇士之村).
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
  target: { source: "original", kind: "npc", id: 1022003 },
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
      from: "I'm afraid you're missing something for the item you want. See you another time, yes?",
      to: "恐怕你還缺少製作這件道具所需的東西。下次再見囉,好嗎?",
    },
    {
      from: "There, finished. What do you think, a piece of art, isn't it? Well, if you need anything else, you nkow where to find me.",
      to: "好,完成了。怎麼樣,根本是件藝術品吧?好了,還需要什麼的話,你知道去哪找我。",
    },
  ],
};
