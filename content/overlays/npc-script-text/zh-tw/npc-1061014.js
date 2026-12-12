/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1061014 — 神殿守護者 武永 Mu Young(遠征).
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
  target: { source: "original", kind: "npc", id: 1061014 },
  strings: [
    {
      from: "Your expedition is already in progress, for those who remain battling lets pray for those brave souls.",
      to: "你的遠征已在進行中,就為那些仍在奮戰的勇敢靈魂祈禱吧。",
    },
    {
      from: "Someone already taken the initiative to be the leader of the expedition. Try joining them!",
      to: "已經有人主動擔任遠征隊的隊長了。試著加入他們吧!",
    },
    {
      from: "Sorry, you've already reached the quota of attempts for this expedition! Try again another day...",
      to: "抱歉,你這場遠征的挑戰次數已經用完了!改天再來吧……",
    },
    {
      from: "An unexpected error has occurred when starting the expedition, please try again later.",
      to: "展開遠征時發生了意料之外的錯誤,請稍後再試。",
    },
    {
      from: "Hi there. I am #b#nMu Young#n#k, the temple Keeper. This temple is currently under siege by the Balrog troops. We currently do not know who gave the orders. For a few weeks now, the #e#b Order of the Altair#n#k has been sending mercenaries, but they were eliminated every time. So, traveler, would you like to try your luck at defeating this unspeakable horror?\r\n  #L1#What is the #eOrder of the Altair?",
      to: "你好,我是#b#n武永#n#k,這座神殿的守護者。這座神殿目前正遭受巴洛古軍團圍攻,我們至今仍不清楚是誰下的命令。這幾週以來,#e#b阿爾泰爾騎士團#n#k不斷派遣傭兵前來,卻每次都被消滅。所以,旅行者啊,你願意試試身手,去打倒這無可名狀的恐怖嗎?\r\n  #L1#什麼是#e阿爾泰爾騎士團?",
    },
    { from: "The expedition could not be loaded.", to: "無法載入這場遠征。" },
    {
      from: "You are the only member of the expedition.",
      to: "你是這場遠征唯一的成員。",
    },
    {
      from: "The expedition has now ended. Sometimes the best strategy is to run away.",
      to: "這場遠征現在結束了。有時候,最好的策略就是逃跑。",
    },
    {
      from: "The event could not be initialized, please report this on the forum.",
      to: "活動無法初始化,請到論壇回報此事。",
    },
    {
      from: "The Order of the Altair is a group of elite mercenaries that oversee the world's economy and battle operations. It was founded 40 years ago right after Black Mage was defeated in hopes of forseeing the next possible attack.",
      to: "阿爾泰爾騎士團是一群精英傭兵,掌管著世界的經濟與作戰行動。它成立於40年前、黑魔法師被擊敗之後不久,希望能預見下一次可能的攻擊。",
    },
  ],
};
