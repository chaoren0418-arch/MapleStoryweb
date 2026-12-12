/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201044 — 阿摩利亞挑戰試煉 NPC.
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
  target: { source: "original", kind: "npc", id: 9201044 },
  strings: [
    {
      from: "The portal is already open, advance for the trials that awaits you there.",
      to: "傳送門已經開了,前進去迎接在那裡等著你的試煉吧。",
    },
    {
      from: "Talk with #p9201047# for more info on this stage.",
      to: "跟#p9201047#談,了解這一關的更多資訊。",
    },
    {
      from: "All ropes weigh differently. Think your next course of action, then try again.",
      to: "所有繩子的重量都不同。想清楚你的下一步,再試一次。",
    },
    {
      from: "One rope weigh the same. Think your next course of action, then try again.",
      to: "有一條繩子的重量相同。想清楚你的下一步,再試一次。",
    },
    {
      from: "You have failed to discover the right combination, now it shall be reset. Start over again!",
      to: "你沒能找出正確的組合,現在它要重置了。重新來過吧!",
    },
    {
      from: "It looks like you guys haven't found the ways of this trial yet. Think on an arrangement of 5 members on the platforms. Remember, exactly 5 are allowed to stand on the platforms, and if you move it may not count as an answer, so please keep that in mind. Keep going!",
      to: "看來你們還沒摸清這項試煉的門道。想一個 5 名成員站在平台上的安排。記住,只允許剛好 5 人站在平台上,而且一旦移動就可能不算答案,所以請記住這點。繼續加油!",
    },
    {
      from: "It looks like you guys haven't found the ways of this trial yet. Think on an arrangement of party members on different platforms. Remember, exactly 5 are allowed to stand on the platforms, and if you move it may not count as an answer, so please keep that in mind. Keep going!",
      to: "看來你們還沒摸清這項試煉的門道。想一個隊員站在不同平台上的安排。記住,只允許剛好 5 人站在平台上,而且一旦移動就可能不算答案,所以請記住這點。繼續加油!",
    },
    {
      from: "Defeat all mobs before trying for a combination.",
      to: "試組合之前,先打倒所有怪物。",
    },
    {
      from: "Please tell your #bParty-Leader#k to come talk to me.",
      to: "請叫你的#b隊長#k來找我談。",
    },
  ],
};
