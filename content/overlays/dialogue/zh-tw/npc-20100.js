/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 20100 — Yoona (尤娜), an
 * aspiring young adventurer on Maple Island. Scriptless talker; source is the
 * GMS v83 String.wz default-talk lines (Npc.img/20100/d0,d1). See npc-2000.js
 * for the scriptless-talker seam rationale. (Taiwan v113 ships no d0/d1 for this
 * NPC, so the lines are a direct faithful translation of the GMS v83 source.)
 *
 * Source (GMS v83):
 *   d0 "When will I be able to explore the bigger world outside of Maple Island?"
 *   d1 "Even if it is Orange Mushroom, not Red Snail, It doesn't bother me a bit.
 *       I have been training with Maya for a long time! ^^ Oh, this is a secret
 *       just between you and me!"
 * Proper nouns reconciled to Taiwan v113 labels: Maple Island → 楓之島, Red Snail
 * (mob 100100) → 嫩寶, Orange Mushroom (mob 1210102) → 菇菇寶貝, Maya (NPC
 * 1012101) → 瑪亞. Name 尤娜 per v113.
 */
export default {
  target: { source: "original", kind: "npc", id: 20100 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我什麼時候才能離開#b楓之島#k,到外面更廣大的世界闖一闖呢?",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "就算對手不是#b嫩寶#k,而是#b菇菇寶貝#k,我也一點都不怕。我可是跟著#b瑪亞#k修練了好一陣子呢!^^ 喔,這是只屬於你和我之間的秘密喔!",
      options: [],
    },
  ],
};
