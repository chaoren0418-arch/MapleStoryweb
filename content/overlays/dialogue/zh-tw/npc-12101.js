/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 12101 — Rain (瑞恩),
 * Maple Road: Amherst (map 1010000).
 *
 * Faithful translation of the pure-text three-page talk in
 * infra/gameplay-definitions/npc/12101.js (cm.sendNext → sendNextPrev →
 * sendPrev, then dispose). The upstream script has no gameplay effect, so the
 * overlay reproduces the paged talk with forward "繼續" navigation and ends on
 * the final page.
 *
 * Proper nouns use canonical Taiwan 新楓之谷 names reconciled against the active
 * String.wz: Southperry 楓之港, Victoria Island 維多利亞島, Perion 勇士之村.
 * Amherst is a Maple Island town with no stable v113 label (the v113 map id was
 * reused after Big Bang); it is rendered phonetically as 亞美斯. See
 * docs/i18n-npc-dialogue.md.
 */
export default {
  target: { source: "original", kind: "npc", id: 12101 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "這座城鎮叫做 #b亞美斯#k,位在楓之島的東北方。你知道楓之島是給初心者待的地方吧?真慶幸這一帶只有一些弱小的怪物。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "如果你想變得更強,就到有港口的 #b楓之港#k 去。搭上那艘巨大的船,前往名叫 #b維多利亞島#k 的地方。那裡大得跟這座小島完全沒得比。",
      options: [{ label: "繼續", next: 2 }],
    },
    {
      id: 2,
      text: "在維多利亞島上,你可以選擇自己的職業。那地方叫做 #b勇士之村#k…?聽說那是一座荒涼空曠、住著勇士們的城鎮。一片高地…那會是什麼樣的地方呢?",
      options: [],
    },
  ],
};
