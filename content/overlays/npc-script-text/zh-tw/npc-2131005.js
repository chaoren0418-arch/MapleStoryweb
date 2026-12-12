/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2131005 — 營地取水 (蝸牛殼).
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
  target: { source: "original", kind: "npc", id: 2131005 },
  strings: [
    {
      from: "I wish I had something to hold this water in...#b\r\n#L0#Hey, take these snail shells. You can hold your water with these.#l",
      to: "真希望我有什麼東西可以裝這些水……#b\r\n#L0#嘿,拿去這些蝸牛殼。你可以用它們來裝水。#l",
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
