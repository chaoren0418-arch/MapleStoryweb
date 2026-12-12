/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1104002 — 黑女巫 (黑翼軍團).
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
  target: { source: "original", kind: "npc", id: 1104002 },
  strings: [
    {
      from: "... Knight, you still #bseem unsure to face this fight#k, don't you? There's no grace in challenging someone when they are still not mentally ready for the battle. Talk your peace to that big clumsy bird of yours, maybe it'll put some guts on you.",
      to: "……騎士,你似乎#b還沒有做好面對這場戰鬥的覺悟#k,對吧?在別人心理尚未準備好迎戰時出手挑戰,毫無風度可言。去跟你那隻又大又笨的鳥說說心裡話,或許牠能給你壯壯膽。",
    },
    {
      from: "Hahahahaha! This place's Empress is already under my domain, that's surely a great advance on the #bBlack Wings#k' overthrow towards Maple World... And you, there? Still wants to face us? Or, better yet, since you seem strong enough to be quite a supplementary reinforcement at our service, #rwill you meet our expectations and fancy joining us#k since there's nothing more you can do?",
      to: "哈哈哈哈!這裡的女皇已經落入我的掌控,這對#b黑翼軍團#k顛覆楓之谷世界的計畫,無疑是一大進展……而你,在那裡?還想面對我們?或者,不如這樣,既然你看起來夠強,足以成為我們麾下相當不錯的增援,#r既然你別無他法,何不順從我們的期望,考慮加入我們#k?",
    },
    {
      from: "Heh, cowards have no place on the #rBlack Mage's#k army. Begone!",
      to: "哼,懦夫在#r黑魔法師#k的軍隊裡沒有容身之處。滾吧!",
    },
  ],
};
