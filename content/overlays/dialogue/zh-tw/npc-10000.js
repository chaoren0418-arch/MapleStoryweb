/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 10000 — Pio (皮奧), the
 * Amherst collector who explains job advancement to new Maple Island players.
 * Scriptless talker; source is the GMS v83 String.wz default-talk lines
 * (Npc.img/10000/d0,d1). See npc-2000.js for the scriptless-talker seam
 * rationale.
 *
 * Source (GMS v83):
 *   d0 "Hmmm... I guess these things must be very useful in some places..."
 *   d1 "Ah! You are the one who collected stuff for me. You will get to have a
 *       job, soon. Oh, you didn't know that? If you get to the lv. 8, you can be
 *       a Magician. Also, you should be at least lv. 10 to become a Bowman, a
 *       Warrior, a Thief, and a Pirate. You cannot do those in this Island, so
 *       take a ship from the South Perry and go to the Victoria Island."
 * Proper nouns reconciled to the locked set (South Perry → 楓之港, Victoria
 * Island → 維多利亞島). Name 皮奧 per v113. Original #b/#r/#k highlights kept.
 */
export default {
  target: { source: "original", kind: "npc", id: 10000 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "嗯…我想這些東西在某些地方應該很有用處吧…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "啊!你就是幫我蒐集東西的人啊。你很快就能轉職了喔。喔,你還不知道嗎?只要達到 #b8級就能轉職成法師#k;而要成為 #b劍士、弓箭手、盜賊或海盜,至少得達到10級#k。這些都沒辦法在這座島上進行,所以記得到 #r楓之港#k 搭船前往維多利亞島。",
      options: [],
    },
  ],
};
