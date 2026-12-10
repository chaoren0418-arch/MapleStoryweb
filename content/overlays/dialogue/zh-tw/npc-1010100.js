/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1010100 — Rina 麗娜, a
 * 弓箭手村 (Henesys) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1010100/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1010100 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "這村落是由以前四處漂泊的弓箭手聚集起來所營建地，因氣候溫暖，所以怪物也較少出沒，因此是個適合居住的地方。若想要轉職成為弓箭手的話，就可以以去見位在村莊中央地帶的#r赫麗娜#k大人，他應該會幫你完成心願。什麼？你還不曉得#r赫麗娜#k大人啊？他是在很久以前的戰亂中，保衛我們村莊的英雄呢！我們這邊很安全啦！別擔心…應該不會再有戰亂發生。這一切都歸功於大人…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "哎呀！你不是上次代替皮亞，把他借走的物品還給我的勇士嗎？如何？皮亞過得還好嗎？如果有空前往弓箭手村，記得幫我問候皮亞。",
      options: [],
    },
  ],
};
