/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040022 — 道具製作師 (玩具城).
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
  target: { source: "original", kind: "npc", id: 2040022 },
  strings: [
    {
      from: "A stimulator is a special potion that I can add into the process of creating certain items. It gives it stats as though it had dropped from a monster. However, it is possible to have no change, and it is also possible for the item to be below average. There's also a 10% chance of not getting any item when using a stimulator, so please choose wisely.",
      to: "強化劑是一種特殊藥水,我能在製作某些道具的過程中加入它。它能賦予道具宛如從怪物身上掉落般的能力值。不過,也有可能毫無變化,甚至有可能做出低於平均水準的道具。使用強化劑還有 10% 的機率什麼道具都拿不到,所以請明智地選擇。",
    },
    {
      from: "Verify for a slot in your inventory first.",
      to: "請先確認你的道具欄有空位。",
    },
    {
      from: "I'm afraid my fees are non-negotiable.",
      to: "很抱歉,我的收費沒得商量。",
    },
    {
      from: "Sorry, but you're missing a required item. Possibly a manual? Or one of the ores?",
      to: "抱歉,你少了一件必需的道具。可能是製作書?還是某種礦石?",
    },
    {
      from: "Heeere you go! What do you think? Marvellous, isn't it?",
      to: "來~給你!你覺得怎麼樣?很棒吧?",
    },
    {
      from: "...ACK! My attention wandered, and before I knew it... Uh, sorry, but there's nothing I can do for you now.",
      to: "……啊!我分心了,等我回過神來……呃,抱歉,我現在幫不了你了。",
    },
  ],
};
