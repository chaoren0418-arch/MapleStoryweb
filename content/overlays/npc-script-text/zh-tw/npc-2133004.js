/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2133004 — 石之祭壇引導 NPC.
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
  target: { source: "original", kind: "npc", id: 2133004 },
  strings: [
    {
      from: "Let your party leader show me the Purple Stone of Magic from here.\r\n\r\nOr maybe you want to #rleave this forest#k? Leaving now means to abandon your partners here, take that in mind.",
      to: "讓你的隊長在這裡把魔法紫石拿給我看。\r\n\r\n或者你是想#r離開這片森林#k?現在離開就等於把你的夥伴丟在這裡,請把這點考慮進去。",
    },
    {
      from: "Great, you have the Purple Stone of Magic. I shall show you guys #bthe path leading to the Stone Altar#k. Come this way.",
      to: "太好了,你有魔法紫石。我會為你們指出#b通往石之祭壇的道路#k。這邊走。",
    },
  ],
};
