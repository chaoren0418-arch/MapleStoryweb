import { expect, test } from "bun:test";
import { validateDefinition } from "../src/index.js";
import { compileNpcSpeech } from "../src/compile-npc-speech.js";
import { npcSpeechDefinition } from "./fixtures.js";

const npc = { source: "original", kind: "npc", id: 2101 };

function withSpeech(patch = {}) {
  return npcSpeechDefinition(npc, patch);
}

test("npc-speech definitions keep a bounded, index-aligned override table", () => {
  const definition = npcSpeechDefinition();
  expect(validateDefinition("npc-speech", definition)).toEqual(definition);
  // A null entry keeps the original manifest line; empty action tables are fine.
  expect(
    validateDefinition(
      "npc-speech",
      withSpeech({ lines: [null, { text: "你好" }], actions: [] }),
    ),
  ).toBeTruthy();
});

test("npc-speech definitions reject malformed, oversized or empty tables", () => {
  expect(() =>
    validateDefinition("npc-speech", withSpeech({ lines: [], actions: [] })),
  ).toThrow("carries no lines");
  expect(() =>
    validateDefinition(
      "npc-speech",
      withSpeech({ lines: ["plain"], actions: [] }),
    ),
  ).toThrow("Expected object");
  expect(() =>
    validateDefinition(
      "npc-speech",
      withSpeech({ lines: [{ text: "x".repeat(257) }], actions: [] }),
    ),
  ).toThrow("Invalid text length");
  expect(() =>
    validateDefinition(
      "npc-speech",
      withSpeech({ lines: new Array(33).fill({ text: "x" }), actions: [] }),
    ),
  ).toThrow("Array exceeds limit");
  expect(() =>
    validateDefinition(
      "npc-speech",
      withSpeech({ actions: new Array(17).fill({ lines: [] }) }),
    ),
  ).toThrow("Array exceeds limit");
  expect(() =>
    validateDefinition(
      "npc-speech",
      withSpeech({ actions: [{ lines: [], extra: 1 }] }),
    ),
  ).toThrow("Unknown field");
  expect(() =>
    validateDefinition("npc-speech", withSpeech({ target: npc, extra: 1 })),
  ).toThrow("Unknown field");
});

test("npc-speech compilation keys the override table by its NPC verbatim", () => {
  const definition = npcSpeechDefinition();
  const runtime = compileNpcSpeech({ definition });
  expect(runtime).toEqual({
    kind: "npc-speech",
    npcId: 2101,
    lines: definition.lines,
    actions: definition.actions,
  });
});
