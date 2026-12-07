import { afterEach, expect, test } from "bun:test";
import {
  localizeMedalEntries,
  loadQuestStringOverlay,
} from "../src/online/catalog-localization.js";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

// The real input is the server presentation projection, which is deep-frozen
// (read-model.js freezeView). Mirror that: entries must never be mutated.
function medals() {
  return [
    Object.freeze({
      id: 10328,
      questId: 10328,
      itemId: 1142125,
      name: "8 Mystical Treasures",
      category: 3,
      state: 0,
      description: "Find the 8 Mystical Treasures.",
      criteria: Object.freeze([
        Object.freeze({ text: "A Petrified Mouse: 0/1", complete: false }),
      ]),
    }),
    Object.freeze({
      id: 19000,
      questId: 19000,
      itemId: 1142076,
      name: "Honorable Mesoranger",
      category: 3,
      state: 1,
      description: "",
      criteria: Object.freeze([]),
    }),
  ];
}

const OVERLAY = {
  quests: {
    10328: {
      name: "8個神秘寶物",
      info: {
        0: "去找8個神秘寶物吧。",
        1: "交給修安。",
        summary: "尋找8個神秘寶物！",
      },
    },
    // name-only (item-name fallback) entry: no description available
    19000: { name: "名譽基督山的勳章" },
  },
};

test("localizes a frozen medal entry into a copy without mutating the input", () => {
  const list = medals();
  const out = localizeMedalEntries(list, OVERLAY);
  // Input stays frozen/English; output copy is 繁中.
  expect(list[0].name).toBe("8 Mystical Treasures");
  expect(out[0]).not.toBe(list[0]);
  expect(out[0].name).toBe("8個神秘寶物");
  expect(out[0].description).toBe("去找8個神秘寶物吧。"); // info[state=0]
});

test("description follows the medal's current state", () => {
  const stateOne = [{ ...medals()[0], state: 1 }];
  const stateTwo = [{ ...medals()[0], state: 2 }];
  expect(localizeMedalEntries(stateOne, OVERLAY)[0].description).toBe(
    "交給修安。", // info[state=1]
  );
  // overlay has no info[2] → summary fallback
  expect(localizeMedalEntries(stateTwo, OVERLAY)[0].description).toBe(
    "尋找8個神秘寶物！",
  );
});

test("name-only overlay entry leaves the original description untouched", () => {
  const out = localizeMedalEntries(medals(), OVERLAY);
  expect(out[1].name).toBe("名譽基督山的勳章");
  expect(out[1].description).toBe(""); // no localized description → original kept
});

test("never touches criteria, state, ids or category", () => {
  const out = localizeMedalEntries(medals(), OVERLAY);
  expect(out[0].criteria[0].text).toBe("A Petrified Mouse: 0/1");
  expect(out[0].state).toBe(0);
  expect(out[0].questId).toBe(10328);
  expect(out[0].itemId).toBe(1142125);
  expect(out[0].category).toBe(3);
});

test("ids absent from the overlay are returned by reference, English intact", () => {
  const list = [
    Object.freeze({
      id: 99999,
      questId: 99999,
      name: "Ghost Medal",
      state: 0,
      description: "x",
    }),
  ];
  const out = localizeMedalEntries(list, OVERLAY);
  expect(out[0]).toBe(list[0]); // unchanged → same reference, no needless copy
  expect(out[0].name).toBe("Ghost Medal");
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

test("missing or malformed overlays return the input unchanged", () => {
  const list = medals();
  expect(localizeMedalEntries(list, null)).toBe(list);
  expect(localizeMedalEntries(list, {})).toBe(list);
  expect(localizeMedalEntries(list, { quests: {} })[0]).toBe(list[0]);
  expect(localizeMedalEntries(null, OVERLAY)).toBe(null);
  expect(localizeMedalEntries(undefined, OVERLAY)).toBe(undefined);
});
