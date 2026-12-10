/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032101 — Rowen the Fairy 妖精 羅雯, a
 * 魔法森林 (Ellinia) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1032101/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032101 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "請問有什麼事嗎？若沒有特別的事情，請不要來妨礙我。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "原來是你啊！多虧你的幫忙，現在已經不再有天使猴襲擊村莊的事情發生了，真的太感謝你了。最近過得好嗎？旅行會不會很辛苦啊？",
      options: [],
    },
  ],
};
