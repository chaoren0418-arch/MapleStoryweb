/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1032102 — 妖精瑪爾 Mar(龍進化).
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
  target: { source: "original", kind: "npc", id: 1032102 },
  strings: [
    { from: "Alright, see you next time.", to: "好的,下次見。" },
    {
      from: "I am Mar the Fairy. If you have a dragon at level 15 or higher and a rock of evolution, I can evolve your dragon. If you are lucky, you may even get a black one! Would you like me to do so?",
      to: "我是妖精瑪爾。如果你有一隻等級15以上的龍和一個進化岩石,我就能讓你的龍進化。運氣好的話,你甚至可能得到一隻黑龍喔!要我幫你進化嗎?",
    },
    {
      from: "I don't know how you got that egg, but it has hatched, apparently!",
      to: "我不知道你是怎麼弄到那顆蛋的,不過牠顯然已經孵化了!",
    },
    {
      from: "Make sure your pet is equipped on slot 1.",
      to: "請確認你的寵物裝備在第1格。",
    },
    {
      from: "You do not meet the requirements. You need #i5380000##t5380000#, as well as either one of #d#i5000029##t5000029##k, #g#i5000030##t5000030##k, #r#i5000031##t5000031##k, #b#i5000032##t5000032##k, or #e#i5000033##t5000033##n equipped on slot 1. Please come back when you do.",
      to: "你不符合條件。你需要#i5380000##t5380000#,以及在第1格裝備#d#i5000029##t5000029##k、#g#i5000030##t5000030##k、#r#i5000031##t5000031##k、#b#i5000032##t5000032##k或#e#i5000033##t5000033##n其中之一。符合條件後再回來吧。",
    },
    {
      from: "Your pet must be level 15 or above to evolve.",
      to: "你的寵物必須達到等級15以上才能進化。",
    },
    {
      from: "You have a dragon which isn't out, and as well as a dragon which is out. I can remove one for you. Remember that the data for the dragon I am removing will be lost.\r\n#r#L0#Remove my CASH first slot.#l#k\r\n#b#L1#Remove the first dragon in my inventory.#l#k\r\n#g#L2#No thanks.#l#k",
      to: "你有一隻沒放出來的龍,也有一隻已經放出來的龍。我可以替你移除一隻。記住,被移除那隻龍的資料將會遺失。\r\n#r#L0#移除我的現金第一格。#l#k\r\n#b#L1#移除我道具欄裡的第一隻龍。#l#k\r\n#g#L2#不用了,謝謝。#l#k",
    },
    {
      from: "You either don't have a pet dragon ready to evolve or you lack #b#t5380000##k.",
      to: "你沒有準備好可供進化的寵物龍,或是缺少#b#t5380000##k。",
    },
    { from: "Something wrong, try again.", to: "出了點問題,再試一次。" },
    { from: "Something wrong. Try again.", to: "出了點問題,再試一次。" },
    {
      from: "Your cash first slot is removed.",
      to: "你的現金第一格已被移除。",
    },
    {
      from: "The first dragon in your inventory is removed.",
      to: "你道具欄裡的第一隻龍已被移除。",
    },
    { from: "Okay, come back next time.", to: "好的,下次再來。" },
  ],
};
