/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2005 — Sam (桑姆), a Maple
 * Island beginner-town resident. Scriptless talker; source is the GMS v83
 * String.wz default-talk lines (Npc.img/2005/d0,d1). See npc-2000.js for the
 * scriptless-talker seam rationale.
 *
 * Source (GMS v83):
 *   d0 "huh? My name is Sam..."
 *   d1 "So you did see Mia huh?"
 * Names reconciled to Taiwan v113 labels 桑姆 / 麥加 (the GMS "Mia" is NPC 12100
 * Mai, labelled 麥加 in v113; Sam's v113 d1 corroborates "看來你有遇到麥加喔").
 */
export default {
  target: { source: "original", kind: "npc", id: 2005 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "嗯?我叫做桑姆…",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "這麼說,你有遇到#b麥加#k囉?",
      options: [],
    },
  ],
};
