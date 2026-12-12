/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040025 — 第二伊奧斯之石.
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
  target: { source: "original", kind: "npc", id: 2040025 },
  strings: [
    {
      from: "You can use #bEos Rock Scroll#k to activate #bSecond Eos Rock#k. Which of these rocks would you like to teleport to?#b\r\n#L0#First Eos Rock (100th Floor)#l\r\n#L1#Third Eos Rock (41st Floor)#l",
      to: "你可以使用#b伊奧斯之石卷軸#k來啟動#b第二伊奧斯之石#k。你想傳送到以下哪一塊石頭?#b\r\n#L0#第一伊奧斯之石(100 樓)#l\r\n#L1#第三伊奧斯之石(41 樓)#l",
    },
    {
      from: "There's a rock that will enable you to teleport to #bFirst Eos Rock or Third Eos Rock#k, but it cannot be activated without the scroll.",
      to: "有一塊石頭能讓你傳送到#b第一伊奧斯之石或第三伊奧斯之石#k,但少了卷軸就無法啟動。",
    },
    {
      from: "You can use #bEos Rock Scroll#k to activate #bSecond Eos Rock#k. Will you teleport to #bFirst Eos Rock#k at the 100th Floor?",
      to: "你可以使用#b伊奧斯之石卷軸#k來啟動#b第二伊奧斯之石#k。你要傳送到位於 100 樓的#b第一伊奧斯之石#k嗎?",
    },
    {
      from: "You can use #bEos Rock Scroll#k to activate #bSecond Eos Rock#k. Will you teleport to #bThird Eos Rock#k at the 41st Floor?",
      to: "你可以使用#b伊奧斯之石卷軸#k來啟動#b第二伊奧斯之石#k。你要傳送到位於 41 樓的#b第三伊奧斯之石#k嗎?",
    },
  ],
};
