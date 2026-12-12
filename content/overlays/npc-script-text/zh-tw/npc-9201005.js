/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201005 — 聖堂婚禮預約 NPC.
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
  target: { source: "original", kind: "npc", id: 9201005 },
  strings: [
    {
      from: "Your partner seems to be offline right now... Make sure to get both gathered here when the time comes!",
      to: "你的伴侶現在似乎不在線上……時候到了務必讓兩人都聚在這裡!",
    },
    {
      from: "Either you or your partner already has a marriage ring.",
      to: "你或你的伴侶已經有一枚結婚戒指了。",
    },
    {
      from: "Please let your partner come here as well to register the reservation.",
      to: "請讓你的伴侶也來這裡登記預約。",
    },
    {
      from: "Either you or your partner doesn't have a free ETC slot for the Wedding tickets! Please make some room before trying to register a reservation.",
      to: "你或你的伴侶沒有可放婚禮票券的其他類道具欄空位!登記預約前,請先空出一些空間。",
    },
    {
      from: "Eerhm... I'm sorry, something doesn't seem right according to the Amoria's Wedding Gift Registry reserve. Please check in the situation with #b#p9201014##k.",
      to: "呃……很抱歉,根據阿摩利亞婚禮禮品登記處的預約,似乎有些地方不太對勁。請找#b#p9201014##k確認一下狀況。",
    },
    {
      from: "Your wedding reservation must have been processed recently. Please try again later.",
      to: "你的婚禮預約想必是最近才處理的。請稍後再試。",
    },
    {
      from: "Wedding reservation encountered an error, try again later.",
      to: "婚禮預約發生錯誤,請稍後再試。",
    },
    { from: "You do not have an engagement ring.", to: "你沒有訂婚戒指。" },
    {
      from: "Enjoy the wedding. Don't drop your Gold Maple Leaf or you won't be able to finish the whole wedding.",
      to: "好好享受婚禮。別弄丟你的黃金楓葉,否則你將無法完成整場婚禮。",
    },
    {
      from: "Please wait a moment while the couple get ready to enter the Cathedral.",
      to: "請稍候片刻,新人正準備進入聖堂。",
    },
    {
      from: "Sorry, but you have not been invited for this wedding.",
      to: "抱歉,你沒有受邀參加這場婚禮。",
    },
    {
      from: "There is no wedding booked right now.",
      to: "目前沒有預約中的婚禮。",
    },
    {
      from: "Please have a free ETC slot available to get more invitations.",
      to: "請空出一個其他類道具欄位子來領取更多邀請函。",
    },
    {
      from: "You're not currently booked on the Cathedral to make additional invitations.",
      to: "你目前沒有在聖堂登記,無法製作額外的邀請函。",
    },
    {
      from: "The marriage event could not be found.",
      to: "找不到這場婚禮活動。",
    },
    {
      from: "The #bbride and groom#k are already on their way to the altar. Would you like to join them now?",
      to: "#b新郎和新娘#k已經在前往聖壇的路上了。你想現在加入他們嗎?",
    },
  ],
};
