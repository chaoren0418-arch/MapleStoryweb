/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2101 — 希娜 (Heena),
 * Maple Road: lower level of the training camp (map 2). She takes a beginner
 * out of the training camp.
 *
 * WARP-EFFECT PILOT. The dialogue text is copied verbatim from the Taiwan
 * TWMSv113 script (參考資源/TWMSv113/scripts/npc/2101.js), which already ships
 * these lines in 繁體中文; nothing is invented. Flow: a yes/no, then on yes a
 * confirmation line and `cm.warp(3, 0)` — a field transition to map 3
 * (菇菇村訓練所出口). The warp option declares
 * `effect: { kind:"warp", mapId, portal }`, which the server re-validates
 * against the live catalog and commits through the same field-transition
 * authority the numeric script uses. Declining reproduces the v113 sendOk line.
 * See docs/i18n-npc-dialogue.md (Effects schema).
 */
export default {
  target: { source: "original", kind: "npc", id: 2101 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "你完成你的訓練了嘛? 如果你想要離開的話，我可以帶你離開。",
      options: [
        { label: "好,帶我離開", next: 1 },
        { label: "還沒", next: 2 },
      ],
    },
    {
      id: 1,
      text: "那我要帶你離開這裡， 加油！",
      options: [
        {
          label: "出發",
          next: null,
          effect: { kind: "warp", mapId: 3, portal: 0 },
        },
      ],
    },
    {
      id: 2,
      text: "沒完成新手訓驗嘛? 如果想要離開這裡, 請不要吝嗇的告訴我。.",
      options: [],
    },
  ],
};
