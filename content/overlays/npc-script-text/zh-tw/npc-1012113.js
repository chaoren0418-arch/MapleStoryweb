/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012113 — 湯米 (豬豬鎮PQ).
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
  target: { source: "original", kind: "npc", id: 1012113 },
  strings: [
    {
      from: "Hello, there! I'm Tommy. There's a Pig Town nearby where we're standing. The pigs there are rowdy and uncontrollable to the point where they have stolen numerous weapons from travelers. They were kicked out from their towns, and are currently hiding out at the Pig Town.",
      to: "你好!我是湯米。我們站的地方附近有個豬豬鎮。那裡的豬又吵又難以管束,甚至還偷走了旅人無數的武器。牠們被趕出了自己的城鎮,現在躲在豬豬鎮裡。",
    },
    {
      from: "What do you think about making your way there with your party members and teach those rowdy pigs a lesson?",
      to: "你覺得帶著你的隊員殺進去,好好教訓那群吵鬧的豬一頓,如何?",
    },
    {
      from: "Interessed? Tell your party leader to talk to me to head there!",
      to: "有興趣嗎?叫你的隊長來找我,就能前往那裡!",
    },
    {
      from: "Would you like to exit the bonus now?",
      to: "你想現在離開獎勵關卡嗎?",
    },
    {
      from: "You will now be warped out, thank you for helping us!",
      to: "現在要把你傳送出去了,謝謝你幫助我們!",
    },
  ],
};
