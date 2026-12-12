/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201113 — 緋紅森林要塞PQ NPC.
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
  target: { source: "original", kind: "npc", id: 9201113 },
  strings: [
    {
      from: "You do not meet the criteria to take attempt Crimsonwood Keep Party Quest!",
      to: "你不符合挑戰緋紅森林要塞組隊任務的條件!",
    },
    {
      from: "Your expedition is already in progress, for those who remain battling lets pray for those brave souls.",
      to: "你的遠征已經在進行中了,為那些仍在奮戰的人,讓我們為那些勇敢的靈魂祈禱吧。",
    },
    {
      from: "Another expedition has taken the initiative to complete the Crimsonwood Keep Party Quest, lets pray for those brave souls.",
      to: "另一支遠征隊已經主動去完成緋紅森林要塞組隊任務了,讓我們為那些勇敢的靈魂祈禱吧。",
    },
    {
      from: "Someone already taken the initiative to be the leader of the expedition. Try joining them!",
      to: "已經有人主動擔任這次遠征的隊長了。試著加入他們吧!",
    },
    {
      from: "The #rCrimsonwood Keep Party Quest Expedition#k has been created.\r\n\r\nTalk to me again to view the current team, or start the fight!",
      to: "#r緋紅森林要塞組隊任務遠征隊#k已經建立。\r\n\r\n再跟我談一次以查看目前的隊伍,或開始戰鬥!",
    },
    {
      from: "Sorry, you've already reached the quota of attempts for this expedition! Try again another day...",
      to: "抱歉,你這次遠征的挑戰次數已經用完了!改天再試吧……",
    },
    {
      from: "An unexpected error has occurred when starting the expedition, please try again later.",
      to: "開始遠征時發生了意外的錯誤,請稍後再試。",
    },
    {
      from: "Sure, not everyone's up to attempting Crimsonwood Keep Party Quest.",
      to: "當然,不是每個人都適合挑戰緋紅森林要塞組隊任務。",
    },
    { from: "The expedition could not be loaded.", to: "無法載入遠征。" },
    {
      from: "You are the only member of the expedition.",
      to: "你是這次遠征唯一的成員。",
    },
    {
      from: "The expedition will begin and you will now be escorted to the #bEntrance to CWKPQ Altar#k.",
      to: "遠征即將開始,你現在將被護送到#b通往緋紅森林要塞祭壇的入口#k。",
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
