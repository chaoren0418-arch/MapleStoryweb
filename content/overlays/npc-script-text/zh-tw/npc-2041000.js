/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2041000 — 天空之城列車售票員.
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
  target: { source: "original", kind: "npc", id: 2041000 },
  strings: [
    { from: "Do you want to go to Orbis?", to: "你想去天空之城嗎?" },
    {
      from: "The train to Orbis is already travelling, please be patient for the next one.",
      to: "前往天空之城的列車已經在行駛中了,請耐心等候下一班。",
    },
    {
      from: "Make sure you got a Orbis ticket to travel in this train. Check your inventory.",
      to: "搭乘這班列車請確定你有天空之城的車票。檢查一下你的道具欄。",
    },
    {
      from: "Okay, talk to me if you change your mind!",
      to: "好的,要是你改變心意就來找我!",
    },
    {
      from: "The train to Orbis is ready to take off, please be patient for the next one.",
      to: "前往天空之城的列車準備出發了,請耐心等候下一班。",
    },
  ],
};
