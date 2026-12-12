/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1072001 — 魔法師第二轉職測驗官.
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
  target: { source: "original", kind: "npc", id: 1072001 },
  strings: [
    { from: "You're truly a hero!", to: "你真是個英雄!" },
    {
      from: "Alright I'll let you in! Defeat the monsters inside, collect 30 Dark Marbles, then strike up a conversation with a colleague of mine inside. He'll give you #bThe Proof of a Hero#k, the proof that you've passed the test. Best of luck to you.",
      to: "好,我讓你進去!打倒裡面的怪物,收集30顆黑暗彈珠,然後和裡面我的一位同伴交談。他會給你#b英雄的證明#k,也就是你通過測驗的證明。祝你好運。",
    },
    {
      from: "Hmmm...it is definitely the letter from #bGrendell the Really Old#k...so you came all the way here to take the test and make the 2nd job advancement as a magician. Alright, I'll explain the test to you. Don't sweat it too much, it's not that complicated.",
      to: "嗯……這確實是#b老練的格蘭帝#k寫的信……所以你大老遠跑來這裡接受測驗,想完成魔法師的第二次轉職啊。好,我來跟你說明測驗。別太緊張,其實沒那麼複雜。",
    },
    {
      from: "I can show you the way once your ready for it.",
      to: "等你準備好了,我就帶你過去。",
    },
    {
      from: "I'll send you to a hidden map. You'll see monsters you don't normally see. They look the same like the regular ones, but with a totally different attitude. They neither boost your experience level nor provide you with item.",
      to: "我會送你去一張隱藏地圖。你會看到平常看不到的怪物。牠們外表和一般怪物一樣,態度卻截然不同。牠們既不會增加你的經驗值,也不會掉落道具。",
    },
    {
      from: "You'll be able to acquire a marble called #b#t4031013##k while knocking down those monsters. It is a special marble made out of their sinister, evil minds. Collect 30 of those, and then go talk to a colleague of mine in there. That's how you pass the test.",
      to: "打倒那些怪物時,你能取得一種叫做#b#t4031013##k的彈珠。那是用牠們陰暗邪惡的心靈製成的特殊彈珠。收集30顆,再去和裡面我的同伴交談,這樣就算通過測驗。",
    },
    {
      from: "Once you go inside, you can't leave until you take care of your mission. If you die, your experience level will decrease.. So you better really buckle up and get ready...well, do you want to go for it now?",
      to: "一旦進去,在完成任務之前你就不能離開。如果你死了,經驗值會下降……所以你最好真的做好萬全準備……那麼,你現在要去挑戰嗎?",
    },
  ],
};
