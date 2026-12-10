import { expect, test } from "bun:test";
import { DIALOGUE_OVERLAYS } from "../overlays/dialogue/zh-tw/index.js";
import { validateDialogueDefinition } from "../src/dialogue-definition.js";

// Guards the committed authored-dialogue catalogue itself (the generator output,
// not a crafted fixture): every registered overlay must pass the same validator
// the runtime admitter mirrors, ids must be unique, and a sample of the
// scriptless batch must carry its Taiwan v113 text verbatim with dependency
// tokens inlined to the v113 name (台版原文照抄; nothing invented).

test("every registered dialogue overlay is schema-valid with a unique target id", () => {
  const ids = new Set();
  for (const row of DIALOGUE_OVERLAYS) {
    expect(typeof row.id).toBe("string");
    expect(typeof row.name).toBe("string");
    validateDialogueDefinition(row.definition);
    expect(ids.has(row.definition.target.id)).toBe(false);
    ids.add(row.definition.target.id);
  }
  expect(DIALOGUE_OVERLAYS.length).toBeGreaterThanOrEqual(384);
});

const byId = new Map(
  DIALOGUE_OVERLAYS.map((r) => [r.definition.target.id, r.definition]),
);
const node = (id, i) => byId.get(id)?.nodes[i]?.text;

test("scriptless batch keeps Taiwan v113 d-keys verbatim with tokens inlined", () => {
  // 1061003 泰實夫: #m105040300#→奇幻村 (mapName), #p1061004#→洛尼.
  expect(node(1061003, 0)).toBe(
    "歡迎你來到奇幻村旅館高級桑那房…其實…我滿需要人的幫忙…",
  );
  expect(node(1061003, 1)).toBe(
    "呼~幸虧可以順利的拿回書本，對我來說，這可是最珍貴的東西呢！問我會不會擔心 洛尼啊？那傢伙有妖精們保護著，所以不需要太擔心他。",
  );
  // 1040001 麥克: four #t item tokens inlined; identical d0/d1 collapsed to one node.
  expect(byId.get(1040001).nodes).toHaveLength(1);
  expect(node(1040001, 0)).toBe(
    "最近發現了一個古老的文書，裡面記載著許多有關神秘物品的內容。 #b星石#k和 #b冰塊#k應該是與魔法森林的妖精們有關的物品， 古代卷軸會不會是與古代魔法師們製作的巨人相關啊？至於 #b火焰羽毛#k倒是讓我聯想到噴火的龍族…",
  );
  // 2030001 巴伯下士: #p self-reference + #p other + #t all inlined; two linked pages.
  expect(node(2030001, 0)).toBe(
    "這地方還真冷啊！我是阿爾法部隊的隊員 #b巴伯下士#k，在搭乘飛艇移動中遇上了事故而緊急降落到這個地方，而且還與其他隊員失散了..真是令人擔心…但願他們都沒事…",
  );
  expect(byId.get(2030001).nodes[0].options).toEqual([
    { label: "繼續", next: 1 },
  ]);
});
