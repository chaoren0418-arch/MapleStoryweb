/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 9201111.
 *
 * Two-page tale about Steel Fist Jack and the Forbidden Gun.
 */
export default {
  target: { source: "original", kind: "npc", id: 9201111 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "你即將下水,做海盜最拿手的事 —— 挖掘寶藏!小心 —— 底下那片水域叫做 #b重水#k,密度高到我懷疑你根本游不過去!你得想辦法繞過它…你要尋找的聖物名叫 #r禁忌之槍#k,是曾在瑪斯提里亞海岸留名、最頂尖海盜 #b鋼拳傑克#k 的古老武器。它被埋在海底無數寶箱的其中一個裡。這可不容易…海盜向來愛把東西藏在最意想不到的地方,所以挖深一點,也要隨時提高警覺。那片水域裡有鯊魚,還有更可怕的東西!",
      options: [{ label: "繼續", next: 1 }],
    },
    {
      id: 1,
      text: "很久以前,一位奇怪的戰士被沖上了瑪斯提里亞的海岸。他自稱是一群神秘戰士的一員,那群戰士使用類似爪子的武器與發射型火砲擊敗敵人。這位人稱 #b鋼拳傑克#k 的戰士,在戰鬥中的狡詐與詭計效果好得驚人。後來他造了一艘船,離開要塞,去尋找昔日的船員與船長。",
      options: [],
    },
  ],
};
