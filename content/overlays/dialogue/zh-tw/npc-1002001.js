/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1002001 — Teo (特奧), a
 * 維多利亞港 (Lith Harbor) resident. Scriptless default-talk NPC; source is the
 * GMS v83 String.wz Npc.img/1002001/d0,d1, reconciled to the Taiwan v113 wording.
 * See npc-2000.js for the scriptless-talker seam rationale.
 *
 * Embedded tokens inlined to the v113 繁中 name (only #b highlights kept):
 *   #p1012101# → 瑪亞 (Maya) · #t4031006# → 奇怪的藥水 · #t4031004# → 閃耀的石頭
 */
export default {
  target: { source: "original", kind: "npc", id: 1002001 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "聽說瑪亞的老毛病又在犯了!真是可憐啊…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "喔~看來你已經把#b奇怪的藥水#k交給瑪亞了吧!真是辛苦你了,希望就此可以讓瑪亞的健康有所起色。嗯?閃耀的石頭嗎?當然要成為我的收藏品之一好好珍藏囉!真是個美麗動人的東西…",
      options: [],
    },
  ],
};
