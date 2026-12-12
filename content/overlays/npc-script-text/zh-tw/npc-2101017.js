/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2101017 — 競技場主持 NPC.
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
  target: { source: "original", kind: "npc", id: 2101017 },
  strings: [
    {
      from: "What would you like to do? #b\r\n#L1#View current members#l\r\n#L2#Ban members#l\r\n#L3#Start the battle#l\r\n#L4#Leave the arena#l",
      to: "你想做什麼? #b\r\n#L1#查看目前的成員#l\r\n#L2#封鎖成員#l\r\n#L3#開始對戰#l\r\n#L4#離開競技場#l",
    },
    {
      from: "You are the only member of the expedition.",
      to: "你是這次遠征唯一的成員。",
    },
    {
      from: "Need one more players to start the battle.",
      to: "還需要一名玩家才能開始對戰。",
    },
    {
      from: "You cannot enter the battle as a party group.",
      to: "你不能以組隊的方式進入對戰。",
    },
    {
      from: "I already gave you the bomb, please kill the #bScorpio#k now!",
      to: "我已經把炸彈給你了,現在去殺#b天蠍#k吧!",
    },
    {
      from: "I have given you (5) #b#eBombs#k#n and (50) #b#eElement Rock#k#n.\r\nUse the Elementary Rocks to capture the scorpions for #r#eSpirit Jewels#k#n!",
      to: "我給了你 (5) 顆#b#e炸彈#k#n和 (50) 塊#b#e元素石#k#n。\r\n用元素石去捕捉天蠍,換取#r#e精靈珠寶#k#n!",
    },
    {
      from: "It seems that your inventory is full.",
      to: "看來你的道具欄滿了。",
    },
    {
      from: "Hi there, have you heard of the Ariant Coliseum Battle Arena, it's a competitive event available to players between level 20 to 30!",
      to: "你好,你聽過納希競技場戰鬥競技場嗎?這是一場開放給 20 到 30 級玩家的競技活動!",
    },
  ],
};
