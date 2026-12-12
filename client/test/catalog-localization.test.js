import { afterEach, expect, test } from "bun:test";
import {
  localizeMedalEntries,
  localizeQuestRecords,
  localizeQuestChainHeaders,
  localizeQuestCategories,
  loadQuestStringOverlay,
  localizeLifeTemplates,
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

// Chain headers (record.info.parent) localize all-or-nothing per chain.
function chain() {
  return {
    10: { info: { area: 20, parent: "Sera's Mirror" } },
    11: { info: { area: 20, parent: "Sera's Mirror" } },
    // a second chain in the same area
    20: { info: { area: 20, parent: "Dinner Menu" } },
    21: { info: { area: 20, parent: "Dinner Menu" } },
    // standalone quest (no parent)
    30: { info: { area: 20 } },
  };
}

test("localizes a chain header when every member has the same 繁中 parent", () => {
  const data = chain();
  const res = localizeQuestChainHeaders(data, {
    quests: {
      10: { parent: "莎麗的鏡子" },
      11: { parent: "莎麗的鏡子" },
      20: { parent: "妮娜和桑的晚餐" },
      21: { parent: "妮娜和桑的晚餐" },
    },
  });
  expect(res).toEqual({ localized: 2, inconsistent: 0 });
  expect(data[10].info.parent).toBe("莎麗的鏡子");
  expect(data[11].info.parent).toBe("莎麗的鏡子");
  expect(data[20].info.parent).toBe("妮娜和桑的晚餐");
});

test("a chain with only partial 繁中 coverage is left English (never split)", () => {
  const data = chain();
  const res = localizeQuestChainHeaders(data, {
    quests: { 10: { parent: "莎麗的鏡子" } }, // 11 has no overlay parent
  });
  expect(res).toEqual({ localized: 0, inconsistent: 1 });
  expect(data[10].info.parent).toBe("Sera's Mirror"); // both kept English
  expect(data[11].info.parent).toBe("Sera's Mirror");
});

test("a chain with conflicting 繁中 parents is left English", () => {
  const data = chain();
  const res = localizeQuestChainHeaders(data, {
    quests: { 10: { parent: "甲" }, 11: { parent: "乙" } },
  });
  expect(res).toEqual({ localized: 0, inconsistent: 1 });
  expect(data[10].info.parent).toBe("Sera's Mirror");
});

test("a chain with no 繁中 source keeps English and is not counted inconsistent", () => {
  const data = chain();
  const res = localizeQuestChainHeaders(data, { quests: {} });
  expect(res).toEqual({ localized: 0, inconsistent: 0 });
  expect(data[10].info.parent).toBe("Sera's Mirror");
});

test("two English chain names mapping to one 繁中 name merge (台版 verbatim)", () => {
  const data = {
    10: { info: { area: 30, parent: "Research on Plants" } },
    11: { info: { area: 30, parent: "Research on Fossils" } },
  };
  const res = localizeQuestChainHeaders(data, {
    quests: {
      10: { parent: "蓓蒂博士的化石研究" },
      11: { parent: "蓓蒂博士的化石研究" },
    },
  });
  expect(res).toEqual({ localized: 2, inconsistent: 0 });
  expect(data[10].info.parent).toBe("蓓蒂博士的化石研究");
  expect(data[11].info.parent).toBe("蓓蒂博士的化石研究");
});

test("standalone quests (no parent) and malformed input are untouched", () => {
  const data = chain();
  localizeQuestChainHeaders(data, { quests: { 10: { parent: "莎麗的鏡子" } } });
  expect(data[30].info.parent).toBeUndefined(); // standalone never gains a parent
  expect(localizeQuestChainHeaders(null, { quests: {} })).toEqual({
    localized: 0,
    inconsistent: 0,
  });
  expect(localizeQuestChainHeaders(chain(), null)).toEqual({
    localized: 0,
    inconsistent: 0,
  });
});

// Area headers (catalog.quests.categories.labels[area]) localize by category id.
test("localizes area labels, keeping English where 台版 has only a placeholder", () => {
  const categories = {
    labels: { 20: "Maple Island", 30: "Victoria Island", 48: "World Tour" },
  };
  const count = localizeQuestCategories(categories, {
    categories: { 20: "楓之島", 30: "維多利亞島", 48: "empty" },
  });
  expect(count).toBe(2);
  expect(categories.labels[20]).toBe("楓之島");
  expect(categories.labels[30]).toBe("維多利亞島");
  expect(categories.labels[48]).toBe("World Tour"); // non-CJK placeholder ignored
});

test("area-label overlay ignores ids absent from the catalog labels", () => {
  const categories = { labels: { 20: "Maple Island" } };
  const count = localizeQuestCategories(categories, {
    categories: { 20: "楓之島", 99: "不存在" },
  });
  expect(count).toBe(1);
  expect(categories.labels[99]).toBeUndefined();
});

test("malformed area-label inputs are a no-op", () => {
  expect(localizeQuestCategories(null, { categories: {} })).toBe(0);
  expect(localizeQuestCategories({ labels: {} }, null)).toBe(0);
  expect(localizeQuestCategories({}, {})).toBe(0);
});

// --- NPC nameplate overlay (localizeLifeTemplates) ---

function npcManifest() {
  return {
    life: {
      templates: {
        a: {
          kind: "npc",
          originalId: "0010200",
          name: "Athena Pierce",
          function: "Bowman Instructor",
          actions: { stand: {} },
          speech: null,
        },
        b: {
          kind: "npc",
          originalId: "9200100",
          name: "Dr. Lenu",
          function: null,
        },
        m: { kind: "mob", originalId: "100100", name: "Snail" },
      },
    },
  };
}

test("localizeLifeTemplates patches 繁中 name/func in place, keeps English otherwise", () => {
  const manifest = npcManifest();
  const overlay = {
    npc: {
      10200: { name: "赫麗娜", func: "弓箭手轉職官" },
      // 9200100 absent → no台版 source, keep English.
    },
  };
  const result = localizeLifeTemplates(manifest, overlay);
  expect(result).toEqual({ names: 1, funcs: 1 });
  expect(manifest.life.templates.a.name).toBe("赫麗娜");
  expect(manifest.life.templates.a.function).toBe("弓箭手轉職官");
  // No台版 source → original English retained.
  expect(manifest.life.templates.b.name).toBe("Dr. Lenu");
  expect(manifest.life.templates.b.function).toBeNull();
});

test("localizeLifeTemplates adds a func onto a null slot but never touches mobs or gameplay fields", () => {
  const manifest = npcManifest();
  const overlay = {
    npc: {
      9200100: { func: "鏡片專家" },
      100100: { name: "翻譯的怪" }, // a mob id in the overlay must be ignored
    },
  };
  const result = localizeLifeTemplates(manifest, overlay);
  expect(result.funcs).toBe(1);
  expect(manifest.life.templates.b.function).toBe("鏡片專家");
  // Mob template is never localized by this nameplate overlay.
  expect(manifest.life.templates.m.name).toBe("Snail");
  // Gameplay/structure fields are untouched.
  expect(manifest.life.templates.a.originalId).toBe("0010200");
  expect(manifest.life.templates.a.actions).toEqual({ stand: {} });
});

test("localizeLifeTemplates ignores non-CJK overlay values and missing structures", () => {
  const manifest = npcManifest();
  // English/empty overlay values must not overwrite.
  expect(
    localizeLifeTemplates(manifest, {
      npc: { 10200: { name: "Helena", func: "" } },
    }),
  ).toEqual({ names: 0, funcs: 0 });
  expect(manifest.life.templates.a.name).toBe("Athena Pierce");
  // Missing overlay / manifest / life is a safe no-op.
  expect(localizeLifeTemplates(manifest, null)).toEqual({ names: 0, funcs: 0 });
  expect(localizeLifeTemplates({}, { npc: {} })).toEqual({
    names: 0,
    funcs: 0,
  });
});
