/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1072006 — 第二轉職測驗官(雅典娜).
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
  target: { source: "original", kind: "npc", id: 1072006 },
  strings: [
    {
      from: "You're a true hero! Take this and Athena will acknowledge you.",
      to: "你是個真正的英雄!拿著這個,雅典娜就會認可你。",
    },
    {
      from: "You will have to collect me #b30 #t4031013##k. Good luck. \r\n#b#L1#I would like to leave#l",
      to: "你得替我收集#b30個#t4031013##k。祝你好運。 \r\n#b#L1#我想離開#l",
    },
  ],
};
