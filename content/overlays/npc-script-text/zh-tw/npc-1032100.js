/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1032100 — 妖精鍊金術師(魔法森林).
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
  target: { source: "original", kind: "npc", id: 1032100 },
  strings: [
    {
      from: "Yeah... I am the master alchemist of the fairies. But the fairies are not supposed to be in contact with a human being for a long period of time... A strong person like you will be fine, though. If you get me the materials, I'll make you a special item.",
      to: "沒錯……我是妖精族的鍊金術大師。不過妖精不該和人類長時間接觸……像你這樣強大的人倒是不要緊。只要你幫我把材料帶來,我就幫你製作特別的道具。",
    },
    {
      from: "I can make rare, valuable items but unfortunately I can't make it to a stranger like you.",
      to: "我能製作稀有而珍貴的道具,可惜我沒辦法替你這樣的陌生人製作。",
    },
    {
      from: "What do you want to make?#b\r\n#L0#Moon Rock#l\r\n#L1#Star Rock#l\r\n#L2#Black Feather#l",
      to: "你想製作什麼?#b\r\n#L0#月亮岩石#l\r\n#L1#星星岩石#l\r\n#L2#黑色羽毛#l",
    },
    {
      from: "So you want to make a Moon Rock? To do that you need to refine one of each of these: #bBronze Plate#k, #bSteel Plate#k,\r\n#bMithril Plate#k, #bAdamantium Plate#k, #bSilver Plate#k, #bOrihalcon Plate#k and #bGold Plate#k. Throw in 10,000 mesos and I'll make it for you.",
      to: "你想製作月亮岩石啊?要製作它,你需要各精煉一個:#b青銅板#k、#b鋼鐵板#k、\r\n#b祕銀板#k、#b亞德曼板#k、#b白銀板#k、#b奧利哈魯根板#k和#b黃金板#k。再加上10,000楓幣,我就幫你製作。",
    },
    {
      from: "So you want to make a Star Rock? To do that you need to refine one of each of these: #bGarnet#k, #bAmethyst#k, #bAquaMarine#k, #bEmerald#k, #bOpal#k, #bSapphire#k, #bTopaz#k, #bDiamond#k and #bBlack Crystal#k. Throw in 15,000 mesos and I'll make it for you.",
      to: "你想製作星星岩石啊?要製作它,你需要各精煉一個:#b石榴石#k、#b紫水晶#k、#b海藍寶石#k、#b綠寶石#k、#b蛋白石#k、#b藍寶石#k、#b黃玉#k、#b鑽石#k和#b黑水晶#k。再加上15,000楓幣,我就幫你製作。",
    },
    {
      from: "So you want to make a Black Feather? To do that you need #b1 Flaming Feather#k, #b1 Moon Rock#k and #b1 Black Crystal#k. Throw in 30,000 mesos and I'll make it for you. Oh yeah, this piece of feather is a very special item, so if you drop it by any chance, it'll disappear, as well as you won't be able to give it away to someone else.",
      to: "你想製作黑色羽毛啊?要製作它,你需要#b1個火焰羽毛#k、#b1個月亮岩石#k和#b1個黑水晶#k。再加上30,000楓幣,我就幫你製作。喔對了,這片羽毛是非常特別的道具,萬一你不小心把它丟掉,它就會消失,而且也沒辦法轉讓給別人。",
    },
    {
      from: "Are you sure you have enough mesos? Please check and see if you have the refined #bBronze Plate#k, #bSteel Plate#k,\r\n#bMithril Plate#k, #bAdamantium Plate#k, #bSilver Plate#k, #bOrihalcon Plate#k and #bGold Plate#k, one of each.",
      to: "你確定你的楓幣夠嗎?請確認你是否各有一個精煉過的#b青銅板#k、#b鋼鐵板#k、\r\n#b祕銀板#k、#b亞德曼板#k、#b白銀板#k、#b奧利哈魯根板#k和#b黃金板#k。",
    },
    {
      from: "Are you sure you have enough mesos? Please check and see if you have the refined #bGarnet#k, #bAmethyst#k, #bAquaMarine#k, #bEmerald#k, #bOpal#k, #bSapphire#k, #bTopaz#k, #bDiamond#k and #bBlack Crystal#k, one of each.",
      to: "你確定你的楓幣夠嗎?請確認你是否各有一個精煉過的#b石榴石#k、#b紫水晶#k、#b海藍寶石#k、#b綠寶石#k、#b蛋白石#k、#b藍寶石#k、#b黃玉#k、#b鑽石#k和#b黑水晶#k。",
    },
  ],
};
