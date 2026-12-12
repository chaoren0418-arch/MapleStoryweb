/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2103013 — 金字塔組隊任務 NPC (奈特).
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
  target: { source: "original", kind: "npc", id: 2103013 },
  strings: [
    {
      from: "The PyramidPQ is currently unavailable.",
      to: "金字塔組隊任務目前無法使用。",
    },
    {
      from: "This is the pyramid of Nett, the god of chaos and revenge. For a long time, it was buried deep in the desert, but Nett has ordered it to rise above ground. If you are unafraid of chaos and possible death, you may challenge Pharaoh Yeti, who lies asleep inside the Pyramid. Whatever the outcome, the choice is yours to make.",
      to: "這是混沌與復仇之神奈特的金字塔。長久以來,它深埋在沙漠之下,但奈特命它破土而出。如果你不畏懼混沌與可能的死亡,你可以挑戰沉睡在金字塔內的法老雪人。無論結果如何,選擇權都在你手中。",
    },
    {
      from: "You fools who know no fear of Nett's wrath, it is now time to choose your destiny! \r\n\r\n#b#L0# Enter alone.#l\r\n#L1# Enter with a party of 2 or more.#l",
      to: "你們這些不知敬畏奈特之怒的愚人,現在是選擇你命運的時候了!\r\n\r\n#b#L0# 獨自進入。#l\r\n#L1# 與 2 人以上的隊伍進入。#l",
    },
    {
      from: "What gem have you brought?\r\n\r\n#L0##i4001322# #t4001322##l\r\n#L1##i4001323# #t4001323##l\r\n#L2##i4001324# #t4001324##l\r\n#L3##i4001325# #t4001325##l",
      to: "你帶來了什麼寶石?\r\n\r\n#L0##i4001322# #t4001322##l\r\n#L1##i4001323# #t4001323##l\r\n#L2##i4001324# #t4001324##l\r\n#L3##i4001325# #t4001325##l",
    },
    {
      from: "Inside Pharaoh Yeti's Tomb, you can acquire a #e#b#t2022613##k#n by proving yourself capable of defeating the #bPharaoh Jr. Yeti#k, the Pharaoh's clone. Inside that box lies a very special treasure. It is the #e#b#t1132012##k#n.\r\n#i1132012:# #t1132012#\r\n\r\n And if you are somehow able to survive Hell Mode, you will receive the #e#b#t1132013##k#n.\r\n\r\n#i1132013:# #t1132013#\r\n\r\n Though, of course, Nett won't allow that to happen.",
      to: "在法老雪人之墓內,只要你證明自己有能力打敗法老的分身#b小法老雪人#k,就能獲得#e#b#t2022613##k#n。那個箱子裡藏著一件非常特別的寶物,也就是#e#b#t1132012##k#n。\r\n#i1132012:# #t1132012#\r\n\r\n 而如果你有辦法在地獄模式下存活,你將得到#e#b#t1132013##k#n。\r\n\r\n#i1132013:# #t1132013#\r\n\r\n 不過當然,奈特不會讓那種事發生的。",
    },
    {
      from: "Once you enter the Pyramid, you will be faced with the wrath of Nett. Since you don't look too sharp, I will offer you some advice and rules to follow. Remember them well.#b\r\n\r\n1. Be careful that your #e#rAct Gauge#b#n does not decrease. The only way to maintain your Gauge level is to battle the monsters without stopping.\r\n2. Those who are unable will pay dearly. Be careful to not cause any #rMiss#b.\r\n3. Be wary of the Pharaoh Jr. Yeti with the #v04032424# mark. Make the mistake of attacking him and you will regret it.\r\n4. Be wise about using the skill that is given to you for Kill accomplishments.",
      to: "你一旦進入金字塔,就會面對奈特之怒。既然你看起來不太精明,我就提供你一些建議和該遵守的規則。好好記住它們。#b\r\n\r\n1. 小心別讓你的#e#r行動量表#b#n下降。維持量表等級的唯一方法,就是不停地與怪物戰鬥。\r\n2. 辦不到的人將付出慘痛代價。小心別造成任何#rMiss#b。\r\n3. 當心帶有#v04032424#標記的小法老雪人。要是你犯錯去攻擊牠,你會後悔的。\r\n4. 善用為擊殺成就而給予你的技能。",
    },
    {
      from: "You who lack fear of death's cruelty, make your decision!\r\n#L0##i3994115##l#L1##i3994116##l#L2##i3994117##l#L3##i3994118##l",
      to: "你們這些不畏死亡殘酷的人,做出你們的決定吧!\r\n#L0##i3994115##l#L1##i3994116##l#L2##i3994117##l#L3##i3994118##l",
    },
    {
      from: "You'll need a gem to enter Pharaoh Yeti's Tomb. Are you sure you have one?",
      to: "進入法老雪人之墓需要一顆寶石。你確定你有一顆嗎?",
    },
    {
      from: "Those who are able to withstand Nett's wrath will be honored, but those who fail will face destruction. This is all the advice I can give you. The rest is in your hands.",
      to: "能承受奈特之怒的人將受到尊崇,失敗的人則將面對毀滅。這是我能給你的全部建議了。剩下的就看你自己了。",
    },
    { from: "Create a fucking party faggot.", to: "快給我組一支隊伍啊!" },
    { from: "Get more members...", to: "再多找些成員……" },
    {
      from: "Make sure that 2 or more party members are in your map.",
      to: "確認你的地圖上有 2 名以上的隊員。",
    },
    {
      from: "You must be Lv. 40+ to enter this PQ.",
      to: "你必須達到 40 級以上才能進入這個組隊任務。",
    },
    {
      from: "Only Hell mode is avaible for players that are over Lv. 60.",
      to: "只有 60 級以上的玩家才能挑戰地獄模式。",
    },
    {
      from: "All rooms are full for this mode, please try it again later or on another channel ):",
      to: "這個模式的所有房間都滿了,請稍後或換個頻道再試 ):",
    },
    {
      from: "I will give you Pharaoh Yeti's Gem. You will be able to enter Pharaoh Yeti's Tomb anytime with this Gem. Check to see if you have at least 1 empty slot in your Etc window.",
      to: "我會給你法老雪人之寶石。有了這顆寶石,你隨時都能進入法老雪人之墓。檢查一下你的其他類道具欄是否至少有 1 個空位。",
    },
  ],
};
