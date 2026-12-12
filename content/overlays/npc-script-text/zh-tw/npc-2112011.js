/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2112011 — 尤勒特 (戰敗).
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
  target: { source: "original", kind: "npc", id: 2112011 },
  strings: [
    {
      from: "Defeated... So, that's how Yulete's legacy will reach it's end, oh how woe is this... Hope you guys are happy now, as I will pass my days rotting in a dark cellar. Everything I've done was for the sake of Magatia!! (sob)\r\n #Ll# Hey man, come now, cheer up! There were not many damages that couldn't be resolved here. Magatia created these forbidding laws to protect it's people from the undoings a greater power like this would do if it reaches wrong hands. That's not the end for you, accept rehabilitation from the Societies and everything will work out!#l",
      to: "敗了……所以,尤勒特的遺志就要這樣走到盡頭了嗎,何其悲哀……希望你們現在滿意了,我將在陰暗的地牢裡度過餘生,逐漸腐朽。我所做的一切都是為了瑪迦提亞!!(啜泣)\r\n #Ll# 喂,夥計,別這樣,振作點!這裡沒造成多少無法挽回的損害。瑪迦提亞立下這些禁令,是為了保護人民不受這種強大力量落入壞人手中時所帶來的禍害。這對你來說不是終點,接受學會的改過自新,一切都會好轉的!#l",
    },
    {
      from: "... Are you guys forgiving me after all that I've done? Well, I guess I was blinded by the great source of power that could be discovered that way, maybe they're right saying a human can't simply fathom on the usage of those powers without corrupting theirselves along the way... I am profoundly sorry, and to make myself up with everyone I'm willing to help the Societies again wherever I can on the progress of alchemy. Thank you.",
      to: "……在我做了那麼多事之後,你們還要原諒我?唉,我想我是被那樣能發掘出的龐大力量源頭給蒙蔽了,或許他們說得對,人類根本無法駕馭那些力量,過程中必會使自身墮落……我由衷地感到抱歉,為了彌補大家,我願意再次在鍊金術的進展上盡我所能協助學會。謝謝你們。",
    },
  ],
};
