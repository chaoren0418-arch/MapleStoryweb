/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2083000 — 黑龍王之穴入口.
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
  target: { source: "original", kind: "npc", id: 2083000 },
  strings: [
    {
      from: "Do you want to access #b#m240050400##k right now?",
      to: "你想現在就進入#b#m240050400##k嗎?",
    },
    {
      from: "Those who don't have the #r#t4001086##k must prove their valor before challenging #bHorntail#k. Come here holding the #r3 certificates#k that proves you're worthy to || the task.",
      to: "沒有#r#t4001086##k的人,在挑戰#b黑龍王#k之前必須證明自己的勇氣。帶著證明你有資格接下此任務的#r3 張證書#k來這裡。",
    },
    {
      from: "Those who don't have the #r#t4001086##k must prove their valor before challenging #bHorntail#k.",
      to: "沒有#r#t4001086##k的人,在挑戰#b黑龍王#k之前必須證明自己的勇氣。",
    },
  ],
};
