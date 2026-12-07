import { expect, test } from "bun:test";
import { applyQuestStrings } from "../src/online/catalog-localization.js";

function catalog() {
  return {
    quests: {
      records: {
        10328: {
          id: 10328,
          name: "8 Mystical Treasures",
          info: { 0: "Find the treasures.", medalCategory: 3, viewMedalItem: 1142125 },
        },
        19000: {
          id: 19000,
          name: "Honorable Mesoranger",
          info: { 0: "", medalCategory: 3, viewMedalItem: 1142076 },
        },
      },
    },
  };
}

test("applies localized name and description in place", () => {
  const cat = catalog();
  const applied = applyQuestStrings(cat, {
    quests: {
      10328: { name: "8個神秘寶物", info: { 0: "去找8個神秘寶物吧。" } },
    },
  });
  expect(applied).toBe(1);
  expect(cat.quests.records[10328].name).toBe("8個神秘寶物");
  expect(cat.quests.records[10328].info[0]).toBe("去找8個神秘寶物吧。");
});

test("never touches ids, requirements or authority fields", () => {
  const cat = catalog();
  applyQuestStrings(cat, {
    quests: { 10328: { name: "8個神秘寶物", info: { 0: "x" } } },
  });
  const info = cat.quests.records[10328].info;
  expect(info.medalCategory).toBe(3);
  expect(info.viewMedalItem).toBe(1142125);
  expect(cat.quests.records[10328].id).toBe(10328);
});

test("item-name fallback entry (name only) leaves English description untouched", () => {
  const cat = catalog();
  applyQuestStrings(cat, { quests: { 19000: { name: "名譽基督山的勳章" } } });
  expect(cat.quests.records[19000].name).toBe("名譽基督山的勳章");
  expect(cat.quests.records[19000].info[0]).toBe("");
});

test("ignores ids absent from the catalog", () => {
  const cat = catalog();
  const applied = applyQuestStrings(cat, {
    quests: { 999999: { name: "ghost" }, 10328: { name: "A" } },
  });
  expect(applied).toBe(1);
  expect(cat.quests.records["999999"]).toBeUndefined();
});

test("empty and malformed overlays are a no-op", () => {
  expect(applyQuestStrings(catalog(), null)).toBe(0);
  expect(applyQuestStrings(catalog(), {})).toBe(0);
  expect(applyQuestStrings(catalog(), { quests: {} })).toBe(0);
  expect(applyQuestStrings({}, { quests: { 10328: { name: "x" } } })).toBe(0);
});

test("blank localized strings do not overwrite originals", () => {
  const cat = catalog();
  const applied = applyQuestStrings(cat, {
    quests: { 10328: { name: "", info: { 0: "" } } },
  });
  expect(applied).toBe(0);
  expect(cat.quests.records[10328].name).toBe("8 Mystical Treasures");
  expect(cat.quests.records[10328].info[0]).toBe("Find the treasures.");
});
