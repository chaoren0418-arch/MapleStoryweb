/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1104200 — 騎士同袍 (前往修煉場的路).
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
  target: { source: "original", kind: "npc", id: 1104200 },
  strings: [
    {
      from: "#b#p1104002##k... The black witch... Trapped me here... There's no time now, she's already on her way to #rattack Ereve#k!",
      to: "#b#p1104002##k……那個黑女巫……把我困在這裡……現在沒時間了,她已經在前往#r攻擊艾蕾普#k的路上了!",
    },
    {
      from: "Fellow Knight, you must reach to #rEreve#k right now, #rthe Empress is in danger#k!! Even in this condition, I can still Magic Warp you there. When you're ready talk to me. #bAre you ready to face Eleanor?#k",
      to: "騎士同袍,你必須立刻趕到#r艾蕾普#k,#r女皇有危險#k!!即使在這種狀態下,我仍然能用魔法把你傳送過去。等你準備好就來找我談。#b你準備好面對艾琳諾了嗎?#k",
    },
    {
      from: "There's someone already challenging her. Please wait awhile.",
      to: "已經有人正在挑戰她了。請稍等一會兒。",
    },
  ],
};
