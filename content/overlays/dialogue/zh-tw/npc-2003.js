/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2003 — Robin, Beginner
 * Helper (Maple Road: Snail Hunting Ground I, map 40000).
 *
 * Faithful translation of the pure-text tutorial menu in
 * infra/gameplay-definitions/npc/2003.js. The upstream script is a 17-entry
 * `cm.sendSimple` menu; most entries show one `cm.sendNext` page and nine show
 * a second `cm.sendNextPrev` page, after which the native script loops back to
 * the menu. This overlay reproduces that graph with forward navigation: each
 * answer offers "回到選單" (back to menu) and the paged answers offer "繼續"
 * (continue) first. There are no gameplay effects in the source, so nothing is
 * lost by replacing it through the authored overlay.
 *
 * Markup: only the renderer's dependency-free colour codes (#b blue, #r red,
 * #k reset) are used, matching the upstream highlighting of key names, towns
 * and job names. Keyboard keys keep their Latin letters.
 *
 * Proper nouns follow common Taiwan MapleStory (新楓之谷) terminology. Reconcile
 * them against the active String.wz NPC/map localization if those names differ.
 */
export default {
  target: { source: "original", kind: "npc", id: 2003 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "現在…有任何關於旅行的問題,儘管問我吧!!",
      options: [
        { label: "我要怎麼移動?", next: 1 },
        { label: "怎麼打倒怪物?", next: 2 },
        { label: "怎麼撿取物品?", next: 3 },
        { label: "死掉會怎樣?", next: 4 },
        { label: "什麼時候可以轉職?", next: 5 },
        { label: "多告訴我一些這座島的事!", next: 6 },
        { label: "我要怎麼成為劍士?", next: 7 },
        { label: "我要怎麼成為弓箭手?", next: 8 },
        { label: "我要怎麼成為法師?", next: 9 },
        { label: "我要怎麼成為盜賊?", next: 10 },
        { label: "怎麼提升角色能力值?(S)", next: 11 },
        { label: "怎麼查看剛撿到的物品?", next: 12 },
        { label: "怎麼穿戴裝備?", next: 13 },
        { label: "怎麼查看身上穿的裝備?", next: 14 },
        { label: "什麼是技能?(K)", next: 15 },
        { label: "怎麼前往維多利亞島?", next: 16 },
        { label: "什麼是楓幣?", next: 17 },
      ],
    },
    {
      id: 1,
      text: "好,移動方式是這樣的。用 #b左、右方向鍵#k 在平地和斜坡上移動,按 #bAlt#k 可以跳躍。有些鞋子能提升你的移動速度與跳躍能力。",
      options: [{ label: "繼續", next: 18 }],
    },
    {
      id: 2,
      text: "打倒怪物的方法是這樣。每隻怪物都有自己的 HP,你用武器或魔法攻擊就能削減它。當然,牠們愈強,就愈難打倒。",
      options: [{ label: "繼續", next: 19 }],
    },
    {
      id: 3,
      text: "撿取物品的方法是這樣。打倒怪物後,地上會掉落物品。這時站到物品前面,按 #bZ#k 或 #b數字鍵盤的 0#k 就能把它撿起來。",
      options: [{ label: "繼續", next: 20 }],
    },
    {
      id: 4,
      text: "好奇死掉會怎樣嗎?當你的 HP 歸零時就會變成幽靈,原地會立起一塊墓碑,你將無法移動,但仍然可以聊天。",
      options: [{ label: "繼續", next: 21 }],
    },
    {
      id: 5,
      text: "什麼時候可以轉職?哈哈,別急,朋友。每種職業都有各自的條件,通常等級達到 8 到 10 級就行,所以要努力喔。",
      options: [{ label: "繼續", next: 22 }],
    },
    {
      id: 6,
      text: "想了解這座島嗎?它叫做楓葉島,漂浮在空中。因為在天上飄了很久,兇惡的怪物幾乎都不會靠近,是一座非常和平、最適合初心者的島嶼!",
      options: [{ label: "繼續", next: 23 }],
    },
    {
      id: 7,
      text: "你想成為 #b劍士#k?嗯,那我建議你前往維多利亞島。到劍士聚集的 #r勇士之村#k 找 #b武術教練#k,他會教你成為真正劍士的一切。喔,還有一件很重要的事:你至少要達到 10 級才能轉職為劍士!!",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 8,
      text: "你想成為 #b弓箭手#k?你得前往維多利亞島才能轉職。到弓箭手聚集的 #r弓箭手村#k,找美麗的 #b赫麗娜#k,學習身為弓箭手的大小訣竅。喔,還有一件很重要的事:你至少要達到 10 級才能轉職為弓箭手!!",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 9,
      text: "你想成為 #b法師#k?想這麼做,你得前往維多利亞島。到法師之村 #r魔法森林#k,最頂端有一座魔法圖書館,裡面你會遇見所有巫師之首 #b漢斯#k,他會教你成為巫師的一切。",
      options: [{ label: "繼續", next: 24 }],
    },
    {
      id: 10,
      text: "你想成為 #b盜賊#k?想成為盜賊,你得前往維多利亞島。到盜賊之村 #r墮落城市#k,在城鎮陰暗的一隅有個盜賊的藏身處,那裡你會遇見 #b達克魯#k,他會教你成為盜賊的一切。喔,還有一件很重要的事:你至少要達到 10 級才能轉職為盜賊!!",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 11,
      text: "想知道怎麼提升角色的能力值嗎?先按 #bS#k 打開能力視窗。每次升級都會獲得 5 點能力點數(AP),把這些 AP 分配到你想要的能力上就行,就這麼簡單。",
      options: [{ label: "繼續", next: 25 }],
    },
    {
      id: 12,
      text: "想知道怎麼查看撿到的物品嗎?打倒怪物時,牠會在地上掉落物品,你可以按 #bZ#k 撿起來。撿到的物品會收進道具欄,只要按 #bI#k 就能查看。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 13,
      text: "想知道怎麼穿戴裝備嗎?按 #bI#k 打開道具欄,把滑鼠移到物品上連點兩下,就能穿到角色身上。如果無法穿戴,多半是角色不符合等級或能力值需求。你也可以打開裝備欄(#bE#k)再把物品拖進去。要脫下裝備,就在裝備欄裡對該物品連點兩下。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 14,
      text: "想查看身上穿的裝備嗎?按 #bE#k 打開裝備欄,就能看到目前身上穿戴的所有裝備。要脫下某件裝備,對它連點兩下,該裝備就會送回道具欄。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 15,
      text: "轉職後獲得的特殊『能力』就叫做技能。你會學到專屬於該職業的技能。你現在還沒到那個階段,所以還沒有任何技能,但記得:要查看技能,按 #bK#k 打開技能書。它在往後的路上會幫上大忙。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 16,
      text: "怎麼前往維多利亞島?這座島的東邊有一個叫做 #b楓之港#k 的港口,那裡有一艘會飛上天的船,船前站著一位船長,去問問他吧。",
      options: [{ label: "繼續", next: 26 }],
    },
    {
      id: 17,
      text: "那是楓之谷裡使用的貨幣。你可以用楓幣購買物品。要賺取楓幣,你可以打倒怪物、在商店賣東西,或是完成任務…",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 18,
      text: "要攻擊怪物,你得先裝備武器。裝備之後按 #bCtrl#k 就能揮動武器。抓準時機,就能輕鬆打倒怪物。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 19,
      text: "轉職之後,你會學到各種技能,可以把它們設定到快速鍵上方便使用。如果是攻擊技能,就不必按 Ctrl,直接按設定好的快速鍵即可。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 20,
      text: "不過要記得,如果道具欄滿了就撿不了更多東西。所以用不到的物品就賣掉,換點好處。轉職之後道具欄還可以擴充。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 21,
      text: "如果只是初心者,死掉並沒有太大損失。但一旦轉了職就不一樣了,死亡會失去一部分經驗值,所以務必小心,避免危險與死亡。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 22,
      text: "不過等級並不是轉職的唯一條件,還得依照職業把特定能力值練高。例如要當劍士,STR 就得超過 35,以此類推,懂我意思吧?記得把和職業直接相關的能力值練起來。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 23,
      text: "但如果你想成為強者,最好別在這裡待太久,反正在這裡也沒辦法轉職。這座島底下有一座超大的島嶼,叫做維多利亞島,那裡比這裡大太多了,大到不像話。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 24,
      text: "對了,和其他職業不同,成為法師只需要 8 級。提早轉職雖然有好處,但也代表要成為真正強大的法師得下很多功夫。選擇你的道路前,請務必深思熟慮。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 25,
      text: "把滑鼠游標移到各項能力上,會有簡短說明。例如劍士看 STR、弓箭手看 DEX、法師看 INT、盜賊看 LUK。不過這還不是全部,你得好好思考要怎麼透過分配點數來發揮角色的強項。",
      options: [{ label: "回到選單", next: 0 }],
    },
    {
      id: 26,
      text: "喔對了,走之前再給你最後一個小提示。如果你不確定自己在哪裡,隨時按 #bW#k,世界地圖就會跳出來,並用定位點顯示你所在的位置,這樣就不怕迷路了。",
      options: [{ label: "回到選單", next: 0 }],
    },
  ],
};
