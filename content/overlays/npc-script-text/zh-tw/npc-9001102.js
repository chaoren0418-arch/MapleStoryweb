/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9001102 — 小月兔 (嘎嘎事件).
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
  target: { source: "original", kind: "npc", id: 9001102 },
  strings: [
    {
      from: "There! Did you see that? You didn't? A UFO just passed... there!! Look, someone is getting dragged into the UFO... arrrrrrgh, it's Gaga! #rGaga just got kidnapped by a UFO!#k",
      to: "那裡!你看到了嗎?沒看到?一架幽浮剛剛飛過……那裡!!你看,有人被拖進幽浮裡了……啊啊啊啊啊,是嘎嘎!#r嘎嘎被幽浮綁架了!#k",
    },
    {
      from: "What do we do now? It's just a rumor yet, but... I've heard that scary things happen to you if you get kidnapped by aliens... may be that's what happenning to Gaga right now! Please, please rescue Gaga! \r\n #bGaga may be a bit indetermined and clueless, but#k he has a really good heart. I can't let something terrible happen to him. Right! Grandpa from the moon might know how to rescue him! I will send you to the moon, so please go meet Grandpa and rescue Gaga!!!",
      to: "我們現在該怎麼辦?雖然目前還只是傳聞,但……我聽說被外星人綁架會遇到可怕的事……也許嘎嘎現在正遭遇那種事!拜託,拜託救救嘎嘎!\r\n #b嘎嘎雖然有點優柔寡斷又糊裡糊塗,#k但他有一顆非常善良的心。我不能讓他出什麼可怕的事。對了!月亮上的老爺爺也許知道怎麼救他!我會把你送到月亮,請你去見老爺爺,救救嘎嘎!!!",
    },
    {
      from: "Oh! It seems you don't reach the level requirements to save Gaga. Please come back when you are level 12 or higher.",
      to: "喔!看來你的等級還不夠救嘎嘎。請在 12 級以上時再回來。",
    },
    {
      from: "Thank you so much. Please rescue Gaga! Grandpa from the moon will help you.",
      to: "太感謝你了。請救救嘎嘎!月亮上的老爺爺會幫你。",
    },
  ],
};
