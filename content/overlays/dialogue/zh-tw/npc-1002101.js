/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1002101 — Olaf (v113 label
 * 坤), a 維多利亞港 (Lith Harbor) resident who urges newcomers to pick a job.
 * Scriptless default-talk NPC. The Taiwan v113 String.wz ships no d0/d1 for this
 * id, so the GMS v83 Npc.img/1002101/d0,d1 lines are translated directly.
 */
export default {
  target: { source: "original", kind: "npc", id: 1002101 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "看看我~你想不想變得跟我一樣強壯呢?",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "現在,是時候決定你要選擇四種職業中的哪一種了。",
      options: [],
    },
  ],
};
