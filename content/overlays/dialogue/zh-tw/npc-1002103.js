/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1002103 — Captain Al
 * (領袖阿爾), the 維多利亞港 (Lith Harbor) Family-system flavour NPC. Scriptless
 * default-talk NPC (no Family service is implemented server-side, so there is no
 * effect to drop); source is the GMS v83 String.wz Npc.img/1002103/d0,d1,
 * reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1002103 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "試著進行家族活動吧,你就會知道這世界有多美好…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "你好,我是領袖阿爾。擔任家族首領的位子已經30年了。對家族有任何疑問嗎?",
      options: [],
    },
  ],
};
