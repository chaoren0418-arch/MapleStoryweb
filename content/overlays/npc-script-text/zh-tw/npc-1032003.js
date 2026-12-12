/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1032003 — 謝恩 Shane(忍耐的森林入口).
 *
 * SELF-TRANSLATED (自譯, 2026-12-12 政策). Scripted (effect) NPC: the compiled
 * numeric script still runs — shop/quest/job/warp/grant unaffected — and only
 * its display text is swapped (server/src/interaction-npc.js localizeScriptText,
 * matched on exact English source). `from` is the verbatim string the script
 * hands to cm.send*; `to` is the 台版新楓之谷 localization. Dynamic/interpolated
 * lines are omitted (left English). Generated scaffold:
 * client/tools/npc-script-text-overlays.js.
 */
export default {
  target: { source: "original", kind: "npc", id: 1032003 },
  strings: [
    {
      from: "You must be a higher level to enter the Forest of Patience.",
      to: "你必須達到更高的等級才能進入忍耐的森林。",
    },
    {
      from: "Hi, i'm Shane. I can let you into the Forest of Patience for a small fee. Would you like to enter for #b5000#k mesos?",
      to: "嗨,我是謝恩。只要付一點費用,我就能讓你進入忍耐的森林。要用#b5000#k楓幣進入嗎?",
    },
    { from: "Alright, see you next time.", to: "好的,下次見。" },
    {
      from: "Sorry but it doesn't like you have enough mesos!",
      to: "抱歉,你的楓幣好像不夠!",
    },
  ],
};
