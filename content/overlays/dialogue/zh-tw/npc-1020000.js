/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1020000 — Blackbull 酋長, a
 * 勇士之村 (Perion) scriptless default-talk NPC.
 *
 * Text is copied verbatim from the Taiwan v113 String.wz Npc.img/1020000/d0,d1
 * (台版原文照抄); dependency tokens are inlined to the v113 繁中 name and only
 * #b/#r/#k highlights kept. 台版 source typos, if any, are reproduced as-is.
 */
export default {
  target: { source: "original", kind: "npc", id: 1020000 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "家族的人數越來越多了，看來需要將房子重新整修一翻…但材料有點不夠",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "喔喔~原來是你啊！上次真的太感謝你了。多虧你的幫忙，房子的整修作業正在順利進行中喔！等完成之後一定會邀請你來坐坐，在那之前記得要保重身子喔！",
      options: [],
    },
  ],
};
