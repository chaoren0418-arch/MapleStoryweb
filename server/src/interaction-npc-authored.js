import {
  closeConversation,
  interactionReceipt,
  publishInteraction,
  requireInteraction,
  storeDialogue,
  INTERACTION_LIMITS,
} from "./interaction-common.js";
import { operationFor } from "./action-rules.js";

// Versioned authored-dialogue policy, not recovered native-server constants.
const AUTHORED_DIALOGUE_LIMITS = Object.freeze({
  nodes: 64,
  options: 24,
  text: 512,
  label: 64,
});

// Warp effect bounds, kept byte-identical to the authoring validator
// (content/src/dialogue-definition.js). mapId is a catalog map id; portal is
// the numeric portal id or authored name the destination resolves.
const WARP_EFFECT = Object.freeze({
  mapId: 999999999,
  portalId: 2147483647,
  portalName: 128,
});

// Dependency-free renderer colour/weight codes; link rows and every
// dependency-bearing token stay out of the untrusted overlay.
const FORMATTING_MARKUP = /#[bgrdken]/g;

/**
 * Authored prose is displayed verbatim save for the renderer's formatting
 * codes; link and dependency-bearing markup is never admitted.
 */
function admittedProse(value, limit) {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= limit &&
    !value.replace(FORMATTING_MARKUP, "").includes("#")
  );
}

/** A warp portal selector is a non-negative id or a short authored name. */
function admittedWarpPortal(portal) {
  if (typeof portal === "number") {
    return (
      Number.isSafeInteger(portal) &&
      portal >= 0 &&
      portal <= WARP_EFFECT.portalId
    );
  }
  return (
    typeof portal === "string" &&
    portal.length > 0 &&
    portal.length <= WARP_EFFECT.portalName
  );
}

/**
 * Admit one optional option effect. Only `warp` exists: a closed
 * { kind, mapId, portal? } record whose option must be terminal (next: null),
 * because choosing it hands the player to the field-transition authority and
 * the conversation ends. This rule is byte-identical to validateOptionEffect in
 * the authoring validator; `mapExists`, when supplied, is the live-catalog
 * re-check demanded of the untrusted overlay, so an illegal mapId is refused at
 * admission (the transition authority re-checks it again before travelling).
 */
function admittedWarpEffect(effect, next, mapExists) {
  requireInteraction(
    effect !== null && typeof effect === "object" && !Array.isArray(effect),
    "CONTENT_MISMATCH",
  );
  requireInteraction(
    Object.keys(effect).every((key) =>
      ["kind", "mapId", "portal"].includes(key),
    ) &&
      effect.kind === "warp" &&
      Number.isSafeInteger(effect.mapId) &&
      effect.mapId >= 0 &&
      effect.mapId <= WARP_EFFECT.mapId,
    "CONTENT_MISMATCH",
  );
  // A warp is a single terminal transition; it never also advances the graph.
  requireInteraction(next === null, "CONTENT_MISMATCH");
  const hasPortal = Object.hasOwn(effect, "portal");
  if (hasPortal) {
    requireInteraction(admittedWarpPortal(effect.portal), "CONTENT_MISMATCH");
  }
  if (mapExists) {
    requireInteraction(mapExists(effect.mapId), "CONTENT_MISMATCH");
  }
  return hasPortal
    ? { kind: "warp", mapId: effect.mapId, portal: effect.portal }
    : { kind: "warp", mapId: effect.mapId };
}

/** One admitted choice row: bounded label, resolvable target, optional effect. */
function admittedOption(option, count, mapExists) {
  requireInteraction(
    option && typeof option === "object" && !Array.isArray(option),
    "CONTENT_MISMATCH",
  );
  requireInteraction(
    admittedProse(option.label, AUTHORED_DIALOGUE_LIMITS.label),
    "CONTENT_MISMATCH",
  );
  const next = option.next;
  requireInteraction(
    next === null || (Number.isSafeInteger(next) && next >= 0 && next < count),
    "CONTENT_MISMATCH",
  );
  if (!Object.hasOwn(option, "effect")) return { label: option.label, next };
  return {
    label: option.label,
    next,
    effect: admittedWarpEffect(option.effect, next, mapExists),
  };
}

/** Node ids are dense and unique in 0..count-1, so a choice is a plain index. */
function requireDenseNodeId(node, count, seen) {
  requireInteraction(
    node &&
      Number.isSafeInteger(node.id) &&
      node.id >= 0 &&
      node.id < count &&
      !seen[node.id],
    "CONTENT_MISMATCH",
  );
}

/** One admitted node: bounded prose and a bounded option set with dense choice ids. */
function admittedNode(node, count, mapExists) {
  requireInteraction(
    admittedProse(node.text, AUTHORED_DIALOGUE_LIMITS.text),
    "CONTENT_MISMATCH",
  );
  const sourceOptions = node.options;
  requireInteraction(
    Array.isArray(sourceOptions) &&
      sourceOptions.length <= AUTHORED_DIALOGUE_LIMITS.options,
    "CONTENT_MISMATCH",
  );
  // Choice ids are dense node indices, so the wire never carries an authored id.
  const options = sourceOptions.map((option) =>
    admittedOption(option, count, mapExists),
  );
  return {
    id: node.id,
    text: node.text,
    options,
    choices: options.map((_, index) => index),
  };
}

