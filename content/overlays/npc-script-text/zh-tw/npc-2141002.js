/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2141002 — 粉紅豆結算 NPC.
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
  target: { source: "original", kind: "npc", id: 2141002 },
  strings: [
    { from: "Do you want to get out now?", to: "你想現在就出去嗎?" },
    {
      from: "Pink Bean has been defeated! You guys sure are true heroes of this land! In no time, Temple of Time will shine again as bright as ever, all thanks to your efforts! Hooray to our heroes!! Are you ready to go now?",
      to: "粉紅豆被打敗了!你們果然是這片土地真正的英雄!要不了多久,時間神殿就會再次像從前一樣燦爛生輝,全都多虧了你們的努力!為我們的英雄歡呼!!你準備好現在就走了嗎?",
    },
    {
      from: "You cannot receive an instance prize without having an empty room in your EQUIP, USE, SET-UP and ETC inventory.",
      to: "你的裝備、消耗、裝飾和其他類道具欄都必須各有一個空位,否則無法領取關卡獎品。",
    },
  ],
};
