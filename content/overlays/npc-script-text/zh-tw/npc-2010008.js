/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2010008 — 公會標誌管理員(天空之城).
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
  target: { source: "original", kind: "npc", id: 2010008 },
  strings: [
    {
      from: "What would you like to do?\r\n#b#L0#Create/Change your Guild Emblem#l#k",
      to: "你想做什麼?\r\n#b#L0#建立/變更你的公會標誌#l#k",
    },
    {
      from: "Creating or changing Guild Emblem costs #b 5000000 mesos#k, are you sure you want to continue?",
      to: "建立或變更公會標誌要花費#b5000000楓幣#k,你確定要繼續嗎?",
    },
    {
      from: "You must be the Guild Leader to change the Emblem. Please tell your leader to speak with me.",
      to: "你必須是會長才能變更標誌。請叫你的會長來跟我說話。",
    },
  ],
};
