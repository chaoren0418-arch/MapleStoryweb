import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { parseFlags } from "./source-options.js";

// Generate zh-TW authored-dialogue overlays for SCRIPTLESS NPCs from Taiwan v113
// source strings — the click (point-and-talk) conversation, not the ambient
// floating bubbles (those are client/tools/npc-speech-overlays.js).
//
// A scriptless NPC has no server script under infra/gameplay-definitions/npc/;
// its only conversation is the original String.wz Npc.img/<id>/d0,d1,… default-
// talk pages. openms makes such an NPC a click no-op until an authored-dialogue
// overlay restores its page talk (server/src/interaction-npc-content.js
// resolveNpcRoute keys an overlay on templateId + name and needs no numeric
// script). This tool reads the Taiwan v113 String.wz d-keys and emits one
// verbatim 繁中 dialogue overlay per eligible scriptless NPC.
//
// 台版原字政策 (docs/i18n-npc-dialogue.md, memory tms-wording-authentic):
//   - Text is copied VERBATIM from the Taiwan v113 String.wz; nothing is
//     invented or translated. A GMS-v83 English fallback is NOT produced here.
//   - An NPC whose v113 d-keys carry no Chinese is skipped (keeps the original;
//     台版英文就英文、台版沒有就不加).
//   - Dependency tokens (#p npc, #m map, #t/#i/#v/#z/#c item, #o mob) are inlined
//     to their v113 繁中 name in place, dropping the token markup and keeping the
//     renderer's colour/weight codes (#b #g #r #d #k #e #n). A token whose id the
//     v113 tables cannot resolve, or any other dependency token, disqualifies the
//     NPC (listed, never guessed).
//
// SAFETY: an authored-dialogue overlay ranks ABOVE the standard-shop fallback,
// so overlaying a shop/duey/gachapon NPC would SHADOW its shop. Such NPCs, plus
// scripted NPCs (numeric-script route or an infra script file) and Maple-TV name
// overrides, are excluded. Only NPCs whose click currently resolves to no route
// are localized.

const MAX_NPC_IDS = 20000;
const MAX_DIALOGUE_KEYS = 32;
const MAX_NODE_TEXT = 512; // mirrors content/src/dialogue-definition.js nodes
const CONTINUE_LABEL = "繼續";

// Allowed renderer markup after inlining: dependency-free colour/weight codes.
const FORMATTING_MARKUP = /#[bgrdken]/g;
// Dependency tokens of the form #X<digits># that must be inlined to a name.
const DEPENDENCY_TOKEN = /#([tpmoivzc])(\d+)#/g;
// Any leftover # that is not an allowed colour/weight code is a stray token.
const STRAY_HASH = /#(?![bgrdken])/;
const CJK = /[㐀-鿿豈-﫿\u{20000}-\u{2fa1f}]/u;

const ITEM_IMAGES = [
  "Consume.img",
  "Eqp.img",
  "Ins.img",
  "Etc.img",
  "Cash.img",
  "Pet.img",
];

/** Build the v113 name resolvers from a tms-strings.js output table. */
export function buildResolvers(tms) {
  const images = tms.images ?? {};
  const npc = images["Npc.img"] ?? {};
  const map = images["Map.img"] ?? {};
  const mob = images["Mob.img"] ?? {};
  const itemTables = ITEM_IMAGES.map((name) => images[name] ?? {});
  const item = (id) => {
    for (const table of itemTables) {
      const name = table[id]?.name;
      if (typeof name === "string" && name.length) return name;
    }
    return null;
  };
  return {
    // #m renders the map's mapName (the same field catalog.mapNames carries,
    // which the client resolves #m against — client/src/ui/quest-ui.js).
    m: (id) => {
      const name = map[id]?.mapName;
      return typeof name === "string" && name.length ? name : null;
    },
    p: (id) => {
      const name = npc[id]?.name;
      return typeof name === "string" && name.length ? name : null;
    },
    o: (id) => {
      const name = mob[id]?.name;
      return typeof name === "string" && name.length ? name : null;
    },
    t: item,
    i: item,
    v: item,
    z: item,
    c: item,
  };
}

/**
 * Inline every dependency token to its v113 繁中 name in place.
 * @returns {{text:string, unresolved:string[]}} unresolved lists the raw tokens
 * whose id the v113 tables could not resolve (any disqualifies the NPC).
 */
export function inlineDependencyTokens(text, resolvers) {
  const unresolved = [];
  const out = text.replace(DEPENDENCY_TOKEN, (full, kind, id) => {
    const name = resolvers[kind]?.(id) ?? null;
    if (name === null) {
      unresolved.push(full);
      return full;
    }
    return name;
  });
  return { text: out, unresolved };
}

