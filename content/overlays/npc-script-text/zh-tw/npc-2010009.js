/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2010009 — 公會聯盟 雷納里歐(天空之城).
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
  target: { source: "original", kind: "npc", id: 2010009 },
  strings: [
    {
      from: "Hello there! I'm #bLenario#k. Just guild masters can attempt to form guild unions.",
      to: "你好!我是#b雷納里歐#k。只有會長才能嘗試組成公會聯盟。",
    },
    {
      from: "Hello there! I'm #bLenario#k.\r\n#b#L0#Can you please tell me what Guild Union is all about?#l\r\n#L1#How do I make a Guild Union?#l\r\n#L2#I want to make a Guild Union.#l\r\n#L3#I want to add more guilds for the Guild Union.#l\r\n#L4#I want to break up the Guild Union.#l",
      to: "你好!我是#b雷納里歐#k。\r\n#b#L0#可以請你告訴我公會聯盟是怎麼回事嗎?#l\r\n#L1#我該怎麼組成公會聯盟?#l\r\n#L2#我想組成公會聯盟。#l\r\n#L3#我想為公會聯盟加入更多公會。#l\r\n#L4#我想解散公會聯盟。#l",
    },
    {
      from: "Guild Union is just as it says, a union of a number of guilds to form a super group. I am in charge of managing these Guild Unions.",
      to: "公會聯盟正如其名,是由數個公會結合成的超級團體。我負責管理這些公會聯盟。",
    },
    {
      from: "To make a Guild Union, two and only #btwo Guild Masters need to be in a party#k and #bboth must be present on this room#k on the same channel. The leader of this party will be assigned as the Guild Union Master.\r\n\r\nInitially, #bonly two guilds#k can make part of the new Union, but over the time you can #rexpand#k the Union capacity by talking to me when the time comes and investing in an estipulated fee.",
      to: "要組成公會聯盟,必須恰好有#b兩位會長同在一個隊伍中#k,且#b兩人都在同一頻道的這個房間裡#k。這個隊伍的隊長將被指派為公會聯盟盟主。\r\n\r\n一開始,新聯盟#b只能有兩個公會#k,但隨著時間,你可以在時機成熟時來跟我談、並投入規定的費用,來#r擴充#k聯盟容量。",
    },
    {
      from: "If you want to form a guild union, please tell your party leader to talk to me. He/She will be assigned as the Leader of the Guild Union.",
      to: "如果你想組成公會聯盟,請叫你的隊長來跟我說話。他/她將被指派為公會聯盟的盟主。",
    },
    {
      from: "You can not create a Guild Union while your guild is already registered in another.",
      to: "你的公會已在其他聯盟登記,無法再建立公會聯盟。",
    },
    {
      from: "You can not expand a Guild Union if you don't own one.",
      to: "你若沒有自己的公會聯盟,就無法擴充它。",
    },
    {
      from: "Only the Guild Union Master can expand the number of guilds in the Union.",
      to: "只有公會聯盟盟主才能擴充聯盟中的公會數量。",
    },
    {
      from: "You can not disband a Guild Union if you don't own one.",
      to: "你若沒有自己的公會聯盟,就無法解散它。",
    },
    {
      from: "Are you sure you want to disband your Guild Union?",
      to: "你確定要解散你的公會聯盟嗎?",
    },
    {
      from: "Only the Guild Union Master may disband the Guild Union.",
      to: "只有公會聯盟盟主才能解散公會聯盟。",
    },
    {
      from: "You don't have enough mesos for this request.",
      to: "你的楓幣不夠應付這項請求。",
    },
    {
      from: "Your alliance already reached the maximum capacity for guilds.",
      to: "你的聯盟已達公會數量上限。",
    },
    {
      from: "Your alliance can now accept one more guild.",
      to: "你的聯盟現在可以再接納一個公會。",
    },
    {
      from: "You cannot disband a non-existant Guild Union.",
      to: "你無法解散不存在的公會聯盟。",
    },
    {
      from: "Your Guild Union has been disbanded.",
      to: "你的公會聯盟已解散。",
    },
    {
      from: "This name is unavailable, please choose another one.",
      to: "這個名稱無法使用,請另選一個。",
    },
    {
      from: "Please check if you and the other one guild leader in your party are both here on this room right now, and make sure both guilds are currently unregistered on unions. No other guild leaders should be present with you 2 on this process.",
      to: "請確認你和隊伍中另一位會長現在都在這個房間裡,並確保兩個公會目前都未登記於任何聯盟。這個過程中不應有其他會長和你們兩位同在。",
    },
    {
      from: "You have successfully formed a Guild Union.",
      to: "你已成功組成公會聯盟。",
    },
  ],
};
