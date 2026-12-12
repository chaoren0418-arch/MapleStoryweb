/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040014 — 遊戲組製作師.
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
  target: { source: "original", kind: "npc", id: 2040014 },
  strings: [
    {
      from: "See, I need to specify my wages to support my career, that cannot be bypassed. I will gladly help you once you've got the money.",
      to: "你瞧,我得訂出工錢來維持我的生計,這點無法通融。等你湊足了錢,我很樂意幫你。",
    },
    {
      from: "You are lacking some items for the set you want to make. Please provide them so that we can assemble the game set.",
      to: "你想做的那套組合還缺一些道具。請把它們交給我,我們才能組出這套遊戲組。",
    },
    {
      from: "There is your game set. Have fun!",
      to: "這是你的遊戲組。玩得開心!",
    },
    {
      from: "I can't make a set for you if there's no room in your ETC inventory for it. Please free a space first and then talk to me.",
      to: "如果你的其他類道具欄沒有空位,我就沒辦法幫你做這套組合。請先空出一個位子再來找我。",
    },
  ],
};
