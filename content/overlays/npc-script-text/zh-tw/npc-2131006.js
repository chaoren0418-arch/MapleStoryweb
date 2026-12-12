/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2131006 — 營地傷兵 (野豬皮).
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
  target: { source: "original", kind: "npc", id: 2131006 },
  strings: [
    {
      from: "The monsters are advancing.. I can't fight. I was badly injured by the Primitive Boars...#b\r\n#L0#Hey, take these boar hides. You can recover from them.#l",
      to: "怪物正在逼近……我沒辦法戰鬥。我被原始野豬重創了……#b\r\n#L0#嘿,拿去這些野豬皮。你可以靠它們來恢復。#l",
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
