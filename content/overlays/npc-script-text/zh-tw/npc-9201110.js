/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201110 — 盜賊殿堂 NPC.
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
  target: { source: "original", kind: "npc", id: 9201110 },
  strings: [
    {
      from: "As every Thief knows, the best attack is the one you never see coming. So, to best illustrate this, you'll be in a chamber with platforms and ledges that you can only get to with Haste, as well as All-Seeing Eyes that your dagger or claw must close--permanently. After all the All-Seeing Eyes have been eliminated, get ti the Thief Statue and lay claim to the Primal Claw! Good luck!",
      to: "正如每位盜賊所知,最好的攻擊,是對方永遠看不見到來的那一擊。所以,為了最佳地闡明這點,你將置身於一個滿是平台與壁架的房間,只能靠疾走抵達它們,還有你的短刀或拳套必須永久閉上的全視之眼。等所有全視之眼都被消滅後,前往盜賊雕像,把原始之爪納為己有!祝你好運!",
    },
    {
      from: "Once known as the 'Prince of Shadows', Grandmaster Ryo possessed supreme speed and power with short-ranged daggers and longer chain-like Claw. A part-time member of the Bosshunters, he was reowned for unparalleled ability to blend into the very night itself. His legend grew during a battle with Crimson Balrog, where he moved so swiftly that Balrog's attacks only caught air. Ryo also performed occasional 'retrievals' for those less fortunate than himself.",
      to: "曾被稱為『暗影王子』的宗師良,擁有短程短刀與較長的鎖鏈狀拳套的無上速度與力量。身為鬼魂獵人的兼職成員,他以融入夜色本身的無雙能力聞名。他的傳奇在一場對抗緋紅巴洛古的戰鬥中愈發響亮,當時他身法之快,巴洛古的攻擊只打到空氣。良偶爾也會為比他不幸的人進行『回收』。",
    },
    { from: "Good job.", to: "做得好。" },
    {
      from: "Make room on your ETC inventory first.",
      to: "請先在你的其他類道具欄空出位子。",
    },
    {
      from: "The weapon inside this room has already been retrieved.",
      to: "這個房間裡的武器已經被取走了。",
    },
    {
      from: "Go now, destroy all of the watchful eyes with your mobility skills, fellow Thief. Report back to me when you are done.",
      to: "去吧,用你的機動技能摧毀所有警戒之眼,盜賊同胞。完成後回來向我回報。",
    },
  ],
};
