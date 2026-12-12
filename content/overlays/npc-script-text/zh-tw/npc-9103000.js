/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9103000 — 折價券PQ NPC.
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
  target: { source: "original", kind: "npc", id: 9103000 },
  strings: [
    {
      from: "One or more instance team members is missing, please wait for them to reach here first.",
      to: "有一名以上的關卡隊員不見了,請先等他們抵達這裡。",
    },
    {
      from: "Your party cannot finish this PQ yet, as you have not reached the minimum of 30 #t4001106#'s in hand yet.",
      to: "你的隊伍還不能完成這個組隊任務,因為你手上還沒湊滿 30 個#t4001106#。",
    },
    {
      from: "Let your party leader talk to me to end this quest.",
      to: "讓你的隊長來跟我談,以結束這項任務。",
    },
  ],
};
