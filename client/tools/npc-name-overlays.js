/**
 * Build a display-only 繁中 overlay for NPC nameplates (the name + function title
 * drawn above each NPC), sourced verbatim from Taiwan v113 String.wz Npc.img.
 *
 * The nameplate text lives in each map's scene life template (`name` / `function`),
 * which extraction fills from String.wz Npc.img at build time. When the served build
 * was not re-extracted against the current Taiwan source, those templates keep their
 * English (GMS v83) values. This tool emits an id→{name,func} table that the client
 * patches onto the validated scene manifest at load time (catalog-localization.js
 * localizeLifeTemplates), display-only and without touching the asset buildId.
 *
 * Policy: Taiwan source verbatim only. A field is emitted only when it is Traditional
 * Chinese (contains CJK); an English/Korean Taiwan value, or an id absent from the
 * Taiwan source, is omitted so the client keeps the original string. No self-translation.
 *
 * Usage:
 *   bun client/tools/npc-name-overlays.js --tms-strings TMS.json --out OVERLAY.json \
 *     [--catalog GENERATED_DIR] [--label L]
 *   --tms-strings: tms-strings.js output JSON (reads images["Npc.img"].{name,func}).
 *   --out: overlay JSON path (scratch/ignored; never committed).
 *   --catalog: a generated extraction dir; when given, scopes the overlay to NPC ids
 *              that appear in the catalog's scene life templates and prints a coverage
 *              report (fixable vs. kept-English) against the served templates.
 *   --label: free-text provenance label stored in the overlay.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { parseFlags } from "./source-options.js";

const CJK = /[㐀-䶿一-鿿豈-﫿]/;

function hasCjk(text) {
  return typeof text === "string" && CJK.test(text);
}

/** Normalize any id spelling (padded/unpadded) to its canonical numeric string. */
function numericId(id) {
  const n = Number(id);
  return Number.isFinite(n) ? String(n) : null;
}

/** Build the id→{name,func} overlay from the Taiwan Npc.img table, CJK fields only. */
export function buildNpcNameOverlay(npcTable, scope) {
  const npc = {};
  for (const [rawId, fields] of Object.entries(npcTable ?? {})) {
    const id = numericId(rawId);
    if (id === null) continue;
    if (scope && !scope.has(id)) continue;
    const entry = {};
    if (hasCjk(fields?.name)) entry.name = fields.name;
    if (hasCjk(fields?.func)) entry.func = fields.func;
    if (entry.name || entry.func) npc[id] = entry;
  }
  return npc;
}

/** Read one scene file's distinct NPC templates into the accumulator. */
function collectSceneTemplates(path, templates) {
  let scene;
  try {
    scene = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return;
  }
  const table = scene?.life?.templates;
  if (!table) return;
  for (const template of Object.values(table)) {
    if (template?.kind !== "npc") continue;
    const id = numericId(template.originalId);
    if (id === null || templates.has(id)) continue;
    templates.set(id, {
      name: template.name ?? null,
      func: template.function ?? null,
    });
  }
}

/** Enumerate every distinct NPC template (by numeric originalId) in a generated dir's
 * map scene files, with its served nameplate name/function, for scoping + coverage. */
function catalogNpcTemplates(generatedDir) {
  const mapsDir = resolve(generatedDir, "maps");
  const templates = new Map();
  if (!existsSync(mapsDir)) return templates;
  for (const file of readdirSync(mapsDir)) {
    if (!file.endsWith(".json") || file.endsWith(".gz")) continue;
    collectSceneTemplates(resolve(mapsDir, file), templates);
  }
  return templates;
}

/** Classify one served display field (name or func) against the overlay. */
function classifyField(served, overlayValue, bucket) {
  if (served === null) {
    if (overlayValue) bucket.nullAddable++;
    return;
  }
  if (hasCjk(served)) bucket.alreadyCjk++;
  else if (overlayValue) bucket.fixable++;
  else bucket.keepEn++;
}

/** Coverage of the overlay against the served scene templates. */
export function overlayCoverage(templates, overlay) {
  const name = { fixable: 0, keepEn: 0, alreadyCjk: 0, nullAddable: 0 };
  const func = { fixable: 0, keepEn: 0, alreadyCjk: 0, nullAddable: 0 };
  const keepEnNames = [];
  for (const [id, served] of templates) {
    const over = overlay[id];
    classifyField(served.name, over?.name, name);
    if (served.name !== null && !hasCjk(served.name) && !over?.name) {
      if (keepEnNames.length < 40) keepEnNames.push([id, served.name]);
    }
    classifyField(served.func, over?.func, func);
  }
  return {
    nameFixable: name.fixable,
    nameKeepEn: name.keepEn,
    nameAlreadyCjk: name.alreadyCjk,
    funcFixable: func.fixable,
    funcKeepEn: func.keepEn,
    funcAlreadyCjk: func.alreadyCjk,
    funcNullAddable: func.nullAddable,
    keepEnNames,
  };
}

function serializeOverlay(overlay) {
  const sorted = {};
  for (const id of Object.keys(overlay).sort((a, b) => Number(a) - Number(b))) {
    sorted[id] = overlay[id];
  }
  return sorted;
}

function printCoverage(templates, overlay) {
  const cov = overlayCoverage(templates, overlay);
  console.log(`  catalog NPC templates: ${templates.size}`);
  console.log(
    `  name  → already繁中:${cov.nameAlreadyCjk} 可補:${cov.nameFixable} 無源保留英文:${cov.nameKeepEn}`,
  );
  console.log(
    `  func  → already繁中:${cov.funcAlreadyCjk} 可補:${cov.funcFixable} 無源保留英文:${cov.funcKeepEn} null可補:${cov.funcNullAddable}`,
  );
  console.log(`  --- 無源保留英文 name (前 ${cov.keepEnNames.length}) ---`);
  for (const [id, name] of cov.keepEnNames) {
    console.log(`    ${id}  ${JSON.stringify(name)}`);
  }
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    "tms-strings": { type: "string" },
    out: { type: "string" },
    catalog: { type: "string" },
    label: { type: "string" },
    help: { type: "boolean", default: false },
  });
  if (flags.help || !flags["tms-strings"] || !flags.out) {
    console.log(
      "bun client/tools/npc-name-overlays.js --tms-strings TMS.json --out OVERLAY.json [--catalog GENERATED_DIR] [--label L]",
    );
    process.exit(flags.help ? 0 : 1);
  }
  const tms = JSON.parse(readFileSync(resolve(flags["tms-strings"]), "utf8"));
  const npcTable = tms.images?.["Npc.img"] ?? {};
  const templates = flags.catalog
    ? catalogNpcTemplates(resolve(flags.catalog))
    : null;
  const scope = templates ? new Set(templates.keys()) : null;
  const overlay = buildNpcNameOverlay(npcTable, scope);
  // Deterministic payload (sorted ids, fixed source label, no timestamp): the file is
  // committed, so a regen from the same Taiwan source produces a byte-identical result
  // regardless of where the (repo-external) String.wz happens to live on disk.
  const payload = {
    schemaVersion: 1,
    source: `TMS v${tms.version ?? 113} String.wz (Npc.img)`,
    label: flags.label ?? null,
    npc: serializeOverlay(overlay),
  };
  await Bun.write(resolve(flags.out), JSON.stringify(payload, null, 1) + "\n");
  console.log(`NPC nameplate overlay → ${resolve(flags.out)}`);
  console.log(`  entries: ${Object.keys(overlay).length}`);
  if (templates) printCoverage(templates, overlay);
}

if (import.meta.main) {
  await main();
}
