/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040027 — 第四伊奧斯之石.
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
  target: { source: "original", kind: "npc", id: 2040027 },
  strings: [
    {
      from: "You can use #bEos Rock Scroll#k to activate #bFourth Eos Rock#k. Will you head over to #bThird Eos Rock#k at the 41st floor?",
      to: "你可以使用#b伊奧斯之石卷軸#k來啟動#b第四伊奧斯之石#k。你要前往位於 41 樓的#b第三伊奧斯之石#k嗎?",
    },
    {
      from: "There's a rock that will enable you to teleport to #bThird Eos Rock#k, but it cannot be activated without the scroll.",
      to: "有一塊石頭能讓你傳送到#b第三伊奧斯之石#k,但少了卷軸就無法啟動。",
    },
  ],
};
