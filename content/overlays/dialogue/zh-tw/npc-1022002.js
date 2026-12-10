/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1022002 — Manji (麥吉), a
 * 勇士之村 (Perion) warrior. Scriptless default-talk NPC; source is the GMS v83
 * String.wz Npc.img/1022002/d0,d1, reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1022002 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "誰敢妨礙我,我絕對不會饒恕!",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "呼~我還以為是誰,原來是你啊!好吧!那我以後不再叫你毛頭小子了!哈哈…",
      options: [],
    },
  ],
};
