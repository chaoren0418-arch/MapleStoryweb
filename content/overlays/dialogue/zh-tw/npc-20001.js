/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 20001 — Bari (白瑞德), a
 * Maple Island craftsman (Pio's nephew). Scriptless talker; source is the GMS
 * v83 String.wz default-talk lines (Npc.img/20001/d0,d1). See npc-2000.js for
 * the scriptless-talker seam rationale. (Taiwan v113 ships no d0/d1 for this
 * NPC, so the lines are a direct faithful translation of the GMS v83 source.)
 *
 * Source (GMS v83):
 *   d0 "I am good at making anything! Since my uncle is Pio in Amherst, he used
 *       to teach me lots of things when I was young."
 *   d1 "It might be only few tree branches but it will be a big help when
 *       gathered. It could build a boat that sails over the sea."
 * Proper nouns inlined: Pio → 皮奧 (v113 NPC label), Amherst → 亞美斯 (phonetic,
 * per docs). Name 白瑞德 per v113.
 */
export default {
  target: { source: "original", kind: "npc", id: 20001 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "不管什麼東西我都做得出來!我叔叔是#b亞美斯#k的#b皮奧#k,我小時候他教了我好多東西。",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "別小看這幾根樹枝,收集起來可是大有用處。它們能造出一艘航行大海的船喔。",
      options: [],
    },
  ],
};
