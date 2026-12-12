/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2042005 — 怪物嘉年華2 (休菲凱曼的辦公室).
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
  target: { source: "original", kind: "npc", id: 2042005 },
  strings: [
    {
      from: "You need to create a party before you can participate in Monster Carnival!",
      to: "參加怪物嘉年華前,你必須先組一支隊伍!",
    },
    {
      from: "If you want to start the battle, let the #bleader#k come and speak to me.",
      to: "如果你想開始對戰,讓#b隊長#k來找我談。",
    },
    {
      from: "There are some of the party members that is not on the map!",
      to: "有些隊員不在這張地圖上!",
    },
    {
      from: "All Monster Carnival fields are currently in use! Try again later.",
      to: "所有怪物嘉年華的場地目前都在使用中!請稍後再試。",
    },
    { from: "The room is currently full.", to: "房間目前已滿。" },
    {
      from: "You need at least 2 players to participate in the battle!",
      to: "你至少需要 2 名玩家才能參加對戰!",
    },
    {
      from: "You need at least 3 players to participate in the battle!",
      to: "你至少需要 3 名玩家才能參加對戰!",
    },
  ],
};
