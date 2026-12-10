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
