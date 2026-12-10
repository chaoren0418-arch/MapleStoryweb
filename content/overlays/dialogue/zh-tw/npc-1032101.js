/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1032101 — Rowen the Fairy
 * (妖精 羅雯), a 魔法森林 (Ellinia) fairy. Scriptless default-talk NPC; source is
 * the GMS v83 String.wz Npc.img/1032101/d0,d1, reconciled to the Taiwan v113
 * wording. Token inlined: #o4230101# → 天使猴 (Luster Pixie / Angel Monkey).
 */
export default {
  target: { source: "original", kind: "npc", id: 1032101 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "請問有什麼事嗎?若沒有特別的事情,請不要來妨礙我。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "原來是你啊!多虧你的幫忙,現在已經不再有天使猴襲擊村莊的事情發生了,真的太感謝你了。最近過得好嗎?旅行會不會很辛苦啊?",
      options: [],
    },
  ],
};
