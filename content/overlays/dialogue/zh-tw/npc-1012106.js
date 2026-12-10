/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012106 — Mrs. Ming Ming
 * (明明夫人), a 弓箭手村 (Henesys) villager preparing the town festival. Scriptless
 * default-talk NPC; source is the GMS v83 String.wz Npc.img/1012106/d0,d1,
 * reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012106 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "再過不久就是村莊的慶典了,可是人手有點不足。若是這樣,只能請外地人幫忙了…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "多虧你的幫忙,慶典的準備正在如火如荼地進行中喔!真期待慶典能快點到來…",
      options: [],
    },
  ],
};
