/**
 * classify-npc-dialogue.js — deterministic eligibility scanner for the zh-TW
 * authored-dialogue overlay seam.
 *
 * Reads every hash-pinned upstream script under
 * infra/gameplay-definitions/npc/*.js (never modifies them) and classifies each
 * NPC as eligible for a static authored-dialogue overlay or not, purely from the
 * set of `cm.<method>` calls it makes plus a few text-level signals. The rule is
 * conservative: an NPC is eligible only if every `cm` method it calls is a pure
 * display/navigation or read-only query — any state-mutating effect, special UI,
 * free-text input, audiovisual output or event/PQ machinery disqualifies it,
 * because the overlay is a closed static text graph that cannot carry those.
 *
 * Output is advisory tooling only; it is written to an explicit --out path
 * (keep it outside the repo, e.g. the scratchpad). Nothing here is committed as
 * a report.
 *
 * Usage:
 *   bun docs/tools/classify-npc-dialogue.js \
 *     --src infra/gameplay-definitions/npc --out <scratch>/npc-classify.json
 */

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function parseArgs(argv) {
  const args = { src: "infra/gameplay-definitions/npc", out: null };
  for (let i = 0; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === "--src") args.src = argv[++i];
    else if (flag === "--out") args.out = argv[++i];
    else throw new Error(`Unknown argument: ${flag}`);
  }
  if (!args.out) throw new Error("--out <path> is required");
  return args;
}

// Methods that disqualify an NPC: they change state, open a special UI, take
// free input, emit non-dialogue (audiovisual/system) output, or coordinate
// an event/party-quest/expedition/alliance — none representable in a static
// text graph. Grouped only for readability; membership is what matters.
const DISQUALIFYING = new Set([
  // item / meso / exp / fame / pet grants and consumption
  "gainItem",
  "gainRandomItem",
  "gainMeso",
  "gainExp",
  "gainFame",
  "gainTameness",
  "givePartyExp",
  "useItem",
  "removeAll",
  "clear",
  "evolvePet",
  "earnTitle",
  "maxMastery",
  "resetStats",
  // movement
  "warp",
  "warpParty",
  "warpMembers",
  // quests
  "startQuest",
  "completeQuest",
  "forceCompleteQuest",
  "setQuestProgress",
  // skills / job / appearance
  "teachSkill",
  "changeJobById",
  "setHair",
  "setFace",
  "setSkin",
  "sendStyle",
  // special UIs / shops / storage / input
  "openShopNPC",
  "sendDefault",
  "sendStorage",
  "doGachapon",
  "sendDimensionalMirror",
  "sendCPQMapLists",
  "sendDirectionInfo",
  "sendGetNumber",
  "sendGetText",
  "getText",
  "openUI",
  "openNpc",
  "lockUI",
  "unlockUI",
  "showFredrick",
  "showIntro",
  "showInfoText",
  "showEffect",
  // non-dialogue output channels
  "message",
  "playerMessage",
  "mapMessage",
  "guideHint",
  "playSound",
  "changeMusic",
  "displayGuildRanks",
  // spawning / map mutation / reactors / bosses
  "spawnNpc",
  "spawnGuide",
  "removeNpc",
  "removeNPC",
  "summonMobAtPosition",
  "weakenAreaBoss",
  "forceStartReactor",
  // dojo / pyramid / ariant / CPQ machinery
  "resetDojoEnergy",
  "resetPartyDojoEnergy",
  "startAriantBattle",
  "start_PyramidSubway",
  "bonus_PyramidSubway",
  "createPyramid",
  "createMvp",
  "divideTeams",
  "answerCPQChallenge",
  "cpqLobby",
  "challengeParty",
  "cancelCPQLobby",
  // expedition / event machinery (coordinators, not pure dialogue)
  "createExpedition",
  "endExpedition",
  "getExpedition",
  "getExpeditionMemberNames",
  "getEvent",
  "getEventInstance",
  "getEventManager",
  "isEventLeader",
  "isLeaderExpedition",
  // guild / alliance / marriage state changes
  "createAlliance",
  "disbandAlliance",
  "upgradeAlliance",
  "updateInfo",
  "updateAreaInfo",
  "createMarriageWishlist",
  "sendMarriageWishlist",
  "sendMarriageGifts",
  "getUnclaimedMarriageGifts",
]);

// Read-only queries that are allowed but mean the conversation may branch on
// player/world state, which a static overlay cannot reproduce faithfully.
const STATE_READS = new Set([
  "getJobId",
  "getJob",
  "getJobName",
  "getLevel",
  "getMeso",
  "getMesos",
  "haveItem",
  "hasItem",
  "haveItemWithId",
  "itemQuantity",
  "getItemQuantity",
  "getInventory",
  "isQuestStarted",
  "isQuestCompleted",
  "isQuestActive",
  "getQuestStatus",
  "getQuestProgress",
  "getQuestProgressInt",
  "getQuestRecord",
  "getParty",
  "getPlayerCount",
  "isLeader",
  "isPartyLeader",
  "isGuildLeader",
  "getGuild",
  "getChannelServer",
  "getAllianceCapacity",
  "canBeUsedAllianceName",
  "canHold",
  "canHoldAll",
  "isCosmeticEquipped",
  "getCosmeticItem",
  "getFirstJobStatRequirement",
  "canGetFirstJob",
  "getWarpMap",
  "getMapId",
  "getMap",
  "partyMembersInMap",
  "mobCount",
  "mapMobCount",
  "fieldTaken",
  "fieldLobbied",
  "hasMerchant",
  "hasMerchantItems",
  "containsAreaInfo",
  "isAllReactorState",
  "canSpawnPlayerNpc",
  "getSkillBookInfo",
  "getAvailableSkillBooks",
  "getAvailableMasteryBooks",
  "getDriedPets",
  "getNamesWhoDropsItem",
  "getPlayerNPCByScriptid",
  "isUsingOldPqNpcStyle",
]);

