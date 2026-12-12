/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2020005 — 道具商 (冰原雪域).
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
  target: { source: "original", kind: "npc", id: 2020005 },
  strings: [
    {
      from: "If you decide to help me out, then in return, I'll make the item available for sale.",
      to: "如果你決定幫我這個忙,作為回報,我就會把那件道具擺出來賣。",
    },
    {
      from: "I see. Understand that I have many different items here. Take a look around. I'm only selling these items to you, so I won't be ripping you off in any way shape or form.",
      to: "我明白了。要知道我這裡有許多不同的道具,四處看看吧。這些道具我只賣給你,所以絕不會用任何方式坑你。",
    },
    {
      from: "If you're not going to buy anything, then I've got nothing to sell neither.",
      to: "如果你什麼都不打算買,那我也沒什麼好賣的了。",
    },
    {
      from: "Thank you. If you ever find yourself needing items down the road, make sure to drop by here. I may have gotten old over the years, but I can still make magic items with ease.",
      to: "謝謝你。日後要是需要道具,一定要再來這裡坐坐。這些年我或許是老了,但要做出魔法道具我還是輕而易舉。",
    },
  ],
};
