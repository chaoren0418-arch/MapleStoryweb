import { afterEach, expect, test } from "bun:test";
import {
  localizeMedals,
  loadQuestStringOverlay,
} from "../src/online/catalog-localization.js";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

// Shape mirrors a server-published presentation medal entry (quest-system.medalEntries):
// { id, questId, itemId, name, category, state, description, criteria, ... }.
function medals() {
  return [
    {
      id: 10328,
      questId: 10328,
      itemId: 1142125,
      name: "8 Mystical Treasures",
      category: 3,
      state: 0,
      description: "Find the 8 Mystical Treasures.",
      criteria: [{ text: "A Petrified Mouse: 0/1", complete: false }],
    },
    {
      id: 19000,
      questId: 19000,
      itemId: 1142076,
      name: "Honorable Mesoranger",
      category: 3,
      state: 1,
      description: "",
      criteria: [],
    },
  ];
}

const OVERLAY = {
  quests: {
    10328: {
      name: "8個神秘寶物",
      info: { 0: "去找8個神秘寶物吧。", 1: "交給修安。", summary: "尋找8個神秘寶物！" },
    },
    // name-only (item-name fallback) entry: no description available
    19000: { name: "名譽基督山的勳章" },
  },
};

test("localizes server-published medal name and state-specific description", () => {
  const list = medals();
  const applied = localizeMedals(list, OVERLAY);
  expect(applied).toBe(2);
  expect(list[0].name).toBe("8個神秘寶物");
  expect(list[0].description).toBe("去找8個神秘寶物吧。"); // info[state=0]
});

test("description follows the medal's current state", () => {
  const list = medals();
  list[0].state = 1;
  localizeMedals(list, OVERLAY);
  expect(list[0].description).toBe("交給修安。"); // info[state=1]
});

test("falls back to summary when the staged paragraph is absent", () => {
  const list = medals();
  list[0].state = 2; // overlay has no info[2]
  localizeMedals(list, OVERLAY);
  expect(list[0].description).toBe("尋找8個神秘寶物！");
});

test("name-only overlay entry leaves the original description untouched", () => {
  const list = medals();
  localizeMedals(list, OVERLAY);
  expect(list[1].name).toBe("名譽基督山的勳章");
  expect(list[1].description).toBe(""); // no localized description → original kept
});

test("never touches criteria, state, ids or category", () => {
  const list = medals();
  localizeMedals(list, OVERLAY);
  expect(list[0].criteria[0].text).toBe("A Petrified Mouse: 0/1");
  expect(list[0].state).toBe(0);
  expect(list[0].questId).toBe(10328);
  expect(list[0].itemId).toBe(1142125);
  expect(list[0].category).toBe(3);
});

test("ids absent from the overlay keep their original English text", () => {
  const list = [
    { id: 99999, questId: 99999, name: "Ghost Medal", state: 0, description: "x" },
  ];
  expect(localizeMedals(list, OVERLAY)).toBe(0);
  expect(list[0].name).toBe("Ghost Medal");
});

test("loadQuestStringOverlay fetches the generated overlay URL", async () => {
  let requested = null;
  globalThis.fetch = async (url, options) => {
    requested = { url, options };
    return {
      ok: true,
      json: async () => ({ quests: { 10328: { name: "8個神秘寶物" } } }),
    };
  };
  const overlay = await loadQuestStringOverlay(undefined);
  expect(requested.url).toBe("/generated/tms-quest-strings.json");
  expect(requested.options?.cache).toBe("no-store");
  expect(overlay.quests[10328].name).toBe("8個神秘寶物");
});

test("loadQuestStringOverlay returns null on a missing file or fetch error", async () => {
  globalThis.fetch = async () => ({ ok: false });
  expect(await loadQuestStringOverlay(undefined)).toBe(null);
  globalThis.fetch = async () => {
    throw new Error("network down");
  };
  expect(await loadQuestStringOverlay(undefined)).toBe(null);
});

test("missing or malformed inputs are a no-op", () => {
  expect(localizeMedals(medals(), null)).toBe(0);
  expect(localizeMedals(medals(), {})).toBe(0);
  expect(localizeMedals(medals(), { quests: {} })).toBe(0);
  expect(localizeMedals(null, OVERLAY)).toBe(0);
  expect(localizeMedals(undefined, OVERLAY)).toBe(0);
});
