import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, resolveNode } from "../src/assets/image.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";

// Classic (pre-Big-Bang) quest IDs are shared across regions, so a Taiwan v113
// Quest.wz keyed by its own IV yields 繁中 quest *dialogue* text addressable by the
// same numeric IDs openms already extracts from GMS v83. This tool reads only the
// Say.img display strings — the narrative pages a player reads when talking to a
// quest NPC (the start/complete Say stages, their yes/no branches and their blocked
// "stop" branches) — never Check/Act authority, requirements, rewards, choice
// transitions or any gameplay value. The output is a display-only override table
// consumed at runtime by the authoritative server (quest-say-localization.js), which
// patches the online quest projection's Say page text in place of English, keyed by
// quest id + stage + bucket + page index, so the catalog bytes, its sha and the
// assetBuildId are all untouched. Say text is server-sourced (the server reads
// onlineQuestCatalog(...).records[id].stages[stage].say and sends view.text to the
// client), which is why this overlay is applied server-side, unlike the client-only
// quest name/description overlay (tms-quest-strings.js / catalog-localization.js).
//
// Alignment is strict and buildId-safe: the table is scoped to the quests present in
// openms's compiled catalog and, within each quest, to exactly the (stage, bucket,
// page index) slots the catalog Say actually carries. A v113 page the catalog does
// not render is dropped; a catalog page v113 does not author is reported as a gap
// (left English, or filled by an audited self-translation overlay in a later batch).
// See AGENTS.md, docs/inputs.md and docs/i18n-npc-dialogue.md for provenance/policy.

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";
const DEFAULT_CATALOG = "client/public/generated/catalog.json";
const MAX_QUEST_NODES = 100000;
// Authored 繁中 self-translations live as one reviewable JSON file per region under
// this directory, each an {English page text → 繁中} map. The verbatim台版 layer
// always wins; these fill only GMS-exclusive slots v113 does not carry.
const SELF_TRANSLATE_DIR = "quest-say-selftranslate";
const CJK = /[㐀-鿿豈-﫿]/;

function hasCjk(text) {
  return typeof text === "string" && CJK.test(text);
}

/** Merge every region's self-translation JSON (sorted for determinism) into one
 * English→繁中 map. Conflicting translations for the same English across files are a
 * hard error so no slot's text is left ambiguous. */
function loadSelfTranslations() {
  const dir = resolve(import.meta.dir, SELF_TRANSLATE_DIR);
  const merged = Object.create(null);
  if (!existsSync(dir)) return merged;
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith(".json")) continue;
    const data = JSON.parse(readFileSync(resolve(dir, file), "utf8"));
    for (const [english, zh] of Object.entries(data)) {
      if (Object.hasOwn(merged, english) && merged[english] !== zh) {
        throw new Error(
          `Conflicting self-translation for ${JSON.stringify(english)} across ${SELF_TRANSLATE_DIR}/*.json`,
        );
      }
      merged[english] = zh;
    }
  }
  return merged;
}

/** Catalog Say shape (quest-data.js dialogue()): top-level numeric pages, plus `yes`,
 * `no` and `stop/<branch>` page lists. Flatten one quest's catalog Say into the slots
 * we localize: [{stage, bucket, index, english}], where bucket is "pages" | "yes" |
 * "no" | "stop/<branch>" and `english` is the catalog's current (English) page text
 * (the self-translation lookup key). Choices and npc/ask control are excluded. */
function catalogSlots(record) {
  const slots = [];
  const stages = Array.isArray(record?.stages) ? record.stages : [];
  stages.forEach((stage, stageIndex) => {
    const say = stage?.say;
    if (!say) return;
    for (const page of say.pages ?? []) {
      slots.push({ stage: stageIndex, bucket: "pages", ...page });
    }
    for (const bucket of ["yes", "no"]) {
      for (const page of say[bucket] ?? []) {
        slots.push({ stage: stageIndex, bucket, ...page });
      }
    }
    for (const [branch, pages] of Object.entries(say.stop ?? {})) {
      for (const page of pages ?? []) {
        slots.push({ stage: stageIndex, bucket: `stop/${branch}`, ...page });
      }
    }
  });
  return slots;
}

/** The v113 Say node for one (stage, bucket): returns the parent node whose numeric
 * children are page strings, or null when that path is absent in v113. */
function bucketNode(questNode, stage, bucket) {
  const stageNode = resolveNode(questNode).children[stage];
  if (!stageNode) return null;
  const node = resolveNode(stageNode);
  if (bucket === "pages") return node;
  if (bucket === "yes" || bucket === "no") {
    const child = node.children[bucket];
    return child ? resolveNode(child) : null;
  }
  if (bucket.startsWith("stop/")) {
    const stop = node.children.stop;
    if (!stop) return null;
    const branch = resolveNode(stop).children[bucket.slice(5)];
    return branch ? resolveNode(branch) : null;
  }
  return null;
}

