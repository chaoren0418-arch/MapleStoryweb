import { expect, test } from "bun:test";
import {
  buildNpcNameOverlay,
  overlayCoverage,
} from "../tools/npc-name-overlays.js";

const npcTable = {
  // Taiwan Npc.img: unpadded numeric keys, verbatim 繁中.
  10200: { name: "赫麗娜", func: "弓箭手轉職官" },
  2040032: { name: "寵物訓練師羽波", func: "寵物訓練師" },
  9200100: { name: "Dr. Lenu", func: "Lens Specialist" }, // English Taiwan value
  1061009: { func: "雜貨商" }, // name absent, func only
};

test("buildNpcNameOverlay keeps only 繁中 fields, normalizes ids to numeric strings", () => {
  const overlay = buildNpcNameOverlay(npcTable, null);
  expect(overlay["10200"]).toEqual({ name: "赫麗娜", func: "弓箭手轉職官" });
  expect(overlay["2040032"]).toEqual({
    name: "寵物訓練師羽波",
    func: "寵物訓練師",
  });
  // English Taiwan value → entry dropped entirely (no 繁中 field).
  expect(overlay["9200100"]).toBeUndefined();
  // func-only entry is kept.
  expect(overlay["1061009"]).toEqual({ func: "雜貨商" });
});

test("buildNpcNameOverlay scopes to the catalog id set when given", () => {
  const scope = new Set(["10200"]);
  const overlay = buildNpcNameOverlay(npcTable, scope);
  expect(Object.keys(overlay)).toEqual(["10200"]);
});

test("overlayCoverage classifies served templates against the overlay", () => {
  const overlay = buildNpcNameOverlay(npcTable, null);
  const templates = new Map([
    // padded id, English served name → fixable from overlay.
    ["10200", { name: "Athena Pierce", func: "Bowman Instructor" }],
    // already 繁中 → counted separately, not fixed.
    ["2040032", { name: "寵物訓練師羽波", func: "寵物訓練師" }],
    // English served, no 繁中 overlay → keep English.
    ["9200100", { name: "Dr. Lenu", func: "Lens Specialist" }],
    // null func but overlay has one → addable.
    ["1061009", { name: null, func: null }],
  ]);
  const cov = overlayCoverage(templates, overlay);
  expect(cov.nameFixable).toBe(1);
  expect(cov.nameAlreadyCjk).toBe(1);
  expect(cov.nameKeepEn).toBe(1);
  expect(cov.funcFixable).toBe(1);
  expect(cov.funcAlreadyCjk).toBe(1);
  expect(cov.funcKeepEn).toBe(1);
  expect(cov.funcNullAddable).toBe(1);
  expect(cov.keepEnNames).toContainEqual(["9200100", "Dr. Lenu"]);
});
