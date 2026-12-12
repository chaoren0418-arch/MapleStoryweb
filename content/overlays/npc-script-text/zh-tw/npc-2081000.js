/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2081000 — 魔法種子商人.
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
  target: { source: "original", kind: "npc", id: 2081000 },
  strings: [
    {
      from: "...Can I help you?\r\n#L0##bBuy the Magic Seed#k#l\r\n#L1##bDo something for Leafre#k#l",
      to: "……需要我幫忙嗎?\r\n#L0##b購買魔法種子#k#l\r\n#L1##b為神木村做點事#k#l",
    },
    {
      from: "Please think carefully. Once you have made your decision, let me know.",
      to: "請仔細考慮。等你做好決定,再告訴我。",
    },
    {
      from: "You don't seem to be from out town. How can I help you?#L0##bI would like some #t4031346#.#k#l",
      to: "你似乎不是我們鎮上的人。有什麼我能幫忙的?#L0##b我想要一些#t4031346#。#k#l",
    },
    { from: "Under development...", to: "開發中……" },
    { from: "I can't sell you 0.", to: "我沒辦法賣你 0 個。" },
    {
      from: "Please check and see if you have enough mesos to make the purchase. Also, I suggest you check the etc. inventory and see if you have enough space available to make the purchase.",
      to: "請確認你有足夠的楓幣來購買。另外,我建議你檢查一下其他類道具欄,看看有沒有足夠的空間可以購買。",
    },
    { from: "See you again~", to: "再見啦~" },
  ],
};
