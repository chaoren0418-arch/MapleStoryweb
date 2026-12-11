import { afterEach, expect, test } from "bun:test";
import {
  localizeMedalEntries,
  localizeQuestRecords,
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

// The Quest window reads the client catalog records directly; these are the
// unfrozen compiled catalog, so localizeQuestRecords mutates them in place.
function records() {
  return {
    1000: {
      id: 1000,
      name: "Borrowing Sera's Mirror",
      info: {
        0: "Let's go to Heena.",
        1: "I ran into Heena.",
        2: "Heena asked me.",
        parent: 0,
        area: 1,
        order: 5,
      },
    },
    // English-only overlay name must not overwrite; also carries a medal field.
    2000: {
      id: 2000,
      name: "Ghost Quest",
      info: { 0: "x", medalCategory: 2, viewMedalItem: 1142000 },
    },
  };
}

const QUEST_OVERLAY = {
  quests: {
    1000: {
      name: "借來莎麗的鏡子",
      info: {
        0: "去找希娜。",
        1: "在菇菇村見到了希娜。",
        2: "受到希娜的請求。",
      },
    },
    // non-CJK overlay name (should be ignored); info with one localized field
    2000: { name: "Ghost Quest EN", info: { 0: "去抓鬼。" } },
  },
};

test("patches matched quest records in place with 繁中 name and info paragraphs", () => {
  const data = records();
  const count = localizeQuestRecords(data, QUEST_OVERLAY);
  expect(count).toBe(1); // only 1000's name is CJK
  expect(data[1000].name).toBe("借來莎麗的鏡子");
  expect(data[1000].info[0]).toBe("去找希娜。");
  expect(data[1000].info[1]).toBe("在菇菇村見到了希娜。");
  expect(data[1000].info[2]).toBe("受到希娜的請求。");
});

test("never touches gameplay/structure metadata or unlisted info keys", () => {
  const data = records();
  localizeQuestRecords(data, QUEST_OVERLAY);
  expect(data[1000].info.parent).toBe(0);
  expect(data[1000].info.area).toBe(1);
  expect(data[1000].info.order).toBe(5);
  expect(data[1000].id).toBe(1000);
  expect(data[2000].info.medalCategory).toBe(2);
  expect(data[2000].info.viewMedalItem).toBe(1142000);
});

test("English overlay name is ignored (有繁中才換); localized info still applies", () => {
  const data = records();
  localizeQuestRecords(data, QUEST_OVERLAY);
  expect(data[2000].name).toBe("Ghost Quest"); // non-CJK overlay name not applied
  expect(data[2000].info[0]).toBe("去抓鬼。"); // localized info field still patched
});

test("records absent from the overlay keep their English text", () => {
  const data = records();
  // Overlay covers 1000 only; 2000 has no entry.
  localizeQuestRecords(data, { quests: { 1000: QUEST_OVERLAY.quests[1000] } });
  expect(data[2000].name).toBe("Ghost Quest");
  expect(data[2000].info[0]).toBe("x");
});

test("a missing info field keeps the original paragraph", () => {
  const data = records();
  const count = localizeQuestRecords(data, {
    quests: { 1000: { name: "借來莎麗的鏡子", info: { 0: "去找希娜。" } } },
  });
  expect(count).toBe(1);
  expect(data[1000].info[0]).toBe("去找希娜。");
  expect(data[1000].info[1]).toBe("I ran into Heena."); // untouched
  expect(data[1000].info[2]).toBe("Heena asked me."); // untouched
});

test("missing or malformed quest overlays are a no-op", () => {
  const data = records();
  expect(localizeQuestRecords(data, null)).toBe(0);
  expect(localizeQuestRecords(data, {})).toBe(0);
  expect(localizeQuestRecords(data, { quests: {} })).toBe(0);
  expect(localizeQuestRecords(null, QUEST_OVERLAY)).toBe(0);
  expect(data[1000].name).toBe("Borrowing Sera's Mirror"); // untouched throughout
});
