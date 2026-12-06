/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC 9040011 — 留言版.
 *
 * Faithful translation of the pure-text/navigation upstream script
 * (infra/gameplay-definitions/npc/9040011.js); no gameplay effect.
 */
export default {
  target: { source: "original", kind: "npc", id: 9040011 },
  start: 0,
  nodes: [
    {
      id: 0,
      text: "〈公告〉\r\n你所屬的公會是否擁有充足的勇氣與信任?那就來挑戰公會任務,試煉你們自己吧!\r\n\r\n#b參加條件:#k\r\n1. 公會至少要有 6 名成員!\r\n2. 公會任務的隊長必須是公會的會長或副會長!\r\n3. 若參加的公會成員人數少於 6 人,或隊長決定提前結束,公會任務可能會提早結束!",
      options: [],
    },
  ],
};
