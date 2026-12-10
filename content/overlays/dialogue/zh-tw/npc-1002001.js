/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1002001 — Teo 特奧, a
 * 維多利亞港 (Lith Harbor) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1002001/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1002001 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "聽說瑪亞的老毛病又在犯了！真是可憐啊…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "喔~看來你已經把#b奇怪的藥水#k交給瑪亞了吧！真是辛苦你了，希望就此可以讓瑪亞的健康有所起色。嗯？閃耀的石頭嗎？當然成為我的收藏品之一來好好收藏囉！真是個美麗動人的東西…",
      options: [],
    },
  ],
};
