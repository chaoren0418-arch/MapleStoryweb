/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 20000 — John (約翰), a Maple
 * Island resident with a flower errand. Scriptless talker; source is the GMS v83
 * String.wz default-talk lines (Npc.img/20000/d0,d1). See npc-2000.js for the
 * scriptless-talker seam rationale.
 *
 * Source (GMS v83):
 *   d0 "Is there anyone who can help me? Well... I would like to go by myself,
 *       but as you can see, I have lots of stuff to do..."
 *   d1 "You are the one, who brought the flower to me. Again, thanks a lot..
 *       Feel free to stay in this town."
 * Name reconciled to the Taiwan v113 label 約翰.
 */
export default {
  target: { source: "original", kind: "npc", id: 20000 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "有沒有人能幫幫我呢?唉…我也想親自跑一趟,可是你也看到了,我手邊有一堆事情要忙…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "你就是幫我把花帶來的人啊。再次謝謝你…請在這座村莊好好歇息吧。",
      options: [],
    },
  ],
};
