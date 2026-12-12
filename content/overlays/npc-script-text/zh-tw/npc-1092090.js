/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1092090 — 擠奶乳牛 (秘密場所).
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
  target: { source: "original", kind: "npc", id: 1092090 },
  strings: [
    {
      from: "You have taken milk from this cow recently, check another cow.",
      to: "你最近才從這頭牛身上取過奶,去看看別頭牛吧。",
    },
    {
      from: "Now filling up the bottle with milk. The bottle is now 1/3 full of milk.",
      to: "正在把瓶子裝滿牛奶。瓶子現在裝了 1/3 的牛奶。",
    },
    {
      from: "Now filling up the bottle with milk. The bottle is now 2/3 full of milk.",
      to: "正在把瓶子裝滿牛奶。瓶子現在裝了 2/3 的牛奶。",
    },
    {
      from: "Now filling up the bottle with milk. The bottle is now completely full of milk.",
      to: "正在把瓶子裝滿牛奶。瓶子現在裝滿了牛奶。",
    },
    {
      from: "Your inventory is full, and there's no room for a milk bottle.",
      to: "你的道具欄滿了,沒有空間可以放牛奶瓶。",
    },
  ],
};
