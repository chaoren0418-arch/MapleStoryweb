/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2001000 — 克里夫.
 *
 * Christmas-tree guide; four-page talk about decorating the giant tree.
 */
export default {
  target: { source: "original", kind: "npc", id: 2001000 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "看到那邊站著一排雪人了嗎?去跟其中一個雪人說說話,它就會帶你到那棵聞名遐邇、大得驚人的聖誕樹那兒。那棵樹可以用各式各樣的裝飾品來佈置。怎麼樣?聽起來很好玩吧?",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "樹所在的地方同時只能容納 6 個人,而且在那裡不能 #b交易或擺攤#k。你丟下的裝飾品只有你自己能撿回來,所以不用擔心會弄丟。",
      options: [{ label: "繼續", next: 2 }],
    },
    {
      id: 2,
      text: "當然,丟在那裡的物品永遠不會消失。只要你從裡面的雪人離開那個地方,所有你丟在那張地圖上的物品都會回到你身上,所以離開前不必特地把那些東西撿起來。很貼心吧?",
      options: [{ label: "繼續", next: 3 }],
    },
    {
      id: 3,
      text: "那麼,去找 #b魯迪#k 買些聖誕裝飾品,再用它們來佈置那棵樹吧~對了!最大、最漂亮的那個裝飾品沒辦法跟他買,它大概…被某隻怪物拿走了吧…呵呵呵…",
      options: [],
    },
  ],
};
