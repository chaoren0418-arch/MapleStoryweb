/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2131007 — 營地劍士 (樹幹).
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
  target: { source: "original", kind: "npc", id: 2131007 },
  strings: [
    {
      from: "These monsters are a piece of cake! One hit with my sword and I will kill them... better get a sword first.#b\r\n#L0#Hey, take these tree trunks. You can build a better sword with them.#l",
      to: "這些怪物根本是小菜一碟!我一劍就能把牠們解決掉……不過最好先弄把劍。#b\r\n#L0#嘿,拿去這些樹幹。你可以用它們打造出更好的劍。#l",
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
