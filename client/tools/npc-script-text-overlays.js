import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { parseFlags } from "./source-options.js";
import { validateNpcScriptTextDefinition } from "../../content/src/npc-script-text-definition.js";

// Generate zh-TW npc-script-text overlays for SCRIPTED (effect) NPCs.
//
// A scripted NPC keeps its compiled numeric script (shop/quest/job/warp/grant
// still run); the npc-script-text seam only swaps the rendered display text,
// keyed by (npcTemplateId, exact English source string) — see
// server/src/interaction-npc.js localizeScriptText. So the overlay's `from`
// MUST equal the exact string the script hands to cm.sendOk/sendNext/... That
// string, for the OdinMS scripts under infra/gameplay-definitions/npc, is a
// plain string-literal argument, so this tool extracts it deterministically from
// source — no VM run, no state-branch enumeration. Any send whose argument is
// NOT a constant string (a variable, concatenation with a variable, a template
// literal, a function call) is SKIPPED and left English: those carry runtime
// interpolation (player name, dynamic map id) and cannot be matched verbatim.
//
// 政策 (memory scripted-npc-dialogue-no-tms-source, 2026-12-12): scripted-NPC
// click dialogue has no Taiwan v113 source (TWMSv113 scripts are English), so
// its text is SELF-TRANSLATED into 繁中 in 台版新楓之谷 terminology — authored in
// a translations file, never invented here. This tool only extracts the exact
// `from` strings and, given a translations file, emits validated overlays.
//
// SAFETY: an authored-dialogue overlay replaces the whole script and outranks
// the numeric-script route, so an NPC already carrying one is EXCLUDED here (its
// text is localized there, and npc-script-text would never be consulted).

const SEND_METHODS = [
  "sendOk",
  "sendNext",
  "sendPrev",
  "sendNextPrev",
  "sendSimple",
  "sendYesNo",
  "sendAcceptDecline",
];
const MAX_TEXT = 4096; // mirrors content/src/npc-script-text-definition.js

const ESCAPES = { n: "\n", r: "\r", t: "\t", "\\": "\\", '"': '"', "'": "'" };

/**
 * Parse a string literal beginning at source[start] (a quote char). Returns the
 * decoded value and the index just past the closing quote, or null if the text
 * at start is not a well-formed single-quoted/double-quoted literal.
 */
function readStringLiteral(source, start) {
  const quote = source[start];
  if (quote !== '"' && quote !== "'") return null;
  let value = "";
  for (let i = start + 1; i < source.length; i++) {
    const ch = source[i];
    if (ch === "\\") {
      const next = source[i + 1];
      value += Object.hasOwn(ESCAPES, next) ? ESCAPES[next] : next;
      i += 1;
      continue;
    }
    if (ch === quote) return { value, end: i + 1 };
    if (ch === "\n" || ch === "\r") return null; // unterminated line
    value += ch;
  }
  return null;
}

/**
 * From the '(' index of a cm.send* call, extract the constant string value of
 * the first argument: a string literal, or literals joined only by '+'. Returns
 * the decoded string, or null when the argument is not a compile-time constant
 * (variable, template literal, call — i.e. runtime interpolation, left English).
 */
function readConstantFirstArg(source, parenIndex) {
  let i = parenIndex + 1;
  const skipWs = () => {
    while (i < source.length && /\s/.test(source[i])) i += 1;
  };
  let out = "";
  for (;;) {
    skipWs();
    const literal = readStringLiteral(source, i);
    if (!literal) return null;
    out += literal.value;
    i = literal.end;
    skipWs();
    if (source[i] === "+") {
      i += 1;
      continue;
    }
    if (source[i] === "," || source[i] === ")") return out;
    return null; // some other operator/token → not a constant
  }
}

