import {
  enumeration,
  integer,
  list,
  record,
  requireContent,
  text,
} from "./validation.js";

/** One conversation is a closed text graph; every reference is an explicit node id. */
const DIALOGUE_LIMITS = Object.freeze({
  nodes: 64,
  options: 24,
  text: 512,
  label: 64,
  identity: 999999999,
});

/**
 * Optional gameplay effect an option may carry. The only effect this schema
 * admits is `warp`: a single authoritative field transition to a catalog map,
 * lowered to the same destination the numeric `cm.warp` path produces
 * (client/src/npc/npc-script-authority.js warpEffect). An option carrying an
 * effect is terminal (next: null); choosing it hands the player to the server's
 * warp authority (server/src/world.js transition), never a trusted jump. Bounds:
 * mapId is a catalog map id (0..999999999, re-checked against the live catalog at
 * admission); portal is the numeric portal id or authored name the destination
 * resolves, mirroring authoredPortal — absent means a random spawn portal.
 */
const WARP_EFFECT = Object.freeze({
  mapId: DIALOGUE_LIMITS.identity,
  portalId: 2147483647,
  portalName: 128,
});

/**
 * The only markup an authored conversation may carry: the renderer's
 * dependency-free text colour/weight codes (#b #g #r #d #k #e #n). Link rows
 * (#L…#/#l) are composed by the runtime from the option set, and every
 * dependency-bearing token (#t item, #m map, #p npc, #f image, …) is withheld
 * because the overlay performs no catalog dependency closure.
 */
const FORMATTING_MARKUP = /#[bgrdken]/g;

/** Authored NPC conversations keep dense node ids and resolvable option targets. */
export function validateDialogueDefinition(value) {
  record(value, ["target", "start", "nodes"]);
  record(value.target, ["source", "kind", "id"], [], "target");
  enumeration(value.target.source, ["original"], "target/source");
  enumeration(value.target.kind, ["npc"], "target/kind");
  integer(value.target.id, 1, DIALOGUE_LIMITS.identity, "target/id");
  const nodes = list(value.nodes, DIALOGUE_LIMITS.nodes, "nodes");
  requireContent(nodes.length > 0, "Dialogue has no nodes", "nodes");
  for (const [index, node] of nodes.entries()) {
    validateNode(node, index, nodes.length);
  }
  integer(value.start, 0, nodes.length - 1, "start");
}

function validateNode(node, index, count) {
  const path = `nodes/${index}`;
  record(node, ["id", "text", "options"], [], path);
  integer(node.id, 0, count - 1, `${path}/id`);
  requireContent(
    node.id === index,
    "Dialogue node ids must be dense and ordered",
    `${path}/id`,
  );
  renderableText(node.text, DIALOGUE_LIMITS.text, `${path}/text`);
  const options = list(
    node.options,
    DIALOGUE_LIMITS.options,
    `${path}/options`,
  );
  for (const [optionIndex, option] of options.entries()) {
    const optionPath = `${path}/options/${optionIndex}`;
    record(option, ["label", "next"], ["effect"], optionPath);
    renderableText(option.label, DIALOGUE_LIMITS.label, `${optionPath}/label`);
    if (option.next !== null) {
      integer(option.next, 0, count - 1, `${optionPath}/next`);
    }
    if (Object.hasOwn(option, "effect")) {
      validateOptionEffect(option.effect, option.next, `${optionPath}/effect`);
    }
  }
}

/** Keep this rule byte-identical to admittedWarpEffect in the runtime admitter. */
function validateOptionEffect(effect, next, path) {
  record(effect, ["kind", "mapId"], ["portal"], path);
  enumeration(effect.kind, ["warp"], `${path}/kind`);
  integer(effect.mapId, 0, WARP_EFFECT.mapId, `${path}/mapId`);
  if (Object.hasOwn(effect, "portal")) {
    validateWarpPortal(effect.portal, `${path}/portal`);
  }
  requireContent(
    next === null,
    "An option carrying an effect must be terminal (next: null)",
    path,
  );
}

function validateWarpPortal(portal, path) {
  if (typeof portal === "number") {
    integer(portal, 0, WARP_EFFECT.portalId, path);
    return;
  }
  text(portal, WARP_EFFECT.portalName, path);
}

function renderableText(value, maximum, path) {
  text(value, maximum, path);
  requireContent(
    !value.replace(FORMATTING_MARKUP, "").includes("#"),
    "Dialogue markup is limited to #b/#g/#r/#d/#k/#e/#n formatting",
    path,
  );
}
