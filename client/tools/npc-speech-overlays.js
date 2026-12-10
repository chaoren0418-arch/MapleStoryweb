import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseFlags } from "./source-options.js";

const MAX_ALL_MAPS = 4096;

// Generate zh-TW ambient NPC-speech overlays from Taiwan v113 source strings.
//
// An ambient-speech overlay is a POSITIONAL override of the extracted English
// manifest speech for one NPC (content/src/npc-speech-definition.js): the server
// still drives each floating bubble by {actionIndex, lineIndex}; the client swaps
// the authored text at the matching index. So the overlay must mirror the exact
// line/action structure the extraction produced — which this tool reads straight
// from the generated catalog's per-map `life.templates[npc:*].speech` record
// (the authoritative structure, built by client/tools/life-data.js from the GMS
// v83 Npc.wz info/speak and <action>/speak references). The 繁中 text per speak
// key comes from a Taiwan String.wz override table (client/tools/tms-strings.js,
// Npc.img records' nested `speak` object).
//
// 台版原字政策: a key is localized only when the Taiwan table carries its text;
// a key the Taiwan table lacks stays `null` (keeps the original English line).
// Nothing is invented or translated here. See docs/i18n-npc-dialogue.md.

const MAX_MAPS = 256;

/** Replace each manifest speak line with its Taiwan text, or null to keep original. */
function overrideLines(lines, speakText) {
  return (lines ?? []).map((line) => {
    const text = line.key ? speakText?.[line.key] : undefined;
    return typeof text === "string" && text.length ? { text } : null;
  });
}

function trimTrailingNull(entries) {
  let end = entries.length;
  while (end > 0 && entries[end - 1] === null) end--;
  return entries.slice(0, end);
}

/**
 * Build one npc-speech overlay definition from a manifest speech record and the
 * Taiwan speak table, or null when the Taiwan table localizes nothing for it.
 * @param {number} id unpadded NPC id @param {object} speech manifest speech
 * @param {object|undefined} speakText Taiwan Npc.img/<id>/speak keys→text
 */
export function buildSpeechOverlay(id, speech, speakText) {
  const lines = trimTrailingNull(overrideLines(speech.lines, speakText));
  // Keep every manifest action up to the last one carrying Taiwan text so action
  // indices stay aligned; text-less actions in between become empty tables.
  const actions = (speech.actions ?? []).map((action) => ({
    action: action.action,
    lines: trimTrailingNull(overrideLines(action.lines, speakText)),
  }));
  let lastWithText = -1;
  for (let i = 0; i < actions.length; i++) {
    if (actions[i].lines.some(Boolean)) lastWithText = i;
  }
  const keptActions = actions.slice(0, lastWithText + 1);
  const hasText =
    lines.some(Boolean) || keptActions.some((a) => a.lines.some(Boolean));
  if (!hasText) return null;
  return {
    target: { source: "original", kind: "npc", id },
    lines,
    actions: keptActions,
  };
}

/** Every map id present in the generated catalog, unpadded, ascending. */
export function readCatalogMapIds(catalogDir) {
  const catalog = JSON.parse(
    readFileSync(resolve(catalogDir, "catalog.json"), "utf8"),
  );
  const ids = Object.keys(catalog.maps ?? {}).map((key) => String(Number(key)));
  if (!ids.length || ids.length > MAX_ALL_MAPS) {
    throw new Error(`Catalog map count out of range (0<n<=${MAX_ALL_MAPS})`);
  }
  return ids.sort((a, b) => Number(a) - Number(b));
}

