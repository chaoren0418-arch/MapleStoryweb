/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1052125 — 購物中心 VIP 區看守.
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
  target: { source: "original", kind: "npc", id: 1052125 },
  strings: [
    {
      from: "Hold up! Access to this area is limited due to remodeling. I can only allow people who meet certain conditions to enter here.#b\n\r\n#L0#I'm helping #eBlake#n right now.#l\r\n#L1#I'm a #rVIP#b at this shopping Center!#l",
      to: "等一下!這一帶因為改裝而限制進入。我只能讓符合特定條件的人進來。#b\n\r\n#L0#我現在正在協助#eBlake#n。#l\r\n#L1#我是這間購物中心的#rVIP#b!#l",
    },
    {
      from: "Uh... It looks like the rooms ahead are a bit crowded right now. Please wait around here for a bit, ok?",
      to: "呃……看來前面的房間現在有點擠。請在這附近稍等一下,好嗎?",
    },
    {
      from: "I did not hear anything from Blake that you are assisting him.",
      to: "我沒聽布雷克說過你在協助他。",
    },
    {
      from: "The VIP area is available only for players #rlevel 50 or below#k.",
      to: "VIP區只開放給#r等級50以下#k的玩家。",
    },
    {
      from: "The VIP area only gets available after handing over #r#t4032521#s#k from the #b'Admission to the VIP Zone'#k quest.",
      to: "VIP區要在你交出#b『進入VIP區的許可』#k任務的#r#t4032521##k之後才會開放。",
    },
    {
      from: "#rVIP#k? Yeah that is funny #rMr. VIP#k, now get lost before I call security.",
      to: "#rVIP#k?呵,真好笑,#rVIP先生#k,趁我還沒叫警衛之前快滾吧。",
    },
  ],
};
