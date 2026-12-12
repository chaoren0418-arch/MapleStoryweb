/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2012025 — 前往納希的燈神員.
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
  target: { source: "original", kind: "npc", id: 2012025 },
  strings: [
    {
      from: "This will not be a short flight, so you need to take care of some things, I suggest you do that first before getting on board. Do you still wish to board the genie?",
      to: "這趟飛行不會短,所以你得先處理好一些事情,建議你登機前先辦妥。你還是想登上燈神嗎?",
    },
    {
      from: "This genie is getting ready for takeoff. I'm sorry, but you'll have to get on the next ride. The ride schedule is available through the guide at the ticketing booth.",
      to: "這位燈神正準備起飛。很抱歉,你得搭下一班了。班次時刻表可以透過售票亭的嚮導查詢。",
    },
    {
      from: "Make sure you got an Ariant ticket to travel in this genie. Check your inventory.",
      to: "搭乘這位燈神必須持有納希機票。請確認你的道具欄。",
    },
    {
      from: "Okay, talk to me if you change your mind!",
      to: "好,如果你改變心意,再來跟我說!",
    },
  ],
};
