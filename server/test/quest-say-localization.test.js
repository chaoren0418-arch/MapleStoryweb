import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { applyQuestSayOverlay } from "../src/quest-say-localization.js";

/** Every page-text string the overlay carries, across all quests/stages/buckets. */
function flattenOverlayTexts(overlay) {
  const texts = [];
  const pushBucket = (bucket, value) => {
    if (bucket === "stop") {
      for (const branch of Object.values(value)) {
        texts.push(...Object.values(branch));
      }
    } else {
      texts.push(...Object.values(value));
    }
  };
  for (const quest of Object.values(overlay.quests)) {
    for (const stage of Object.values(quest.stages)) {
      for (const [bucket, value] of Object.entries(stage)) {
        pushBucket(bucket, value);
      }
    }
  }
  return texts;
}

// A minimal online-projection record in the shape the dialogue driver reads
// (record.stages[stage].say.{pages,yes,no,stop,choices,npc}). Only Say page `text`
// is display; everything else here is gameplay/structure the overlay must never touch.
function syntheticRecords() {
  return {
    1031: {
      id: 1031,
      name: "Heena and Sera",
      supported: true,
      stages: [
        {
          check: { npc: 2101 },
          act: { exp: 10, items: [] },
          say: {
            pages: [
              { index: 0, text: "Hello there! #h0#?" },
              { index: 1, text: "Second English page." },
            ],
            yes: [{ index: 0, text: "English yes page." }],
            no: [{ index: 0, text: "English no page." }],
            stop: {},
            choices: { 3: "branch" },
            npc: null,
          },
        },
        {
          check: {},
          act: {},
          say: {
            pages: [{ index: 0, text: "English complete page." }],
            yes: [],
            no: [],
            stop: { npc: [{ index: 0, text: "English stop/npc page." }] },
            choices: {},
            npc: null,
          },
        },
      ],
    },
  };
}

const OVERLAY = {
  quests: {
    1031: {
      stages: {
        0: {
          pages: { 0: "你好？#h0#？", 1: "第二頁。" },
          yes: { 0: "是的頁面。" },
          no: { 0: "不是的頁面。" },
        },
        1: {
          pages: { 0: "完成頁面。" },
          stop: { npc: { 0: "停止頁面。" } },
        },
      },
    },
  },
};

test("patches Say page text (pages/yes/no/stop) from the overlay, preserving tokens", () => {
  const records = syntheticRecords();
  const result = applyQuestSayOverlay(records, OVERLAY);
  expect(result).toEqual({ quests: 1, pages: 6 });
  const say0 = records[1031].stages[0].say;
  expect(say0.pages[0].text).toBe("你好？#h0#？");
  expect(say0.pages[0].text).toContain("#h0#"); // format token preserved
  expect(say0.pages[1].text).toBe("第二頁。");
  expect(say0.yes[0].text).toBe("是的頁面。");
  expect(say0.no[0].text).toBe("不是的頁面。");
  const say1 = records[1031].stages[1].say;
  expect(say1.pages[0].text).toBe("完成頁面。");
  expect(say1.stop.npc[0].text).toBe("停止頁面。");
});

test("never touches gameplay/structure (choices, npc, check, act)", () => {
  const records = syntheticRecords();
  applyQuestSayOverlay(records, OVERLAY);
  expect(records[1031].stages[0].say.choices).toEqual({ 3: "branch" });
  expect(records[1031].stages[0].say.npc).toBeNull();
  expect(records[1031].stages[0].check).toEqual({ npc: 2101 });
  expect(records[1031].stages[0].act).toEqual({ exp: 10, items: [] });
  expect(records[1031].name).toBe("Heena and Sera");
});

test("leaves the hash-verified original record object unmutated (deep copy)", () => {
  const records = syntheticRecords();
  const original = records[1031];
  const originalText = original.stages[0].say.pages[0].text;
  applyQuestSayOverlay(records, OVERLAY);
  expect(records[1031]).not.toBe(original); // entry replaced by a copy
  expect(original.stages[0].say.pages[0].text).toBe(originalText); // original intact
});

test("keeps English for omitted indices, unknown ids and non-繁中 values", () => {
  const records = syntheticRecords();
  // overlay: an unknown quest, an omitted page index (pages.1 missing), and a
  // non-CJK value that must be ignored.
  const sparse = {
    quests: {
      9999: { stages: { 0: { pages: { 0: "不存在的任務。" } } } },
      1031: {
        stages: { 0: { pages: { 0: "你好。", 1: "English override" } } },
      },
    },
  };
  const result = applyQuestSayOverlay(records, sparse);
  expect(result.quests).toBe(1); // only 1031 matched
  expect(records[1031].stages[0].say.pages[0].text).toBe("你好。");
  // non-繁中 overlay value is ignored: page 1 keeps its original English
  expect(records[1031].stages[0].say.pages[1].text).toBe(
    "Second English page.",
  );
});

test("missing overlay is a no-op", () => {
  const records = syntheticRecords();
  expect(applyQuestSayOverlay(records, null)).toEqual({ quests: 0, pages: 0 });
  expect(applyQuestSayOverlay(records, {})).toEqual({ quests: 0, pages: 0 });
  expect(records[1031].stages[0].say.pages[0].text).toBe("Hello there! #h0#?");
});

// Domain-scoped executable check against the real committed overlay: the Heena
// (1031) start page is 繁中 and keeps its #h0# character-name token.
test("committed overlay localizes Heena (1031) verbatim with tokens intact", () => {
  const path = resolve(
    import.meta.dir,
    "../../client/public/generated/tms-quest-say.json",
  );
  const overlay = JSON.parse(readFileSync(path, "utf8"));
  const records = syntheticRecords();
  applyQuestSayOverlay(records, overlay);
  const first = records[1031].stages[0].say.pages[0].text;
  expect(first).toContain("#h0#");
  expect(/[㐀-鿿]/.test(first)).toBe(true);
  expect(first).toContain("新手冒險者");
});

// The committed overlay's GMS-exclusive self-translated pages (no v113 source) are
// 繁中 and preserve their choice/reference tokens (#L0#, #v…#).
test("committed overlay self-translates a GMS-exclusive choice page with tokens intact", () => {
  const path = resolve(
    import.meta.dir,
    "../../client/public/generated/tms-quest-say.json",
  );
  const overlay = JSON.parse(readFileSync(path, "utf8"));
  const texts = flattenOverlayTexts(overlay);
  // A 繁中 page carrying both a choice token (#L0#) and an item-icon reference (#v…#):
  // the Yoona Cash Shop quiz question Q4 (memo bundle count).
  const choicePages = texts.filter(
    (text) => /#L0#/.test(text) && /[㐀-鿿]/.test(text),
  );
  expect(choicePages.length).toBeGreaterThan(0);
  const withIcon = choicePages.find((text) => /#v\d+#/.test(text));
  expect(withIcon).toBeDefined();
  // Every #L choice id and #v icon reference survived translation.
  expect(withIcon).toMatch(/#L0#/);
  expect(withIcon).toMatch(/#v\d+#/);
});
