/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1012102 — Pia (皮亞), a
 * 弓箭手村 (Henesys) villager troubled by Blue Mushrooms. Scriptless default-talk
 * NPC; source is the GMS v83 String.wz Npc.img/1012102/d0,d1, reconciled to the
 * Taiwan v113 wording. Token inlined: #o2220100# → 藍菇菇 (Blue Mushroom).
 */
export default {
  target: { source: "original", kind: "npc", id: 1012102 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "哇…真是氣死人了!可惡的藍菇菇!我絕對不會饒恕的…你是旅行者嗎?",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "上次真是太感謝你了,多虧你的幫忙,最近藍菇菇的數量減少不少喔!對了!送你的卷軸還好用嗎?",
      options: [],
    },
  ],
};