/** Gather contiguous d0,d1,… pages verbatim from a v113 Npc.img speak record. */
export function readDialoguePages(speak) {
  if (!speak) return [];
  const pages = [];
  for (let i = 0; i < MAX_DIALOGUE_KEYS; i++) {
    const text = speak[`d${i}`];
    if (typeof text !== "string" || !text.length) break;
    pages.push(text);
  }
  return pages;
}

/** Drop a page identical to the one before it (collapses d0===d1 to one node). */
function dedupeSequential(pages) {
  const out = [];
  for (const page of pages) {
    if (out.length && out[out.length - 1] === page) continue;
    out.push(page);
  }
  return out;
}

/** Linear page talk: node i → "繼續" → node i+1; last node terminal. */
export function buildDialogueNodes(pages) {
  return pages.map((text, index) => ({
    id: index,
    text,
    options:
      index < pages.length - 1
        ? [{ label: CONTINUE_LABEL, next: index + 1 }]
        : [],
  }));
}

/**
 * Build one scriptless-NPC dialogue overlay from its v113 speak record, or a
 * reason it was skipped. Pure/deterministic; the caller owns IO and filtering.
 * @returns {{overlay:object}|{skip:string, detail?:string}}
 */
export function buildDialogueOverlay(id, speak, resolvers) {
  const raw = readDialoguePages(speak);
  if (!raw.length) return { skip: "no-d-keys" };
  if (!raw.some((page) => CJK.test(page))) return { skip: "no-chinese" };
  const inlined = [];
  for (const page of raw) {
    const { text, unresolved } = inlineDependencyTokens(page, resolvers);
    if (unresolved.length) {
      return { skip: "unresolvable-token", detail: unresolved.join(" ") };
    }
    if (STRAY_HASH.test(text.replace(FORMATTING_MARKUP, ""))) {
      return { skip: "stray-markup", detail: text };
    }
    if (text.length > MAX_NODE_TEXT) {
      return { skip: "over-length", detail: `${text.length} chars` };
    }
    inlined.push(text);
  }
  const pages = dedupeSequential(inlined);
  const nodes = buildDialogueNodes(pages);
  return {
    overlay: {
      target: { source: "original", kind: "npc", id },
      start: 0,
      nodes,
    },
  };
}

const esc = (text) => text.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

/** Render one overlay module, verbatim-citing its台版 source d-keys. */
export function renderOverlayModule(name, id, overlay, pageCount) {
  const nodeRows = overlay.nodes
    .map((node) => {
      const optionsSrc = node.options.length
        ? `[{ label: "${esc(node.options[0].label)}", next: ${node.options[0].next} }]`
        : "[]";
      return `    { id: ${node.id}, text: "${esc(node.text)}", options: ${optionsSrc} },`;
    })
    .join("\n");
  return `/**
 * 繁體中文 (zh-TW) authored-dialogue overlay for NPC ${id} — ${name}.
 *
 * Scriptless default-talk NPC: text is copied VERBATIM from the Taiwan v113
 * String.wz Npc.img/${id} d0..d${pageCount - 1} (台版原文照抄); dependency tokens
 * (#p/#m/#t/#o) are inlined to their v113 繁中 name and only #b/#g/#r/#d/#k/#e/#n
 * highlights kept. 台版 source typos, if any, are reproduced as-is. Generated by
 * client/tools/npc-dialogue-overlays.js. See docs/i18n-npc-dialogue.md.
 */
export default {
  target: { source: "original", kind: "npc", id: ${id} },
  start: 0,
  nodes: [
${nodeRows}
  ],
};
`;
}

