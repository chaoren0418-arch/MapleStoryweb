/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2131001 — 營地魔法師 (碎石).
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
  target: { source: "original", kind: "npc", id: 2131001 },
  strings: [
    {
      from: "My name is #p2131001#, I am the strongest magician around these parts.#b\r\n#L0#Hey, take these rubbles. You can perform your magic on them.#l",
      to: "我叫#p2131001#,是這一帶最強的魔法師。#b\r\n#L0#嘿,拿去這些碎石。你可以對它們施展你的魔法。#l",
    },
    {
      from: "You don't have enough... I need at least 100.",
      to: "你的數量不夠……我至少需要 100 個。",
    },
    {
      from: "Please make some space in ETC tab.",
      to: "請在其他類道具欄空出一些空間。",
    },
    { from: "Thanks!", to: "謝謝!" },
  ],
};
