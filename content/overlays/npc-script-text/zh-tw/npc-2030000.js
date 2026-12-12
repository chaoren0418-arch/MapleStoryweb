/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2030000 — 守衛 (冰原雪域深處).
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
  target: { source: "original", kind: "npc", id: 2030000 },
  strings: [
    {
      from: "Hey, you look like you want to go farther and deeper past this place. Over there, though, you'll find yourself surrounded by aggressive, dangerous monsters, so even if you feel that you're ready to go, please be careful. Long ago, a few brave men from our town went in wanting to eliminate anyone threatening the town, but never came back out...",
      to: "嘿,你看起來像是想往這裡更遠、更深處前進。不過那邊啊,你會發現自己被凶猛又危險的怪物團團包圍,所以就算你覺得準備好了,也請務必小心。很久以前,我們鎮上幾位勇敢的男子進去,想消滅任何威脅城鎮的存在,卻再也沒能走出來……",
    },
    {
      from: "Even if your level's high it's hard to actually go in there, but if you ever change your mind, please find me. After all, my job is to protect this place.",
      to: "就算你的等級很高,真要進去那裡也很困難,但你要是改變了心意,請來找我。畢竟,守護這個地方就是我的工作。",
    },
    {
      from: "If you are thinking of going in, I suggest you change your mind. But if you really want to go in... I'm only letting in the ones that are strong enough to stay alive in there. I do not wish to see anyone else die. Let's see... Hmmm...! You look pretty strong. All right, do you want to go in?",
      to: "如果你正考慮進去,我建議你改變心意。但如果你真的想進去……我只讓那些強到足以在裡頭活下來的人進去。我不希望再看到任何人送命。我看看……嗯……!你看起來相當強。好吧,你想進去嗎?",
    },
    {
      from: "If you are thinking of going in, I suggest you change your mind. But if you really want to go in... I'm only letting in the ones that are strong enough to stay alive in there. I do not wish to see anyone else die. Let's see... Hmmm... You haven't reached Level 50 yet. I can't let you in, then, so forget it.",
      to: "如果你正考慮進去,我建議你改變心意。但如果你真的想進去……我只讓那些強到足以在裡頭活下來的人進去。我不希望再看到任何人送命。我看看……嗯……你還沒到 50 級。那我不能讓你進去,所以算了吧。",
    },
  ],
};
