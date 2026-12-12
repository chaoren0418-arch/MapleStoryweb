/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1032008 — 前往奧爾比斯的船員.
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
  target: { source: "original", kind: "npc", id: 1032008 },
  strings: [
    { from: "Do you want to go to Orbis?", to: "你想前往奧爾比斯嗎?" },
    {
      from: "The boat to Orbis is already travelling, please be patient for the next one.",
      to: "前往奧爾比斯的船已經出航了,請耐心等候下一班。",
    },
    {
      from: "Make sure you got a Orbis ticket to travel in this boat. Check your inventory.",
      to: "搭乘這艘船必須持有奧爾比斯船票。請確認你的道具欄。",
    },
    {
      from: "Okay, talk to me if you change your mind!",
      to: "好,如果你改變心意,再來跟我說!",
    },
    {
      from: "The boat to Orbis is ready to take off, please be patient for the next one.",
      to: "前往奧爾比斯的船即將啟航,請耐心等候下一班。",
    },
  ],
};
