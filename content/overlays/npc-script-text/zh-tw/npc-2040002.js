/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040002 — 娃娃屋入口 NPC.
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
  target: { source: "original", kind: "npc", id: 2040002 },
  strings: [
    {
      from: "The pendulum is hidden inside a dollhouse that looks different than the others.",
      to: "鐘擺藏在一間和其他娃娃屋長得不一樣的娃娃屋裡。",
    },
    {
      from: "Someone else is already searching the area. Please wait until the area is cleared.",
      to: "已經有其他人在這個區域搜尋了。請等到該區域清空再來。",
    },
    {
      from: "We are not allowed to let the general public wander past this point.",
      to: "我們不能讓一般人越過這一點繼續閒逛。",
    },
    {
      from: "Are you ready to enter the dollhouse map?",
      to: "你準備好進入娃娃屋地圖了嗎?",
    },
    {
      from: "Hmm... The DollHouse is being challenged already, it seems. Try again later.",
      to: "嗯……看來娃娃屋已經有人在挑戰了。晚點再試吧。",
    },
  ],
};
