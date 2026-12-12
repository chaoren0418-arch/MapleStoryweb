/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040026 — 第三伊奧斯之石.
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
  target: { source: "original", kind: "npc", id: 2040026 },
  strings: [
    {
      from: "You can use #bEos Rock Scroll#k to activate #bThird Eos Rock#k. Which of these rocks would you like to teleport to?#b\r\n#L0#Second Eos Rock (71st Floor)#l\r\n#L1#Fourth Eos Rock (1st Floor)#l",
      to: "你可以使用#b伊奧斯之石卷軸#k來啟動#b第三伊奧斯之石#k。你想傳送到以下哪一塊石頭?#b\r\n#L0#第二伊奧斯之石(71 樓)#l\r\n#L1#第四伊奧斯之石(1 樓)#l",
    },
    {
      from: "There's a rock that will enable you to teleport to #bSecond Eos Rock or Fourth Eos Rock#k, but it cannot be activated without the scroll.",
      to: "有一塊石頭能讓你傳送到#b第二伊奧斯之石或第四伊奧斯之石#k,但少了卷軸就無法啟動。",
    },
    {
      from: "You can use #bEos Rock Scroll#k to activate #bThird Eos Rock#k. Will you teleport to #bSecond Eos Rock#k at the 71st Floor?",
      to: "你可以使用#b伊奧斯之石卷軸#k來啟動#b第三伊奧斯之石#k。你要傳送到位於 71 樓的#b第二伊奧斯之石#k嗎?",
    },
    {
      from: "You can use #bEos Rock Scroll#k to activate #bThird Eos Rock#k. Will you teleport to #bFourth Eos Rock#k at the 1st Floor?",
      to: "你可以使用#b伊奧斯之石卷軸#k來啟動#b第三伊奧斯之石#k。你要傳送到位於 1 樓的#b第四伊奧斯之石#k嗎?",
    },
  ],
};
