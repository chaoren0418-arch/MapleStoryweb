/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 20002 — Biggs (比格斯), a
 * Maple Island resident saving up to start a business. Scriptless talker; source
 * is the GMS v83 String.wz default-talk lines (Npc.img/20002/d0,d1). See
 * npc-2000.js for the scriptless-talker seam rationale.
 *
 * Source (GMS v83):
 *   d0 "I can't stay in this town forever. Is there anyone who can help me?"
 *   d1 "Thanks for the last time. Now, if I get just little more money, I
 *       probably can start the business. Are you still using the weapon, which I
 *       gave you?"
 * Name reconciled to the Taiwan v113 label 比格斯.
 */
export default {
  target: { source: "original", kind: "npc", id: 20002 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "我可不能永遠待在這座村莊裡。有沒有人願意幫幫我呢?",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "上次真是謝謝你了。現在只要再多存一點錢,我大概就能開始做生意了。我之前給你的武器,你還在用嗎?",
      options: [],
    },
  ],
};
