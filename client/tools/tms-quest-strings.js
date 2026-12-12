import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, resolveNode, value } from "../src/assets/image.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";

// Classic (pre-Big-Bang) quest IDs are shared across regions, so a Taiwan v113
// Quest.wz keyed by its own IV yields 繁中 quest display text addressable by the
// same numeric IDs openms already extracts from GMS v83. This tool reads only
// display strings — QuestInfo name, chain-parent header and description paragraphs,
// plus the Etc.wz:QuestCategory.img area headers — never Check/Act authority,
// requirements, rewards or any gameplay value. The output is a display-only override
// table consumed at runtime (catalog-localization.js), scoped to every quest openms's
// compiled catalog actually carries — the Title medal detail (localizeMedalEntries
// over the frozen server presentation) and the Quest window (localizeQuestRecords /
// localizeQuestChainHeaders / localizeQuestCategories patching the unfrozen client
// catalog) read this one table by quest/category id. Medal records additionally fall
// back to their already-繁中 badge item name when Quest.wz has no authored name. See
// AGENTS.md and docs/inputs.md for provenance.

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";
const DEFAULT_CATALOG = "client/public/generated/catalog.json";
// Audited 繁中 self-translations for quest names GMS carries but 台版 v113 has no
// source for (English name → 繁中 name), one JSON per region. Verbatim 台版 always
// wins; a self-translation only fills a name the Quest.wz join left English. Event
// (area 50) is intentionally excluded by simply not authoring Event names here.
const DEFAULT_SELFTRANSLATE = resolve(
  import.meta.dir,
  "quest-strings-selftranslate",
);
// A quest name should never carry a resolving reference token (#t1234# …); the guard
// below rejects a self-translation whose reference-token multiset differs from English.
const REFERENCE_TOKEN = /#[A-Za-z]\d+#/g;
// QuestInfo display paragraphs shown by the Title medal detail (info[state]/summary).
// demandSummary/rewardSummary are deliberately left English this batch (not shown
// in the medal detail; keeps the pilot scoped to name + description).
const INFO_FIELDS = ["0", "1", "2", "summary"];
const MAX_QUEST_NODES = 100000;
const CJK = /[㐀-鿿豈-﫿]/;

function hasCjk(text) {
  return typeof text === "string" && CJK.test(text);
}

/** The sorted multiset of resolving reference tokens in a string, for parity checks. */
export function tokenSignature(text) {
  return (String(text).match(REFERENCE_TOKEN) ?? []).sort().join("\u0001");
}

/** Merge every quest-strings-selftranslate/*.json (English name → 繁中 name) into one
 * map. A key repeated across files with a different value is a hard error, so the
 * authored set stays single-sourced. A missing directory yields an empty map. */
function loadSelfTranslations(dir) {
  const merged = Object.create(null);
  if (!dir || !existsSync(dir)) return merged;
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith(".json")) continue;
    const data = JSON.parse(readFileSync(resolve(dir, file), "utf8"));
    for (const [english, zh] of Object.entries(data)) {
      if (Object.hasOwn(merged, english) && merged[english] !== zh) {
        throw new Error(
          `Conflicting self-translation for ${JSON.stringify(english)} across quest-strings-selftranslate/*.json`,
        );
      }
      merged[english] = zh;
    }
  }
  return merged;
}

/** A medal quest record exposes a 0..3 category and a badge item to view. */
function medalTarget(id, record, items) {
  const info = record.info ?? {};
  if (!Number.isInteger(info.medalCategory)) return null;
  if (info.medalCategory < 0 || info.medalCategory > 3) return null;
  if (!info.viewMedalItem) return null;
  return {
    id,
    viewMedalItem: info.viewMedalItem,
    itemName: items[info.viewMedalItem]?.name ?? null,
  };
}

/** Every quest in openms's compiled catalog, each as a harvest target: the quest
 * id, and — for medal records only — the badge item id plus its already-localized
 * item name (from the committed String.wz extraction overlay) used as a name
 * fallback when Quest.wz has no authored name. Non-medal quests carry no fallback. */
