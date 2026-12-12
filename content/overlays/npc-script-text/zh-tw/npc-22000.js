/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 22000 — 夏克斯(前往維多利亞島的船夫).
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
  target: { source: "original", kind: "npc", id: 22000 },
  strings: [
    {
      from: "Take this ship and you'll head off to a bigger continent. For #e150 mesos#n, I'll take you to #bVictoria Island#k. The thing is, once you leave this place, you can't ever come back. What do you think? Do you want to go to Victoria Island?",
      to: "搭上這艘船,你就能前往更大的大陸。只要#e150楓幣#n,我就載你到#b維多利亞島#k。不過要提醒你,一旦離開這裡,就再也回不來了。你覺得如何?要去維多利亞島嗎?",
    },
    {
      from: "Hmm... I guess you still have things to do here?",
      to: "嗯……看來你在這裡還有事情要辦吧?",
    },
    {
      from: "Okay, now give me 150 mesos... Hey, what's that? Is that the recommendation letter from Lucas, the chief of Amherst? Hey, you should have told me you had this. I, Shanks, recognize greatness when I see one, and since you have been recommended by Lucas, I see that you have a great, great potential as an adventurer. No way would I charge you for this trip!",
      to: "好,那就先給我150楓幣……咦?那是什麼?那不是安赫斯村長魯卡斯寫的推薦函嗎?唉呀,你有這東西怎麼不早說。我夏克斯一看就知道誰是人才,既然你是魯卡斯推薦的,就表示你擁有成為冒險家的絕佳潛力。這趟船錢我怎麼可能跟你收呢!",
    },
    {
      from: "Bored of this place? Here... Give me #e150 mesos#n first...",
      to: "待膩這個地方了嗎?來……先給我#e150楓幣#n吧……",
    },
    {
      from: "Since you have the recommendation letter, I won't charge you for this. Alright, buckle up, because we're going to head to Victoria Island right now, and it might get a bit turbulent!!",
      to: "既然你有推薦函,這趟就不跟你收錢了。好,坐穩囉,我們現在就出發前往維多利亞島,航程中可能會有點顛簸喔!!",
    },
    {
      from: "What? You're telling me you wanted to go without any money? You're one weirdo...",
      to: "什麼?你是說你想不帶半毛錢就上船?你這傢伙還真奇怪……",
    },
    {
      from: "Awesome! #e150#n mesos accepted! Alright, off to Victoria Island!",
      to: "太好了!#e150#n楓幣收下了!好,出發前往維多利亞島吧!",
    },
    {
      from: "Let's see... I don't think you are strong enough. You'll have to be at least Level 7 to go to Victoria Island.",
      to: "我看看……我覺得你的實力還不太夠。至少要達到7級,才能前往維多利亞島。",
    },
  ],
};
