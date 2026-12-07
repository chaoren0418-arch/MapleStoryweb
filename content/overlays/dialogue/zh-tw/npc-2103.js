/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2103 — Maria (瑪麗亞), a
 * Maple Island letter-carrier flavour NPC. Scriptless talker; source is the GMS
 * v83 String.wz default-talk lines (Npc.img/2103/d0,d1). See npc-2000.js for the
 * scriptless-talker seam rationale.
 *
 * Source (GMS v83):
 *   d0 "I should bring this to #m1010000#... What should I do... hmm..."
 *   d1 "Now I can deliver important news to the town. Thanks a lot. Are you
 *       using the hat, I gave you? How is that? Pretty good, huh?"
 * The map token #m1010000# (Amherst) is inlined phonetically as 亞美斯 (per
 * docs/i18n-npc-dialogue.md: Maple Island towns have no stable v113 label).
 * Name 瑪麗亞 per v113.
 */
export default {
  target: { source: "original", kind: "npc", id: 2103 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我得把這個送到#b亞美斯#k…該怎麼辦才好呢…嗯…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "多虧有你,重要的消息才能順利傳到村莊,真是太感謝了。我送你的帽子有在用嗎?如何?那東西很不錯吧?",
      options: [],
    },
  ],
};