function questTargets(catalogPath) {
  const path = resolve(catalogPath);
  if (!existsSync(path)) {
    throw new Error(`Catalog not found at ${path}; build assets first.`);
  }
  const catalog = JSON.parse(readFileSync(path, "utf8"));
  const records = catalog?.quests?.records;
  const items = catalog?.ui?.items ?? {};
  if (!records) throw new Error("Catalog has no quests.records");
  const targets = [];
  for (const [id, record] of Object.entries(records)) {
    const target = medalTarget(id, record, items) ?? {
      id,
      viewMedalItem: null,
      itemName: null,
    };
    target.englishName = typeof record.name === "string" ? record.name : null;
    targets.push(target);
  }
  return targets;
}

/** Read one QuestInfo quest node's display name, chain-parent header and
 * description paragraphs. `parent` is the quest-chain group header the Quest
 * window shows above a chain's members (ui-quest-window collectQuestChains). */
function collectQuestInfo(questNode) {
  const node = resolveNode(questNode);
  const name = value(node, "name", null);
  const parent = value(node, "parent", null);
  const info = Object.create(null);
  for (const field of INFO_FIELDS) {
    const text = value(node, field, null);
    if (typeof text === "string" && text.length) info[field] = text;
  }
  return {
    name: typeof name === "string" && name.length ? name : null,
    parent: typeof parent === "string" && parent.length ? parent : null,
    info,
  };
}

function buildEntry(questNode, target, coverage, selfTranslations) {
  const entry = Object.create(null);
  if (questNode) {
    const { name, parent, info } = collectQuestInfo(questNode);
    if (name) {
      entry.name = name;
      coverage.questName++;
    }
    if (parent) {
      entry.parent = parent;
      coverage.questParent++;
    }
    if (Object.keys(info).length) {
      entry.info = info;
      coverage.questDesc++;
    }
  }
  // Name fallback: the already-繁中 medal item name (台版 String.wz via the committed
  // extraction overlay) when Quest.wz carries no authored name for this id.
  if (!entry.name && hasCjk(target.itemName)) {
    entry.name = target.itemName;
    coverage.itemFallbackName++;
  }
  applySelfTranslatedName(entry, target, coverage, selfTranslations);
  return entry;
}

/** Fill a still-English quest name from the audited self-translation set, guarding
 * that its reference-token multiset matches the English (names should carry none). */
export function applySelfTranslatedName(
  entry,
  target,
  coverage,
  selfTranslations,
) {
  if (entry.name || !target.englishName) return;
  const zh = selfTranslations[target.englishName];
  if (!hasCjk(zh)) return;
  if (tokenSignature(zh) !== tokenSignature(target.englishName)) {
    coverage.tokenMismatches.push(Number(target.id));
    return;
  }
  entry.name = zh;
  coverage.selfTranslatedName++;
}

/** The Quest window groups quests under area headers read from
 * Etc.wz:QuestCategory.img (catalog.quests.categories.labels[area]). Harvest the
 * 繁中 area names by category id from a Taiwan Etc.wz alongside Quest.wz. Best-effort:
 * a missing Etc.wz or non-CJK ("empty") label simply keeps the English header. */
function extractCategoryLabels(source, version, iv, coverage) {
  const sourceDir = basename(source).toLowerCase().endsWith(".wz")
    ? dirname(resolve(source))
    : resolve(source);
  const etcPath = resolve(sourceDir, "Etc.wz");
  const labels = Object.create(null);
  if (!existsSync(etcPath)) return labels;
  withWzIV(iv, () => {
    const archive = new WzArchive(etcPath, version);
    try {
      if (!archive.entries.has("QuestCategory.img")) return;
      const root = resolveNode(
        parseImage(archive.imageReader("QuestCategory.img")),
      );
      for (const [id, child] of Object.entries(root.children || {})) {
        const label = resolveNode(child).value;
        if (hasCjk(label)) {
          labels[id] = label;
          coverage.categoryLabels++;
        }
      }
    } finally {
      archive.close();
    }
  });
  return labels;
}

/** Open the Taiwan Quest.wz under its IV and harvest every target's QuestInfo entry
 * into `quests`, accumulating `coverage`. Side-effecting over the passed objects. */