/** Verbatim v113 page string at (stage, bucket, index), or null when absent/non-string. */
function v113Text(questNode, stage, bucket, index) {
  const node = bucketNode(questNode, String(stage), bucket);
  if (!node) return null;
  const child = node.children[String(index)];
  if (!child) return null;
  const text = resolveNode(child).value;
  return typeof text === "string" && text.length ? text : null;
}

/** True when a catalog record is in the requested scope (explicit quest-id set and/or
 * area set); either set being null means "do not filter on that axis". */
function inScope(id, record, questSet, areaSet) {
  if (questSet && !questSet.has(String(id))) return false;
  if (areaSet && !areaSet.has(String(record?.info?.area))) return false;
  return true;
}

/** Scope the harvest to catalog quests, optionally filtered by area id(s) or an
 * explicit quest-id list. Only quests that carry at least one Say page slot are
 * returned (quests with no dialogue need no localization). */
function scopedQuests(catalogPath, { areas, quests }) {
  const path = resolve(catalogPath);
  if (!existsSync(path)) {
    throw new Error(`Catalog not found at ${path}; build assets first.`);
  }
  const catalog = JSON.parse(readFileSync(path, "utf8"));
  const records = catalog?.quests?.records;
  if (!records) throw new Error("Catalog has no quests.records");
  const areaSet = areas ? new Set(areas.map(String)) : null;
  const questSet = quests ? new Set(quests.map(String)) : null;
  const scoped = [];
  for (const [id, record] of Object.entries(records)) {
    if (!inScope(id, record, questSet, areaSet)) continue;
    const slots = catalogSlots(record);
    if (slots.length) scoped.push({ id, name: record.name ?? null, slots });
  }
  scoped.sort((a, b) => Number(a.id) - Number(b.id));
  return scoped;
}

/** Nest a verbatim page into the per-quest Say table under
 * quests[id].stages[stage][bucket][index], keyed by a {stage, bucket, index} slot. */
function placeText(sayTable, slot, text) {
  const stageKey = String(slot.stage);
  if (!sayTable[stageKey]) sayTable[stageKey] = Object.create(null);
  const stageTable = sayTable[stageKey];
  if (slot.bucket.startsWith("stop/")) {
    const branch = slot.bucket.slice(5);
    if (!stageTable.stop) stageTable.stop = Object.create(null);
    if (!stageTable.stop[branch]) stageTable.stop[branch] = Object.create(null);
    stageTable.stop[branch][String(slot.index)] = text;
    return;
  }
  if (!stageTable[slot.bucket]) stageTable[slot.bucket] = Object.create(null);
  stageTable[slot.bucket][String(slot.index)] = text;
}

// Reference/choice tokens that carry game identity and MUST survive translation
// verbatim: #h0# (character name), #L0# (choice ids), #v05090000# (item icons),
// #t…#/#o…#/#p…#/#i…#/#c…#/#z…#/#m…# (item/mob/npc/map/count references). Plain style
// tokens (#b #k #e #n #r) have no digits and are excluded. The server never evaluates
// these; a dropped one breaks name interpolation or a quiz branch, so a self-translation
// whose reference-token multiset differs from its English source is rejected.
const REFERENCE_TOKEN = /#[A-Za-z]\d+#/g;

function tokenSignature(text) {
  return (String(text).match(REFERENCE_TOKEN) ?? []).sort().join("\u0000");
}

/** Harvest one quest's Say table: Taiwan v113 verbatim first, then an authored
 * self-translation for a slot v113 does not localize (verbatim always wins). Records
 * coverage, remaining gaps, and any self-translation that drops/changes a reference
 * token (collected for a fail-fast at the end). Returns the per-quest {stages} table
 * (null when nothing matched). */
function harvestQuest(questNode, quest, coverage, selfTranslations) {
  const say = Object.create(null);
  let have = 0;
  for (const slot of quest.slots) {
    coverage.scopedPages++;
    const key = `${quest.id}/${slot.stage}/${slot.bucket}/${slot.index}`;
    const verbatim = questNode
      ? v113Text(questNode, slot.stage, slot.bucket, slot.index)
      : null;
    if (hasCjk(verbatim)) {
      placeText(say, slot, verbatim);
      coverage.verbatimPages++;
      have++;
      continue;
    }
    const authored = selfTranslations[slot.text];
    if (hasCjk(authored)) {
      if (tokenSignature(authored) !== tokenSignature(slot.text)) {
        coverage.tokenMismatches.push(key);
      }
      placeText(say, slot, authored);
      coverage.selfTranslatedPages++;
      have++;
      continue;
    }
    coverage.gaps.push(key);
  }
  if (have === quest.slots.length) coverage.questsFullyCovered++;
  else if (have > 0) coverage.questsPartial++;
  else coverage.questsNoSource.push(Number(quest.id));
  return have ? say : null;
}

