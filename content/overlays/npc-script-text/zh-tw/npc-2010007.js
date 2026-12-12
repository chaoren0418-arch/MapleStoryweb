/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2010007 — 公會管理員(天空之城).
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
  target: { source: "original", kind: "npc", id: 2010007 },
  strings: [
    {
      from: "What would you like to do?\r\n#b#L0#Create a Guild#l\r\n#L1#Disband your Guild#l\r\n#L2#Increase your Guild's capacity#l#k",
      to: "你想做什麼?\r\n#b#L0#建立公會#l\r\n#L1#解散你的公會#l\r\n#L2#增加你公會的容量#l#k",
    },
    {
      from: "You may not create a new Guild while you are in one.",
      to: "你在公會中時,無法建立新公會。",
    },
    {
      from: "Creating a Guild costs #b 1500000 mesos#k, are you sure you want to continue?",
      to: "建立公會要花費#b1500000楓幣#k,你確定要繼續嗎?",
    },
    {
      from: "You can only disband a Guild if you are the leader of that Guild.",
      to: "只有身為會長,你才能解散該公會。",
    },
    {
      from: "Are you sure you want to disband your Guild? You will not be able to recover it afterward and all your GP will be gone.",
      to: "你確定要解散你的公會嗎?之後將無法復原,你所有的公會點數(GP)也會消失。",
    },
    {
      from: "You can only increase your Guild's capacity if you are the leader.",
      to: "只有身為會長,你才能增加公會的容量。",
    },
  ],
};
