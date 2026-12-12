/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1092095 — 飢餓的小牛 (秘密場所).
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
  target: { source: "original", kind: "npc", id: 1092095 },
  strings: [
    {
      from: "The hungry calf is drinking all the milk! The bottle remains empty...",
      to: "飢餓的小牛把牛奶全喝光了!瓶子還是空的……",
    },
    {
      from: "The hungry calf is drinking all the milk! The bottle is now empty.",
      to: "飢餓的小牛把牛奶全喝光了!瓶子現在空了。",
    },
    {
      from: "The hungry calf isn't interested in the empty bottle.",
      to: "飢餓的小牛對空瓶子不感興趣。",
    },
  ],
};
