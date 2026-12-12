/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2131003 — 營地醫護 (黑色孢子).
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
  target: { source: "original", kind: "npc", id: 2131003 },
  strings: [
    {
      from: "So many injuries, so little medicine...#b\r\n#L0#Hey, take these black spores. You can make better medicine with them.#l",
      to: "這麼多傷患,藥卻這麼少……#b\r\n#L0#嘿,拿去這些黑色孢子。你可以用它們做出更好的藥。#l",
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
