/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2111013 — 畫框機關.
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
  target: { source: "original", kind: "npc", id: 2111013 },
  strings: [
    {
      from: "The hook behind the frame was unhooked, revealing a secret space within the frame. There inside, a silver pendant was found. After carefully removing the pendant, the frame was closed and placed back onto the table.",
      to: "畫框後面的掛鉤被解開了,露出畫框內的一處密室。在裡頭,發現了一枚銀製墜飾。小心地取出墜飾後,畫框被闔上,放回了桌上。",
    },
    {
      from: "Your inventory is full, please make sure you have an ETC slot available.",
      to: "你的道具欄滿了,請確認你有可用的其他類道具欄空位。",
    },
  ],
};
