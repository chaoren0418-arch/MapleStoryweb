/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9209001 — 楓之谷第七日市集管理員.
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
  target: { source: "original", kind: "npc", id: 9209001 },
  strings: [
    {
      from: "Hello, the Maple 7th Day Market is currently unavailable.",
      to: "你好,楓之谷第七日市集目前尚未開放。",
    },
    {
      from: "Hello, the Maple 7th Day Market opens today.#b\r\n#L0#Move to Maple 7th Day Market map\r\n#L1#Listen for an explanation about the Maple 7th Day Market",
      to: "你好,楓之谷第七日市集今天開張了。#b\r\n#L0#移動到楓之谷第七日市集地圖\r\n#L1#聽聽關於楓之谷第七日市集的說明",
    },
    {
      from: "Okay, we will send you to the Maple 7th Day Market map.",
      to: "好的,我們這就送你前往楓之谷第七日市集地圖。",
    },
    {
      from: "What would you like to know about the Maple 7th Day Market?#b\r\n#L0#Where does the Maple 7th Day Market take place?\r\n#L1#What can you do at the Maple 7th Day Market?\r\n#L2#I do not have any questions.",
      to: "關於楓之谷第七日市集,你想知道什麼呢?#b\r\n#L0#楓之谷第七日市集在哪裡舉辦?\r\n#L1#在楓之谷第七日市集可以做什麼?\r\n#L2#我沒有任何問題。",
    },
    {
      from: "The Maple 7th Day Market opens only on Sundays. You can enter if you find me in any town, Henesys, New Leaf City, Leafre, Kerning City, Ludibrium, I'm just about everywhere!",
      to: "楓之谷第七日市集只在星期日開放。只要在任何城鎮找到我就能進入,弓箭手村、新葉城、樹妖森林、墮落城市、玩具城,我幾乎無所不在!",
    },
    {
      from: "You can find rare goods that are hard to find elsewhere at the Maple 7th Day Market.#b\r\n#L0#Purchase Special Items\r\n#L1#Help the Poultry Farm Owner",
      to: "在楓之谷第七日市集,你可以找到在別處難以尋得的稀有商品。#b\r\n#L0#購買特殊道具\r\n#L1#幫助養雞場的主人",
    },
    {
      from: "I guess you don't have any question. Please keep us in your thoughts, and ask if you are curious about anything.",
      to: "看來你沒有任何問題。請記得我們,有任何好奇的事都歡迎來問。",
    },
    {
      from: "You can find many items at the Maple 7th Day Market. The prices are subject to change, so you'd better get them when they're cheap!",
      to: "在楓之谷第七日市集可以找到許多道具。價格會隨時變動,最好趁便宜的時候入手!",
    },
    {
      from: "Aside from the merchants, you can also find the lazy daughter of the poultry farm owner at the Maple 7th Day Market. Help Mimi and hatch her egg until it grows to be a chicken!",
      to: "除了商人之外,你還能在楓之谷第七日市集找到養雞場主人那個懶惰的女兒。幫幫咪咪,把她的蛋孵成一隻雞吧!",
    },
    {
      from: "The purchases made here can be sold back to the merchant intermediary, Abdula. He won't accept anything more than a week old, so make sure you re-sell by Saturday!",
      to: "在這裡買的東西可以賣回給中間商阿布督拉。他不收超過一週的舊貨,所以記得在星期六之前轉賣掉!",
    },
    {
      from: "Since she can't just trust anyone with the egg, she'll ask for deposit money. Pay her the deposit and take good care of the egg.",
      to: "既然她不能隨便把蛋交給別人,她會要求押金。付給她押金,好好照顧那顆蛋吧。",
    },
    {
      from: "Abdula adjusts his reselling rates as well, so it would be wise to sell when you can make the most profit. The prices tend to fluctuate hourly, so remember to check often.",
      to: "阿布督拉也會調整他的收購價,所以聰明的做法是趁能賺最多的時候賣出。價格往往每小時都在波動,記得常常查看。",
    },
    {
      from: "If you manage to successfully grow the egg into a chicken and take it back to Mimi, Mimi will reward you. She may be lazy but she's not ungrateful.",
      to: "如果你成功把蛋養成一隻雞,再帶回去給咪咪,咪咪會給你獎勵。她雖然懶,但不是個不知感恩的人。",
    },
    {
      from: "Test your business wit by buying good at low prices in the Maple 7th Day Market and selling it to the merchant intermediary when its value goes up!",
      to: "在楓之谷第七日市集低價買進商品,等它升值時再賣給中間商,好好考驗一下你的生意頭腦吧!",
    },
    {
      from: "You can click on the egg to check on its growth. You have to be diligent with the egg since the EXP you gain and the egg will grow together.",
      to: "你可以點擊那顆蛋查看牠的成長狀況。你得勤勞地照顧那顆蛋,因為你獲得的經驗值會和蛋一起成長。",
    },
  ],
};
