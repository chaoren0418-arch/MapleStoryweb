/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 9101003 — Peter (彼特), a
 * Mushroom Town Training Camp (Maple Road map 2) scriptless default-talk NPC (a
 * flavour twin of the scripted trainer 9101001, which stays on its numeric script
 * because it also grants EXP — an effect the overlay cannot carry).
 *
 * Mixed source per the standing priority: the Taiwan v113 String.wz ships a `d1`
 * for this id, copied verbatim (台版原文照抄, typos kept); it ships no `d0`, so
 * node 0 is translated from the GMS v83 `d0` and aligned to 台版 wording.
 */
export default {
  target: { source: "original", kind: "npc", id: 9101003 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "在踏上旅程之前,你應該好好鍛鍊自己。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "要好好的鍊習打獵的技能唷,這樣才能快速的提昇你的等級。",
      options: [],
    },
  ],
};
