/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012002 — 製作道具 NPC(弓箭手村).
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
  target: { source: "original", kind: "npc", id: 1012002 },
  strings: [
    {
      from: "Sorry, but this is how I make my living. No meso, no item.",
      to: "抱歉,這是我謀生的方式。沒有楓幣、沒有道具,就沒得談。",
    },
    {
      from: "Surely you, of all people, would understand the value of having quality items? I can't do that without the items I require.",
      to: "像你這樣的人,應該最明白優質道具的價值吧?少了我需要的材料,我可沒辦法動工。",
    },
    {
      from: "A perfect item, as usual. Come and see me if you need anything else.",
      to: "跟往常一樣,完美的道具。還需要什麼的話,再來找我吧。",
    },
    {
      from: "Please make sure you have room in your inventory, and talk to me again.",
      to: "請先確認你的道具欄還有空位,再來跟我說話。",
    },
  ],
};
