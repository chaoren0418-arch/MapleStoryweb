import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, resolveNode } from "../src/assets/image.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";

// Build an English→繁體中文 proper-noun glossary by joining a GMS v83 String.wz
// (English names, default GMS IV) with a Taiwan v113 String.wz (台版 names, IV
// b97d63e9) on the shared classic id space. Covers Npc/Map/Mob/item display names —
// the free-text proper nouns that appear spelled out inside quest Say dialogue.
//
// Policy basis: a monster/item/map/NPC name that a GMS-exclusive quest page writes as
// plain English (not an auto-resolving #t/#o/#p token) still HAS a Taiwan source — the
// same String.wz names --tms-strings bakes — so the 繁中 self-translation must use the
// 台版 official name verbatim, not an invented one. This table is the authority for
// that; it is an AUTHORING aid (fed to the self-translation step as a per-batch subset),
// never loaded at runtime, and never applied to #…# token references.
//
// English keys that resolve to more than one distinct 台版 name across ids are dropped
// as ambiguous. Deterministic (sorted by English key).

const DEFAULT_GMS_VERSION = 83;
const DEFAULT_TMS_VERSION = 113;
const DEFAULT_TMS_IV = "b97d63e9";
const DEFAULT_SUPPLEMENT = resolve(
  import.meta.dir,
  "quest-say-glossary-supplement.json",
);
const MAX_NODES = 300000;
const CJK = /[㐀-鿿豈-﫿]/;
const SOURCES = [
  ["Npc.img", "name"],
  ["Map.img", "mapName"],
  ["Mob.img", "name"],
  ["Consume.img", "name"],
  ["Etc.img", "name"],
  ["Eqp.img", "name"],
  ["Ins.img", "name"],
  ["Cash.img", "name"],
  ["Pet.img", "name"],
];

/** Collect id→name from one String image, following the numeric-id/name leaf shape. */
function collectNames(archive, img, prop, out) {
  if (!archive.entries.has(img)) return;
  const root = resolveNode(parseImage(archive.imageReader(img)));
  const queue = [root];
  for (let index = 0; index < queue.length; index++) {
    if (queue.length > MAX_NODES) {
      throw new Error("String node budget exceeded");
    }
    const node = queue[index];
    const name = node.children[prop]?.value;
    if (/^\d+$/.test(node.name) && typeof name === "string") {
      out[`${img}:${Number(node.name)}`] = name;
    }
    for (const child of Object.values(node.children)) {
      if (Object.keys(child.children).length) queue.push(child);
    }
  }
}

/** Read every source image's id→name map from one String.wz under the given IV. */
function readStringNames(path, version, iv) {
  const names = Object.create(null);
  const run = () => {
    const archive = new WzArchive(path, version);
    try {
      for (const [img, prop] of SOURCES) {
        collectNames(archive, img, prop, names);
      }
    } finally {
      archive.close();
    }
  };
  if (iv) withWzIV(iv, run);
  else run();
  return names;
}

/** Join GMS (English) and 台版 names on their shared img:id key into an English→台版
 * map, dropping ambiguous English keys (one English → multiple 台版). */
export function buildGlossary({
  gms,
  tms,
  gmsVersion,
  tmsVersion,
  tmsIv,
  supplement,
}) {
  const english = readStringNames(gms, gmsVersion, null);
  const taiwan = readStringNames(tms, tmsVersion, tmsIv);
  const glossary = Object.create(null);
  const conflicts = new Set();
  for (const [key, enName] of Object.entries(english)) {
    const twName = taiwan[key];
    if (!CJK.test(twName ?? "")) continue;
    const trimmed = enName.trim();
    if (trimmed.length < 2) continue;
    if (glossary[trimmed] === undefined) glossary[trimmed] = twName;
    else if (glossary[trimmed] !== twName) conflicts.add(trimmed);
  }
  for (const key of conflicts) delete glossary[key];
  // Curated supplement wins: it restores canonical names the auto-join dropped as
  // ambiguous (e.g. a trailing full-width space split "Ribbon Pig" across ids) and
  // overrides spurious joins, plus a few well-known 台版 job/boss terms that live
  // outside the scanned String name fields. See the supplement file's own notes.
  const { added, dropped } = mergeSupplement(glossary, supplement);
  const sorted = Object.fromEntries(
    Object.entries(glossary).sort((a, b) => a[0].localeCompare(b[0])),
  );
  return {
    glossary: sorted,
    conflicts: conflicts.size,
    supplemented: added,
    dropped,
  };
}

/** Overlay a curated English→台版 map onto the glossary and apply its _drop list;
 * returns counts of entries added and dropped. */
function mergeSupplement(glossary, supplement) {
  if (!supplement) return { added: 0, dropped: 0 };
  let added = 0;
  for (const [key, value] of Object.entries(supplement)) {
    if (key.startsWith("_") || typeof value !== "string") continue;
    glossary[key] = value;
    added++;
  }
  let dropped = 0;
  for (const key of supplement._drop ?? []) {
    if (glossary[key] !== undefined) {
      delete glossary[key];
      dropped++;
    }
  }
  return { added, dropped };
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    gms: { type: "string" },
    tms: { type: "string" },
    out: { type: "string" },
    gmsVersion: { type: "string", default: String(DEFAULT_GMS_VERSION) },
    tmsVersion: { type: "string", default: String(DEFAULT_TMS_VERSION) },
    tmsIv: { type: "string", default: DEFAULT_TMS_IV },
    supplement: { type: "string", default: DEFAULT_SUPPLEMENT },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.gms || !flags.tms || !flags.out) {
    console.log(
      "bun client/tools/quest-say-glossary.js --gms GMS_String.wz --tms TMS_String.wz --out FILE [--gmsVersion 83] [--tmsVersion 113] [--tmsIv b97d63e9]\n" +
        "Joins GMS (English) and Taiwan (繁中) String.wz names by id into an English→台版 proper-noun glossary (authoring aid).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  for (const [label, path] of [
    ["gms", flags.gms],
    ["tms", flags.tms],
  ]) {
    if (!existsSync(resolve(path))) {
      throw new Error(`--${label} not found: ${path}`);
    }
  }
  const supplementPath = resolve(flags.supplement);
  const supplement = existsSync(supplementPath)
    ? JSON.parse(readFileSync(supplementPath, "utf8"))
    : null;
  const { glossary, conflicts, supplemented, dropped } = buildGlossary({
    gms: resolve(flags.gms),
    tms: resolve(flags.tms),
    gmsVersion: Number(flags.gmsVersion),
    tmsVersion: Number(flags.tmsVersion),
    tmsIv: flags.tmsIv.toLowerCase(),
    supplement,
  });
  await Bun.write(resolve(flags.out), JSON.stringify(glossary, null, 2) + "\n");
  console.log(`English→台版 glossary → ${resolve(flags.out)}`);
  console.log(`  entries            ${Object.keys(glossary).length}`);
  console.log(`  dropped (ambiguous) ${conflicts}`);
  console.log(`  supplement applied  ${supplemented}`);
  console.log(`  dropped (title→NPC) ${dropped}`);
}

if (import.meta.main) await main();