/** Load the shops dataset referenced by the generated catalog for route precedence. */
function loadRoutePrecedence(catalog, catalogDir) {
  const descriptor = catalog.serverData?.datasets?.shops;
  if (!descriptor) throw new Error("catalog.serverData.datasets.shops missing");
  const url = typeof descriptor === "string" ? descriptor : descriptor.url;
  const file = resolve(catalogDir, url.replace(/^\/generated\//, ""));
  const shops = JSON.parse(readFileSync(file, "utf8"));
  const precedence = new Map();
  for (const route of shops.npcRoutes ?? []) {
    precedence.set(route.npcId, route.precedence);
  }
  return { precedence, nameOverride: shops.routing?.nameOverride ?? null };
}

/** Scripted NPC ids: an infra gameplay-definition file is present. */
function readScriptedIds(infraNpcDir) {
  return new Set(
    readdirSync(infraNpcDir)
      .filter((f) => /^\d+\.js$/.test(f))
      .map((f) => f.replace(/\.js$/, "")),
  );
}

/** Ids already registered in the dialogue overlay index (skipped unless --force). */
function readExistingOverlayIds(outDir) {
  const indexPath = resolve(outDir, "index.js");
  if (!existsSync(indexPath)) return new Set();
  const source = readFileSync(indexPath, "utf8");
  return new Set([...source.matchAll(/id:\s*"npc-(\d+)"/g)].map((m) => m[1]));
}

// Every non-written outcome is one of these buckets, reported in full.
const SKIP_KEYS = [
  "skippedExisting",
  "skippedNoPortrait",
  "skippedNoName",
  "skippedScripted",
  "skippedShadowing",
  "skippedTvName",
  "skippedNoChinese",
  "skippedNoDkeys",
  "skippedUnresolvable",
  "skippedStrayMarkup",
  "skippedOverLength",
];
// buildDialogueOverlay skip reason → report bucket.
const BUILD_SKIP_BUCKET = {
  "no-d-keys": "skippedNoDkeys",
  "no-chinese": "skippedNoChinese",
  "unresolvable-token": "skippedUnresolvable",
  "stray-markup": "skippedStrayMarkup",
  "over-length": "skippedOverLength",
};

/** Unpadded NPC ids present in either the catalog portraits or the v113 table. */
function collectNpcIds(portraits, npcImg) {
  const ids = [...new Set([...Object.keys(portraits), ...Object.keys(npcImg)])]
    .filter((id) => /^\d+$/.test(id))
    .map((id) => String(Number(id)));
  const unique = [...new Set(ids)];
  if (unique.length > MAX_NPC_IDS) {
    throw new Error("NPC id count exceeds policy");
  }
  return unique.sort((a, b) => Number(a) - Number(b));
}

/**
 * Pre-build eligibility: the bucket key for an NPC that must be skipped before
 * building (portrait/name/existing/scripted/shadowing/Maple-TV), or null when it
 * is buildable. An authored-dialogue overlay outranks the shop fallback, so a
 * shop/duey/gachapon NPC is excluded to avoid shadowing its real route.
 */
function preBuildSkip(id, name, ctx) {
  if (!ctx.portraits[id]) return "skippedNoPortrait";
  if (typeof name !== "string" || !name.length) return "skippedNoName";
  if (ctx.existing.has(id)) return "skippedExisting";
  const prec = ctx.precedence.get(Number(id));
  if (ctx.scripted.has(id) || prec === "numeric-script") {
    return "skippedScripted";
  }
  if (["duey", "gachapon", "standard-shop-fallback"].includes(prec)) {
    return "skippedShadowing";
  }
  if (
    ctx.nameOverride?.operator === "ends-with" &&
    name.endsWith(ctx.nameOverride.value)
  ) {
    return "skippedTvName";
  }
  return null;
}

/** Record one NPC's outcome (a written overlay or a skip bucket) into result. */
function classifyNpc(result, id, name, { ctx, resolvers, npcImg }) {
  const pre = preBuildSkip(id, name, ctx);
  if (pre) {
    result[pre].push(id);
    return;
  }
  const speak = npcImg[id]?.speak;
  const built = buildDialogueOverlay(Number(id), speak, resolvers);
  if (built.skip) {
    result[BUILD_SKIP_BUCKET[built.skip]].push(
      built.detail ? `${id} (${built.detail})` : id,
    );
    return;
  }
  const pageCount = readDialoguePages(speak).length;
  result.written.push({
    id: Number(id),
    name,
    overlay: built.overlay,
    pageCount,
    source: renderOverlayModule(name, Number(id), built.overlay, pageCount),
  });
}

/**
 * Classify and build overlays for every scriptless, non-shadowing, portrait-
 * bearing NPC the v113 table localizes. Deterministic; returns a full breakdown.
 */
export function generateOverlays({
  catalog,
  catalogDir,
  tms,
  scripted,
  existing,
}) {
  const portraits = catalog.ui?.npcPortraits ?? {};
  const names = catalog.quests?.strings?.npc ?? {};
  const npcImg = tms.images?.["Npc.img"] ?? {};
  const resolvers = buildResolvers(tms);
  const { precedence, nameOverride } = loadRoutePrecedence(catalog, catalogDir);
  const ctx = { portraits, existing, scripted, precedence, nameOverride };
  const result = { written: [] };
  for (const key of SKIP_KEYS) result[key] = [];
  for (const id of collectNpcIds(portraits, npcImg)) {
    classifyNpc(result, id, names[id], { ctx, resolvers, npcImg });
  }
  return result;
}

/**
 * Append newly-written overlays to index.js in one dated batch block, preserving
 * every existing import and registration. Idempotent against already-registered
 * ids. Mirrors npc-speech-overlays.js updateIndex.
 */
export async function updateIndex(outDir, written, label) {
  const indexPath = resolve(outDir, "index.js");
  let source = readFileSync(indexPath, "utf8");
  const registered = new Set(
    [...source.matchAll(/id:\s*"npc-(\d+)"/g)].map((m) => m[1]),
  );
  const fresh = written.filter(({ id }) => !registered.has(String(id)));
  if (!fresh.length) return [];
  const imports = fresh
    .map(({ id }) => `import npc${id} from "./npc-${id}.js";`)
    .join("\n");
  const entries = fresh
    .map(
      ({ id, name }) =>
        `  { id: "npc-${id}", name: "${esc(name)}", definition: npc${id} },`,
    )
    .join("\n");
  const importBlock = `// batch — ${label}\n${imports}\n`;
  const entryBlock = `  // batch — ${label}\n${entries}\n`;
  const exportAnchor = "\nexport const DIALOGUE_OVERLAYS = [";
  const closeAnchor = "\n];\n";
  if (!source.includes(exportAnchor) || !source.endsWith(closeAnchor)) {
    throw new Error("index.js shape not recognised; refusing to edit");
  }
  source = source.replace(exportAnchor, `\n${importBlock}${exportAnchor}`);
  source = source.replace(closeAnchor, `${entryBlock}];\n`);
  await Bun.write(indexPath, source);
  return fresh.map(({ id }) => id);
}

const USAGE =
  "bun client/tools/npc-dialogue-overlays.js --catalog GENERATED_DIR \\\n" +
  "  --tms-strings TMS.json --infra-npc infra/gameplay-definitions/npc \\\n" +
  "  --out-dir content/overlays/dialogue/zh-tw [--report] [--force] [--update-index] [--label L]\n" +
  "Generates zh-TW click-dialogue overlays for scriptless NPCs from Taiwan v113 source strings.\n" +
  "--catalog: a generated extraction dir (catalog.json + references/) for portraits/names/routes.\n" +
  "--tms-strings: tms-strings.js output JSON (Npc.img d-keys + name tables for inlining).\n" +
  "--infra-npc: infra/gameplay-definitions/npc dir (to exclude scripted NPCs).\n" +
  "--out-dir: overlay output dir; existing npc-<id>.js are kept unless --force.\n" +
  "--update-index: append newly-written overlays to index.js (preserves existing rows).\n" +
  "--report: scan and print only; write nothing.";

function printSummary(report, result) {
  console.log(`NPC click-dialogue overlays — scriptless cohort`);
  console.log(
    `  ${report ? "would write" : "wrote"}: ${result.written.length}`,
  );
  for (const { id, name, pageCount } of result.written) {
    console.log(`    npc-${id}  ${name}  (d0..d${pageCount - 1})`);
  }
  const line = (label, arr) =>
    console.log(
      `  skipped (${label}): ${arr.length}${arr.length ? " — " + arr.join(", ") : ""}`,
    );
  line("已存在", result.skippedExisting);
  line("有腳本", result.skippedScripted);
  line("shop/duey/gachapon 遮蔽", result.skippedShadowing);
  line("Maple TV 名稱覆寫", result.skippedTvName);
  line("台版無中文", result.skippedNoChinese);
  line("無 d 鍵", result.skippedNoDkeys);
  line("無法解析 token", result.skippedUnresolvable);
  line("殘留非法 markup", result.skippedStrayMarkup);
  line("超過字數上限", result.skippedOverLength);
  line("無頭像", result.skippedNoPortrait);
  line("無名稱", result.skippedNoName);
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    catalog: { type: "string" },
    "tms-strings": { type: "string" },
    "infra-npc": { type: "string" },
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
    !flags["infra-npc"] ||
    !flags["out-dir"];
  if (flags.help || missing) {
    console.log(USAGE);
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const catalogDir = resolve(flags.catalog);
  const catalogPath = catalogDir.endsWith("catalog.json")
    ? catalogDir
    : resolve(catalogDir, "catalog.json");
  const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
  const tms = JSON.parse(readFileSync(resolve(flags["tms-strings"]), "utf8"));
  const scripted = readScriptedIds(resolve(flags["infra-npc"]));
  const outDir = resolve(flags["out-dir"]);
  const existing = flags.force ? new Set() : readExistingOverlayIds(outDir);
  const result = generateOverlays({
    catalog,
    catalogDir: dirname(catalogPath),
    tms,
    scripted,
    existing,
  });
  if (!flags.report) await writeResults(outDir, result, flags);
  printSummary(flags.report, result);
}

/** Write each overlay module and, when asked, register them in index.js. */
async function writeResults(outDir, result, flags) {
  for (const { id, source } of result.written) {
    await Bun.write(resolve(outDir, `npc-${id}.js`), source);
  }
  if (!flags["update-index"]) return;
  const label =
    flags.label ??
    `${new Date().toISOString().slice(0, 10)} scriptless click-dialogue sweep`;
  const appended = await updateIndex(outDir, result.written, label);
  console.log(`  index.js: registered ${appended.length} new overlays`);
}

if (import.meta.main) await main();
