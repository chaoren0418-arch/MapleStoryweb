/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 2006 — Tienk (迪昂克), a
 * salesman flavour NPC in the Maple Island beginner town. Scriptless talker;
 * source is the GMS v83 String.wz default-talk lines (Npc.img/2006/d0,d1). See
 * npc-2000.js for the scriptless-talker seam rationale.
 *
 * Source (GMS v83) — d0 and d1 are byte-identical:
 *   d0 = d1 "Hey there, my name is Tienk, and I only recommend the best of the best!"
 * Because both pages carry the same sentence, this overlay renders a single
 * terminal node (the player reads the identical line once). Name reconciled to
 * the Taiwan v113 label 迪昂克.
 */
export default {
  target: { source: "original", kind: "npc", id: 2006 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "嗨,我叫迪昂克,我只推薦最頂級的好東西!",
      options: [],
    },
  ],
};
