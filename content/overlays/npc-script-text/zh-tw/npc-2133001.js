/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2133001 — 艾琳森林PQ 捕捉 NPC.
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
  target: { source: "original", kind: "npc", id: 2133001 },
  strings: [
    {
      from: "Oh you have brought them! We can now continue, shall we proceed?",
      to: "喔,你帶來了!我們現在可以繼續了,要開始了嗎?",
    },
    {
      from: "You have brought them, but you're not the leader! Please let the leader hand me the marbles...",
      to: "你帶來了,但你不是隊長!請讓隊長把彈珠交給我……",
    },
    {
      from: "Take 10 #t2270004#. First, #rweaken the #o9300174##k and, once it gets low health, use the item I gave you to capture them.",
      to: "拿去 10 個#t2270004#。首先,#r削弱#o9300174##k,等牠血量低了,再用我給你的道具捕捉牠們。",
    },
    {
      from: "Please make space on your USE inventory before receiving the purifiers!",
      to: "領取淨化劑前,請先在你的消耗道具欄空出空間!",
    },
    {
      from: "You guys caught all the #o9300174#. Let the party leader hand all #b20 #t4001169##k to me to proceed.\r\n\r\nIt may be you are #rwilling to quit#k? Please double-think it, maybe your partners are still trying this instance.",
      to: "你們捕捉到了所有的#o9300174#。讓隊長把全部#b20 個#t4001169##k交給我,才能繼續。\r\n\r\n還是說你#r想要退出#k?請三思,也許你的夥伴還在挑戰這個關卡。",
    },
  ],
};
