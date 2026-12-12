/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9220004 — 突襲任務 NPC (幸福村).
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
  target: { source: "original", kind: "npc", id: 9220004 },
  strings: [
    {
      from: "Talk to me again when you want to.",
      to: "想要的時候再來找我聊聊吧。",
    },
    {
      from: "#b<Raid Quest: Happyville>#k\r\nA raid is nothing but many people joining up in an attempt to defeat extremely powerful creatures. Here is no different. Everyone can take part in defeating the spawned creature. What will you do?\r\n#b\r\n#L0#Spawn Kid Snowman.\r\n#L1#Spawn Lost Rudolph.\r\n#L2#Nothing, just chilling.#k",
      to: "#b<突襲任務:幸福村>#k\r\n所謂突襲,就是許多人聯合起來,嘗試擊倒極為強大的生物。這裡也不例外。每個人都能參與擊倒出現的生物。你要怎麼做呢?\r\n#b\r\n#L0#召喚小雪人。\r\n#L1#召喚迷途的魯道夫。\r\n#L2#不用了,只是來晃晃。#k",
    },
    {
      from: "Eliminate all mobs in the area to call Kid Snowman.",
      to: "消滅該區域的所有怪物以召喚小雪人。",
    },
    {
      from: "The place is too crowded right now. Eliminate some mobs before trying again.",
      to: "現在這裡太擁擠了。請先消滅一些怪物再試一次。",
    },
    { from: "Fine then.", to: "那就這樣吧。" },
  ],
};
