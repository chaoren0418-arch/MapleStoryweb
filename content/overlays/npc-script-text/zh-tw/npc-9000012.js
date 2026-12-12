/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9000012 — 夏日活動武器商.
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
  target: { source: "original", kind: "npc", id: 9000012 },
  strings: [
    {
      from: "Man... It is hot!!!~ How can I help you?\r\n#L0##bLeave the event game.#l\r\n#L1#Buy the weapon (Wooden Club 1 meso)",
      to: "天啊……好熱!!!~有什麼我能幫忙的?\r\n#L0##b離開活動遊戲。#l\r\n#L1#購買武器(木棍 1 楓幣)",
    },
    {
      from: "If you leave now, you can't participate in this event for the next 24 hours. Are you sure you want to leave?",
      to: "如果你現在離開,接下來 24 小時內你都無法參加這個活動。你確定要離開嗎?",
    },
    {
      from: "You don't have enough mesos or you don't have any space in your inventory.",
      to: "你的楓幣不夠,或是你的道具欄沒有空間。",
    },
  ],
};
