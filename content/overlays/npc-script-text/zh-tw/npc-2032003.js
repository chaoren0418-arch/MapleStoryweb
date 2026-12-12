/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2032003 — 火焰的吐息 NPC.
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
  target: { source: "original", kind: "npc", id: 2032003 },
  strings: [
    {
      from: "Congratulations on getting this far! Well, I suppose I'd better give you the #bBreath of Fire#k. You've certainly earned it!",
      to: "恭喜你走到這一步!好吧,我想我最好把#b火焰的吐息#k給你。這是你應得的!",
    },
    {
      from: "Try freeing a slot to receive the #b#t4031062##k.",
      to: "請空出一個位子來領取#b#t4031062##k。",
    },
    {
      from: "Well, time for you to head off.",
      to: "好了,該是你出發的時候了。",
    },
  ],
};