/** Every distinct constant display string a script hands to cm.send*, in order. */
export function extractScriptStrings(source) {
  const body = source.replace(/\/\*[\s\S]*?\*\//g, "");
  const found = [];
  const seen = new Set();
  const pattern = new RegExp(`\\bcm\\.(${SEND_METHODS.join("|")})\\s*\\(`, "g");
  for (const match of body.matchAll(pattern)) {
    const parenIndex = match.index + match[0].length - 1;
    const value = readConstantFirstArg(body, parenIndex);
    if (value === null || value.length === 0) continue;
    if (value.length > MAX_TEXT) continue;
    if (seen.has(value)) continue;
    seen.add(value);
    found.push(value);
  }
  return found;
}

/** Scripted NPC ids: an infra gameplay-definition file is present. */
function readScriptedFiles(infraNpcDir) {
  return readdirSync(infraNpcDir)
    .filter((f) => /^\d+\.js$/.test(f))
    .sort(
      (a, b) => Number(a.replace(/\.js$/, "")) - Number(b.replace(/\.js$/, "")),
    );
}

/** Ids already carrying an authored-dialogue overlay (excluded: they replace the script). */
function readDialogueOverlayIds(dialogueIndexPath) {
  if (!dialogueIndexPath || !existsSync(dialogueIndexPath)) return new Set();
  const source = readFileSync(dialogueIndexPath, "utf8");
  return new Set([...source.matchAll(/id:\s*"npc-(\d+)"/g)].map((m) => m[1]));
}

/** Ids already registered in the npc-script-text index (skipped unless --force). */
function readExistingIds(outDir) {
  const indexPath = resolve(outDir, "index.js");
  if (!existsSync(indexPath)) return new Set();
  const source = readFileSync(indexPath, "utf8");
  return new Set(
    [...source.matchAll(/id:\s*"npc-script-text-(\d+)"/g)].map((m) => m[1]),
  );
}

/**
 * Scan infra scripts and return, per in-scope NPC, the exact `from` strings.
 * In scope = scripted + has ≥1 constant display string + not already covered by
 * an authored-dialogue overlay + not already emitted (unless force). `only`, when
 * given, restricts to that set of unpadded id strings (one batch/town).
 */
export function scanScriptText({
  infraNpcDir,
  dialogueIndexPath,
  existing,
  only,
}) {
  const dialogue = readDialogueOverlayIds(dialogueIndexPath);
  const result = {
    records: [],
    skipped: { dialogue: [], noStrings: [], existing: [], notSelected: [] },
  };
  for (const file of readScriptedFiles(infraNpcDir)) {
    const id = file.replace(/\.js$/, "");
    if (only && !only.has(id)) {
      result.skipped.notSelected.push(id);
      continue;
    }
    if (dialogue.has(id)) {
      result.skipped.dialogue.push(id);
      continue;
    }
    if (existing.has(id)) {
      result.skipped.existing.push(id);
      continue;
    }
    const strings = extractScriptStrings(
      readFileSync(resolve(infraNpcDir, file), "utf8"),
    );
    if (!strings.length) {
      result.skipped.noStrings.push(id);
      continue;
    }
    result.records.push({ id: Number(id), strings });
  }
  return result;
}

const esc = (text) =>
  text
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "\\r")
    .replace(/\t/g, "\\t");

/** Render one npc-script-text overlay module from validated from/to pairs. */
export function renderModule(id, name, pairs) {
  const rows = pairs
    .map(({ from, to }) => `    { from: "${esc(from)}", to: "${esc(to)}" },`)
    .join("\n");
  return `/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC ${id} — ${name}.
 *
 * SELF-TRANSLATED (自譯, 2026-12-12 政策). Scripted (effect) NPC: the compiled
 * numeric script still runs — shop/quest/job/warp/grant unaffected — and only
 * its display text is swapped (server/src/interaction-npc.js localizeScriptText,
 * matched on exact English source). \`from\` is the verbatim string the script
 * hands to cm.send*; \`to\` is the 台版新楓之谷 localization. Dynamic/interpolated
 * lines are omitted (left English). Generated scaffold:
 * client/tools/npc-script-text-overlays.js.
 */
export default {
  target: { source: "original", kind: "npc", id: ${id} },
  strings: [
${rows}
  ],
};
`;
}

/**
 * Pair extracted `from` strings with authored `to` strings for one NPC, keeping
 * only the `from` lines the translations cover, and validate the definition.
 * Throws when a `from` is not an extracted string (stale translation) or the
 * definition fails validation (#L row mismatch, bounds, duplicates).
 */
export function buildOverlay(record, entry) {
  const extracted = new Set(record.strings);
  const pairs = [];
  for (const from of record.strings) {
    const to = entry.strings?.[from];
    if (typeof to === "string" && to.length) pairs.push({ from, to });
  }
  for (const from of Object.keys(entry.strings ?? {})) {
    if (!extracted.has(from)) {
      throw new Error(
        `npc ${record.id}: translation 'from' not in script: ${JSON.stringify(from)}`,
      );
    }
  }
  if (!pairs.length) return null;
  const definition = {
    target: { source: "original", kind: "npc", id: record.id },
    strings: pairs,
  };
  validateNpcScriptTextDefinition(definition);
  return { id: record.id, name: entry.name, pairs, definition };
}

