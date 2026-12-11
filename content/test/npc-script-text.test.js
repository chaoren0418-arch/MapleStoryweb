import { expect, test } from "bun:test";
import { validateDefinition } from "../src/index.js";
import { compileNpcScriptText } from "../src/compile-npc-script-text.js";
import { NPC_SCRIPT_TEXT_OVERLAYS } from "../overlays/npc-script-text/zh-tw/index.js";

const npc = { source: "original", kind: "npc", id: 9201099 };

function definition(patch = {}) {
  return {
    target: npc,
    strings: [{ from: "Hello there.", to: "你好。" }],
    ...patch,
  };
}

test("a script-text definition keeps a bounded, exact-source-keyed table", () => {
  const value = definition();
  expect(validateDefinition("npc-script-text", value)).toEqual(value);
  // A menu line keeps its #L link rows on both sides.
  expect(
    validateDefinition(
      "npc-script-text",
      definition({
        strings: [
          {
            from: "Pick one#b\r\n#L0#A#l\r\n#L1#B#l",
            to: "請選#b\r\n#L0#甲#l\r\n#L1#乙#l",
          },
        ],
      }),
    ),
  ).toBeTruthy();
});

test("a script-text definition rejects malformed or unsafe tables", () => {
  expect(() =>
    validateDefinition("npc-script-text", definition({ strings: [] })),
  ).toThrow("carries no strings");
  expect(() =>
    validateDefinition(
      "npc-script-text",
      definition({ strings: [{ from: "x".repeat(4097), to: "y" }] }),
    ),
  ).toThrow("Invalid text length");
  expect(() =>
    validateDefinition(
      "npc-script-text",
      definition({ strings: [{ from: "", to: "y" }] }),
    ),
  ).toThrow("Invalid text length");
  expect(() =>
    validateDefinition(
      "npc-script-text",
      definition({ strings: new Array(65).fill({ from: "a", to: "b" }) }),
    ),
  ).toThrow("Array exceeds limit");
  expect(() =>
    validateDefinition(
      "npc-script-text",
      definition({
        strings: [
          { from: "same", to: "一" },
          { from: "same", to: "二" },
        ],
      }),
    ),
  ).toThrow("Duplicate source string");
  expect(() =>
    validateDefinition(
      "npc-script-text",
      definition({ strings: [{ from: "#L0#A#l", to: "甲" }] }),
    ),
  ).toThrow("#L link rows");
  expect(() =>
    validateDefinition(
      "npc-script-text",
      definition({ strings: [{ from: "a", to: "b", extra: 1 }] }),
    ),
  ).toThrow("Unknown field");
});

test("compile emits the immutable per-NPC replacement record", () => {
  const runtime = compileNpcScriptText({ definition: definition() });
  expect(runtime).toEqual({
    kind: "npc-script-text",
    npcId: 9201099,
    strings: [{ from: "Hello there.", to: "你好。" }],
  });
});

test("every registered zh-TW script-text overlay is valid with unique ids", () => {
  const ids = new Set();
  const targets = new Set();
  for (const row of NPC_SCRIPT_TEXT_OVERLAYS) {
    expect(validateDefinition("npc-script-text", row.definition)).toBeTruthy();
    expect(ids.has(row.id)).toBe(false);
    ids.add(row.id);
    const target = row.definition.target.id;
    expect(targets.has(target)).toBe(false);
    targets.add(target);
  }
});
