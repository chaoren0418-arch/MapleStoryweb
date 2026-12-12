/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2103000 — 綠洲之水任務 NPC.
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
  target: { source: "original", kind: "npc", id: 2103000 },
  strings: [
    {
      from: "#b(You drink the water from the oasis and feel refreshed.)",
      to: "#b(你喝下綠洲的水,感到神清氣爽。)",
    },
    {
      from: "You found a lock of hair (probably Tigun's) floating by the water and catched it. Remembering how #bJano#k made it last time, you crafted a new #t2210005#",
      to: "你發現水邊漂著一撮頭髮(大概是提根的),便把它撈了起來。想起#b賈諾#k上次的做法,你製作出一個新的#t2210005#",
    },
    {
      from: "You don't have a USE slot available.",
      to: "你沒有可用的消耗道具欄空位。",
    },
    {
      from: "You managed to find a strange flask floating on the river. It seems like a transformation bottle mimicking one of the guards of the castle, maybe with it you will be able to roam inside freely.",
      to: "你在河面上找到一個奇怪的瓶子。它似乎是一瓶能變身成城堡守衛之一的變身藥水,也許有了它,你就能在裡頭自由走動。",
    },
    {
      from: "You found a strange flask floating on the river. But you decided to ignore it since you don't have a USE slot available.",
      to: "你在河面上發現一個奇怪的瓶子。但因為你沒有可用的消耗道具欄空位,只好決定不去管它。",
    },
  ],
};
