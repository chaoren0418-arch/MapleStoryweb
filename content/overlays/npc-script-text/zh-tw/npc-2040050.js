/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040050 — 雲遊鍊金術師(魔法/召喚岩石).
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
  target: { source: "original", kind: "npc", id: 2040050 },
  strings: [
    {
      from: "Not enough materials, huh? No worries. Just come see me once you gather up the necessary items. There are numerous ways to obtain them, whether it be hunting or purchasing it from others, so keep going.",
      to: "材料不夠啊?別擔心。等你湊齊必要的道具,再來找我就行。取得它們的方法很多,無論是狩獵還是向別人購買,繼續加油吧。",
    },
    {
      from: "Alright, mix up the frog's tongue with the squirrel's tooth and ... oh yeah! Forgot to put in the sparkling white powder!! Man, that could have been really bad ... Whoa!! How long have you been standing there? I maaaay have been a little carried away with my work ... hehe.",
      to: "好,把青蛙的舌頭和松鼠的牙齒混在一起,還有……噢對了!忘了加閃亮的白色粉末!!天啊,差點就慘了……哇!!你站在那裡多久了?我……呃……工作時可能有點太投入了……嘿嘿。",
    },
    {
      from: "As you can see, I'm just a traveling alchemist. I may be in training, but I can still make a few things that you may need. Do you want to take a look?\r\n\r\n#L0##bMake Magic Rock#k#l\r\n#L1##bMake The Summoning Rock#k#l",
      to: "如你所見,我只是個雲遊四方的鍊金術師。雖然還在修行,但還是能做出一些你可能需要的東西。要看看嗎?\r\n\r\n#L0##b製作魔法岩石#k#l\r\n#L1##b製作召喚岩石#k#l",
    },
    {
      from: "Please check and see if you have all the items needed, or if your etc. inventory is full or not",
      to: "請確認你是否備齊所需的所有道具,以及你的其他(ETC)道具欄是否已滿。",
    },
  ],
};
