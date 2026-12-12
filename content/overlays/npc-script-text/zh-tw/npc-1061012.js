/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1061012 — 巴洛古Jr. 組隊任務入口.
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
  target: { source: "original", kind: "npc", id: 1061012 },
  strings: [
    {
      from: "Please form a party and talk to me again.",
      to: "請先組成隊伍,再來跟我說話。",
    },
    {
      from: "Please make sure that your party is a size of 2.",
      to: "請確認你的隊伍人數為2人。",
    },
    {
      from: "One of your party member's job is not eligible for entering the other world.",
      to: "你有一位隊員的職業不符合進入異世界的資格。",
    },
    {
      from: "One of your party member's level is not eligible for entering the other world.",
      to: "你有一位隊員的等級不符合進入異世界的資格。",
    },
    {
      from: "You're not allowed to enter with unknown reason. Try again.",
      to: "由於不明原因,你無法進入。請再試一次。",
    },
    {
      from: "Someone else is already attempting to defeat the Jr.Balrog in another world.",
      to: "已經有其他人正在另一個世界嘗試打倒巴洛古Jr.了。",
    },
    {
      from: "A party in your name is already registered in this instance.",
      to: "以你為名的隊伍已經在這場任務中登記了。",
    },
    {
      from: "You cannot start this party quest yet, because either your party is not in the range size, some of your party members are not eligible to attempt it or they are not in this map. If you're having trouble finding party members, try Party Search.",
      to: "你現在還不能開始這場組隊任務,原因可能是:你的隊伍人數不符、部分隊員不符資格,或他們不在這張地圖上。如果你找不到隊員,可以試試組隊搜尋。",
    },
    {
      from: "You're not allowed to enter the other world with unknown reason.",
      to: "由於不明原因,你無法進入異世界。",
    },
  ],
};