/** Collect every npc template bearing a speech record across the named maps. */
export function collectSpeechTemplates(catalogDir, mapIds) {
  const catalog = JSON.parse(
    readFileSync(resolve(catalogDir, "catalog.json"), "utf8"),
  );
  const byId = new Map();
  for (const mapId of mapIds) {
    const key = String(mapId).padStart(9, "0");
    const entry = catalog.maps?.[key];
    if (!entry) {
      throw new Error(`Map ${mapId} (key ${key}) absent from catalog`);
    }
    const url = typeof entry === "string" ? entry : entry.url;
    const file = resolve(catalogDir, url.replace(/^\/generated\//, ""));
    const manifest = JSON.parse(readFileSync(file, "utf8"));
    const templates = manifest.life?.templates ?? {};
    for (const template of Object.values(templates)) {
      if (template.kind !== "npc" || !template.speech) continue;
      const id = Number(template.originalId);
      const existing = byId.get(id);
      if (existing) {
        // The same NPC on two maps must carry an identical structure, or a
        // single positional overlay cannot serve both placements.
        const sig = (t) => JSON.stringify(structure(t.speech));
        if (sig(existing) !== sig(template)) {
          throw new Error(`NPC ${id} has divergent speech across maps`);
        }
        continue;
      }
      byId.set(id, template);
    }
  }
  return byId;
}

/** Structural signature (keys only, no text) for cross-map consistency. */
function structure(speech) {
  return {
    lines: (speech.lines ?? []).map((l) => l.key),
    actions: (speech.actions ?? []).map((a) => ({
      action: a.action,
      lines: (a.lines ?? []).map((l) => l.key),
    })),
  };
}

const esc = (text) => text.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

/** Render a speak-line table as annotated overlay source. */
function renderLines(indent, authoredLines, overlayLines) {
  if (!overlayLines.length) return "[]";
  const rows = overlayLines.map((entry, i) => {
    const key = authoredLines[i]?.key ?? "?";
    if (entry === null) {
      return `${indent}  null, // ${key} (台版無字，保留原文)`;
    }
    return `${indent}  { text: "${esc(entry.text)}" }, // ${key}`;
  });
  return `[\n${rows.join("\n")}\n${indent}]`;
}

/** Render a full overlay module from its definition and the manifest structure. */
export function renderOverlayModule(name, id, speech, overlay) {
  const linesSrc = renderLines("  ", speech.lines ?? [], overlay.lines);
  const actionRows = overlay.actions.map((action, i) => {
    const authored = speech.actions[i];
    const src = renderLines("    ", authored.lines ?? [], action.lines);
    return `    { lines: ${src} }, // ${authored.action}`;
  });
  const actionsSrc = overlay.actions.length
    ? `[\n${actionRows.join("\n")}\n  ]`
    : "[]";
  return `/**
 * ${name} (NPC ${id}) ambient floating-bubble speech — 繁體中文.
 *
 * Positional override of the extracted English manifest speech for NPC ${id}:
 * the server drives each bubble by {actionIndex, lineIndex}; the client swaps
 * the authored text at the matching index
 * (client/src/npc/npc-world-presentation.js).
 *
 * Text is copied verbatim from Taiwan v113 String.wz Npc.img/${id} speak keys;
 * the line/action structure mirrors the GMS v83 Npc.wz info/speak and
 * <action>/speak references the extraction resolved. Generated by
 * client/tools/npc-speech-overlays.js. See docs/i18n-npc-dialogue.md.
 */
export default {
  target: { source: "original", kind: "npc", id: ${id} },
  lines: ${linesSrc},
  actions: ${actionsSrc},
};
`;
}

const USAGE =
  "bun client/tools/npc-speech-overlays.js --catalog GENERATED_DIR \\\n" +
  "  --tms-strings TMS.json (--maps 0,1,2,3 | --all-maps) \\\n" +
  "  --out-dir content/overlays/npc-speech/zh-tw [--report] [--force] [--update-index]\n" +
  "Generates zh-TW ambient NPC-speech overlays from Taiwan v113 source strings.\n" +
  "--catalog: a generated extraction dir (catalog.json + maps/) for the speech structure.\n" +
  "--tms-strings: tms-strings.js output JSON (Npc.img records' speak keys).\n" +
  "--maps: comma-separated map ids to scan for placed NPCs.\n" +
  "--all-maps: scan every map in the catalog (whole world); supersedes --maps.\n" +
  "--out-dir: overlay output dir; existing npc-speech-<id>.js files are kept unless --force.\n" +
  "--update-index: append newly-written overlays to index.js (preserves existing rows).\n" +
  "--label: batch comment used by --update-index (default: today + 'all-world sweep').\n" +
  "--report: scan and print only; write nothing.";

/** Parse and bound the --maps list into padded-free string ids. */
function parseMapIds(raw) {
  const mapIds = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!mapIds.length || mapIds.length > MAX_MAPS) {
    throw new Error(`Invalid --maps list (1..${MAX_MAPS} ids)`);
  }
  for (const id of mapIds) {
    if (!/^\d{1,9}$/.test(id)) throw new Error(`Invalid map id ${id}`);
  }
  return mapIds;
}

/** Build every in-scope overlay, writing files unless report-only. */
async function generateOverlays(flags, mapIds) {
  const catalogDir = resolve(flags.catalog);
  const outDir = resolve(flags["out-dir"]);
  const tms = JSON.parse(readFileSync(resolve(flags["tms-strings"]), "utf8"));
  const npcStrings = tms.images?.["Npc.img"] ?? {};
  const templates = collectSpeechTemplates(catalogDir, mapIds);
  const result = { written: [], skippedNoText: [], skippedExisting: [] };
  for (const id of [...templates.keys()].sort((a, b) => a - b)) {
    const template = templates.get(id);
    const strings = npcStrings[String(id)];
    const overlay = buildSpeechOverlay(id, template.speech, strings?.speak);
    if (!overlay) {
      result.skippedNoText.push(id);
      continue;
    }
    const file = resolve(outDir, `npc-speech-${id}.js`);
    if (existsSync(file) && !flags.force) {
      result.skippedExisting.push(id);
      continue;
    }
    const name = strings?.name ?? template.name ?? `NPC ${id}`;
    if (!flags.report) {
      await Bun.write(
        file,
        renderOverlayModule(name, id, template.speech, overlay),
      );
    }
    result.written.push({ id, name });
  }
  return result;
}

/**
 * Append newly-written overlays to the catalogue index.js, preserving every
 * existing import and registration. New rows go in one dated batch block so an
 * all-world run registers itself without hand-editing or reordering prior work.
 * Ids already registered are skipped (idempotent). Returns the appended ids.
 */
export async function updateIndex(outDir, written, label) {
  const indexPath = resolve(outDir, "index.js");
  let source = readFileSync(indexPath, "utf8");
  const registered = new Set(
    [...source.matchAll(/id:\s*"npc-speech-(\d+)"/g)].map((m) => m[1]),
  );
  const fresh = written.filter(({ id }) => !registered.has(String(id)));
  if (!fresh.length) return [];
  const imports = fresh
    .map(({ id }) => `import npcSpeech${id} from "./npc-speech-${id}.js";`)
    .join("\n");
  const entries = fresh
    .map(
      ({ id, name }) =>
        `  { id: "npc-speech-${id}", name: "${esc(name)}(浮動對話)", definition: npcSpeech${id} },`,
    )
    .join("\n");
  const importBlock = `// batch — ${label}\n${imports}\n`;
  const entryBlock = `  // batch — ${label}\n${entries}\n`;
  const exportAnchor = "\nexport const NPC_SPEECH_OVERLAYS = [";
  const closeAnchor = "\n];\n";
  if (!source.includes(exportAnchor) || !source.endsWith(closeAnchor)) {
    throw new Error("index.js shape not recognised; refusing to edit");
  }
  source = source.replace(exportAnchor, `\n${importBlock}${exportAnchor}`);
  source = source.replace(closeAnchor, `${entryBlock}];\n`);
  await Bun.write(indexPath, source);
  return fresh.map(({ id }) => id);
}

/** Print the coverage summary and an index.js registration snippet. */
function printSummary(
  mapIds,
  report,
  { written, skippedNoText, skippedExisting },
) {
  console.log(`NPC-speech overlays — maps ${mapIds.join(",")}`);
  console.log(`  ${report ? "would write" : "wrote"}: ${written.length}`);
  for (const { id, name } of written) {
    console.log(`    npc-speech-${id}  ${name}`);
  }
  console.log(`  skipped (台版無字): ${skippedNoText.join(", ") || "none"}`);
  console.log(`  skipped (已存在): ${skippedExisting.join(", ") || "none"}`);
  if (!written.length) return;
  console.log("\n// index.js registration snippet:");
  for (const { id } of written) {
    console.log(`import npcSpeech${id} from "./npc-speech-${id}.js";`);
  }
  console.log();
  for (const { id, name } of written) {
    console.log(
      `  { id: "npc-speech-${id}", name: "${esc(name)}(浮動對話)", definition: npcSpeech${id} },`,
    );
  }
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    catalog: { type: "string" },
    "tms-strings": { type: "string" },
    maps: { type: "string" },
    "all-maps": { type: "boolean", default: false },
    "out-dir": { type: "string" },
    report: { type: "boolean", default: false },
    force: { type: "boolean", default: false },
    "update-index": { type: "boolean", default: false },
    label: { type: "string" },
    help: { type: "boolean", default: false },
  });
  const missing =
    !flags.catalog ||
    !flags["tms-strings"] ||
    (!flags.maps && !flags["all-maps"]) ||
    !flags["out-dir"];
  if (flags.help || missing) {
    console.log(USAGE);
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const mapIds = flags["all-maps"]
    ? readCatalogMapIds(resolve(flags.catalog))
    : parseMapIds(flags.maps);
  const result = await generateOverlays(flags, mapIds);
  await maybeUpdateIndex(flags, result);
  printSummary(flags["all-maps"] ? ["<all>"] : mapIds, flags.report, result);
}

/** Register newly-written overlays in index.js when --update-index is set. */
async function maybeUpdateIndex(flags, result) {
  if (!flags["update-index"] || flags.report) return;
  const label =
    flags.label ?? `${new Date().toISOString().slice(0, 10)} all-world sweep`;
  const appended = await updateIndex(
    resolve(flags["out-dir"]),
    result.written,
    label,
  );
  console.log(`  index.js: registered ${appended.length} new overlays`);
}

if (import.meta.main) await main();
