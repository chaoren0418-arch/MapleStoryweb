/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1022002 — Manji 麥吉, a
 * 勇士之村 (Perion) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1022002/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1022002 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "誰敢妨礙我，我絕對不會饒恕！",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "呼~我還以為是誰，原來是你啊！好吧！那我以後不在叫你毛頭小子了！哈哈...",
      options: [],
    },
  ],
};
