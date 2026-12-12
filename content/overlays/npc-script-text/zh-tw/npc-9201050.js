/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201050 — 新葉城市長 (測驗/導覽).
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
  target: { source: "original", kind: "npc", id: 9201050 },
  strings: [
    {
      from: "Good job! You've solved all of my questions about NLC. Enjoy your trip!",
      to: "做得好!你答對了我所有關於新葉城的問題。祝你旅途愉快!",
    },
    {
      from: "Hey, pay attention, I'm trying to quiz you on another question, fam!",
      to: "喂,專心點,我正要再出一題考你呢,老兄!",
    },
    {
      from: "I've always dreamed of building a city. Not just any city, but one where everyone was welcome. I used to live in Kerning City, so I decided to see if I could create a city. As I went along in finding the means to do so, I encountered many people, some of whom I've come to regard as friends. Like Professor Foxwit-he's our resident genius; saved him from a group of man-eating plants. Jack Masque is an old hunting buddy from Amoria-almost too smooth of a talker for his own good. Lita and I are old friends from Kerning City-she's saved me a few times with that weapon of hers; so I figured she was a perfect choice for Town Sheriff. It took a bit of persuasion, but she came to believe her destiny lies here. About our resident explorer, Barricade came searching for something; he agreed to bring whatever he found to the museum. I'd heard stories about him and his brother when I was still in Kerning City. And Elpam...well, let's just say he's not from around here. At all. We've spoken before, and he seems to mean well, so I've allowed him to stay. I just realized that I've rambled quite a bit! What else would you like to know?",
      to: "我一直夢想著建造一座城市。不只是隨便一座城市,而是一座人人都受歡迎的城市。我以前住在墮落城市,所以我決定看看自己能不能打造一座城市。在尋找實現辦法的過程中,我遇見了許多人,其中有些已成了我眼中的朋友。像是福克斯威特教授——他是我們這裡的天才;我從一群食人植物手中救了他。面具傑克是我在結婚小鎮認識的老獵友——嘴巴滑溜得對他自己都不太妙。莉塔和我是墮落城市的老朋友——她曾用她那把武器救過我好幾次;所以我認為她是鎮上警長的完美人選。費了一番口舌,她才相信自己的命運就在這裡。至於我們這裡的探險家,巴里卡德是來尋找某樣東西的;他答應把找到的一切都交給博物館。我還在墮落城市時,就聽過他和他兄弟的故事。還有艾爾潘……這麼說吧,他根本不是這一帶的人。完全不是。我們以前談過,他似乎沒有惡意,所以我允許他留下來。我這才發現自己扯遠了不少!你還想知道些什麼?",
    },
    {
      from: "A pretty spry guy for being 97. He's a time-traveller I ran into outside the city one day. Old guy had a bit of trouble with some jungle creatures-like they tried to eat him. In return for me saving him, he agreed to build a time museum. I get the feeling that he's come here for another reason, as he's mentioned more than a few times that New Leaf City has an interesting role to play in the future. Maybe you can find out a bit more...",
      to: "以 97 歲來說,是個相當硬朗的傢伙。他是我某天在城外遇到的時空旅人。老先生跟一些叢林生物起了點麻煩——牠們簡直想把他吃了。為了報答我的搭救,他答應建造一座時光博物館。我有種感覺,他來這裡是為了別的原因,因為他不只一次提到,新葉城在未來扮演著有趣的角色。也許你能查出更多……",
    },
    {
      from: "Heh, I asked the same thing when I saw the Professor building them. They're warp points. Pressing Up will warp you to another location. I recommend getting the hang of them, they're our transport system.",
      to: "呵,我看到教授在蓋它們時也問過同樣的問題。那些是傳送點。按上鍵就會把你傳送到另一個地方。我建議你好好熟悉一下,它們是我們的運輸系統。",
    },
    {
      from: "The MesoGears are beneath Bigger Ben. It's a monster-infested section of Bigger Ben that Barricade discovered. It seems to reside in a separate section of the tower-quite strange if you ask me. I hear he needs a bit of help exploring it, you should see him. Be careful though, the Wolf Spiders in there are no joke.",
      to: "楓幣齒輪在大笨鐘的下方。那是巴里卡德發現的一段怪物橫行的大笨鐘區域。它似乎位於塔內一處獨立的區塊——要我說還真是奇怪。我聽說他需要一點幫手去探索那裡,你該去找他。不過要小心,裡頭的狼蜘蛛可不是鬧著玩的。",
    },
    {
      from: "Ah...well. The Krakian Jungle is located on the outskirts of New Leaf City. Many new and powerful creatures roam those areas, so you'd better be prepared to fight if you head out there. It's at the right end of town. Rumors abound that the Jungle leads to a lost city, but we haven't found anything yet.",
      to: "啊……這個嘛。克拉奇亞叢林位於新葉城的郊外。許多全新又強大的生物在那一帶遊蕩,所以你要往那裡去的話,最好做好戰鬥的準備。它在城鎮的右側盡頭。外頭盛傳那座叢林通往一座失落的城市,不過我們至今什麼也沒找到。",
    },
    {
      from: "Well, when John found himself in the MesoGears portion of Bigger Ben, he stood on one and went to another location. However, he could only head back and forth-they don't cycle through like the Foxwit Door. Ancient tech for you.",
      to: "這個嘛,當約翰身處大笨鐘的楓幣齒輪區塊時,他站上其中一個,就被送到了另一個地方。不過,他只能來回移動——它們不像福克斯威特之門那樣循環。這就是古代科技啊。",
    },
    {
      from: "Well, you'll see them just about everywhere. They're areas under construction. The Red lights mean it's not finished, but the Green lights mean it's open. Check back often, we're always building!",
      to: "這個嘛,你幾乎到處都能看到它們。那些是施工中的區域。紅燈代表還沒完工,綠燈則代表已經開放。常回來看看,我們一直在興建!",
    },
    {
      from: "Ah, Jack. You know those guys that are too cool for school? The ones who always seem to get away with everything? AND get the girl? Well, that's Jack, but without the girl. He thinks he blew his chance, and began wearing that mask to hide his true identity. My lips are sealed about who he is, but he's from Amoria. He might tell you a bit more if you ask him.",
      to: "啊,傑克。你知道那種帥到不行、什麼事都能全身而退、還能把到女孩的傢伙嗎?傑克就是那種人,只差沒把到女孩。他覺得自己搞砸了機會,便開始戴上那副面具來隱藏真實身分。關於他是誰,我可是守口如瓶,不過他來自結婚小鎮。你要是問他,他或許會多告訴你一些。",
    },
    {
      from: "I've known Lita for a while, though we've just recently rekindled our friendship. I didn't see her for quite a bit, but I understand why. She trained for a very, very long time as a Thief. Matter of fact, that's how we first met! I was besieged by a group of wayward Mushrooms, and she jumped in to help. When it was time to pick a sheriff, it was a no-brainer. She's made a promise to help others in their training and protect the city, so if you're interested in a bit of civic duty, speak with her.",
      to: "我認識莉塔有一陣子了,不過我們最近才重拾友誼。有好一段時間我都沒見到她,但我能理解原因。她當盜賊修練了非常非常久。事實上,我們就是這樣認識的!當時我被一群亂竄的菇菇圍攻,她跳出來相助。要挑選警長時,根本不用考慮。她答應過要幫助他人修練、守護這座城市,所以如果你有興趣盡點公民義務,就去找她談談。",
    },
    {
      from: "Soon, my friend. Even though you can't see them, the city developers are hard at work. When they're ready, we'll open them. I know you're looking forward to it and so am I!",
      to: "快了,我的朋友。雖然你看不到,但城市的開發者正努力工作著。等他們準備好,我們就會開放。我知道你很期待,我也是!",
    },
    {
      from: "No problem. I'll give you something nice if you answer them correctly!",
      to: "沒問題。如果你答對了,我會給你一些好東西!",
    },
    {
      from: "Eager, are we? How about you explore a bit more before I let you take the quiz?",
      to: "很積極嘛?不如你先多探索一下,我再讓你來答題?",
    },
  ],
};
