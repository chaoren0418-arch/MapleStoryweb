/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201012 — 禮拜堂婚禮助理.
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
  target: { source: "original", kind: "npc", id: 9201012 },
  strings: [
    {
      from: "Hi there, folks. Even thought of having a wedding held on Amoria? When the talk is about wedding, everyone firstly thinks about Amoria, there is no miss to it. Our chapel here is renowned around the Maple world for offering the best wedding services for maplers!",
      to: "嗨,各位。有沒有想過在阿摩利亞辦一場婚禮?說到婚禮,大家第一個想到的就是阿摩利亞,絕對錯不了。我們這裡的禮拜堂,以為楓之谷玩家提供最棒的婚禮服務而聞名整個楓之谷世界!",
    },
    {
      from: "Please have a free ETC slot available to get the #b#t4000313##k.",
      to: "請空出一個其他類道具欄位子來領取#b#t4000313##k。",
    },
    {
      from: "Please let your partner know they must have a free ETC slot available to get the #b#t4000313##k.",
      to: "請讓你的伴侶知道,他們必須空出一個其他類道具欄位子來領取#b#t4000313##k。",
    },
    {
      from: "Please purchase fashionable #rwedding clothes#k for the wedding, quickly! It's time to shine, baby~!",
      to: "請快去為婚禮購買時尚的#r婚禮服裝#k!該是閃耀登場的時候了,寶貝~!",
    },
    {
      from: "Your partner must know they must have fashionable #rwedding clothes#k for the wedding. It's time to shine, baby~!",
      to: "你的伴侶必須知道,他們得為婚禮備妥時尚的#r婚禮服裝#k。該是閃耀登場的時候了,寶貝~!",
    },
    {
      from: "Alright! The couple appeared here stylish as ever. Let's go folks, let's rock 'n' roll!!!",
      to: "好耶!這對新人一如既往地時髦登場。走吧各位,來搖滾一下吧!!!",
    },
    {
      from: "Aww, your partner is elsewhere... Both must be here for the wedding, else it's going to be sooooo lame.",
      to: "唉,你的伴侶在別處……婚禮兩人都必須到場,否則就太遜了。",
    },
    {
      from: "Aawww, I'm sorry but there are no reservations made for you at this channel for the time being.",
      to: "唉唷,很抱歉,目前這個頻道沒有你們的預約紀錄。",
    },
    {
      from: "An unexpected error happened when locating the wedding event. Please try again later.",
      to: "尋找婚禮活動時發生了意外的錯誤。請稍後再試。",
    },
    {
      from: "An unexpected error happened before the wedding preparations. Please try again later.",
      to: "婚禮準備開始前發生了意外的錯誤。請稍後再試。",
    },
    {
      from: "Aww, it seems your partner is elsewhere... Both must be here for the wedding, else it's going to be sooooo lame.",
      to: "唉,看來你的伴侶在別處……婚禮兩人都必須到場,否則就太遜了。",
    },
  ],
};
