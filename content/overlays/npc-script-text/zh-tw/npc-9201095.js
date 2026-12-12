/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201095 — 製作商人 (約爾).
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
  target: { source: "original", kind: "npc", id: 9201095 },
  strings: [
    {
      from: "Step aside, novice, we're doing business here.",
      to: "讓開,菜鳥,我們在這兒做生意呢。",
    },
    {
      from: "Check your inventory for a free slot first.",
      to: "請先檢查你的道具欄有沒有空位。",
    },
    {
      from: "I am afraid you don't have enough to pay me, partner. Please check this out first, ok?",
      to: "夥伴,恐怕你付給我的不夠。請先確認一下這個,好嗎?",
    },
    {
      from: "Hey, I need those items to craft properly, you know?",
      to: "嘿,我需要那些道具才能好好製作,你知道的吧?",
    },
    {
      from: "All done. If you need anything else... Well, I'm not going anywhere.",
      to: "全部完成。如果還需要什麼……嗯,反正我哪兒也不去。",
    },
  ],
};
