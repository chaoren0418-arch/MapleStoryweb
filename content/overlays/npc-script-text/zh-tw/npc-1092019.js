/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1092019 — 海鷗測驗 NPC(空中打擊).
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
  target: { source: "original", kind: "npc", id: 1092019 },
  strings: [
    {
      from: "Who are you talking to me? If you're just bored, go bother somebody else.",
      to: "你找我說什麼?如果只是無聊,就去煩別人吧。",
    },
    {
      from: "Ok then! I'll give you the first question now! You better be ready because this one's a hard one. Even the seagulls here think this one's pretty tough. It's a pretty difficult problem.",
      to: "那好!我現在就出第一題!你最好準備好,因為這題很難。連這裡的海鷗都覺得這題相當棘手呢。這是個相當困難的問題。",
    },
    {
      from: "Now~ Let's go onto the next question. This one is really difficult. I am going to have Bart help me on this one. You know Bart, right?",
      to: "好~接著進入下一題。這題真的很難。這題我要請巴特幫忙。你認識巴特吧?",
    },
    {
      from: "Ohhhh! Now that was impressive! I considered my test quite difficult, and for you to pass that... you are indeed an integral member of the Pirate family, and a friend of seagulls. We are now bonded by the mutual friendship that will last a lifetime! And, most of all, friends are there to help you out when you are in dire straits. If you are in a state of emergency, call us seagulls.",
      to: "喔喔喔!剛才那答案真精采!我自認這場測驗相當困難,而你竟能通過……你果然是海盜大家庭中不可或缺的一員,也是海鷗的朋友。我們現在被一輩子都不會斷的互助友誼緊緊相繫!而且最重要的是,朋友就是在你陷入困境時助你一臂之力的人。如果你遇到緊急狀況,就呼叫我們海鷗吧。",
    },
    {
      from: "I'm going to send you to an empty room in The Nautilus. You will see 9 Barts there. Hahaha~ Are they twins? No, no, certainly not. I've used a bit of magic for this test of will.",
      to: "我要把你送到鯨魚號裡一間空房間。你會在那裡看到9個巴特。哈哈哈~他們是雙胞胎嗎?不,不,當然不是。我為這場意志測驗施了一點魔法。",
    },
    {
      from: "Notify us using the skill Air Strike, and we will be there to help you out, because that's what friends are for.\r\n\r\n  #s5221003#    #b#q5221003##k",
      to: "用「空中打擊」這個技能通知我們,我們就會趕來幫你,因為朋友就該如此。\r\n\r\n  #s5221003#    #b#q5221003##k",
    },
    {
      from: "What! I can't believe how incredibly smart you are! Incredible! In the seagull world, that kind of intellingence would give you a Ph.D. and then some. You're really amazing... I can't believe it... I simply can't believe it!",
      to: "什麼!我真不敢相信你竟然這麼聰明!太不可思議了!在海鷗的世界裡,那種智慧足以讓你拿到博士學位還綽綽有餘。你真是太厲害了……我不敢相信……我真的不敢相信!",
    },
    {
      from: "Hmm, that's not quite how I recall it. Try again!",
      to: "嗯,我記得的不太是這樣。再試一次!",
    },
    {
      from: "Anyway, only one of 9 Barts is the real Bart. You know that Pirates are known for the strength of their friendships and camaraderie with their fellow pirates. If you're a true pirate, you should be able to find your own mate with ease. Alright then, I'll send you to the room where Bart is.",
      to: "總之,9個巴特裡只有一個是真的巴特。你知道海盜向來以朋友間的深厚情誼與同伴之情著稱。如果你是真正的海盜,應該能輕鬆找出自己的夥伴。那好,我就把你送到巴特所在的房間。",
    },
    {
      from: "You have met all my challenges, and passed! Good job!",
      to: "你通過了我所有的考驗!幹得好!",
    },
    {
      from: "Another player is already challenging the test in this channel. Please try another channel, or wait for the current player to finish.",
      to: "這個頻道已經有另一位玩家正在挑戰測驗了。請換一個頻道,或等目前這位玩家結束。",
    },
  ],
};
