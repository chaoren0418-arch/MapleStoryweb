/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201108 — 弓箭手殿堂 NPC.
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
  target: { source: "original", kind: "npc", id: 9201108 },
  strings: [
    {
      from: "A legendary creature known as the Master Guardian awaits you. It was a Crimson Guardian that Ridley once experimented on, which resulted in its becoming highly resistant to magic attacks, spears, maces, everything--except arrows fired with exceptional power. Bowmen and women! As undisputed masters of the Bow and Arrow, you must use your most powerful attacks--everything from Strafe to Hurricane to Piercing Arrow to destroy this powerful creature and reach the Bowman Statue to claim The Ancestral Bow! Good luck!",
      to: "一隻名為主宰守衛的傳奇生物在等著你。牠曾是一隻被瑞德利拿來做實驗的緋紅守衛,結果使牠對魔法攻擊、長槍、釘錘——幾乎一切——都高度抗性,唯獨擋不住以超凡力量射出的箭。弓箭手們!身為弓與箭無可爭議的大師,你們必須使出最強的攻擊——從亂射到暴風、到貫通箭——摧毀這隻強大的生物,抵達弓箭手雕像,奪取先祖之弓!祝你好運!",
    },
    {
      from: "One of the only known Holy Archers, Lockewood is one of the Keep's most famous heroes. Of particular note is his custom white and gold battle barb, said to be blessed by a powerfull goddess. His aim was tremendously accurate over long distanes. Feared and respected for his 'Genesis Arrow' and 'Doom Phoenix', he once struck down six Typhons from the Valley of Heroes.",
      to: "身為僅知的少數神聖射手之一,洛克伍德是要塞最著名的英雄之一。尤其值得一提的是他那把白金相間的訂製戰弓,據說受到一位強大女神的祝福。他的準度在極遠距離依然驚人。他因『創世之箭』與『末日鳳凰』而令人敬畏,曾在英雄谷一舉擊落六隻颱風怪。",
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
    { from: "Eliminate all Master Guardians.", to: "消滅所有主宰守衛。" },
  ],
};
