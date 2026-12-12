/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9040000 — 公會任務管理員.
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
  target: { source: "original", kind: "npc", id: 9040000 },
  strings: [
    {
      from: "The Guild Quest has encountered an error.",
      to: "公會任務發生了錯誤。",
    },
    {
      from: "Your guild master/jr.master must talk to me to register the guild for the guild quest.",
      to: "必須由你的會長或副會長來跟我說話,才能替公會報名公會任務。",
    },
    {
      from: "The queue on this channel is already full. Please be patient and try again after a while, or try on another channel.",
      to: "這個頻道的隊列已經額滿了。請耐心稍候再試,或換一個頻道。",
    },
    {
      from: "Your guild is not currently on strategy time on this channel. Check again if your guild is currently planning a Guild Quest or, if so, the channel they are allotted on.",
      to: "你的公會目前不在這個頻道的策略時間內。再確認一下你的公會是否正在規劃公會任務,若是,他們被分配到的是哪個頻道。",
    },
    {
      from: "You can't participate in the guild quest if you don't pertain on a guild yourself!",
      to: "你自己不隸屬於任何公會,就無法參加公會任務!",
    },
    {
      from: "Your guild has been registered successfully. A message will pop on your chat keeping your guild aware about the registration status.\r\n\r\nNow, #rimportant#k: as the leader of this instance, #ryou must already be present on this channel#k the right moment your guild is called for the strategy time. #bThe missubmission of this action will void#k your guild registration as a whole, and the next guild will be called immediately. Must be noted also that if you, leader of this instance, become absent from the end of the strategy time to any point on the duration of the instance, it will render the mission interrupted, and your guild will be moved out instantly, moving again the queue.",
      to: "你的公會已成功報名。聊天視窗會跳出訊息,讓你的公會隨時掌握報名狀態。\r\n\r\n現在,#r重要提醒#k:身為這場任務的領隊,當公會被叫到策略時間的那一刻,#r你必須已經在這個頻道上#k。#b若未能完成這個動作,將使#k你整個公會的報名作廢,並立刻換下一個公會。還要注意,身為領隊的你,若從策略時間結束後到任務進行中的任何時刻離開,都會導致任務中斷,你的公會將被立刻移出,隊列也會再次遞補。",
    },
    {
      from: "Your guild is already queued on a channel. Please wait for your guild's turn.",
      to: "你的公會已經在某個頻道排隊了。請等候你公會的輪次。",
    },
  ],
};
