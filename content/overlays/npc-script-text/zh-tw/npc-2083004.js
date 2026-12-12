/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2083004 — 黑龍王遠征 NPC.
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
  target: { source: "original", kind: "npc", id: 2083004 },
  strings: [
    {
      from: "Your expedition is already in progress, for those who remain battling lets pray for those brave souls.",
      to: "你的遠征已經在進行中了,為那些仍在奮戰的人,讓我們為那些勇敢的靈魂祈禱吧。",
    },
    {
      from: "Someone already taken the initiative to be the leader of the expedition. Try joining them!",
      to: "已經有人主動擔任這次遠征的隊長了。試著加入他們吧!",
    },
    {
      from: "Sorry, you've already reached the quota of attempts for this expedition! Try again another day...",
      to: "抱歉,你這次遠征的挑戰次數已經用完了!改天再試吧……",
    },
    {
      from: "An unexpected error has occurred when starting the expedition, please try again later.",
      to: "開始遠征時發生了意外的錯誤,請稍後再試。",
    },
    { from: "The expedition could not be loaded.", to: "無法載入遠征。" },
    {
      from: "You are the only member of the expedition.",
      to: "你是這次遠征唯一的成員。",
    },
    {
      from: "Good luck! All of Leafre is counting on you.",
      to: "祝你好運!整個神木村都指望著你了。",
    },
    {
      from: "The expedition has now ended. Sometimes the best strategy is to run away.",
      to: "遠征現在已經結束。有時候,最好的策略就是逃跑。",
    },
    {
      from: "The event could not be initialized, please report this on the forum.",
      to: "無法初始化這個活動,請到論壇回報此事。",
    },
  ],
};
