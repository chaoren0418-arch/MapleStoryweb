/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032106 — Wing the Fairy
 * (妖精維英), a 魔法森林 (Ellinia) fairy. Scriptless default-talk NPC. The Taiwan
 * v113 String.wz ships only "..." placeholders for this id, so the GMS v83
 * Npc.img/1032106/d0,d1 lines are translated directly.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032106 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我有一大堆工作要做!",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "目前請不要來打擾我,感激不盡。",
      options: [],
    },
  ],
};
