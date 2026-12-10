/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012101 — Maya (瑪亞), the
 * 弓箭手村 (Henesys) housewife. Scriptless default-talk NPC (her quests, if any,
 * still surface as menu offers alongside this talk route); source is the GMS v83
 * String.wz Npc.img/1012101/d0,d1, reconciled to the Taiwan v113 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 1012101 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "咳…咳…唉~真是頭痛,沒有人願意幫我嗎?",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "上次真是太感謝你了,多虧你的幫忙我才能恢復健康!這一切都是你的功勞喔…話說回來,你有在使用我贈送你的斗笠嗎?",
      options: [],
    },
  ],
};
