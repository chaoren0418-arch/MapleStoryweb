/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2007 — Maple Administrator
 * (楓之谷管理者), Maple Road (map 10000). Clicking him offers to skip the tutorial
 * and warp straight to 維多利亞港 (Lith Harbor, map 104000000).
 *
 * Source priority: the Taiwan TWMSv113 script (參考資源/TWMSv113/scripts/npc/2007.js)
 * is a post-Big-Bang no-op (`cm.dispose()`), and v113 String.wz ships no d0 — so
 * the lines are translated from the GMS v83 script
 * (infra/gameplay-definitions/npc/2007.js) and aligned to 台版 proper nouns
 * (Lith Harbor → 維多利亞港). The warp is carried by the authored-dialogue warp
 * effect: the "前往" option is terminal and declares
 * `effect:{ kind:"warp", mapId:104000000, portal:0 }`, re-validated by the server
 * against the live catalog — mirroring the v83 `cm.warp(104000000, 0)`.
 */
export default {
  target: { source: "original", kind: "npc", id: 2007 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "你想要跳過新手教學,直接前往維多利亞港嗎?",
      options: [
        {
          label: "好,直接前往維多利亞港",
          next: null,
          effect: { kind: "warp", mapId: 104000000, portal: 0 },
        },
        { label: "不用了", next: 1 },
      ],
    },
    {
      id: 1,
      text: "祝你旅途愉快!",
      options: [],
    },
  ],
};