function harvestQuestNodes(opts) {
  const { wzPath, version, iv, targets, coverage, selfTranslations, quests } =
    opts;
  withWzIV(iv, () => {
    const archive = new WzArchive(wzPath, version);
    try {
      if (!archive.entries.has("QuestInfo.img")) {
        throw new Error("QuestInfo.img missing from Quest.wz");
      }
      const root = resolveNode(
        parseImage(archive.imageReader("QuestInfo.img")),
      );
      if (Object.keys(root.children || {}).length > MAX_QUEST_NODES) {
        throw new Error("QuestInfo exceeds node budget");
      }
      for (const target of targets) {
        const entry = buildEntry(
          root.children[target.id],
          target,
          coverage,
          selfTranslations,
        );
        if (Object.keys(entry).length) quests[target.id] = entry;
        else coverage.unmapped.push(Number(target.id));
      }
    } finally {
      archive.close();
    }
  });
}

/** @param {{source:string, catalog:string, version?:number, iv?:string}} options */
export function extractQuestStrings({
  source,
  catalog,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
  selfTranslate = DEFAULT_SELFTRANSLATE,
}) {
  const wzPath =
    basename(source).toLowerCase() === "quest.wz"
      ? resolve(source)
      : resolve(source, "Quest.wz");
  if (!existsSync(wzPath)) {
    throw new Error(`Quest.wz not found at ${wzPath}`);
  }
  const targets = questTargets(catalog);
  const selfTranslations = loadSelfTranslations(selfTranslate);
  const quests = Object.create(null);
  const coverage = {
    totalQuests: targets.length,
    medalQuests: targets.filter((target) => target.viewMedalItem).length,
    questName: 0,
    questParent: 0,
    questDesc: 0,
    itemFallbackName: 0,
    selfTranslatedName: 0,
    categoryLabels: 0,
    tokenMismatches: [],
    unmapped: [],
  };
  const categories = extractCategoryLabels(source, version, iv, coverage);
  harvestQuestNodes({
    wzPath,
    version,
    iv,
    targets,
    coverage,
    selfTranslations,
    quests,
  });
  if (coverage.tokenMismatches.length) {
    throw new Error(
      `Self-translated quest name reference-token mismatch (#t…# dropped or changed) at quest id: ${coverage.tokenMismatches.join(", ")}`,
    );
  }
  coverage.unmapped.sort((a, b) => a - b);
  return {
    schemaVersion: 1,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    quests,
    categories,
    coverage,
  };
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    source: { type: "string" },
    out: { type: "string" },
    catalog: { type: "string", default: DEFAULT_CATALOG },
    version: { type: "string", default: String(DEFAULT_VERSION) },
    iv: { type: "string", default: DEFAULT_IV },
    selftranslate: { type: "string", default: DEFAULT_SELFTRANSLATE },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.source || !flags.out) {
    console.log(
      "bun client/tools/tms-quest-strings.js --source DIR --out FILE [--catalog PATH] [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) Quest.wz and writes an ID→繁中 quest display override table,\n" +
        "scoped to every quest present in openms's compiled catalog.\n" +
        "--source: directory containing Quest.wz (or the .wz path itself).\n" +
        "--catalog: compiled catalog.json used to scope quest ids (default client/public/generated/catalog.json).\n" +
        "--out: output JSON path (keep outside docs/validation; use a generated/ignored path).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const version = Number(flags.version);
  if (!Number.isInteger(version) || version < 1 || version > 1000) {
    throw new Error(`Invalid --version ${flags.version}`);
  }
  if (!/^[0-9a-fA-F]{8}$/.test(flags.iv)) {
    throw new Error(`Invalid --iv ${flags.iv} (expected eight hex digits)`);
  }
  const report = extractQuestStrings({
    source: flags.source,
    catalog: flags.catalog,
    version,
    iv: flags.iv.toLowerCase(),
    selfTranslate: flags.selftranslate,
  });
  await Bun.write(resolve(flags.out), JSON.stringify(report, null, 2) + "\n");
  console.log(`TMS quest strings → ${resolve(flags.out)}`);
  console.log(`  total quests       ${report.coverage.totalQuests}`);
  console.log(`  medal quests       ${report.coverage.medalQuests}`);
  console.log(`  with 台版 name      ${report.coverage.questName}`);
  console.log(`  with 台版 parent    ${report.coverage.questParent}`);
  console.log(`  with 台版 desc      ${report.coverage.questDesc}`);
  console.log(`  item-name fallback ${report.coverage.itemFallbackName}`);
  console.log(`  self-translated name ${report.coverage.selfTranslatedName}`);
  console.log(`  area labels (繁中)  ${report.coverage.categoryLabels}`);
  console.log(`  unmapped (English) ${report.coverage.unmapped.length}`);
}

if (import.meta.main) await main();