/**
 * Untrusted release overlay: one bounded plain-text graph, admitted whole or
 * refused whole. `mapExists` re-validates every warp target against the live
 * catalog (legal map id); omit it only where no effect can appear.
 */
export function admitAuthoredDialogue(section, mapExists) {
  if (section === null || section === undefined) return null;
  requireInteraction(
    typeof section === "object" && !Array.isArray(section),
    "CONTENT_MISMATCH",
  );
  const source = section.nodes;
  requireInteraction(
    Array.isArray(source) &&
      source.length > 0 &&
      source.length <= AUTHORED_DIALOGUE_LIMITS.nodes,
    "CONTENT_MISMATCH",
  );
  const start = section.start;
  requireInteraction(
    Number.isSafeInteger(start) && start >= 0 && start < source.length,
    "CONTENT_MISMATCH",
  );
  const nodes = new Array(source.length);
  for (const node of source) {
    requireDenseNodeId(node, source.length, nodes);
    nodes[node.id] = admittedNode(node, source.length, mapExists);
  }
  return { start, nodes };
}

/** Authored nodes publish the original dialogue shape: one plain page plus #L choice rows. */
export function publishAuthoredNode(actor, world, lease, nodeId) {
  const node = lease.authored.nodes[nodeId];
  lease.authoredNode = nodeId;
  const rows = [node.text];
  for (let index = 0; index < node.options.length; index++) {
    rows.push(`#L${index}# ${node.options[index].label}#l`);
  }
  const contentId = storeDialogue(world, actor, lease, rows.join("\r\n"));
  publishInteraction(world, actor, {
    kind: "dialogue",
    conversationId: lease.id,
    step: lease.step,
    npcId: lease.npcId,
    npcTemplateId: lease.npcTemplateId,
    native: {
      kind: node.options.length ? "choice" : "say",
      speaker: 0,
      prev: false,
      next: false,
      defaultValue: null,
    },
    contentId,
    choices: node.choices,
    input: node.options.length ? "choice" : "next",
    minimum: null,
    maximum: null,
  });
}

/** Revisiting a node is allowed; the graph, not a counter, bounds an authored conversation. */
export function startAuthoredDialogue(actor, world, lease, route) {
  const program = route.dialogue;
  requireInteraction(program, "CONTENT_MISMATCH");
  lease.authored = program;
  lease.menu = null;
  lease.view = null;
  lease.step++;
  publishAuthoredNode(actor, world, lease, program.start);
  return lease.step;
}

/**
 * An admitted warp option lowers to the identical destination the numeric
 * `cm.warp` path produces and commits it through the same authority
 * (server/src/world.js transition → field-transition.js). The map id is
 * re-validated against the live catalog here too, so the overlay is never
 * trusted blindly; the authority then prepares the field and resolves the
 * portal, rejecting an unreachable target.
 */
async function applyAuthoredWarp(actor, message, world, { lease, effect }) {
  const maps = world.content.catalog.maps ?? {};
  requireInteraction(
    Object.hasOwn(maps, String(effect.mapId).padStart(9, "0")),
    "CONTENT_MISMATCH",
  );
  const destination = Object.hasOwn(effect, "portal")
    ? { kind: "warp", mapId: effect.mapId, portal: effect.portal }
    : { kind: "warp", mapId: effect.mapId, randomSpawn: true };
  const revision = lease.step + 1;
  const operation = {
    ...operationFor(message),
    domainRevision: lease.step,
    // No profile mutation; only the conversation revision advances, matching the
    // numeric answer-with-warp path (interaction-npc.js replayTurnPlan).
    mutate: () => ({ domainRevision: revision }),
  };
  return world.transition(actor, destination, operation);
}

export async function answerAuthoredDialogue(actor, message, world, lease) {
  const answer = message.action.answer;
  if (answer.kind === "cancel") {
    closeConversation(actor, world);
    return interactionReceipt(lease.step + 1);
  }
  const node = lease.authored.nodes[lease.authoredNode];
  if (!node.options.length) {
    requireInteraction(answer.kind === "next", "NOT_ALLOWED");
    closeConversation(actor, world);
    return interactionReceipt(lease.step + 1);
  }
  requireInteraction(answer.kind === "choice", "INVALID_MESSAGE");
  requireInteraction(
    Number.isSafeInteger(answer.choiceId) &&
      answer.choiceId >= 0 &&
      answer.choiceId < node.options.length,
    "NOT_ALLOWED",
  );
  const option = node.options[answer.choiceId];
  if (option.effect) {
    return applyAuthoredWarp(actor, message, world, {
      lease,
      effect: option.effect,
    });
  }
  const next = option.next;
  if (next === null) {
    closeConversation(actor, world);
    return interactionReceipt(lease.step + 1);
  }
  lease.step++;
  lease.expiresAt = Date.now() + INTERACTION_LIMITS.leaseMs;
  publishAuthoredNode(actor, world, lease, next);
  return interactionReceipt(lease.step);
}
