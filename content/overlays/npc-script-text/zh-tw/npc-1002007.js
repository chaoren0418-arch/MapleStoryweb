/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1002007 — 一般計程車司機(維多利亞港).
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
  target: { source: "original", kind: "npc", id: 1002007 },
  strings: [
    {
      from: "I see that you have a coupon to go to Henesys. One moment, I'll bring you there right over!",
      to: "我看你有一張前往弓箭手村的優惠券。稍等一下,我這就帶你過去!",
    },
    {
      from: "Hello, I drive the Regular Cab. If you want to go from town to town safely and fast, then ride our cab. We'll glady take you to your destination with an affordable price.",
      to: "你好,我是一般計程車的司機。如果你想在城鎮之間安全又快速地移動,就搭我們的計程車吧。只要付一點合理的車資,我們就很樂意把你送到目的地。",
    },
    {
      from: "There's a lot to see in this town, too. Come back and find us when you need to go to a different town.",
      to: "這座城鎮也有很多值得一看的地方喔。等你需要前往別的城鎮時,再回來找我們吧。",
    },
    {
      from: "You don't have enough mesos. Sorry to say this, but without them, you won't be able to ride the cab.",
      to: "你的楓幣不夠。很抱歉,沒有足夠的楓幣,就沒辦法搭乘計程車。",
    },
  ],
};
