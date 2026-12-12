/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201046 — 阿摩利亞挑戰獎勵 NPC.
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
  target: { source: "original", kind: "npc", id: 9201046 },
  strings: [
    {
      from: "Bravo! You are the first to claim the prize for fetching 35 #t4031597#. Take this cape as merit for your feat.",
      to: "太棒了!你是第一個取來 35 個#t4031597#領獎的人。拿去這件披風,作為你功績的獎勵。",
    },
    {
      from: "Check if you have a slot available before talking about receiving prizes!",
      to: "談領獎之前,先檢查你是否有可用的位子!",
    },
    {
      from: "35 #t4031597#. Nicely done, too bad someone took the prize first. Hurry up to get the last moments of the bonus stage!",
      to: "35 個#t4031597#。做得好,可惜有人先拿走了獎品。快把握獎勵關卡的最後時刻!",
    },
    {
      from: "To claim a prize here, get to me 35 #t4031597# from the mobs spawned from the boxes. Only the #rfirst player can claim the big prize#k, although others can still claim an EXP boost from this feat. Alternatively, one can choose to #bskip this bonus stage#k and go for the usual one by passing #bthrough the portals#k.",
      to: "要在這裡領獎,幫我取來 35 個從箱子裡冒出的怪物身上掉落的#t4031597#。只有#r第一名玩家能領取大獎#k,不過其他人仍可憑此功績領取經驗加成。又或者,你可以選擇#b跳過這個獎勵關卡#k,#b穿過傳送門#k去挑戰一般關卡。",
    },
    {
      from: "Hurry up to get the last moments of the bonus stage!",
      to: "快把握獎勵關卡的最後時刻!",
    },
  ],
};
