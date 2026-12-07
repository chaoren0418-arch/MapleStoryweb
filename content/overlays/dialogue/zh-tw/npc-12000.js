/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 12000 — Lucas (路卡斯), a
 * Maple Island resident awaiting a letter from Maria. Scriptless talker; source
 * is the GMS v83 String.wz default-talk lines (Npc.img/12000/d0,d1). See
 * npc-2000.js for the scriptless-talker seam rationale.
 *
 * Source (GMS v83):
 *   d0 "A letter from #r#p2103##k should be here, any minute. Is there something
 *       wrong? Hmm..."
 *   d1 "You safely delivered my reply to #r#p2103##k? Thanks~ so #r#p2103##k gave
 *       you a present? Haha... He is one of the best for making a hat...."
 * The NPC token #p2103# is inlined to the Taiwan v113 label 瑪麗亞 (Maria),
 * keeping the original red highlight via #r…#k. Name 路卡斯 per v113.
 */
export default {
  target: { source: "original", kind: "npc", id: 12000 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "#r瑪麗亞#k寄來的信差不多該到了,是出了什麼事嗎?嗯…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "你把我的回信平安交給#r瑪麗亞#k了嗎?謝謝你~這麼說,#r瑪麗亞#k送了你一份禮物?哈哈…瑪麗亞做帽子的手藝可是數一數二的呢…",
      options: [],
    },
  ],
};
