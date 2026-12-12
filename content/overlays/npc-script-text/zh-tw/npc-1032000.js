/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1032000 — 一般計程車司機(魔法森林).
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
  target: { source: "original", kind: "npc", id: 1032000 },
  strings: [
    {
      from: "Hello, I drive the Regular Cab. If you want to go from town to town safely and fast, then ride our cab. We'll glady take you to your destination with an affordable price.",
      to: "你好,我是一般計程車的司機。如果你想在城鎮之間安全又快速地移動,就搭我們的計程車吧。只要付一點合理的車資,我們就很樂意把你送到目的地。",
    },
    {
      from: "There's a lot to see in this town, too. Come back and find us when you need to go to a different town.",
      to: "這座城鎮也有很多值得一看的地方喔。等你需要前往別的城鎮時,再回來找我們吧。",
    },
    {
      from: "Hmm, I see you have been recommended by Neinheart to come to Victoria Island to improve your knightly skills. Well, just this time the ride will be free of charges. Will you take the ride?",
      to: "嗯,我看你是受奈哈特的推薦,來到維多利亞島磨練騎士本領的吧。好,這次就免費載你一趟。要搭車嗎?",
    },
    {
      from: "You don't have enough mesos. Sorry to say this, but without them, you won't be able to ride the cab.",
      to: "你的楓幣不夠。很抱歉,沒有足夠的楓幣,就沒辦法搭乘計程車。",
    },
  ],
};
