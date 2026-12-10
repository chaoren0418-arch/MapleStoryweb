/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012003 — Chief Stan 長老斯坦, a
 * 弓箭手村 (Henesys) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1012003/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012003 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "那個可惡的毛頭小子…我是說我兒子啦！他居然不聽我的話，就給我離家出走了…真是不可原諒！我絕對不讓他再踏進村莊半步！",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "你有把金錶交給阿勒斯嗎？沒想到那傢伙一不在，這裡居然變得這麼冷清無聊…總之幫我轉告他，我會原諒他無故離家出走，要他快點回來吧！",
      options: [],
    },
  ],
};
