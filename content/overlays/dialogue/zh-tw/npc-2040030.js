/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2040030 — 小精靈.
 *
 * Mar the Fairy's disciple Wisp; pet care & command reference.
 */
export default {
  target: { source: "original", kind: "npc", id: 2040030 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "你好,我是維多利亞島妖精 #b瑪爾#k 的首席弟子。瑪爾派我來這裡,看看 #b玩具城#k 的寵物有沒有被好好照顧。有什麼我能為你效勞的嗎?",
      options: [
        { label: "關於寵物的疑問", next: 1 },
        { label: "寵物指令(棕貓～企鵝)", next: 14 },
        { label: "寵物指令(迷你雪人～豪豬)", next: 15 },
      ],
    },
    {
      id: 1,
      text: "你對寵物有什麼疑問嗎?",
      options: [
        { label: "我的寵物變回玩偶了,請幫幫牠!", next: 2 },
        { label: "多告訴我一些關於寵物的事。", next: 3 },
        { label: "我該怎麼培養寵物?", next: 6 },
        { label: "寵物也會死嗎?", next: 11 },
      ],
    },
    {
      id: 2,
      text: "我是 #b維斯普#k,正繼續進行我的老師 —— 妖精瑪爾 —— 交給我的研究。玩具城這裡似乎也有很多寵物呢。我得回去繼續研究了,先失陪了…",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 3,
      text: "嗯…關於寵物,你一定有很多疑問吧。很久以前,有個名叫 #b克洛伊#k 的人,在它身上灑了生命之水,並施下魔法,把它變成了有魔力的動物。我知道聽起來很難以置信,但它本來是個玩偶,卻變成了真正有生命的存在。牠們非常懂得體察人心,也很聽話。",
      options: [{ label: "繼續", next: 4 }],
    },
    {
      id: 4,
      text: "不過,生命之水只有在 #b世界樹#k 最底部才會滲出一點點,所以那些孩子沒辦法永遠活著…我知道這很令人遺憾…但即使變回玩偶,牠們還是能夠復活,所以趁牠在你身邊時,好好待牠吧。",
      options: [{ label: "繼續", next: 5 }],
    },
    {
      id: 5,
      text: "對了,你給牠特別的指令,牠就會有反應。你可以責備牠,也可以疼愛牠…一切都取決於你怎麼照顧牠。牠們很害怕離開主人,所以請溫柔待牠、給牠關愛。牠們很容易感到難過與孤單…",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 6,
      text: "你給的指令不同,寵物會喜歡、討厭,或做出其他各種反應。如果你下了指令、牠也乖乖照做,親密度就會上升。對著寵物點兩下,就能查看親密度、等級、飽食度等等…",
      options: [{ label: "繼續", next: 7 }],
    },
    {
      id: 7,
      text: "多跟寵物說話、多關心牠,親密度就會上升,最後連整體等級也會跟著提升。隨著親密度上升,寵物的整體等級很快也會跟著提高。等級夠高時,總有一天牠甚至能像人一樣說一點話,所以努力培養牠吧。當然,這可不容易…",
      options: [{ label: "繼續", next: 8 }],
    },
    {
      id: 8,
      text: "牠雖然是活生生的玩偶,但也有生命,所以也會感到飢餓。#b飽食度#k 顯示寵物的飢餓程度,最高是 100,數值越低代表寵物越餓。餓久了,牠甚至會不聽指令、變得兇巴巴,要多留意。",
      options: [{ label: "繼續", next: 9 }],
    },
    {
      id: 9,
      text: "沒錯,寵物不能吃一般人類的食物。玩具城裡有一隻名叫 #b派翠西亞#k 的泰迪熊,會販售 #b寵物飼料#k,需要飼料時就去找 #b派翠西亞#k 吧。最好先把飼料準備好,在寵物真的餓之前就先餵牠。",
      options: [{ label: "繼續", next: 10 }],
    },
    {
      id: 10,
      text: "還有,如果你太久沒餵寵物,牠會自己回家。你可以把牠帶出家門餵食,但這樣對牠的健康不太好,所以盡量定時餵牠,別讓牠餓到那個地步,好嗎?我想這樣就差不多了。",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 11,
      text: "死亡…嗯,牠們嚴格說來並不算『活著』,所以我不確定用『死』這個字對不對。牠們是靠我的魔力和生命之水的力量,才變成會活動的玩偶。當然,活著的時候,就跟真正的動物一樣…",
      options: [{ label: "繼續", next: 12 }],
    },
    {
      id: 12,
      text: "過了一段時間…沒錯,牠們會停止活動。魔法的效力消退、生命之水乾涸後,牠們就會變回玩偶。但那並不代表永遠停止,因為只要再灌注生命之水,牠就會重新活過來。",
      options: [{ label: "繼續", next: 13 }],
    },
    {
      id: 13,
      text: "即使有一天牠重新活動,看到牠們完全停下來還是令人難過。趁牠們還活蹦亂跳時,請好好待牠們、好好餵養牠們。有個只聽命於你、只跟隨你的生命,不是很美好嗎?",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 14,
      text: "想了解哪一種寵物的指令呢?",
      options: [
        { label: "棕貓與黑貓", next: 16 },
        { label: "棕狗", next: 17 },
        { label: "粉紅兔與白兔", next: 18 },
        { label: "迷你貨車", next: 19 },
        { label: "哈士奇", next: 20 },
        { label: "黑豬", next: 21 },
        { label: "熊貓", next: 22 },
        { label: "恐龍男孩與恐龍女孩", next: 23 },
        { label: "魯道夫", next: 24 },
        { label: "猴子", next: 25 },
        { label: "機器人", next: 26 },
        { label: "大象", next: 27 },
        { label: "黃金豬", next: 28 },
        { label: "企鵝", next: 29 },
      ],
    },
    {
      id: 15,
      text: "想了解哪一種寵物的指令呢?",
      options: [
        { label: "迷你雪人", next: 30 },
        { label: "小巴洛古", next: 31 },
        { label: "幼龍", next: 32 },
        { label: "綠/紅/藍龍", next: 33 },
        { label: "黑龍", next: 34 },
        { label: "雪人", next: 35 },
        { label: "孫悟空", next: 36 },
        { label: "小死神", next: 37 },
        { label: "水晶魯道夫", next: 38 },
        { label: "奇諾", next: 39 },
        { label: "白鴨", next: 40 },
        { label: "粉紅豆", next: 41 },
        { label: "豪豬", next: 42 },
      ],
    },
    {
      id: 16,
      text: "#r棕貓與黑貓#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#bstupid, ihateyou, dummy#k(等級 1~30)\r\n#biloveyou#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#btalk, say, chat#k(等級 10~30)\r\n#bcutie#k(等級 10~30)\r\n#bup, stand, rise#k(等級 20~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 17,
      text: "#r棕狗#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#bstupid, ihateyou, baddog, dummy#k(等級 1~30)\r\n#biloveyou#k(等級 1~30)\r\n#bpee#k(等級 10~30)\r\n#btalk, say, chat, bark#k(等級 10~30)\r\n#bdown#k(等級 10~30)\r\n#bup, stand, rise#k(等級 20~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 18,
      text: "#r粉紅兔與白兔#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#bup, stand#k(等級 1~30)\r\n#biloveyou#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#btalk, say, chat#k(等級 10~30)\r\n#bhug#k(等級 10~30)\r\n#bsleep, sleepy, gotobed#k(等級 20~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 19,
      text: "#r迷你貨車#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#bup, stand#k(等級 1~30)\r\n#biloveyou#k(等級 1~30)\r\n#bpee#k(等級 1~30)\r\n#btalk, say, chat#k(等級 10~30)\r\n#bthelook, charisma#k(等級 10~30)\r\n#bgoodboy, good#k(等級 20~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 20,
      text: "#r哈士奇#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#bstupid, ihateyou, baddog, dummy#k(等級 1~30)\r\n#biloveyou#k(等級 1~30)\r\n#bpee#k(等級 1~30)\r\n#btalk, say, chat, bark#k(等級 10~30)\r\n#bdown#k(等級 10~30)\r\n#bup, stand, rise#k(等級 20~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 21,
      text: "#r黑豬#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#biloveyou#k(等級 1~30)\r\n#bhand, up, stand#k(等級 1~30)\r\n#btalk, say, chat, hug#k(等級 10~30)\r\n#bsmile, laugh#k(等級 10~30)\r\n#bcharisma, sleep, sleepy, gotobed#k(等級 20~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 22,
      text: "#r熊貓#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#biloveyou#k(等級 1~30)\r\n#bpee#k(等級 1~30)\r\n#bup, stand, hug#k(等級 1~30)\r\n#btalk, chat#k(等級 10~30)\r\n#bmeh, bleh#k(等級 10~30)\r\n#bplay#k(等級 20~30)\r\n#bsleep, sleepy, gotobed#k(等級 20~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 23,
      text: "#r恐龍男孩與恐龍女孩#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, stupid, ihateyou, badboy, badgirl#k(等級 1~30)\r\n#biloveyou, dummy#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#bsmile, laugh#k(等級 1~30)\r\n#btalk, chat#k(等級 10~30)\r\n#bcutie#k(等級 10~30)\r\n#bsleep, nap, sleepy#k(等級 20~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 24,
      text: "#r魯道夫#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#bup, stand#k(等級 1~30)\r\n#bstupid, ihateyou, dummy#k(等級 1~30)\r\n#biloveyou#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#bmerryxmas, merrychristmas#k(等級 11~30)\r\n#btalk, say, chat#k(等級 11~30)\r\n#blonely, alone, down, rednose#k(等級 11~30)\r\n#bcutie#k(等級 11~30)\r\n#bmush, go#k(等級 21~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 25,
      text: "#r猴子#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit, rest#k(等級 1~30)\r\n#bbad, no, badboy, badgirl#k(等級 1~30)\r\n#bup, stand#k(等級 1~30)\r\n#biloveyou, pee#k(等級 1~30)\r\n#btalk, say, chat#k(等級 11~30)\r\n#bplay, melong#k(等級 11~30)\r\n#bsleep, sleepy, gotobed#k(等級 21~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 26,
      text: "#r機器人#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit, stand, rise#k(等級 1~30)\r\n#battack, bad, no, badboy#k(等級 1~30)\r\n#bstupid, ihateyou, dummy#k(等級 1~30)\r\n#biloveyou, good#k(等級 1~30)\r\n#bspeak, disguise#k(等級 11~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 27,
      text: "#r大象#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit, rest#k(等級 1~30)\r\n#bbad, no, badboy, badgirl#k(等級 1~30)\r\n#bup, stand, rise#k(等級 1~30)\r\n#biloveyou, pee#k(等級 1~30)\r\n#btalk, say, chat, play#k(等級 11~30)\r\n#bsleep, sleepy, gotobed#k(等級 21~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 28,
      text: "#r黃金豬#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badboy, badgirl#k(等級 1~30)\r\n#bpoop, iloveyou#k(等級 1~30)\r\n#btalk, say, chat#k(等級 11~30)\r\n#bloveme, hugme#k(等級 11~30)\r\n#bsleep, sleepy, gotobed#k(等級 21~30)\r\n#bimpressed, outofhere#k(等級 21~30)\r\n#broll, showmethemoney#k(等級 21~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 29,
      text: "#r企鵝#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badboy, badgirl#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#bup, stand, rise#k(等級 1~30)\r\n#biloveyou#k(等級 1~30)\r\n#btalk, chat, say#k(等級 10~30)\r\n#bhug, hugme#k(等級 10~30)\r\n#bwing, hand#k(等級 10~30)\r\n#bsleep#k(等級 20~30)\r\n#bkiss, smooch, muah#k(等級 20~30)\r\n#bfly#k(等級 20~30)\r\n#bcute, adorable#k(等級 20~30)",
      options: [{ label: "回到選單", next: 14 }],
    },
    {
      id: 30,
      text: "#r迷你雪人#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badboy, badgirl#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#bdance, boogie, shakeit#k(等級 1~30)\r\n#bcute, cutie, pretty, adorable#k(等級 1~30)\r\n#biloveyou, likeyou, mylove#k(等級 1~30)\r\n#btalk, chat, say#k(等級 10~30)\r\n#bsleep, nap#k(等級 10~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 31,
      text: "#r小巴洛古#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bliedown#k(等級 1~30)\r\n#bno, bad, badgirl, badboy#k(等級 1~30)\r\n#biloveyou, mylove, likeyou#k(等級 1~30)\r\n#bcute, cutie, pretty, adorable#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#bsmirk, crooked, laugh#k(等級 1~30)\r\n#bmelong#k(等級 11~30)\r\n#bgood, thelook, charisma#k(等級 11~30)\r\n#bspeak, talk, chat, say#k(等級 11~30)\r\n#bsleep, nap, sleepy#k(等級 11~30)\r\n#bgas#k(等級 21~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 32,
      text: "#r幼龍#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bno, bad, badgirl, badboy#k(等級 1~30)\r\n#biloveyou, loveyou#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#bstupid, ihateyou, dummy#k(等級 1~30)\r\n#bcutie#k(等級 11~30)\r\n#btalk, chat, say#k(等級 11~30)\r\n#bsleep, sleepy, gotobed#k(等級 11~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 33,
      text: "#r綠/紅/藍龍#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 15~30)\r\n#bno, bad, badgirl, badboy#k(等級 15~30)\r\n#biloveyou, loveyou#k(等級 15~30)\r\n#bpoop#k(等級 15~30)\r\n#bstupid, ihateyou, dummy#k(等級 15~30)\r\n#btalk, chat, say#k(等級 15~30)\r\n#bsleep, sleepy, gotobed#k(等級 15~30)\r\n#bchange#k(等級 21~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 34,
      text: "#r黑龍#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 15~30)\r\n#bno, bad, badgirl, badboy#k(等級 15~30)\r\n#biloveyou, loveyou#k(等級 15~30)\r\n#bpoop#k(等級 15~30)\r\n#bstupid, ihateyou, dummy#k(等級 15~30)\r\n#btalk, chat, say#k(等級 15~30)\r\n#bsleep, sleepy, gotobed#k(等級 15~30)\r\n#bcutie, change#k(等級 21~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 35,
      text: "#r雪人#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bstupid, ihateyou, dummy#k(等級 1~30)\r\n#bloveyou, mylove, ilikeyou#k(等級 1~30)\r\n#bmerrychristmas#k(等級 1~30)\r\n#bcutie, adorable, cute, pretty#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#btalk, chat, say / sleep, sleepy, gotobed#k(等級 10~30)\r\n#bchang#k(等級 20~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 36,
      text: "#r孫悟空#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bno, bad, badgirl, badboy#k(等級 1~30)\r\n#bpoope#k(等級 1~30)\r\n#bcutie, adorable, cute, pretty#k(等級 1~30)\r\n#biloveyou, loveyou, luvyou, ilikeyou, mylove#k(等級 1~30)\r\n#btalk, chat, say / sleep, sleepy, gotobed#k(等級 10~30)\r\n#btransform#k(等級 20~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 37,
      text: "#r小死神#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bno, bad, badgirl, badboy#k(等級 1~30)\r\n#bplaydead, poop#k(等級 1~30)\r\n#btalk, chat, say#k(等級 1~30)\r\n#biloveyou, hug#k(等級 1~30)\r\n#bsmellmyfeet, rockout, boo#k(等級 1~30)\r\n#btrickortreat#k(等級 1~30)\r\n#bmonstermash#k(等級 1~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 38,
      text: "#r水晶魯道夫#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bno, badgirl, badboy#k(等級 1~30)\r\n#bbleh, joke#k(等級 1~30)\r\n#bdisguise, transform#k(等級 1~30)\r\n#bawesome, feelgood, lalala#k(等級 1~30)\r\n#bloveyou, heybabe#k(等級 1~30)\r\n#btalk, say, chat#k(等級 10~30)\r\n#bsleep, sleepy, nap, gotobed#k(等級 20~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 39,
      text: "#r奇諾#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#bsleep, nap, sleepy, gotobed#k(等級 1~30)\r\n#btalk, say, chat#k(等級 10~30)\r\n#biloveyou, mylove, likeyou#k(等級 10~30)\r\n#bmeh, bleh#k(等級 10~30)\r\n#bdisguise, change, transform#k(等級 20~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 40,
      text: "#r白鴨#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy#k(等級 1~30)\r\n#bup, stand#k(等級 1~30)\r\n#bpoop#k(等級 1~30)\r\n#btalk, chat, say#k(等級 1~30)\r\n#bhug#k(等級 1~30)\r\n#bloveyou#k(等級 1~30)\r\n#bcutie#k(等級 1~30)\r\n#bsleep#k(等級 1~30)\r\n#bsmarty#k(等級 10~30)\r\n#bdance#k(等級 20~30)\r\n#bswan#k(等級 20~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 41,
      text: "#r粉紅豆#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bbad, no, badgirl, badboy, poop#k(等級 1~30)\r\n#blazy, dummy, ihateyou, talk, chat, say#k(等級 1~30)\r\n#biloveyou, hugme, loveyou#k(等級 1~30)\r\n#bshake, music, charm, bleh, joke, boo#k(等級 20~30)\r\n#bgotobed, sleep, sleepy, poke, stinky#k(等級 20~30)\r\n#bkongkong#k(等級 30)",
      options: [{ label: "回到選單", next: 15 }],
    },
    {
      id: 42,
      text: "#r豪豬#k 的指令如下。指令旁標示的等級,代表寵物需達到該等級才會回應。\r\n#bsit#k(等級 1~30)\r\n#bno, bad, badgirl, badboy#k(等級 1~30)\r\n#bhugcushion, sleep, knit, poop#k(等級 1~30)\r\n#bcomb, beach#k(等級 10~30)\r\n#btreeninja, dart#k(等級 20~30)",
      options: [{ label: "回到選單", next: 15 }],
    },
  ],
};
