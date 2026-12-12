/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040035 — 次元裂縫封印獎勵 NPC.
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
  target: { source: "original", kind: "npc", id: 2040035 },
  strings: [
    {
      from: "Congratulations on sealing the dimensional crack! For all of your hard work, I have a gift for you! Here take this prize.",
      to: "恭喜你封住了次元裂縫!為了表彰你所有的辛勞,我有一份禮物要給你!來,收下這份獎品。",
    },
    {
      from: "It seems you don't have a free slot in either your #rEquip#k, #rUse#k or #rEtc#k inventories. Please make some room and try again.",
      to: "看來你的#r裝備#k、#r消耗#k或#r其他類#k道具欄沒有空位了。請先空出一些空間再試一次。",
    },
  ],
};
