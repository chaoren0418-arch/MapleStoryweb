/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2112006 — 救茱麗葉 NPC.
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
  target: { source: "original", kind: "npc", id: 2112006 },
  strings: [
    {
      from: "Oh? You got a letter for me? On times like this, what should it be... Gasp! Something big is going on, guys. Rally yourselves, from now on things will be harder than ever!",
      to: "喔?你有一封信要給我?在這種時候,會是什麼呢……倒抽一口氣!有大事要發生了,各位。打起精神來,從現在起一切都會比以往更加艱難!",
    },
    { from: "Let me open the door for you.", to: "讓我幫你把門打開。" },
    {
      from: "Please hurry, Juliet is in trouble.",
      to: "請快一點,茱麗葉有危險了。",
    },
    {
      from: "Great! You got both Alcadno and Zenumist files at hand. Now we can proceed.",
      to: "太好了!你把艾爾卡帝諾和傑努美斯的檔案都拿到手了。現在我們可以繼續了。",
    },
    {
      from: "Please let your leader pass the files to me.",
      to: "請讓你的隊長把檔案交給我。",
    },
    {
      from: "We must keep fighting to save Juliet, please keep your pace. If you are not feeling so well to continue, your companions and I will understand... So, are you going to retreat?",
      to: "為了拯救茱麗葉,我們必須繼續奮戰,請跟上腳步。如果你狀態不佳、無法繼續,我和你的夥伴都會諒解的……那麼,你要撤退嗎?",
    },
    {
      from: "Finally, Juliet is safe! Thanks to your efforts, we could save her from the clutches of Yulete, who will now be judged for his rebellion against Magatia. From now on, as he will start rehabilitation, we will keep an eye on his endeavours, making sure he will cause no more troubles on the future.",
      to: "茱麗葉終於安全了!多虧了你們的努力,我們才能把她從尤勒特的魔掌中救出,尤勒特如今將因反抗瑪迦提亞而受審。從現在起,他將開始改過自新,我們會盯緊他的一舉一動,確保他日後不再惹出麻煩。",
    },
    {
      from: "Juliet is safe now, although the battle took it's toll on her... Thanks to your efforts, we could save her from the clutches of Yulete, who will now be judged for his rebellion against Magatia. Thank you.",
      to: "茱麗葉現在安全了,雖然這場戰鬥在她身上留下了代價……多虧了你們的努力,我們才能把她從尤勒特的魔掌中救出,尤勒特如今將因反抗瑪迦提亞而受審。謝謝你們。",
    },
    {
      from: "Now, please receive this gift as an act of acceptation for our gratitude.",
      to: "現在,請收下這份禮物,作為我們接受你們感謝之情的回禮。",
    },
    {
      from: "Make sure you have a space on your ETC inventory.",
      to: "請確認你的其他類道具欄有空間。",
    },
  ],
};
