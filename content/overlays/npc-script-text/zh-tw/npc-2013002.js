/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2013002 — 密涅瓦 (出口).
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
  target: { source: "original", kind: "npc", id: 2013002 },
  strings: [
    {
      from: "I have lifted the spell that was blocking the access to the tower's jail storages. You may find some goodies down there... Alternatively, you may want to be leaving now. Are you ready to exit?",
      to: "我已經解除了封鎖高塔監牢儲藏室通道的咒語。你或許能在下面找到些好東西……或者,你也許想現在就離開。你準備好離開了嗎?",
    },
    { from: "So, are you ready to exit?", to: "那麼,你準備好離開了嗎?" },
    {
      from: "Thank you for not only restoring the statue, but rescuing me, Minerva, from the entrapment. May the blessing of the goddess be with you till the end... As a token of gratitude, please accept this memento for your bravery.",
      to: "謝謝你不只修復了雕像,還把我——密涅瓦——從囚禁中救了出來。願女神的祝福伴你到最後……為表謝意,請收下這份紀念物,作為對你勇氣的回報。",
    },
    {
      from: "Please make room on your inventory first.",
      to: "請先在你的道具欄空出位子。",
    },
  ],
};
