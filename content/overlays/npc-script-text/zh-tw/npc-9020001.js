/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9020001 — 活動關卡主持 NPC.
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
  target: { source: "original", kind: "npc", id: 9020001 },
  strings: [
    {
      from: "Please hurry on to the next stage, the portal opened!",
      to: "請趕往下一關,傳送門開了!",
    },
    {
      from: "Incredible! You cleared all the stages to get to this point. Here's a small prize for your job well done. Before you accept it, however, please make sure your use and etc. inventories have empty slots available.",
      to: "太不可思議了!你通過了所有關卡才走到這一步。這是給你出色表現的小獎品。不過在領取之前,請確認你的消耗和其他類道具欄有空位。",
    },
    {
      from: "Thanks for bringing me the coupons. Please hand the pass to your party leader to continue.",
      to: "謝謝你把折價券帶來給我。請把通行證交給你的隊長以繼續。",
    },
    {
      from: "That's the right answer! For that you have just received a #bpass#k. Please hand it to the leader of the party.",
      to: "答對了!為此你剛獲得了一張#b通行證#k。請把它交給隊長。",
    },
    {
      from: "Follow the instructions given by your party leader to proceed through this stage.",
      to: "依照你隊長給的指示,通過這一關。",
    },
    {
      from: "Here's the portal that leads you to the last, bonus stage. It's a stage that allows you to defeat regular monsters a little easier. You'll be given a set amount of time to hunt as much as possible, but you can always leave the stage in the middle of it through the NPC. Again, congratulations on clearing all the stages. Let your party talk to me to receive their prizes as they are allowed to pass to the bonus stage. Take care...",
      to: "這是通往最後獎勵關卡的傳送門。這一關讓你能稍微輕鬆地擊倒普通怪物。你會有一段固定的時間盡量狩獵,但你隨時都能透過 NPC 中途離開。再次恭喜你通過所有關卡。讓你的隊伍來找我領取獎品,他們就能進入獎勵關卡了。保重……",
    },
    {
      from: "Hello. Welcome to the 5th and final stage. Walk around the map and you'll be able to find some Boss monsters. Defeat all of them, gather up #bthe passes#k, and please get them to me. Once you earn your pass, the leader of your party will collect them, and then get them to me once the #bpasses#k are gathered up. The monsters may be familiar to you, but they may be much stronger than you think, so please be careful. Good luck!",
      to: "你好。歡迎來到第 5 關,也是最後一關。在地圖上四處走動,你會找到一些頭目怪物。打敗牠們全部,收集齊#b通行證#k,再交給我。拿到通行證後,隊長會收集它們,等#b通行證#k都湊齊後再交給我。這些怪物你或許眼熟,但牠們可能比你想的強得多,所以請小心。祝你好運!",
    },
    {
      from: "Welcome to the 5th and final stage.  Walk around the map and you will be able to find some Boss monsters.  Defeat them all, gather up the #bpasses#k, and #bgive them to your leader#k.  Once you are done, return to me to collect your reward.",
      to: "歡迎來到第 5 關,也是最後一關。在地圖上四處走動,你會找到一些頭目怪物。把牠們全部打敗,收集齊#b通行證#k,再#b交給你的隊長#k。完成後,回來找我領取獎勵。",
    },
    {
      from: "Please make room on your inventory first!",
      to: "請先在你的道具欄空出位子!",
    },
  ],
};
