/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1092010 — 藏寶圖船員(鯨魚號).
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
  target: { source: "original", kind: "npc", id: 1092010 },
  strings: [
    { from: "(Scratch scratch...)", to: "(搔啊搔……)" },
    {
      from: "Hey, nice #bTreasure Map#k you have there? #rCan I keep it#k for the Nautilus crew, if you don't need it any longer?",
      to: "嘿,你那張#b藏寶圖#k不錯嘛?如果你不再需要了,#r能不能讓我#k留給鯨魚號的船員?",
    },
  ],
};
