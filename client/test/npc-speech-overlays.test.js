import { expect, test } from "bun:test";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  buildSpeechOverlay,
  readCatalogMapIds,
  renderOverlayModule,
  updateIndex,
} from "../tools/npc-speech-overlays.js";

// Pure-transform coverage for the ambient-speech overlay generator: no WZ or
// extraction needed. The manifest speech record (lines/actions with speak keys)
// plus a Taiwan speak table must yield a positional override that keeps original
// English where the Taiwan table is silent and never invents text.

const speech = {
  lines: [{ key: "n0" }, { key: "n1" }, { key: "n2" }],
  actions: [
    { action: "blink", lines: [] },
    { action: "angry", lines: [{ key: "a0" }] },
    { action: "smile", lines: [{ key: "s0" }, { key: "s1" }] },
  ],
};

test("builds a positional override from the Taiwan speak table", () => {
  const overlay = buildSpeechOverlay(2100, speech, {
    n0: "零",
    n1: "壹",
    n2: "貳",
    a0: "怒",
    s0: "笑甲",
    s1: "笑乙",
  });
  expect(overlay).toEqual({
    target: { source: "original", kind: "npc", id: 2100 },
    lines: [{ text: "零" }, { text: "壹" }, { text: "貳" }],
    actions: [
      { action: "blink", lines: [] },
      { action: "angry", lines: [{ text: "怒" }] },
      { action: "smile", lines: [{ text: "笑甲" }, { text: "笑乙" }] },
    ],
  });
});

test("keeps original lines (null) where the Taiwan table lacks a key", () => {
  // n1 missing: a null preserves index alignment; a trailing missing key trims.
  const overlay = buildSpeechOverlay(2100, speech, { n0: "零", a0: "怒" });
  expect(overlay.lines).toEqual([{ text: "零" }]); // n1/n2 absent → trailing trim
  // smile has no Taiwan text, so it is dropped as a trailing empty action table;
  // angry (the last with text) and the preceding blink placeholder remain.
  expect(overlay.actions).toEqual([
    { action: "blink", lines: [] },
    { action: "angry", lines: [{ text: "怒" }] },
  ]);
});

test("a middle missing key stays null to hold the action index", () => {
  const overlay = buildSpeechOverlay(2100, speech, {
    n0: "零",
    s1: "笑乙",
  });
  // smile is the last action with text; angry (no text) becomes an empty table,
  // and its own first line (a0, missing) collapses to [].
  expect(overlay.actions).toEqual([
    { action: "blink", lines: [] },
    { action: "angry", lines: [] },
    { action: "smile", lines: [null, { text: "笑乙" }] },
  ]);
});

test("returns null when the Taiwan table localizes nothing", () => {
  expect(buildSpeechOverlay(2100, speech, {})).toBeNull();
  expect(buildSpeechOverlay(2100, speech, undefined)).toBeNull();
  expect(buildSpeechOverlay(2100, speech, { zz: "無關" })).toBeNull();
});

test("renders a valid overlay module annotated by speak key", () => {
  const overlay = buildSpeechOverlay(2100, speech, {
    n0: "零",
    a0: "怒",
    s0: "笑甲",
    s1: "笑乙",
  });
  const module = renderOverlayModule("莎麗", 2100, speech, overlay);
  expect(module).toContain(
    'target: { source: "original", kind: "npc", id: 2100 }',
  );
  expect(module).toContain('{ text: "零" }, // n0');
  expect(module).toContain("// angry");
  expect(module).toContain("export default {");
});

test("readCatalogMapIds returns every map id unpadded and ascending", () => {
  const dir = mkdtempSync(join(tmpdir(), "npc-speech-catalog-"));
  writeFileSync(
    join(dir, "catalog.json"),
    JSON.stringify({
      maps: { "000000003": 1, 100000000: 1, "000000002": 1 },
    }),
  );
  expect(readCatalogMapIds(dir)).toEqual(["2", "3", "100000000"]);
});

test("updateIndex appends new rows and leaves existing ones untouched", async () => {
  const dir = mkdtempSync(join(tmpdir(), "npc-speech-index-"));
  const original =
    'import npcSpeech2101 from "./npc-speech-2101.js";\n' +
    "\nexport const NPC_SPEECH_OVERLAYS = [\n" +
    '  { id: "npc-speech-2101", name: "希娜(浮動對話)", definition: npcSpeech2101 },\n' +
    "];\n";
  const indexPath = join(dir, "index.js");
  writeFileSync(indexPath, original);
  // 2101 already registered → skipped; 2100 appended once.
  const first = await updateIndex(
    dir,
    [
      { id: 2101, name: "希娜" },
      { id: 2100, name: "莎麗" },
    ],
    "demo",
  );
  expect(first).toEqual([2100]);
  const after = readFileSync(indexPath, "utf8");
  expect(after).toContain('{ id: "npc-speech-2101"'); // preserved
  expect(after).toContain('import npcSpeech2100 from "./npc-speech-2100.js";');
  expect(after).toContain('{ id: "npc-speech-2100", name: "莎麗(浮動對話)"');
  expect(after).toContain("// batch — demo");
  expect(after.endsWith("];\n")).toBe(true);
  // Idempotent: re-running registers nothing new.
  expect(await updateIndex(dir, [{ id: 2100, name: "莎麗" }], "demo")).toEqual(
    [],
  );
});

test("escapes quotes and backslashes in rendered text", () => {
  const overlay = buildSpeechOverlay(
    3,
    { lines: [{ key: "n0" }], actions: [] },
    { n0: 'a"b\\c' },
  );
  const module = renderOverlayModule(
    "x",
    3,
    { lines: [{ key: "n0" }], actions: [] },
    overlay,
  );
  expect(module).toContain('{ text: "a\\"b\\\\c" }');
});
