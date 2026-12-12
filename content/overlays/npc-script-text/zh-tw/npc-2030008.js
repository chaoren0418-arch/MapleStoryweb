/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2030008 — 札昆組隊任務 NPC.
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
  target: { source: "original", kind: "npc", id: 2030008 },
  strings: [
    {
      from: "Beware, for the power of olde has not been forgotten... If you seek to defeat #rZakum#k someday, earn the #bChief's Residence Council#k approval foremost and then #bface the trials#k, only then you will become eligible to fight.",
      to: "當心,古老的力量尚未被遺忘……如果你有朝一日想擊敗#r札昆#k,首先要取得#b長老議會#k的認可,接著#b迎接試煉#k,唯有如此你才有資格一戰。",
    },
    {
      from: "Beware, for the power of olde has not been forgotten...",
      to: "當心,古老的力量尚未被遺忘……",
    },
    {
      from: "The Zakum PQ has encountered an error.",
      to: "札昆組隊任務發生了錯誤。",
    },
    {
      from: "You can participate in the party quest only if you are in a party.",
      to: "你必須在隊伍中才能參加這個組隊任務。",
    },
    {
      from: "Your party leader must talk to me to start this party quest.",
      to: "必須由你的隊長來找我,才能開始這個組隊任務。",
    },
    {
      from: "Another party has already entered the #rParty Quest#k in this channel. Please try another channel, or wait for the current party to finish.",
      to: "本頻道已有另一支隊伍進入#r組隊任務#k。請換一個頻道,或等目前的隊伍結束。",
    },
    {
      from: "You cannot start this party quest yet, because either your party is not in the range size, some of your party members are not eligible to attempt it or they are not in this map. If you're having trouble finding party members, try Party Search.",
      to: "你還不能開始這個組隊任務,原因可能是你的隊伍人數不符、部分隊員不符合挑戰資格,或他們不在這張地圖上。如果你找不到隊員,試試組隊搜尋吧。",
    },
    {
      from: "Would you like to attempt the #bBreath of Lava#k?  If you fail, there is a very real chance you will die.",
      to: "你想挑戰#b熔岩的吐息#k嗎?如果失敗,你很有可能會死。",
    },
    {
      from: "You've already got the #bBreath of Lava#k, you don't need to do this stage.",
      to: "你已經取得#b熔岩的吐息#k了,不需要再做這個關卡。",
    },
    {
      from: "Please complete the earlier trials first.",
      to: "請先完成先前的試煉。",
    },
    {
      from: "You have completed the trials, however there's still the need of #b30 #t4000082##k to forge 5 #t4001017#.",
      to: "你已完成試煉,不過還需要#b30 個#t4000082##k才能鍛造出 5 個#t4001017#。",
    },
    {
      from: "You #rhave completed the trials#k, from now on having my approval to challenge Zakum.",
      to: "你#r已完成試煉#k,從現在起已獲得我的認可,可以挑戰札昆。",
    },
    {
      from: "You lack some of the required items to forge the #b#t4001017##k.",
      to: "你還缺少鍛造#b#t4001017##k所需的部分道具。",
    },
  ],
};
