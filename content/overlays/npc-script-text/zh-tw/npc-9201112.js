/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201112 — 要塞內部嚮導.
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
  target: { source: "original", kind: "npc", id: 9201112 },
  strings: [
    { from: "The event isn't started...", to: "活動還沒開始……" },
    {
      from: "Agh, you have made it in. Let me tell you real quick: they've caught us already. Master Guardians are about to come here in about a minute. We'd better hurry.",
      to: "啊,你進來了。讓我快速告訴你:他們已經發現我們了。主宰守衛大約一分鐘後就會來到這裡。我們最好動作快點。",
    },
    {
      from: "The portal to the Twisted Masters is busted. We have to find an alternate way, one that will take us through many death traps.",
      to: "通往扭曲主宰的傳送門壞了。我們得找另一條路,一條會帶我們穿越眾多死亡陷阱的路。",
    },
    {
      from: "You can find the portal somewhere around here... you'd better find it, quick. I'll catch up.",
      to: "你可以在這附近找到傳送門……你最好快點找到。我會趕上的。",
    },
    {
      from: "That was a success! Now, for this path, I do believe we need one of every Adventurer class to get past.",
      to: "成功了!現在,這條路,我相信我們需要每種冒險家職業各一名才能通過。",
    },
    {
      from: "They need to use their skills on each of these things called Sigils. Once all five have been done, we can get past.",
      to: "他們必須對這些叫做魔印的東西各自施展技能。等五個全部完成,我們就能通過。",
    },
    {
      from: "Now what we have here are more Sigils. At least five Adventurers have to climb to the very top and go through the portal. Stay aware though: not every wall or ground on this map is what it seems to be, so tread lightly!",
      to: "現在我們這裡有更多魔印。至少五名冒險家必須爬到最頂端,穿過傳送門。不過要保持警覺:這張地圖上並非每面牆或每塊地面都是它看起來的樣子,所以步步為營!",
    },
    {
      from: "Oh, and beware of these death traps: Menhirs. They really pack a punch. Good luck.",
      to: "喔,還有小心這些死亡陷阱:石柱。它們威力驚人。祝你好運。",
    },
    {
      from: "Now what we have here are more Sigils. However, some of them don't work. Here all jobs must fill their roles, as at least one of these Sigils are activated by their job skills, however there can be more than one per job, so be sure to test them all.",
      to: "現在我們這裡有更多魔印。不過,其中有些不管用。這裡所有職業都必須各司其職,因為這些魔印至少有一個是由他們的職業技能啟動,不過每種職業可能對應不只一個,所以務必全部試過。",
    },
    {
      from: "These Stirges will get in your way, but they're merely a distraction. To get rid of them, get five adventurers to stand on the middle-left platform simultaneously. To pass, try every one of these Sigils until they work.",
      to: "這些史特基會擋你的路,但牠們只是干擾。要擺脫牠們,讓五名冒險家同時站在中間偏左的平台上。要通過,把這些魔印一一試過,直到它們生效。",
    },
    {
      from: "Surprised you made it this far! What you see here is the statue of Crimsonwood Keep, but without any of it's weapons.",
      to: "真沒想到你能走到這麼遠!你眼前看到的是緋紅森林要塞的雕像,但缺了它所有的武器。",
    },
    {
      from: "There are five rooms, marked by a statue near each of them, around the statue.",
      to: "雕像周圍有五個房間,每個房間旁邊都有一座雕像標示。",
    },
    {
      from: "I suspect that each of these rooms have one of the statue's five weapons.",
      to: "我猜這些房間各藏著雕像五件武器中的一件。",
    },
    {
      from: "Bring back the weapons and restore them to the Relic of Mastery!",
      to: "把武器帶回來,還原到大師遺物上!",
    },
    {
      from: "That was some good work out there! This leads the way to the Twisted Masters' Armory.",
      to: "剛才那一仗打得真漂亮!這條路通往扭曲主宰的軍械庫。",
    },
  ],
};