/** Append newly-written overlays to index.js in one dated batch block. */
export async function updateIndex(outDir, written, label) {
  const indexPath = resolve(outDir, "index.js");
  let source = readFileSync(indexPath, "utf8");
  const registered = new Set(
    [...source.matchAll(/id:\s*"npc-script-text-(\d+)"/g)].map((m) => m[1]),
  );
  const fresh = written.filter(({ id }) => !registered.has(String(id)));
  if (!fresh.length) return [];
  const imports = fresh
    .map(({ id }) => `import npc${id} from "./npc-${id}.js";`)
    .join("\n");
  const entries = fresh
    .map(
      ({ id, name }) =>
        `  { id: "npc-script-text-${id}", name: "${esc(name)}", definition: npc${id} },`,
    )
    .join("\n");
  const exportAnchor = "\nexport const NPC_SCRIPT_TEXT_OVERLAYS = [";
  const closeAnchor = "\n];\n";
  if (!source.includes(exportAnchor) || !source.endsWith(closeAnchor)) {
    throw new Error("index.js shape not recognised; refusing to edit");
  }
  source = source.replace(
    exportAnchor,
    `\n// batch — ${label}\n${imports}\n${exportAnchor}`,
  );
  source = source.replace(
    closeAnchor,
    `  // batch — ${label}\n${entries}\n];\n`,
  );
  await Bun.write(indexPath, source);
  return fresh.map(({ id }) => id);
}

const USAGE =
  "bun client/tools/npc-script-text-overlays.js --infra-npc DIR --out-dir DIR \\\n" +
  "  [--dialogue-index content/overlays/dialogue/zh-tw/index.js] [--only id,id,...]\n" +
  "  [--report] | [--translations FILE.json [--update-index] [--label L] [--force]]\n" +
  "--report: scan and print the exact `from` strings per in-scope scripted NPC; write nothing.\n" +
  '--translations: JSON { "<id>": { name, strings: { "<from>": "<to>" } } } → emit validated overlays.\n' +
  "--only: restrict to a batch (one town) of unpadded NPC ids.";

function printReport(scan) {
  console.log(
    `npc-script-text — in-scope scripted NPCs: ${scan.records.length}`,
  );
  for (const { id, strings } of scan.records) {
    console.log(`\n  npc-${id}  (${strings.length} string(s))`);
    strings.forEach((s, i) => console.log(`    [${i}] ${JSON.stringify(s)}`));
  }
  const s = scan.skipped;
  console.log(
    `\n  skipped — authored-dialogue: ${s.dialogue.length}, no constant strings: ${s.noStrings.length}, already emitted: ${s.existing.length}` +
      (s.notSelected.length ? `, not in --only: ${s.notSelected.length}` : ""),
  );
}

async function emit(scan, flags, outDir) {
  const translations = JSON.parse(
    readFileSync(resolve(flags.translations), "utf8"),
  );
  const byId = new Map(scan.records.map((r) => [String(r.id), r]));
  const written = [];
  for (const [id, entry] of Object.entries(translations)) {
    const record = byId.get(id);
    if (!record) {
      throw new Error(
        `npc ${id}: not in scan scope (dialogue/no-strings/not-selected)`,
      );
    }
    const overlay = buildOverlay(record, entry);
    if (!overlay) continue;
    await Bun.write(
      resolve(outDir, `npc-${id}.js`),
      renderModule(id, entry.name, overlay.pairs),
    );
    written.push({ id: Number(id), name: entry.name });
  }
  console.log(`npc-script-text — wrote ${written.length} overlay(s)`);
  if (flags["update-index"]) {
    const label =
      flags.label ??
      `${new Date().toISOString().slice(0, 10)} scripted-NPC self-translation batch`;
    const appended = await updateIndex(outDir, written, label);
    console.log(`  index.js: registered ${appended.length} new overlays`);
  }
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    "infra-npc": { type: "string" },
    "out-dir": { type: "string" },
    "dialogue-index": { type: "string" },
    only: { type: "string" },
    report: { type: "boolean", default: false },
    translations: { type: "string" },
    "update-index": { type: "boolean", default: false },
    label: { type: "string" },
    force: { type: "boolean", default: false },
    help: { type: "boolean", default: false },
  });
  if (
    flags.help ||
    !flags["infra-npc"] ||
    !flags["out-dir"] ||
    (!flags.report && !flags.translations)
  ) {
    console.log(USAGE);
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const outDir = resolve(flags["out-dir"]);
  const scan = scanScriptText({
    infraNpcDir: resolve(flags["infra-npc"]),
    dialogueIndexPath: flags["dialogue-index"]
      ? resolve(flags["dialogue-index"])
      : null,
    existing: flags.force ? new Set() : readExistingIds(outDir),
    only: flags.only
      ? new Set(flags.only.split(",").map((s) => s.trim()))
      : null,
  });
  if (flags.report) printReport(scan);
  else await emit(scan, flags, outDir);
}

if (import.meta.main) await main();
