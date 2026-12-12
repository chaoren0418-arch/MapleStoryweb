/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9103002 — 折價券PQ 獎勵 NPC.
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
  target: { source: "original", kind: "npc", id: 9103002 },
  strings: [
    {
      from: "Your party gave a stellar effort and gathered up at least 30 coupons. For that, I have a present for each and every one of you. After receiving the present, you will be sent back to Ludibrium. Now, would you like to receive the present right now?",
      to: "你的隊伍表現出色,收集到了至少 30 張折價券。為此,我有一份禮物要給你們每一個人。領取禮物後,你將被送回路迪。那麼,你想現在就領取禮物嗎?",
    },
    {
      from: "It seems you don't have a free slot in either your #rEquip#k, #rUse#k or #rEtc#k inventories. Please make some room and try again.",
      to: "看來你的#r裝備#k、#r消耗#k或#r其他類#k道具欄沒有空位了。請先空出一些空間再試一次。",
    },
  ],
};
