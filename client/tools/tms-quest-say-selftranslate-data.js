/**
 * 繁體中文 self-translation source for quest *dialogue* (Say) pages whose quest has NO
 * Taiwan v113 Quest.wz:Say.img source (GMS-exclusive quests the verbatim generator
 * client/tools/tms-quest-say.js cannot localize). Per the 2026-12-12 policy, these
 * no-source pages are self-translated into 繁體中文 (台版 terminology, natural
 * localization) rather than left in English. Nothing here ever overrides a page the
 * Taiwan table already localizes — the generator consults this map only for a slot
 * v113 does not cover, so verbatim always wins.
 *
 * Keyed by the EXACT English page text from the compiled catalog (copied verbatim from
 * the generator's gap report, so the key cannot drift). Every reference/choice token in
 * the English — #h0# (character name), #L0#/#l (quiz choices), #v05090000# (item icon),
 * #t…#/#o…#/#p…# references, and the literal \n newline — is preserved verbatim in the
 * translation; the generator rejects any entry whose reference-token multiset differs
 * from its English source. Filled region by region (新手島 → 各城鎮 → 其餘).
 */
export const SELF_TRANSLATIONS = {
  // ── 楓葉島 Maple Island (area 20) ─────────────────────────────────────────
  // 1035 Todd's How-to-Hunt — skill guide reward page (v113 missing this one page).
  "This covers everything on skills. As a gift, I have just given you an item you can wear on your head, so use it wisely. Go to your item inventory and #bdouble-click on the item#k to equip it immediately. To #bmake sure you're equipped with it,#k press #bE#k. Happy traveling!":
    "技能的說明就到這裡。送你一個可以戴在頭上的道具當作禮物，好好運用吧。打開道具欄，#b在道具上點兩下#k就能立刻裝備。想#b確認是否已經裝備#k，按下#bE#k即可。祝你旅途愉快!",

  // 8000 New Life — item-collection quest on Maple Island.
  "Hey, do you want to try this quest I have for you?":
    "嘿，要不要挑戰看看我給你的這個任務呢?",
  "Okay, then! Collect these items for me: #b10 Mushroom Spores, 10 Snail Shells, and 10 Red Snail Shells#k. Good luck!":
    "好的!那就幫我蒐集這些道具吧:#b菇菇孢子10個、蝸牛殼10個、紅蝸牛殼10個#k。祝你好運!",
  "A lot of people have received my challenge, only to give up and leave the island all together. To become a great traveler requires more than just pure strength; it also requires ample amounts of patience and intensity. Now, good luck and I'll see you here!":
    "有很多人接受了我的挑戰，卻半途而廢，乾脆離開了這座島。想成為一名出色的冒險者，光有力量是不夠的，還需要充分的耐心與毅力。那麼，祝你好運，我在這裡等你回來!",
  "Remember, if you ever decide to leave this island, there's no turning back. You cannot come back here, plain and simple. Can you come see me first before heading over to Victoria Island?":
    "記住，一旦你決定離開這座島，就再也回不來了。道理很簡單，你無法再回到這裡。在前往維多利亞島之前，可以先來找我一趟嗎?",
  "Ahh~! It's you. Did you gather up the items I asked you to get?":
    "啊~!是你啊。我請你蒐集的道具都收集好了嗎?",
  "Good work there. You got me all the items I asked you to get. It must have been difficult for you to gather up those items. I'm very impressed, and I can tell you're destined to become a wonderful traveler even after leaving Maple Island. Here, take this; Hope you put this to good use!":
    "做得好。你把我要的道具全都收集齊了。要蒐集這些道具一定很不容易吧。我非常佩服，看得出來就算離開楓葉島，你也注定會成為一名出色的冒險者。來，收下這個，希望你好好運用!",
  "Hey, I don't think you have the right number of items I was looking for. You need to collect #b10 Mushroom Spores, 10 Snail Shells, and 10 Red Snail Shells#k for me!":
    "嘿，你蒐集的道具數量好像不太對喔。你得幫我蒐集#b菇菇孢子10個、蝸牛殼10個、紅蝸牛殼10個#k才行!",

  // 8020–8025 Yoona's Quiz on Shopping — Cash Shop tutorial quiz.
  "Hi, you must be a first-timer here~! Would you like to participate in a Shopping Quiz?":
    "嗨，你一定是第一次來這裡吧~!要不要參加購物測驗呢?",
  "First, before you start solving the questions, it'll be best for you to experience the Cash Shop firsthand. As long as you keep your composure and answer these questions with a steady hand, you'll be fine. The Beginner's Shopping Guide can be purchased at the Cash Shop for 1 meso, so go get your copy now! The Cash Shop can be found at the bottom right corner of the screen. ":
    "首先，在開始答題之前，最好能親自體驗一下商城。只要保持冷靜、沉著作答，就沒問題了。新手購物指南可以在商城用1楓幣購得，現在就去拿一本吧!商城就在畫面的右下角。 ",
  "That's fine. If you ever change your mind, let me know.":
    "沒關係。如果你改變心意了，再告訴我一聲。",
  "Wow, that was fast. I think you have mastered the ins and outs of shopping. I think you're more than qualified to take on the Shopping Quiz!":
    "哇，真快。看來你已經摸透購物的門道了。我想你絕對有資格來挑戰購物測驗!",
  "Are you ready to answer the questions?": "準備好答題了嗎?",
  "Oh no, you haven't found The Beginner's Guide to Shopping? It's on sale right now, so find it!":
    "糟糕，你還沒找到新手購物指南嗎?現在正在販售喔，快去找吧!",
  "Alright, we'll start right off with the 1st question. Are you ready?":
    "好，那我們馬上從第1題開始。準備好了嗎?",
  "Can you expand your item inventory at the Cash Shop?\\n\\n#L0##bYeah, of course#l\\n#L1#Um, no!#k#l ":
    "你可以在商城擴充道具欄嗎?\\n\\n#L0##b當然可以#l\\n#L1#嗯，不行!#k#l ",
  "That's correct! You may expand your item inventory through the Cash Shop; That's how you store so many items at once.":
    "答對了!你可以透過商城擴充道具欄，這樣就能一次存放大量道具。",
  "Here's the 2nd question. Get ready!": "接下來是第2題。準備好囉!",
  "Can you equip the hats and clothes purchased at the Cash Shop AND the items obtained in the game AT THE SAME TIME?\\n\\n#L0##bYeah! #l\\n#L1#No WAY! #k#l ":
    "在商城購買的帽子、衣服，和在遊戲中取得的道具，可以同時裝備嗎?\\n\\n#L0##b可以! #l\\n#L1#不可能! #k#l ",
  "Nicely done! You may equip both the game items and the cash items at the same time! This means you can enjoy the benefits of the game items while dressed up sharply in Cash Items!":
    "做得好!遊戲道具和商城道具可以同時裝備!也就是說，你可以一邊享受遊戲道具的效果，一邊用商城道具把自己打扮得有型!",
  "Alright, you're about halfway done now. Here's the 3rd Question!":
    "好，你大概完成一半了。這是第3題!",
  "How long do Gachapon tickets, which can be purchased at Cash Shop, last? \\n#L0##b10 days #l \\n#L1#20 days #l \\n#L2#30 days#k#l":
    "在商城購買的轉蛋券，有效期限是多久? \\n#L0##b10天 #l \\n#L1#20天 #l \\n#L2#30天#k#l",
  "Wooo, niiiice! That's correct. This item will definitely make your journey a whole lot easier to handle.":
    "喔喔，太棒了!答對了。這個道具一定會讓你的旅程輕鬆許多。",
  "Alright, you're more than halfway done now! Can you answer the 4th question?":
    "好，你已經完成一半以上了!能回答第4題嗎?",
  "Memo #v05090000# can be sold according to the number of uses, what is not the number of bundles sold in the cash shop?\\n\\n#L0##bOnce#l\\n#L1#11 times#l\\n#L2#35 times#k#l":
    "備忘錄 #v05090000# 可以依使用次數販售，下列哪一個不是商城販售的組數?\\n\\n#L0##b1次#l\\n#L1#11次#l\\n#L2#35次#k#l",
  "Excellent ! I'm impressed!": "太優秀了!我真是佩服!",
  "Last question! I know you'll answer this right!":
    "最後一題!我相信你一定能答對!",
  "There are many different types of weapons available here. Which of these weapons CANNOT be equipped with the Comfy Pillow #v01702019#?\\n\\n#L0##bOne-Handed Sword#l\\n#L1#One-Handed Axe#l\\n#L2#One-Handed Blunt Weapon#l\\n#L3#Dagger#k#l":
    "這裡有許多不同種類的武器。下列哪一種武器無法和舒適抱枕 #v01702019# 一起裝備?\\n\\n#L0##b單手劍#l\\n#L1#單手斧#l\\n#L2#單手鈍器#l\\n#L3#短刀#k#l",
  "Amazing! You answered this without any hesitation whatsoever! Based on the resounding success solving the quiz, you should have no trouble navigating your way around Cash Shop. Here's a reward for the job well done. Choose the one to your liking.":
    "太厲害了!你毫不猶豫就答出來了!從你漂亮地通過測驗來看，想必你在商城裡一定能來去自如。這是給你的獎勵，挑一個你喜歡的吧。",
};
