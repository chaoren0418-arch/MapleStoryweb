/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1040000 — 沉睡的嫌犯(史丹隊長任務).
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
  target: { source: "original", kind: "npc", id: 1040000 },
  strings: [
    {
      from: "Huh, are you looking for me? Chief Stan sent you here, right? But hey, I am not the suspect you seek. If I have some proof? Here, take this and return it to #b#p1012003##k.",
      to: "咦,你在找我嗎?是史丹隊長派你來的吧?不過嘿,我可不是你要找的嫌犯。要證據?來,拿著這個,交還給#b#p1012003##k。",
    },
    {
      from: "Hey, make a slot available before talking to me.",
      to: "喂,跟我說話前先空出一個位置。",
    },
    { from: "Zzzzzz...", to: "呼……呼……(睡著了)" },
  ],
};
