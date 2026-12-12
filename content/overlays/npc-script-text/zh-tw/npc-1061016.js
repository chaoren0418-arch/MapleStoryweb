/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1061016 — 巴洛古皮革兌換 NPC.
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
  target: { source: "original", kind: "npc", id: 1061016 },
  strings: [
    {
      from: "Hello, #h0#. I can exchange your Balrog Leathers.\r\n\r\n#r#L1#Redeem items#l#k",
      to: "你好,#h0#。我可以替你兌換巴洛古皮革。\r\n\r\n#r#L1#兌換道具#l#k",
    },
    { from: "Please make room", to: "請空出位置" },
    { from: "You don't have enough leathers.", to: "你的皮革不夠。" },
    { from: "Thank you for your redemption", to: "謝謝你的兌換" },
  ],
};
