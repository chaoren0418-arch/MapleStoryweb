/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201107 — 戰士殿堂 NPC.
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
  target: { source: "original", kind: "npc", id: 9201107 },
  strings: [
    {
      from: "Unbelievable strength and power, anyone can be achieve. But what makes a warrior special is their iron will. No matter the odds, a true warrior pushes through until victory is assured. Thus, the Warrior Chamber is a brutal road where the room itself is against you, as well as the ultra-strong monsters within. Use your skills to shake off the effects and defeat the monsters within to reach the Warrior Statue and claim the Master Sword. Good luck!",
      to: "任何人都能擁有難以置信的力量與威能。但讓一名戰士與眾不同的,是他鋼鐵般的意志。無論勝算如何,真正的戰士都會奮力向前,直到勝利到手。因此,戰士殿堂是一條殘酷的道路,房間本身就與你為敵,裡頭的怪物也強悍無比。運用你的技能擺脫這些效果,打敗裡頭的怪物,抵達戰士雕像,奪取大師之劍。祝你好運!",
    },
    {
      from: "A legendary family of heroes, the de Vrisiens are the original founders of the Stormcasters. The family is unique, as each son or daughter inherits the full fighting techniques of their ancestors. This ability has proven to be immensely useful; as it allows for nearly unlimited strategy, improvisation and tactics to defeat all enemies. A true family for the generations.",
      to: "德弗里森家族是一門傳奇的英雄世家,也是暴風術士的初代創始者。這個家族很特別,每一位子女都繼承了祖先完整的戰鬥技藝。這項能力證明極為有用,因為它讓他們能以近乎無限的策略、臨機應變與戰術擊敗所有敵人。真是一門流傳世代的家族。",
    },
    { from: "Good job.", to: "做得好。" },
    {
      from: "Make room on your ETC inventory first.",
      to: "請先在你的其他類道具欄空出位子。",
    },
    {
      from: "The weapon inside this room has already been retrieved.",
      to: "這個房間裡的武器已經被取走了。",
    },
    { from: "Eliminate all Crimson Guardians.", to: "消滅所有緋紅守衛。" },
  ],
};
