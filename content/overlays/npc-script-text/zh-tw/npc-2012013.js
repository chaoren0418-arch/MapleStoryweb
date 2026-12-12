/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2012013 — 前往玩具城的列車員.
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
  target: { source: "original", kind: "npc", id: 2012013 },
  strings: [
    { from: "Do you want to go to Ludibrium?", to: "你想前往玩具城嗎?" },
    {
      from: "The train to Ludibrium is already travelling, please be patient for the next one.",
      to: "前往玩具城的列車已經出發了,請耐心等候下一班。",
    },
    {
      from: "Make sure you got a Ludibrium ticket to travel in this train. Check your inventory.",
      to: "搭乘這班列車必須持有玩具城車票。請確認你的道具欄。",
    },
    {
      from: "Okay, talk to me if you change your mind!",
      to: "好,如果你改變心意,再來跟我說!",
    },
    {
      from: "The train to Ludibrium is ready to take off, please be patient for the next one.",
      to: "前往玩具城的列車即將發車,請耐心等候下一班。",
    },
  ],
};
