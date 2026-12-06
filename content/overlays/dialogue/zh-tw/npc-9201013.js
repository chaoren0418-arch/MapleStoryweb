/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 9201013 — 瑪格麗特修女.
 *
 * Wedding hall info; #p/#t name tokens inlined (克蘿倫斯修女 / 羅貝特四世 / 黃金楓葉).
 */
export default {
  target: { source: "original", kind: "npc", id: 9201013 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "歡迎來到結婚禮堂。\r\n\r\n想在禮堂舉行婚禮的 #b新人#k,必須先向 #r克蘿倫斯修女#k #b預約#k。約定的時間一到,#b雙方#k 都必須在與預約相同的頻道準時到場,透過與 #r羅貝特四世#k 對話來開始典禮(有 10 分鐘的遲到寬限)。預約完成後,雙方都能 #b發送喜帖#k 給親朋好友,邀請他們成為婚禮的來賓。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "新郎新娘進場後,典禮才會開始接受 #b來賓#k 入場。向 #r克蘿倫斯修女#k 出示 #b黃金楓葉#k 即可進入內廳。沒有喜帖的人一律禁止進入會場!",
      options: [],
    },
  ],
};
