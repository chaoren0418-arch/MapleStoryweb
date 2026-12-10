/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1022102 — The Excavator Board
 * (遺跡發掘隊佈告欄), a 勇士之村 (Perion) excavation-camp notice board. Scriptless
 * default-talk NPC; source is the GMS v83 String.wz Npc.img/1022102/d0,d1
 * (identical d0/d1 → single node), reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1022102 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "未經遺蹟發掘隊許可,於佈告欄上張貼非法廣告者,將罰款300萬楓幣。",
      options: [],
    },
  ],
};
