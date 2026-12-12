/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9000021 — 實力比賽招募員.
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
  target: { source: "original", kind: "npc", id: 9000021 },
  strings: [
    {
      from: "Hey, traveler! I am #p9000021#, and my job is to recruit travelers like you, who eagers for new challenges daily. Right now, my team is holding contests that thoroughly tests the mental and physical capabilities of adventurers like you.",
      to: "嘿,旅人!我是#p9000021#,我的工作是招募像你這樣每天都渴望新挑戰的旅人。現在,我的團隊正在舉辦徹底考驗冒險家身心能力的比賽。",
    },
    {
      from: "These contests involve #bsequential boss fights#k, with some resting spots between some sections. These will require some strategy time and enough supplies at hand, as they are not common fights.",
      to: "這些比賽包含#b連續的頭目戰#k,在某些階段之間會有休息點。由於這些都不是尋常的戰鬥,會需要一些策略思考和足夠的補給。",
    },
    {
      from: "If you feel you are powerful enough, you can join others like you at where we are hosting the contests of power. ... So, what is your decision? Will you come to where the contests are being held right now?",
      to: "如果你覺得自己夠強,可以和其他像你一樣的人一起,到我們舉辦實力比賽的地方。……那麼,你決定了嗎?要不要去比賽正在進行的地方?",
    },
    {
      from: "Very well. Remember, there you can assemble a team or take on the fightings on your own, it's up to you. Good luck!",
      to: "很好。記住,在那裡你可以組隊,也可以單獨上陣,全看你自己。祝你好運!",
    },
  ],
};
