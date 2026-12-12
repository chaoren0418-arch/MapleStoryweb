/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040046 — 好友名單擴充 NPC.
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
  target: { source: "original", kind: "npc", id: 2040046 },
  strings: [
    {
      from: "I see... you don't have as many friends as I thought you would. Hahaha, just kidding! Anyway if you feel like changing your mind, please feel free to come back and we'll talk business. If you make a lot of friends, then you know ... hehe ...",
      to: "我懂了……你的朋友沒有我想的那麼多嘛。哈哈哈,開玩笑的啦!總之,要是你改變了心意,歡迎隨時回來,我們再談生意。要是你交了一大堆朋友,你懂的……嘿嘿……",
    },
    {
      from: "I see... I don't think you don't have as many friends as I thought you would. If not, you just don't have 240,000 mesos with you right this minute? Anyway, if you ever change your mind, come back and we'll talk business. That is, of course, once you have get some financial relief. .. hehe ...",
      to: "我懂了……我想你的朋友應該沒有我想的那麼少吧。不然,你是不是此刻身上剛好沒有 240,000 楓幣?總之,哪天你改變心意,再回來,我們談生意。當然啦,得等你手頭寬裕一點之後……嘿嘿……",
    },
    {
      from: "I hope I can make as much as yesterday... well, hello! Don't you want to extend your buddy list? You look like someone who'd have a whole lot of friends... well, what do you think? With some money I can make it happen for you. Remember, though, it only applies to one character at a time, so it won't affect any of your other characters on your account. Do you want to extend your buddy list?",
      to: "希望今天能跟昨天賺得一樣多……喔,你好!你不想擴充你的好友名單嗎?你看起來就像是會有一大票朋友的人……嗯,你覺得呢?花點錢我就能幫你實現。不過記住,這一次只適用於一個角色,所以不會影響你帳號裡的其他角色。你想擴充你的好友名單嗎?",
    },
    {
      from: "Alright, good call! It's not that expensive actually. #b240,000 mesos and I'll add 5 more slots to your buddy list#k. And no, I won't be selling them individually. Once you buy it, it's going to be permanently on your buddy list. So if you're one of those that needs more space there, then you might as well do it. What do you think? Will you spend 240,000 mesos for it?",
      to: "好,明智的決定!其實也沒那麼貴。#b240,000 楓幣,我就幫你的好友名單再加 5 個欄位#k。還有不行,我不會一個一個分開賣。一旦你買下,它就會永久留在你的好友名單上。所以如果你是那種需要更多空間的人,那就乾脆做了吧。你覺得如何?你願意花 240,000 楓幣買它嗎?",
    },
    {
      from: "Hey... are you sure you have #b240,000 mesos#k? If so, then check and see if you have extended your buddy list to the max. Even if you pay up, the most you can have on your buddy list is #b50#k.",
      to: "嘿……你確定你有#b240,000 楓幣#k嗎?如果有,那就檢查一下你的好友名單是不是已經擴充到上限了。就算你付了錢,好友名單最多也只能有#b50#k個。",
    },
    {
      from: "Alright! Your buddy list will have 5 extra slots by now. Check and see for it yourself. And if you still need more room on your buddy list, you know who to find. Of course, it isn't going to be for free ... well, so long ...",
      to: "好啦!你的好友名單現在應該多了 5 個欄位。自己檢查看看吧。要是你的好友名單還需要更多空間,你知道該找誰。當然,那不會是免費的……好了,再見啦……",
    },
  ],
};
