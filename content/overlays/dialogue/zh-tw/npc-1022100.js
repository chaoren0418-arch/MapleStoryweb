/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 1022100 — Sophia (索非亞), a
 * 勇士之村 (Perion) potion-maker. Scriptless default-talk NPC; source is the GMS
 * v83 String.wz Npc.img/1022100/d0,d1, reconciled to the Taiwan v113 wording.
 * Token inlined (only #b highlight kept): #t4031004# → 閃耀的石頭 (Shining Stone).
 */
export default {
  target: { source: "original", kind: "npc", id: 1022100 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "啊~我也好想去旅行喔!每天只能在這種地方工作,這實在太不像話了!都是因為我媽在這裡開了間雜貨店,害我每天只能在這裡製作藥水~唉…我怎麼這麼苦命啊!",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "#b閃耀的石頭#k用在哪裡了啊?也對…那石頭是人人都想擁有的東西。但因為需要的材料實在太多了,所以到目前為止,你是第一個把所有材料全部蒐集齊全的人!總之希望你好好利用…",
      options: [],
    },
  ],
};
