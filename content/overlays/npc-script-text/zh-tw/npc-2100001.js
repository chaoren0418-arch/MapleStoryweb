/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2100001 — 寶石精煉師 瑪茲拉.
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
  target: { source: "original", kind: "npc", id: 2100001 },
  strings: [
    {
      from: "If you aren't in a hurry, then please come back in a bit. As you can see, there's so much work going on right now that I can't possibly give them to you on time.",
      to: "如果你不趕時間,請待會兒再來。你也看到了,現在手邊工作實在太多,我沒辦法準時把東西交給你。",
    },
    {
      from: "Are you here to refine the ores of a mineral or a jewel? It doesn't matter how many ores you have, if you don't have them refined by a master like me, then they won't see the light of day. What do you think, do you want to refine them right now?",
      to: "你是來精煉礦石或寶石的嗎?不管你有多少礦石,要是沒經過像我這樣的大師精煉,它們就永無出頭之日。你覺得如何,想現在就精煉它們嗎?",
    },
    {
      from: "I'm afraid you are short in inventory slots for this.",
      to: "很抱歉,你的道具欄空位不足以進行這件事。",
    },
    {
      from: "I'm afraid you cannot afford my services.",
      to: "很抱歉,你付不起我的服務費用。",
    },
    {
      from: "Please check and see if you have all the necessary items with you. If so, then please check your etc. inventory and see if you have an empty space.",
      to: "請確認你身上帶齊了所有必需的道具。如果有,請再檢查一下你的其他類道具欄,看看有沒有空位。",
    },
    {
      from: "There, finished. What do you think, a piece of art, isn't it? Well, if you need anything else, you know where to find me.",
      to: "好了,完成了。你覺得如何,簡直是件藝術品吧?好了,如果還需要什麼,你知道上哪找我。",
    },
  ],
};
