/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2060100 — 海女巫 卡爾塔.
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
  target: { source: "original", kind: "npc", id: 2060100 },
  strings: [
    {
      from: "In order to open the crack of dimension you will have to posess one piece of Miniature Pianus. Those could be gained by defeating a Pianus.",
      to: "想要開啟次元的裂縫,你必須擁有一塊迷你派安。那些可以藉由擊敗派安取得。",
    },
    {
      from: "I'm #bCarta the sea-witch.#k Don't fool around with me, as I'm known for my habit of turning people into worms.",
      to: "我是#b海女巫 卡爾塔。#k別跟我胡鬧,我可是以把人變成蟲子的習性聞名的。",
    },
  ],
};
