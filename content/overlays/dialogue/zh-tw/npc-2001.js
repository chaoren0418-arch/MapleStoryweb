/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2001 — Sen (桑), a hungry
 * boy in the Maple Island beginner town. Scriptless talker; source is the GMS
 * v83 String.wz default-talk lines (Npc.img/2001/d0,d1). See npc-2000.js for the
 * scriptless-talker seam rationale.
 *
 * Source (GMS v83):
 *   d0 "There is nothing to eat in here~ oh..."
 *   d1 "What did my sister say? oh~ I am so hungry..."
 * Name reconciled to Taiwan v113 label 桑.
 */
export default {
  target: { source: "original", kind: "npc", id: 2001 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "這裡根本沒東西可以吃~唉…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "我姊姊剛才說了什麼?唉~我肚子好餓…",
      options: [],
    },
  ],
};
