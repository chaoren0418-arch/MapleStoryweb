/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2081005 — 生命的洞穴入口 (黑龍王).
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
  target: { source: "original", kind: "npc", id: 2081005 },
  strings: [
    {
      from: "This is the cave of the mighty Horntail, supreme ruler of the Leafre Canyons. Only those #bdeemed worthy#k to meet him can pass here, #boutsiders#k are not welcome. Get lost!",
      to: "這是強大的黑龍王——神木村峽谷至高統治者的洞穴。只有#b夠資格#k會見牠的人才能通過這裡,#b外來者#k不受歡迎。滾開!",
    },
    {
      from: "Welcome to Cave of Life - Entrance ! Would you like to go inside and fight #rHorntail#k ? If you want to fight him, you may might need some #b#v2000005##k, so you can recover some HP if you have been hit by #rHorntail#k.\r\n#L1#I would like to buy 10 for 100,000 Mesos!#l\r\n#L2#No thanks, let me in now!#l",
      to: "歡迎來到生命的洞穴——入口!你想進去挑戰#r黑龍王#k嗎?如果你要挑戰牠,也許會需要一些#b#v2000005##k,這樣被#r黑龍王#k擊中後就能回復一些 HP。\r\n#L1#我想用 100,000 楓幣買 10 個!#l\r\n#L2#不用了,現在就讓我進去!#l",
    },
    {
      from: "Sorry, you don't have a slot on your inventory for the item!",
      to: "抱歉,你的道具欄沒有空位可以放這件道具!",
    },
    {
      from: "Thank you for buying the potion. Use it as well!",
      to: "謝謝你購買藥水。好好使用它吧!",
    },
    {
      from: "Sorry, you don't have enough mesos to buy them!",
      to: "抱歉,你的楓幣不夠買這些!",
    },
    {
      from: "I'm sorry. You need to be atleast level 100 or above to enter.",
      to: "很抱歉,你至少要達到 100 級以上才能進入。",
    },
  ],
};
