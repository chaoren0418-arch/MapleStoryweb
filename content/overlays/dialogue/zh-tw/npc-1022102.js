/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1022102 — The Excavator Board 遺跡發掘隊佈告欄, a
 * 勇士之村 (Perion) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1022102/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1022102 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "沒有透過遺蹟發掘隊的許可，佈告欄上亂貼非法廣告者將罰款300萬楓幣",
      options: [],
    },
  ],
};
