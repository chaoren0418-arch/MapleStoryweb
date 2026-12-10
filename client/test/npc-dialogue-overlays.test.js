import { expect, test } from "bun:test";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  buildDialogueNodes,
  buildDialogueOverlay,
  buildResolvers,
  inlineDependencyTokens,
  readDialoguePages,
  renderOverlayModule,
  updateIndex,
} from "../tools/npc-dialogue-overlays.js";

// Pure-transform coverage for the scriptless click-dialogue overlay generator:
// no WZ or extraction needed. A Taiwan v113 Npc.img speak record (d0/d1…) plus
// the v113 name tables must yield a verbatim 繁中 dialogue graph with dependency
// tokens inlined to their v113 name, and must skip — never invent — when a key
// carries no Chinese or a token cannot be resolved.

const tms = {
  images: {
    "Npc.img": {
      1061003: {
        name: "泰實夫",
        speak: {
          d0: "歡迎你來到#m105040300#桑那房",
          d1: "別擔心 #p1061004#。",
        },
      },
      1061004: { name: "洛尼" },
      2006: {
        name: "迪昂克",
        speak: { d0: "重複的一句話。", d1: "重複的一句話。" },
      },
      7777: { name: "英文", speak: { d0: "I only speak English." } },
      8888: { name: "無鍵" },
    },
    "Map.img": { 105040300: { streetName: "迷霧森林", mapName: "奇幻村" } },
    "Mob.img": { 4230116: { name: "克嵐肥肥" } },
    "Consume.img": { 4031049: { name: "古代文書碎片" } },
    "Eqp.img": {},
    "Ins.img": {},
    "Etc.img": {},
    "Cash.img": {},
    "Pet.img": {},
  },
};
const R = buildResolvers(tms);

test("readDialoguePages gathers contiguous d0..dN verbatim and stops at a gap", () => {
  expect(readDialoguePages({ d0: "甲", d1: "乙", d3: "丁" })).toEqual([
    "甲",
    "乙",
  ]);
  expect(readDialoguePages({ d1: "乙" })).toEqual([]);
  expect(readDialoguePages(undefined)).toEqual([]);
});

test("inlineDependencyTokens replaces #p/#m/#t/#o in place with the v113 name", () => {
  const { text, unresolved } = inlineDependencyTokens(
    "#m105040300#的#p1061004#給了#b#t4031049##k打倒#o4230116#",
    R,
  );
  expect(text).toBe("奇幻村的洛尼給了#b古代文書碎片#k打倒克嵐肥肥");
  expect(unresolved).toEqual([]);
});

test("inlineDependencyTokens reports an unresolvable token and leaves it in place", () => {
  const { text, unresolved } = inlineDependencyTokens("見到#t1012109#了嗎", R);
  expect(unresolved).toEqual(["#t1012109#"]);
  expect(text).toContain("#t1012109#");
});

test("buildDialogueNodes links pages linearly with a 繼續 option, last terminal", () => {
  expect(buildDialogueNodes(["甲", "乙", "丙"])).toEqual([
    { id: 0, text: "甲", options: [{ label: "繼續", next: 1 }] },
    { id: 1, text: "乙", options: [{ label: "繼續", next: 2 }] },
    { id: 2, text: "丙", options: [] },
  ]);
  expect(buildDialogueNodes(["只有一句"])).toEqual([
    { id: 0, text: "只有一句", options: [] },
  ]);
});

test("buildDialogueOverlay inlines tokens and keeps 台版 text verbatim", () => {
  const built = buildDialogueOverlay(
    1061003,
    tms.images["Npc.img"][1061003].speak,
    R,
  );
  expect(built.overlay).toEqual({
    target: { source: "original", kind: "npc", id: 1061003 },
    start: 0,
    nodes: [
      {
        id: 0,
        text: "歡迎你來到奇幻村桑那房",
        options: [{ label: "繼續", next: 1 }],
      },
      { id: 1, text: "別擔心 洛尼。", options: [] },
    ],
  });
});

test("buildDialogueOverlay collapses an identical d0===d1 to a single node", () => {
  const built = buildDialogueOverlay(
    2006,
    tms.images["Npc.img"][2006].speak,
    R,
  );
  expect(built.overlay.nodes).toEqual([
    { id: 0, text: "重複的一句話。", options: [] },
  ]);
});

test("buildDialogueOverlay skips (never invents) when 台版 carries no Chinese or no d-keys", () => {
  expect(
    buildDialogueOverlay(7777, tms.images["Npc.img"][7777].speak, R),
  ).toEqual({
    skip: "no-chinese",
  });
  expect(
    buildDialogueOverlay(8888, tms.images["Npc.img"][8888].speak, R),
  ).toEqual({
    skip: "no-d-keys",
  });
});

test("buildDialogueOverlay skips an NPC with an unresolvable dependency token", () => {
  const built = buildDialogueOverlay(9999, { d0: "見到#t1012109#了嗎" }, R);
  expect(built.skip).toBe("unresolvable-token");
  expect(built.detail).toBe("#t1012109#");
});

test("buildDialogueOverlay skips text whose leftover # is not an allowed code", () => {
  // #L…#l link rows and other dependency markup cannot survive to overlay text.
  const built = buildDialogueOverlay(9998, { d0: "選單 #L0#選項#l 文字" }, R);
  expect(built.skip).toBe("stray-markup");
});

test("renderOverlayModule produces a valid, 台版-citing module and escapes quotes", () => {
  const built = buildDialogueOverlay(
    1061003,
    tms.images["Npc.img"][1061003].speak,
    R,
  );
  const module = renderOverlayModule("泰實夫", 1061003, built.overlay, 2);
  expect(module).toContain(
    'target: { source: "original", kind: "npc", id: 1061003 }',
  );
  expect(module).toContain("export default {");
  expect(module).toContain("台版原文照抄");
  const quoted = buildDialogueOverlay(3, { d0: 'a"b\\c與中' }, R);
  const esc = renderOverlayModule("x", 3, quoted.overlay, 1);
  expect(esc).toContain('text: "a\\"b\\\\c與中"');
});

test("updateIndex appends new rows under a batch block and leaves existing ones", async () => {
  const dir = mkdtempSync(join(tmpdir(), "npc-dialogue-index-"));
  const original =
    'import npc2003 from "./npc-2003.js";\n' +
    "\nexport const DIALOGUE_OVERLAYS = [\n" +
    '  { id: "npc-2003", name: "羅賓", definition: npc2003 },\n' +
    "];\n";
  const indexPath = join(dir, "index.js");
  writeFileSync(indexPath, original);
  const first = await updateIndex(
    dir,
    [
      { id: 2003, name: "羅賓" },
      { id: 1061003, name: "泰實夫" },
    ],
    "demo",
  );
  expect(first).toEqual([1061003]); // 2003 already registered → skipped
  const after = readFileSync(indexPath, "utf8");
  expect(after).toContain('{ id: "npc-2003"'); // preserved
  expect(after).toContain('import npc1061003 from "./npc-1061003.js";');
  expect(after).toContain(
    '{ id: "npc-1061003", name: "泰實夫", definition: npc1061003 },',
  );
  expect(after).toContain("// batch — demo");
  expect(after.endsWith("];\n")).toBe(true);
  expect(
    await updateIndex(dir, [{ id: 1061003, name: "泰實夫" }], "demo"),
  ).toEqual([]);
});
