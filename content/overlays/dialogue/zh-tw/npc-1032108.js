/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032108 — Reef 利普, a
 * 魔法森林 (Ellinia) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1032108/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032108 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "…是從什麼時候開始呢…已經習慣於犯下罪孽…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "若我說對不起…真的會接受我的抱歉嗎？",
      options: [],
    },
  ],
};
