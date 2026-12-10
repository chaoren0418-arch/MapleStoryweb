import { expect, test } from "bun:test";
import { NPC_SPEECH_OVERLAYS } from "../overlays/npc-speech/zh-tw/index.js";
import { validateDefinition } from "../src/index.js";
import { compileNpcSpeech } from "../src/compile-npc-speech.js";

// Guards the committed zh-TW ambient-speech overlay catalogue: every row must be
// a schema-valid, compilable positional override keyed by an unpadded numeric id
// (the client normalizes with Number(originalId); validateTargetIndex forbids a
// leading zero). See client/tools/npc-speech-overlays.js and docs/i18n-npc-dialogue.md.

test("every npc-speech overlay row validates and compiles", () => {
  const seen = new Set();
  for (const row of NPC_SPEECH_OVERLAYS) {
    expect(row.id).toMatch(/^npc-speech-[1-9]\d*$/);
    expect(typeof row.name).toBe("string");
    expect(row.name.length).toBeGreaterThan(0);
    expect(validateDefinition("npc-speech", row.definition)).toEqual(
      row.definition,
    );
    const id = row.definition.target.id;
    expect(Number.isInteger(id)).toBe(true);
    expect(row.id).toBe(`npc-speech-${id}`);
    expect(seen.has(id)).toBe(false);
    seen.add(id);
    const runtime = compileNpcSpeech(row);
    expect(runtime.npcId).toBe(id);
  }
  // The training-camp cohort the player meets first must be present.
  for (const id of [2100, 9101001, 2101]) expect(seen.has(id)).toBe(true);
});

test("training-camp headliners carry the verbatim Taiwan v113 lines", () => {
  const byId = new Map(
    NPC_SPEECH_OVERLAYS.map((row) => [
      row.definition.target.id,
      row.definition,
    ]),
  );
  // 莎麗 2100: idle info/speak n0..n3, then angry/smile/image/alert/hair actions.
  const sera = byId.get(2100);
  expect(sera.lines[0].text).toBe("要晒的衣服怎麼這麼多呀～");
  expect(sera.lines[1].text).toBe("你見過我妹妹希娜嗎？");
  expect(sera.actions[0].lines).toEqual([]); // blink carries no speak key
  expect(sera.actions[1].lines[0].text).toBe("希娜為什麼不幫我晒衣服呢？"); // a0
  // 彼特 9101001: idle n0..n2, finger f0/f1, wink w0..w2.
  const peter = byId.get(9101001);
  expect(peter.lines[2].text).toBe("這裡是菇菇村的出口，可以到外面的世界。");
  expect(peter.actions[0].lines[1].text).toBe(
    "要小心喔！從這裡出去，會遇到許多怪物。",
  );
  expect(peter.actions[1].lines[2].text).toBe(
    "我們兄弟都是教官，大哥羅傑，老三洛賓和我一起工作。",
  );
});

test("Victoria-island town NPCs carry the verbatim Taiwan v113 lines", () => {
  const firstText = (def) =>
    (
      def.lines.find((l) => l?.text) ??
      def.actions.flatMap((a) => a.lines).find((l) => l?.text)
    )?.text;
  const byId = new Map(
    NPC_SPEECH_OVERLAYS.map((row) => [
      row.definition.target.id,
      row.definition,
    ]),
  );
  // One representative per town, copied verbatim from v113 String.wz Npc.img speak.
  expect(firstText(byId.get(1002005))).toBe(
    "需要保管道具或金幣嗎？那就找我吧。",
  ); // 維多利亞港 倉庫金先生
  expect(firstText(byId.get(1012003))).toBe("我兒子到底去哪了？！．．．"); // 弓箭手村 長老斯坦
  expect(firstText(byId.get(1032101))).toBe("我的朋友羅妮過得還好嗎？"); // 魔法森林 妖精羅雯
  expect(firstText(byId.get(1020000))).toBe(
    "你是新來的吧！來到這裡，就要多小心喔！",
  ); // 勇士之村 酋長
  expect(firstText(byId.get(1052000))).toBe("啊~ 真沒意思~"); // 墮落城市 阿勒斯
});

test("all-world sweep NPCs carry the verbatim Taiwan v113 lines", () => {
  const firstText = (def) =>
    (
      def.lines.find((l) => l?.text) ??
      def.actions.flatMap((a) => a.lines).find((l) => l?.text)
    )?.text;
  const byId = new Map(
    NPC_SPEECH_OVERLAYS.map((row) => [
      row.definition.target.id,
      row.definition,
    ]),
  );
  // One representative per newly-covered region, copied verbatim from v113
  // String.wz Npc.img speak (the generator mirrors the GMS v83 manifest keys).
  const cases = {
    2012000: "買了票，才能乘坐開往維多利亞的船！", // 售票員(船塢/奧爾比斯航線)
    2030000: "你最好不要進去，這裡不是什麼人都可以進去的。", // 傑夫(冰原雪域/艾納斯)
    2050004: "你有要托管的東西嗎？", // 倉庫之地 庫保(水世界)
    2070000: "凡是託給我的東西我都會記錄下來，所以請你放心~", // 倉庫 魯老闆(武陵桃園)
    2080000: "強化武器是我的專長…  可以給我試試看~", // 摩斯(娜希沙漠)
    2101000: "讓你欣賞一下出色的舞蹈。敬請期待吧。", // 西琳
    2060004: "我所調配的藥水是天下第一的喔！", // 安納斯
    9201000: "處理寶石時需要格外小心~", // 慕尼(共用)
    9270061: "椰子殼的用途廣泛，讓我們盡情利用它吧！", // 村長米列克
  };
  for (const [id, text] of Object.entries(cases)) {
    expect(firstText(byId.get(Number(id)))).toBe(text);
  }
});
