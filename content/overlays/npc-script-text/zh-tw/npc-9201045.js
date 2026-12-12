/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201045 — 阿摩利亞挑戰頭目關 NPC.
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
  target: { source: "original", kind: "npc", id: 9201045 },
  strings: [
    {
      from: "The portal is already open, advance for the trials that awaits you there.",
      to: "傳送門已經開了,前進去迎接在那裡等著你的試煉吧。",
    },
    {
      from: "Wait for the leader's command to start the bonus phase.",
      to: "等隊長下令再開始獎勵階段。",
    },
    {
      from: "Well done! Let me open the gate for you now.",
      to: "做得好!我現在就為你開門。",
    },
    {
      from: "Hey, didn't you pay heed? I demand #r50 #t4031597##k for the success of this trial.",
      to: "喂,你沒聽清楚嗎?這項試煉要成功,我要#r50 個#t4031597##k。",
    },
    {
      from: "Okay, your team is already gathered. Talk to me when you guys feel ready to fight the #rGeist Balrog#k.",
      to: "好,你的隊伍已經集合了。等你們覺得準備好對付#r蓋斯特巴洛古#k時,再來跟我談。",
    },
    {
      from: "You guys reached here by teleporting, eh? I can tell it. This is a shame, all gates needs to be open to fulfill this stage. If you still have the time, backtrack your steps and take down those gates.",
      to: "你們是靠傳送來到這裡的吧?我看得出來。真可惜,這一關所有的門都必須打開才能完成。如果你還有時間,循原路回去,把那些門一一攻下。",
    },
    {
      from: "Your team has not gathered nearby yet. Give them some time to reach here.",
      to: "你的隊伍還沒在附近集合。給他們一點時間抵達這裡。",
    },
    {
      from: "Please tell your #bParty-Leader#k to come talk to me.",
      to: "請叫你的#b隊長#k來找我談。",
    },
    {
      from: "Oy stand back... You are already dead.",
      to: "喂,退後……你已經死了。",
    },
    {
      from: "Congratulations! Your party defeated the Geist Balrog, thus #bcompleting the Amorian Challenge#k! Talk to me again to start the bonus stage.",
      to: "恭喜!你的隊伍打敗了蓋斯特巴洛古,就此#b完成了阿摩利亞挑戰#k!再跟我談一次以開始獎勵關卡。",
    },
    {
      from: "How is it? Are you going to retrieve me the #b#t4031594##k? That's your last trial, hold on!",
      to: "怎麼樣?你要幫我取回#b#t4031594##k嗎?那是你最後的試煉,撐住!",
    },
  ],
};
