/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2112000 — 反派 (法蘭克洛伊德).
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
  target: { source: "original", kind: "npc", id: 2112000 },
  strings: [
    {
      from: "Heh, it seems you guys have company. Have fun with them, as I politely request my leave.",
      to: "呵,看來你們有伴了。好好招呼他們吧,容我有禮地告退。",
    },
    {
      from: "Oh, hello there. I have been #bmonitoring your moves#k since you guys entered this perimeter. Quite the feat reaching here, I commend all of you. Now, now, look at the time, I've got an appointment right now, I'm afraid I will need to request my leave. But worry not, my #raccessors#k will deal with all of you. Now, if you permit me, I'm leaving now.",
      to: "喔,你好啊。從你們踏進這片範圍起,我就一直在#b監視你們的一舉一動#k。能走到這裡確實是了不起的本事,我佩服你們所有人。好了好了,看看時間,我現在有個約會,恐怕得請求告退了。不過別擔心,我的#r手下#k會來招呼你們所有人。那麼,如果你們允許,我這就走了。",
    },
    {
      from: "Ho~ Aren't you quite the sneaky one? Well, it matters not. I have been #bmonitoring your moves#k since you guys entered this perimeter. Quite the feat reaching here, I commend all of you. Now, now, look at the time, I've got an appointment right now, I'm afraid I will need to request my leave. But worry not, my #raccessors#k will deal with all of you. Now, if you permit me, I'm leaving now.",
      to: "喲~你還真是個鬼靈精呢?嗯,那也無所謂。從你們踏進這片範圍起,我就一直在#b監視你們的一舉一動#k。能走到這裡確實是了不起的本事,我佩服你們所有人。好了好了,看看時間,我現在有個約會,恐怕得請求告退了。不過別擔心,我的#r手下#k會來招呼你們所有人。那麼,如果你們允許,我這就走了。",
    },
    {
      from: "... Hah! What, wh-- How did you get here?! I though I had sealed all paths here! No matter, this situation will be resolved soon. Guys: DEPLOY the #rmaster weapon#k!! You! Yes, you. Don't you think this ends here, look back at your companions, they need some help! I'll be retreating for now.",
      to: "……哈!什麼,怎——你怎麼進得來?!我還以為我把這裡所有的路都封死了!無所謂,這個狀況很快就會解決。各位:啟動#r終極武器#k!!你!沒錯,就是你。別以為一切到此為止,回頭看看你的同伴,他們需要幫忙!我暫且先撤退了。",
    },
    {
      from: "Nooooo... I have been beated? But how? Everything I did was for the sake of the development of a greater alchemy! You can't jail me, I did what everybody standing in a place like mine would do! But no, they simply decided to damp up the progress of the science JUST BECAUSE it was deemed dangerous??? Oh, come on!",
      to: "不~~~我竟然被打敗了?怎麼可能?我所做的一切,都是為了發展更偉大的鍊金術啊!你們不能把我關起來,我只是做了任何站在我這個位置的人都會做的事!但不,他們就只是因為科學被認定危險,就要扼殺它的進步???喔,拜託!",
    },
    {
      from: "Behold! The pinnacle of Magatia's alchemy studies! Hahahahahahaha...",
      to: "看好了!這就是瑪迦提亞鍊金術研究的巔峰!哈哈哈哈哈哈……",
    },
    {
      from: "You guys are such a pain, geez. Very well, I present you my newest weapon, brought by the finest alchemy, #rFrankenroid#k.",
      to: "你們這些人還真麻煩,唉。好吧,我向你們介紹我最新的武器,以最頂尖的鍊金術打造而成的#r法蘭克洛伊德#k。",
    },
    {
      from: "You guys are such a pain, geez. Very well, I present you my newest weapon, brought by the finest combined alchemy of Alcadno's and Zenumist's, those that the boring people of Magatia societies have banned to bring along, the #rmighty Frankenroid#k!",
      to: "你們這些人還真麻煩,唉。好吧,我向你們介紹我最新的武器,以艾爾卡帝諾與傑努美斯最頂尖的結合鍊金術打造而成——正是那些無趣的瑪迦提亞學會之人禁止攜入的——#r威力強大的法蘭克洛伊德#k!",
    },
  ],
};
