/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2101014 — 戰鬥競技場管理 NPC.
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
  target: { source: "original", kind: "npc", id: 2101014 },
  strings: [
    {
      from: "You are already over #rlevel 30#k, therefore you can't participate in this instance anymore.",
      to: "你已經超過#r30 級#k了,所以你不能再參加這個關卡了。",
    },
    {
      from: "All the Battle Arena is currently occupied. I suggest you to come back later or change channels.",
      to: "所有戰鬥競技場目前都被佔用了。我建議你晚點再來或換頻道。",
    },
    {
      from: "Please enter a numeric limit value of allowed players in your instance.",
      to: "請輸入你關卡中允許的玩家數量上限(數字)。",
    },
    {
      from: "The numeric limit value should not be less than 2 players.",
      to: "數量上限不得少於 2 名玩家。",
    },
    {
      from: "Sorry, you've already reached the quota of attempts for this expedition! Try again another day...",
      to: "抱歉,你這次遠征的挑戰次數已經用完了!改天再試吧……",
    },
    {
      from: "An unexpected error has occurred when starting the expedition, please try again later.",
      to: "開始遠征時發生了意外的錯誤,請稍後再試。",
    },
    {
      from: "An unexpected error has occurred when locating the expedition, please try again later.",
      to: "尋找遠征時發生了意外的錯誤,請稍後再試。",
    },
    {
      from: "Sorry, you're already inside the lobby.",
      to: "抱歉,你已經在大廳裡了。",
    },
    { from: "Sorry, the lobby is full now", to: "抱歉,大廳現在滿了。" },
    {
      from: "Sorry, the leader do not allowed you to enter.",
      to: "抱歉,隊長不允許你進入。",
    },
    { from: "Error.", to: "錯誤。" },
  ],
};
