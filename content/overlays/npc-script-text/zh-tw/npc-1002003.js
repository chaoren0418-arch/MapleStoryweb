/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1002003 — 好友名單擴充 NPC(維多利亞港).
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
  target: { source: "original", kind: "npc", id: 1002003 },
  strings: [
    {
      from: "I see... you don't have as many friends as I thought you would. Hahaha, just kidding! Anyway if you feel like changing your mind, please feel free to come back and we'll talk business. If you make a lot of friends, then you know ... hehe ...",
      to: "原來如此……你的朋友沒有我想的那麼多啊。哈哈哈,開玩笑的啦!總之,如果你改變心意,歡迎回來,我們再談生意。等你交了很多朋友,你就知道了……嘿嘿……",
    },
    {
      from: "I see... I don't think you don't have as many friends as I thought you would. If not, you just don't have 240,000 mesos with you right this minute? Anyway, if you ever change your mind, come back and we'll talk business. That is, of course, once you have get some financial relief. .. hehe ...",
      to: "原來如此……我想你的朋友沒有我想的那麼多。要不然,就是你現在身上沒有240,000楓幣?總之,如果你改變心意,再回來,我們再談生意。當然,得等你手頭寬裕一點……嘿嘿……",
    },
    {
      from: "I hope I can make as much as yesterday... well, hello! Don't you want to extend your buddy list? You look like someone who'd have a whole lot of friends... well, what do you think? With some money I can make it happen for you. Remember, though, it only applies to one character at a time, so it won't affect any of your other characters on your account. Do you want to extend your buddy list?",
      to: "希望今天能賺得跟昨天一樣多……噢,你好!你不想擴充你的好友名單嗎?你看起來就是那種會有一大堆朋友的人……怎麼樣?只要付點錢,我就能幫你辦到。不過記住,一次只對一個角色有效,不會影響你帳號下的其他角色。你想擴充好友名單嗎?",
    },
    {
      from: "Alright, good call! It's not that expensive actually. #b240,000 mesos and I'll add 5 more slots to your buddy list#k. And no, I won't be selling them individually. Once you buy it, it's going to be permanently on your buddy list. So if you're one of those that needs more space there, then you might as well do it. What do you think? Will you spend 240,000 mesos for it?",
      to: "好,明智的決定!其實沒那麼貴。#b付240,000楓幣,我就替你的好友名單多加5格#k。而且不,我不零賣。一旦你買了,它就會永久留在你的好友名單上。所以如果你是那種需要更多空間的人,不妨買一買。怎麼樣?要花240,000楓幣買嗎?",
    },
    {
      from: "Hey... are you sure you have #b240,000 mesos#k? If so, then check and see if you have extended your buddy list to the max. Even if you pay up, the most you can have on your buddy list is #b50#k.",
      to: "喂……你確定你有#b240,000楓幣#k嗎?如果有,那就確認一下你的好友名單是否已經擴充到上限。就算你付了錢,好友名單最多也只能有#b50#k格。",
    },
    {
      from: "Alright! Your buddy list will have 5 extra slots by now. Check and see for it yourself. And if you still need more room on your buddy list, you know who to find. Of course, it isn't going to be for free ... well, so long ...",
      to: "好!你的好友名單現在多了5格。自己確認看看吧。如果你還需要更多空間,你知道該找誰。當然,這可不是免費的……那麼,再見啦……",
    },
  ],
};
