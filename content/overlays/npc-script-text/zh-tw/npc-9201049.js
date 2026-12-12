/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201049 — 婚禮返回 NPC.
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
  target: { source: "original", kind: "npc", id: 9201049 },
  strings: [
    {
      from: "Hey there, did you enjoy the wedding? I will head you back to #bAmoria#k now.",
      to: "嘿,你享受這場婚禮了嗎?我現在就送你回#b阿摩利亞#k。",
    },
    {
      from: "You just received an Onyx Chest. Search for #b#p9201014##k, she is at the top of Amoria, she knows how to open these.",
      to: "你剛收到了一個瑪瑙寶箱。去找#b#p9201014##k,她在阿摩利亞的頂端,她知道怎麼打開這些箱子。",
    },
    {
      from: "Please make room on your ETC inventory to receive the Onyx Chest.",
      to: "請在你的其他類道具欄空出位子來領取瑪瑙寶箱。",
    },
  ],
};
