/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012003 — Chief Stan
 * (長老斯坦), a 弓箭手村 (Henesys) elder lamenting his runaway son (Alex/阿勒斯).
 * Scriptless default-talk NPC; source is the GMS v83 String.wz
 * Npc.img/1012003/d0,d1, reconciled to the Taiwan v113 wording (阿勒斯 already
 * inlined in v113).
 */
export default {
  target: { source: "original", kind: "npc", id: 1012003 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "那個可惡的毛頭小子…我是說我兒子啦!他居然不聽我的話,就給我離家出走了…真是不可原諒!我絕對不讓他再踏進村莊半步!",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "你有把金錶交給阿勒斯嗎?沒想到那傢伙一不在,這裡居然變得這麼冷清無聊…總之幫我轉告他,我會原諒他無故離家出走,要他快點回來吧!",
      options: [],
    },
  ],
};
