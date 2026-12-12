/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2080000 — 龍之精髓武器師 (神木村).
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
  target: { source: "original", kind: "npc", id: 2080000 },
  strings: [
    {
      from: "A stimulator is a special potion that I can add into the process of creating certain items. It gives it stats as though it had dropped from a monster. However, it is possible to have no change, and it is also possible for the item to be below average. There's also a 10% chance of not getting any item when using a stimulator, so please choose wisely.",
      to: "強化劑是一種特殊藥水,我能在製作某些道具的過程中加入它。它能賦予道具宛如從怪物身上掉落般的能力值。不過,也有可能毫無變化,甚至有可能做出低於平均水準的道具。使用強化劑還有 10% 的機率什麼道具都拿不到,所以請明智地選擇。",
    },
    {
      from: "Check your inventory for a free slot first.",
      to: "請先檢查你的道具欄有沒有空位。",
    },
    {
      from: "My fee is for the good of all of Leafre. If you cannot pay it, then begone.",
      to: "我的收費是為了整個神木村的福祉。如果你付不起,那就離開吧。",
    },
    {
      from: "I'm afraid that without the correct items, the dragon's essence would... not make for a very reliable weapon. Please bring the correct items next time.",
      to: "恐怕少了正確的道具,龍之精髓……就做不出一把可靠的武器。下次請帶正確的道具來。",
    },
    {
      from: "The process is complete. Treat your weapon well, lest you bring the wrath of the dragons upon you.",
      to: "製程完成了。好好對待你的武器,免得招來龍族的憤怒。",
    },
    {
      from: "Unfortunately, the dragon's essence has... conflicted with your weapon. My apologies for your loss.",
      to: "很遺憾,龍之精髓……與你的武器相剋了。對於你的損失我深感抱歉。",
    },
  ],
};
