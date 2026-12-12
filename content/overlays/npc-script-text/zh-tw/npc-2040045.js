/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040045 — 獎勵關卡 NPC.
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
  target: { source: "original", kind: "npc", id: 2040045 },
  strings: [
    {
      from: "Wise choice. Who wouldn't want free mesos from the #bBonus Stage#k?",
      to: "明智的選擇。誰不想從#b獎勵關卡#k拿免費的楓幣呢?",
    },
    {
      from: "Would you like to leave the bonus stage?",
      to: "你想離開獎勵關卡嗎?",
    },
  ],
};
