/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2071012 — 害羞 NPC (野豬的領土).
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
  target: { source: "original", kind: "npc", id: 2071012 },
  strings: [
    {
      from: "Umm... Hey... Would you help me find a #bsoft and shiny silver fur#k that I lost on the woods? I need it, I need it, I need it sooooo much!",
      to: "嗯……嘿……你能幫我找一條我在森林裡弄丟的#b柔軟又閃亮的銀色毛皮#k嗎?我需要它,我需要它,我好~~需要它!",
    },
    {
      from: "Hey... Umm... Would you help me find a #bsoft and shiny silver fur#k that I lost on the woods? I need it, I need it, I need it sooooo much! ... Oh you found it!!! Will you give it to me?",
      to: "嘿……嗯……你能幫我找一條我在森林裡弄丟的#b柔軟又閃亮的銀色毛皮#k嗎?我需要它,我需要它,我好~~需要它! ……喔你找到了!!!你願意給我嗎?",
    },
    {
      from: "Teehehee~ That's your reward for taking it from me, serves you well.",
      to: "嘻嘻嘻~這是你從我這兒拿走它的報酬,這樣對你才公道。",
    },
  ],
};
