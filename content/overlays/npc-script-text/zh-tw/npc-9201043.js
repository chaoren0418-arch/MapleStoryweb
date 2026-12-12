/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201043 — 大力士阿摩斯 (阿摩利亞挑戰).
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
  target: { source: "original", kind: "npc", id: 9201043 },
  strings: [
    {
      from: "My name is Amos the Strong. What would you like to do?\r\n#b#L0#Enter the Amorian Challenge!!#l\r\n#L1#Trade 10 Keys for a Ticket!#l\r\n#k",
      to: "我叫大力士阿摩斯。你想做什麼?\r\n#b#L0#進入阿摩利亞挑戰!!#l\r\n#L1#用 10 把鑰匙換一張門票!#l\r\n#k",
    },
    { from: "Ok come back when you're ready.", to: "好,等你準備好了再回來。" },
    {
      from: "So you would like to enter the #bEntrance#k?",
      to: "所以你想進入#b入口#k?",
    },
    {
      from: "You must have an Entrance Ticket to enter.",
      to: "你必須有一張入場券才能進入。",
    },
    {
      from: "You already have an Entrance Ticket!",
      to: "你已經有一張入場券了!",
    },
    { from: "So you would like a Ticket?", to: "所以你想要一張門票?" },
    { from: "Please get me 10 Keys first!", to: "請先幫我弄到 10 把鑰匙!" },
  ],
};