// Neutral accessors / control — allowed, no fidelity concern on their own.
const NEUTRAL = new Set([
  "getPlayer",
  "getChar",
  "getClient",
  "c",
  "getNpc",
  "getNpcObjectId",
  "numberWithCommas",
  "getCurrentTime",
  "dispose",
  "logLeaf",
]);

// Display / navigation — the core of an eligible script.
const DISPLAY = new Set([
  "sendOk",
  "sendNext",
  "sendPrev",
  "sendNextPrev",
  "sendSimple",
  "sendYesNo",
  "sendAcceptDecline",
]);

// Dependency-bearing / link markup that overlay text may NOT carry verbatim
// (must be inlined to a plain localized name). #b#g#r#d#k#e#n are allowed.
const DEP_TOKEN = /#[tmpoivzcuayfFhLl@]/;

// Effect-bearing methods invoked NOT through `cm.` but on the objects a script
// reaches via cm.getPlayer()/getClient()/getChar()/getMap() or a Java.type()
// escape hatch. The cm-method scan cannot see these, so they are matched as
// bare `.method(` tokens. Any of them (or any Java.type use) disqualifies.
const DANGEROUS_NONCM = new Set([
  "spawnMonsterOnGroundBelow",
  "spawnMonster",
  "killMonster",
  "destroyNPC",
  "removeNpc",
  "removeNPC",
  "sendPacket",
  "openRPSNPC",
  "levelUp",
  "setLevel",
  "changeMap",
  "changeJob",
  "gainMeso",
  "gainItem",
  "giveItem",
  "setHair",
  "setFace",
  "setSkin",
  "disbandGuild",
  "increaseGuildCapacity",
  "genericGuildMessage",
  "getIncreaseGuildCost",
  "musicChange",
  "dropMessage",
  "gmLevel",
  "resetStats",
  "warp",
]);

function classify(source) {
  const methods = new Set();
  for (const match of source.matchAll(/\bcm\.([a-zA-Z_]+)\s*\(/g)) {
    methods.add(match[1]);
  }
  // Non-cm effect calls (on getPlayer()/getClient()/Java.type() objects).
  const body = source.replace(/\/\*[\s\S]*?\*\//g, "");
  const usesJavaType = /\bJava\.type\s*\(/.test(body);
  const nonCmEffects = new Set();
  for (const match of body.matchAll(
    /(?<!cm)\.([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g,
  )) {
    if (DANGEROUS_NONCM.has(match[1])) nonCmEffects.add(match[1]);
  }
  const usesEm = /\bem\./.test(source);
  const disqualifiers = [...methods].filter((m) => DISQUALIFYING.has(m)).sort();
  const stateReads = [...methods].filter((m) => STATE_READS.has(m)).sort();
  const unknown = [...methods]
    .filter(
      (m) =>
        !DISQUALIFYING.has(m) &&
        !STATE_READS.has(m) &&
        !NEUTRAL.has(m) &&
        !DISPLAY.has(m),
    )
    .sort();

  const displayUsed = [...methods].filter((m) => DISPLAY.has(m)).sort();
  const hasName = /\.getName\s*\(/.test(source);
  const hasDepToken = DEP_TOKEN.test(source);

  const nonCmList = [...nonCmEffects].sort();
  let category;
  if (
    usesEm ||
    usesJavaType ||
    disqualifiers.length > 0 ||
    nonCmList.length > 0
  ) {
    category = "ineligible";
  } else if (unknown.length > 0)
    {category = "unknown-method";} // be safe, review
  else if (displayUsed.length === 0)
    {category = "no-dialogue";} // not a talker
  else if (stateReads.length > 0) category = "eligible-statebranch";
  else category = "eligible-clean";

  return {
    category,
    display: displayUsed,
    disqualifiers,
    nonCmEffects: nonCmList,
    usesJavaType,
    stateReads,
    unknown,
    usesEm,
    hasName,
    hasDepToken,
  };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const files = readdirSync(args.src)
    .filter((f) => /^\d+\.js$/.test(f))
    .sort();
  const records = [];
  const summary = {};
  for (const file of files) {
    const id = Number(file.replace(/\.js$/, ""));
    const source = readFileSync(join(args.src, file), "utf8");
    const result = classify(source);
    summary[result.category] = (summary[result.category] ?? 0) + 1;
    records.push({ id, file, ...result });
  }
  records.sort((a, b) => a.id - b.id);
  const report = { total: files.length, summary, records };
  writeFileSync(args.out, JSON.stringify(report, null, 2));
  const order = [
    "eligible-clean",
    "eligible-statebranch",
    "unknown-method",
    "no-dialogue",
    "ineligible",
  ];
  process.stdout.write(`Scanned ${files.length} scripts in ${args.src}\n`);
  for (const key of order) {
    process.stdout.write(`  ${key.padEnd(22)} ${summary[key] ?? 0}\n`);
  }
  process.stdout.write(`Report: ${args.out}\n`);
}

main();
