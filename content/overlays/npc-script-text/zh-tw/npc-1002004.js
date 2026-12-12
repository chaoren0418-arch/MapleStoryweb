/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1002004 — VIP 計程車(維多利亞港→螞蟻洞).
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
  target: { source: "original", kind: "npc", id: 1002004 },
  strings: [
    {
      from: "Hi there! This cab is for VIP customers only. Instead of just taking you to different towns like the regular cabs, we offer a much better service worthy of VIP class. It's a bit pricey, but... for only 10,000 mesos, we'll take you safely to the \r\n#bAnt Tunnel#k.",
      to: "嗨!這輛計程車只服務VIP客人。我們不像一般計程車只是載你去不同的城鎮,而是提供配得上VIP等級的更優質服務。價格是貴了點,但……只要10,000楓幣,我們就安全地載你到\r\n#b螞蟻洞#k。",
    },
    {
      from: "This town also has a lot to offer. Find us if and when you feel the need to go to the Ant Tunnel Park.",
      to: "這座城鎮也有很多值得一看的地方。等你需要前往螞蟻洞公園時,再來找我們吧。",
    },
    {
      from: "It looks like you don't have enough mesos. Sorry but you won't be able to use this without it.",
      to: "看來你的楓幣不夠。很抱歉,沒有足夠的楓幣就沒辦法搭乘。",
    },
  ],
};
