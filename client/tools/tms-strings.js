import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, resolveNode, value } from "../src/assets/image.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";

// Classic (pre-Big-Bang) content IDs are shared across regions, so a Taiwan v113
// String.wz keyed by its own IV yields繁中 display names addressable by the same
// numeric IDs openms already extracts from GMS v83. This tool reads only the display
// strings, never gameplay authority. See AGENTS.md and docs/inputs.md for provenance.

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";
// Bound a single image walk; String.wz images are well under this.
const MAX_NODES_PER_IMAGE = 400000;

// Display-string leaf fields collected per image. Only numeric-id nodes that carry
// at least one of these are recorded; absent fields are simply omitted.
const IMAGE_FIELDS = {
  "Consume.img": ["name", "desc"],
  "Eqp.img": ["name", "desc"],
  "Ins.img": ["name", "desc"],
  "Etc.img": ["name", "desc"],
  "Cash.img": ["name", "desc"],
  "Pet.img": ["name", "desc"],
  "Skill.img": [
    "name",
    "desc",
    "bookName",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "h7",
    "h8",
    "h9",
  ],
  "Map.img": ["streetName", "mapName"],
  "Npc.img": ["name", "func"],
  "Mob.img": ["name"],
  "MonsterBook.img": ["name"],
  "ToolTipHelp.img": ["name", "desc"],
};
const IMAGE_NAMES = Object.keys(IMAGE_FIELDS);

// Images whose numeric-id nodes also carry ambient speak-bubble lines, gathered
// under a nested `speak` object. Npc.img keys these as single-letter+digit leaves
// (idle n0/n1…, per-action s0/f0/w0/h0…, default-talk d0/d1), the same keys the
// original Npc.wz info/speak and <action>/speak references resolve against. The
// nested object is non-string, so the extract.js String overlay consumer ignores
// it (only string leaves overlay the client's own String.wz); the npc-speech
// overlay generator reads it. See docs/i18n-npc-dialogue.md.
const SPEAK_IMAGES = new Set(["Npc.img"]);
const SPEAK_KEY = /^[a-z]\d+$/;
const MAX_SPEAK_KEYS = 64;

/** Gather an NPC node's ambient speak-bubble leaves (n0/s0/d0…) verbatim. */
function collectSpeakKeys(node) {
  const speak = Object.create(null);
  let seen = 0;
  for (const [key, child] of Object.entries(resolveNode(node).children || {})) {
    if (!SPEAK_KEY.test(key)) continue;
    if (++seen > MAX_SPEAK_KEYS) {
      throw new Error("TMS NPC speak key count exceeds policy");
    }
    const text = resolveNode(child).value;
    if (typeof text === "string" && text.length) speak[key] = text;
  }
  return Object.keys(speak).length ? speak : null;
}

/** Collect the wanted display-string leaves from one numeric-id node. */
function collectFields(node, fields, collectSpeak) {
  const record = Object.create(null);
  let count = 0;
  for (const field of fields) {
    const text = value(node, field, null);
    if (typeof text === "string" && text.length) {
      record[field] = text;
      count++;
    }
  }
  if (collectSpeak) {
    const speak = collectSpeakKeys(node);
    if (speak) {
      record.speak = speak;
      count++;
    }
  }
  return count ? record : null;
}

/** Merge a numeric-id record, keeping the first value seen per field. Map IDs
 * legitimately recur across region groups, so the merge is order-independent. */
function mergeEntry(entries, key, record) {
  const existing = entries[key];
  if (!existing) {
    entries[key] = record;
    return;
  }
  for (const field of Object.keys(record)) {
    if (!(field in existing)) existing[field] = record[field];
  }
}

/** Depth-first walk gathering every numeric-id node bearing a display string.
 * Numeric-id nodes are treated as leaves; non-numeric nodes (regions, categories)
 * are descended into. Deterministic and bounded by node count. */
function collectImage(root, fields, collectSpeak) {
  const entries = Object.create(null);
  const stack = [{ node: root, key: "" }];
  let visited = 0;
  while (stack.length) {
    if (++visited > MAX_NODES_PER_IMAGE) {
      throw new Error("TMS string image exceeds node budget");
    }
    const { node, key } = stack.pop();
    if (/^\d+$/.test(key)) {
      const record = collectFields(node, fields, collectSpeak);
      if (record) {
        mergeEntry(entries, key, record);
        continue;
      }
    }
    for (const [childKey, child] of Object.entries(node.children || {})) {
      stack.push({ node: child, key: childKey });
    }
  }
  return entries;
}

/** Read the String.wz display strings into the fixed override-table schema.
 * @param {{source:string, version?:number, iv?:string}} options */
export function extractTmsStrings({
  source,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
}) {
  const wzPath =
    basename(source).toLowerCase() === "string.wz"
      ? resolve(source)
      : resolve(source, "String.wz");
  if (!existsSync(wzPath)) {
    throw new Error(`String.wz not found at ${wzPath}`);
  }
  const images = Object.create(null);
  const coverage = Object.create(null);
  let total = 0;
  // The entire archive read runs under the region IV: directory entry names and
  // IMG string leaves are decrypted by the same scoped keystream.
  withWzIV(iv, () => {
    const archive = new WzArchive(wzPath, version);
    try {
      for (const imageName of IMAGE_NAMES) {
        if (!archive.entries.has(imageName)) continue;
        const root = parseImage(archive.imageReader(imageName));
        const entries = collectImage(
          root,
          IMAGE_FIELDS[imageName],
          SPEAK_IMAGES.has(imageName),
        );
        const count = Object.keys(entries).length;
        if (count) {
          images[imageName] = entries;
          coverage[imageName] = count;
          total += count;
        }
      }
    } finally {
      archive.close();
    }
  });
  coverage.total = total;
  return {
    schemaVersion: 1,
    source: `${source} (TMS v${version})`,
    iv,
    version,
    images,
    coverage,
  };
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    source: { type: "string" },
    out: { type: "string" },
    version: { type: "string", default: String(DEFAULT_VERSION) },
    iv: { type: "string", default: DEFAULT_IV },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.source || !flags.out) {
    console.log(
      "bun client/tools/tms-strings.js --source DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) String.wz and writes an ID→繁中 override table.\n" +
        "Npc.img records also carry a nested `speak` object of ambient speak-bubble\n" +
        "lines (n0/s0/d0…) for the npc-speech overlay generator.\n" +
        "--source: client directory containing String.wz (or the .wz path itself).\n" +
        "--out: output JSON path (keep outside docs/validation; use a scratch/ignored path).",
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
  const report = extractTmsStrings({
    source: flags.source,
    version,
    iv: flags.iv.toLowerCase(),
  });
  await Bun.write(resolve(flags.out), JSON.stringify(report, null, 2) + "\n");
  console.log(`TMS strings → ${resolve(flags.out)}`);
  for (const imageName of IMAGE_NAMES) {
    if (report.coverage[imageName]) {
      console.log(`  ${imageName.padEnd(18)} ${report.coverage[imageName]}`);
    }
  }
  console.log(`  ${"total".padEnd(18)} ${report.coverage.total}`);
}

if (import.meta.main) await main();
