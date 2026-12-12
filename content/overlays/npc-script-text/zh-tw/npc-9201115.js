/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201115 — 扭曲主宰 主持.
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
  target: { source: "original", kind: "npc", id: 9201115 },
  strings: [
    {
      from: "... Well played. You overtook the Twisted Masters. Pass through that gate to receive your prizes.",
      to: "……漂亮。你擊垮了扭曲主宰。穿過那道門去領取你的獎品。",
    },
    {
      from: "I wish for your leader to talk to me.",
      to: "我希望你的隊長來跟我談。",
    },
    {
      from: "Welcome to the Twisted Masters' Keep. I will be your host for this evening...",
      to: "歡迎來到扭曲主宰的要塞。今晚由我來招待各位……",
    },
    {
      from: "Tonight, we have a feast of a squad of Maplers.. ahaha...",
      to: "今晚,我們有一桌楓之谷玩家組成的盛宴……啊哈哈……",
    },
    {
      from: "Let our specially trained Master Guardians escort you!",
      to: "讓我們特訓過的主宰守衛來護送你們!",
    },
    {
      from: "Eh. What is this? You've defeated them?",
      to: "欸。這是怎麼回事?你們把牠們打敗了?",
    },
    {
      from: "Well, no matter! The Twisted Masters will be glad to welcome you.",
      to: "好吧,無所謂!扭曲主宰會很樂意迎接你們。",
    },
    {
      from: "Pay no attention to me. The Master Guardians will escort you!",
      to: "別理我。主宰守衛會護送你們!",
    },
    {
      from: "WHAT? Ugh... this can't be happening.",
      to: "什麼?唔……這不可能發生。",
    },
    {
      from: "Pay no attention to me. The Twisted Masters will escort you!",
      to: "別理我。扭曲主宰會護送你們!",
    },
  ],
};
