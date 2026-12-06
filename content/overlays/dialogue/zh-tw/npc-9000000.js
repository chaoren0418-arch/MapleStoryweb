/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 9000000 — Paul (珀爾),
 * Event Assistant, Maple Road: Southperry (map 60000).
 *
 * Faithful translation of the pure-text event menu in
 * infra/gameplay-definitions/npc/9000000.js (cm.sendNext / sendSimple, then
 * dispose). The upstream script has no gameplay effect: it only explains the
 * 3rd-anniversary event minigames. The overlay reproduces the two-level menu —
 * a greeting leads to a three-way menu; "說明玩法" opens the six-game submenu —
 * with a "回到選單" loop on every terminal page, matching the native flow. The
 * two long explanations (椰子大戰, 尋寶遊戲) are kept whole by paging with "繼續"
 * so no sentence is dropped to the 512-char node bound.
 *
 * Proper nouns use canonical Taiwan 新楓之谷 names: Lith Harbor 維多利亞港,
 * Vikin 維京. Minigame names follow 新楓之谷 convention. See
 * docs/i18n-npc-dialogue.md.
 */
export default {
  target: { source: "original", kind: "npc", id: 9000000 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "嘿,我是 #b珀爾#k,如果你不忙的話…要不要跟我一起去?聽說這附近有人為了一場 #r活動#k 聚在一起,可是我不太想一個人去…怎麼樣,要不要陪我去瞧瞧?",
      options: [{ label: "那是什麼活動?", next: 1 }],
    },
    {
      id: 1,
      text: "嗯?什麼樣的活動?這個嘛,就是…",
      options: [
        { label: "這是什麼樣的活動?", next: 2 },
        { label: "說明一下活動的遊戲玩法。", next: 3 },
        { label: "好啊,我們走吧!", next: 4 },
      ],
    },
    {
      id: 2,
      text: "這整個月,楓之谷都在慶祝三週年!活動期間,GM 會不定時舉辦驚喜 GM 活動,所以要隨時保持警覺,記得至少參加一場活動,就能拿到超棒的獎品喔!",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 3,
      text: "這場活動有很多種遊戲。開始玩之前先了解玩法會很有幫助。選一個你想多了解的吧!",
      options: [
        { label: "歐拉歐拉", next: 5 },
        { label: "楓之谷體力測驗", next: 6 },
        { label: "滾雪球", next: 7 },
        { label: "椰子大戰", next: 8 },
        { label: "OX 快問快答", next: 9 },
        { label: "尋寶遊戲", next: 10 },
      ],
    },
    {
      id: 4,
      text: "可能是活動還沒開始、你已經擁有 #b秘笈卷軸#k,或是你在過去 24 小時內已經參加過這場活動了。請稍後再試一次!",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 5,
      text: "#b【歐拉歐拉】#k 是一款爬繩往上、搶先攻頂的遊戲。從眾多傳送點中選出正確的那一個,一路往上爬,進入下一關。遊戲共有三關,時間限制為 #b6 分鐘#k。進行【歐拉歐拉】時,你 #b無法跳躍、瞬間移動、使用敏捷,也不能靠藥水或道具加速#k。還有一些陷阱傳送點會把你送到奇怪的地方,請務必小心。",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 6,
      text: "#b【楓之谷體力測驗】是一場穿越障礙賽道的競賽#k,很像忍耐之林。克服各種障礙,在時限內抵達終點就算獲勝。遊戲共有四關,時間限制為 #b15 分鐘#k。進行【楓之谷體力測驗】時,你無法使用瞬間移動或敏捷。",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 7,
      text: "#b【滾雪球】#k 分成楓葉隊與故事隊兩隊,比賽 #b哪一隊能在限時內把雪球滾得更遠、更大#k。若時間內分不出勝負,就由把雪球滾得較遠的隊伍獲勝。要滾動雪球,就按 #bCtrl#k 攻擊它。所有遠距離與技能攻擊在這裡都無效,#b只有近距離攻擊才有用#k。角色一旦碰到雪球就會被送回起點。攻擊起點前方的雪人,可以阻止對手把雪球往前推進——這正是策略的關鍵:全隊得決定要攻擊雪球,還是攻擊雪人。",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 8,
      text: "#b【椰子大戰】#k 分成楓葉隊與故事隊兩隊,比賽 #b哪一隊採收到最多椰子#k。時間限制為 #b5 分鐘#k。若打成平手,會追加 2 分鐘決勝;若仍舊平手,就以和局收場。所有遠距離與技能攻擊在這裡都無效,#b只有近距離攻擊才有用#k。若你沒有近戰武器,可以向活動地圖裡的 NPC 購買。不論角色等級、武器或技能如何,造成的傷害都相同。",
      options: [{ label: "繼續", next: 11 }],
    },
    {
      id: 9,
      text: "#b【OX 快問快答】#k 是一款考驗楓之谷知識的 X/O 問答遊戲。加入遊戲後,按 #bM#k 打開小地圖,看清楚 X 和 O 在哪裡。總共會出 #r10 道題目#k,全部答對的角色就獲勝。題目出現後,利用繩子移動到你認為正確的答案區(X 或 O)。若超過時限仍未作答、或還掛在繩子上,就會被淘汰。請在畫面上的【正確】消失前都待在原地,再移動。為防止作弊,問答期間所有聊天都會關閉。",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 10,
      text: "#b【尋寶遊戲】#k 的目標,是在 #r10 分鐘內#k 找出藏在地圖各處的 #b寶物卷軸#k。地圖裡藏著許多神秘的寶箱,把它們打破後會跑出許多道具,你的任務就是從中挑出寶物卷軸。寶箱可以用 #b一般攻擊#k 打破。",
      options: [{ label: "繼續", next: 12 }],
    },
    {
      id: 11,
      text: "小心地圖裡的障礙與陷阱。遊戲中若角色死亡,就會被淘汰。在椰子掉落前最後一擊的人獲勝。只有落地的椰子才算數——也就是說,沒掉下樹的、或偶爾爆開的椰子都不算。地圖底部的某個貝殼裡還藏著一個隱藏傳送點,好好運用吧!",
      options: [{ label: "回到選單", next: 1 }],
    },
    {
      id: 12,
      text: "拿到寶物卷軸後,可以透過負責交換道具的 NPC 換成秘笈卷軸。這個交換 NPC 在尋寶地圖上,你也可以透過 #b維多利亞港#k 的 #b維京#k 來交換。遊戲中藏有不少隱藏傳送點:在特定地點按 #b向上方向鍵#k 就會被傳送到別處。四處跳跳看,也許會發現隱藏的階梯或繩子。進行尋寶時,所有攻擊技能都會 #r被禁用#k,請用一般攻擊打破寶箱。",
      options: [{ label: "回到選單", next: 1 }],
    },
  ],
};