/** Open the Taiwan Say.img and harvest every scoped quest into `table`/`coverage`. */
function harvestArchive(
  wzPath,
  version,
  { scoped, selfTranslations, table, coverage },
) {
  const archive = new WzArchive(wzPath, version);
  try {
    if (!archive.entries.has("Say.img")) {
      throw new Error("Say.img missing from Quest.wz");
    }
    const root = resolveNode(parseImage(archive.imageReader("Say.img")));
    if (Object.keys(root.children || {}).length > MAX_QUEST_NODES) {
      throw new Error("Say.img exceeds node budget");
    }
    for (const quest of scoped) {
      const say = harvestQuest(
        root.children[quest.id],
        quest,
        coverage,
        selfTranslations,
      );
      if (say) table[quest.id] = { stages: say };
    }
  } finally {
    archive.close();
  }
}

export function extractQuestSay({
  source,
  catalog,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
  areas = null,
  quests = null,
}) {
  const wzPath =
    basename(source).toLowerCase() === "quest.wz"
      ? resolve(source)
      : resolve(source, "Quest.wz");
  if (!existsSync(wzPath)) throw new Error(`Quest.wz not found at ${wzPath}`);
  const scoped = scopedQuests(catalog, { areas, quests });
  const selfTranslations = loadSelfTranslations();
  const table = Object.create(null);
  const coverage = {
    scopedQuests: scoped.length,
    scopedPages: 0,
    verbatimPages: 0,
    selfTranslatedPages: 0,
    questsFullyCovered: 0,
    questsPartial: 0,
    questsNoSource: [],
    gaps: [],
    tokenMismatches: [],
  };
  withWzIV(iv, () =>
    harvestArchive(wzPath, version, {
      scoped,
      selfTranslations,
      table,
      coverage,
    }),
  );
  coverage.questsNoSource.sort((a, b) => a - b);
  if (coverage.tokenMismatches.length) {
    throw new Error(
      `Self-translation reference-token mismatch (#h/#L/#v/#t… dropped or changed) at: ${coverage.tokenMismatches.join(", ")}`,
    );
  }
  return {
    schemaVersion: 1,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    quests: table,
    coverage,
  };
}

function idList(flag) {
  if (typeof flag !== "string" || !flag.length) return null;
  const ids = flag
    .split(",")
    .map((part) => part.trim())
    .filter((part) => /^\d+$/.test(part));
  return ids.length ? ids : null;
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    source: { type: "string" },
    out: { type: "string" },
    catalog: { type: "string", default: DEFAULT_CATALOG },
    version: { type: "string", default: String(DEFAULT_VERSION) },
    iv: { type: "string", default: DEFAULT_IV },
    area: { type: "string" },
    quests: { type: "string" },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.source || !flags.out) {
    console.log(
      "bun client/tools/tms-quest-say.js --source DIR --out FILE [--catalog PATH] [--version 113] [--iv b97d63e9] [--area 20,21] [--quests 1031,1032]\n" +
        "Reads a Taiwan (TMS) Quest.wz Say.img and writes an id→stage→bucket→index 繁中 quest-dialogue override table,\n" +
        "scoped to the Say pages openms's compiled catalog actually renders.\n" +
        "--source: directory containing Quest.wz (or the .wz path itself).\n" +
        "--area: optional comma-separated quest area id(s) to scope (e.g. 20 = Maple Road).\n" +
        "--quests: optional comma-separated explicit quest id(s) to scope.\n" +
        "--out: output JSON path (a tracked /generated/ overlay; keep outside docs/validation).",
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
  const report = extractQuestSay({
    source: flags.source,
    catalog: flags.catalog,
    version,
    iv: flags.iv.toLowerCase(),
    areas: idList(flags.area),
    quests: idList(flags.quests),
  });
  await Bun.write(resolve(flags.out), JSON.stringify(report, null, 2) + "\n");
  console.log(`TMS quest say → ${resolve(flags.out)}`);
  console.log(`  scoped quests        ${report.coverage.scopedQuests}`);
  console.log(`  scoped Say pages     ${report.coverage.scopedPages}`);
  console.log(`  verbatim (台版) pages ${report.coverage.verbatimPages}`);
  console.log(`  self-translated pages ${report.coverage.selfTranslatedPages}`);
  console.log(`  quests fully covered ${report.coverage.questsFullyCovered}`);
  console.log(`  quests partial       ${report.coverage.questsPartial}`);
  console.log(
    `  quests no source     ${report.coverage.questsNoSource.length} [${report.coverage.questsNoSource.join(",")}]`,
  );
  console.log(`  page gaps            ${report.coverage.gaps.length}`);
}

if (import.meta.main) await main();
