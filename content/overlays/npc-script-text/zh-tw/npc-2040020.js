/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040020 — 手套製作師.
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
  target: { source: "original", kind: "npc", id: 2040020 },
  strings: [
    {
      from: "A stimulator is a special potion that I can add into the process of creating certain items. It gives it stats as though it had dropped from a monster. However, it is possible to have no change, and it is also possible for the item to be below average. There's also a 10% chance of not getting any item when using a stimulator, so please choose wisely.",
      to: "強化劑是一種特殊藥水,我能在製作某些道具的過程中加入它。它能賦予道具宛如從怪物身上掉落般的能力值。不過,也有可能毫無變化,甚至有可能做出低於平均水準的道具。使用強化劑還有 10% 的機率什麼道具都拿不到,所以請明智地選擇。",
    },
    {
      from: "Check your inventory for a free slot first.",
      to: "請先檢查你的道具欄有沒有空位。",
    },
    { from: "Sorry, we only accept meso.", to: "抱歉,我們只收楓幣。" },
    {
      from: "Sorry, but I have to have those items to get this exactly right. Perhaps next time.",
      to: "抱歉,我得要有那些道具才能做得恰到好處。或許下次吧。",
    },
    {
      from: "There, the gloves are ready. Be careful, they're still hot.",
      to: "好了,手套完成了。小心,它們還燙著呢。",
    },
    {
      from: "Eek! I think I accidently added too much stimulator and, well, the whole thing is unusable now... Sorry, but I can't offer a refund.",
      to: "哎呀!我想我不小心加了太多強化劑,呃,整個東西現在都不能用了……抱歉,但我沒辦法退費。",
    },
  ],
};
