import {
  enumeration,
  integer,
  list,
  record,
  requireContent,
  text,
} from "./validation.js";

/**
 * A script-text overlay localizes the *display strings* a compiled numeric NPC
 * script produces (cm.sendOk/sendNext/sendNextPrev/sendSimple/sendYesNo/…),
 * WITHOUT replacing the script. The server keeps running the original compiled
 * program — every gameplay effect (shop, quest, job, grant, warp, storage) and
 * every state branch fire exactly as before — and only the rendered text is
 * swapped before it is stored for display (server/src/interaction-npc.js
 * localizeScriptText). This is the non-destructive counterpart to the
 * authored-dialogue overlay, which replaces the whole script and therefore can
 * carry no effect but `warp`.
 *
 * The override is positional-by-source-string and inert: an entry whose `from`
 * never appears at runtime is never read, and a view text with no matching
 * entry passes through unchanged (stays in its original language). Bounds below
 * are re-checked at release admission by admitNpcScriptText
 * (shared/world-content.js); keep the two rules byte-identical.
 */
const NPC_SCRIPT_TEXT_LIMITS = Object.freeze({
  identity: 999999999,
  entries: 64,
  text: 4096,
});

/** Count of `#L<n>#` link rows — the choice markers a sendSimple menu carries. */
const LINK_ROW = /#L\d+#/g;

function linkRowCount(value) {
  return value.match(LINK_ROW)?.length ?? 0;
}

/** Authored script-text keeps a bounded, exact-source-keyed replacement table for one NPC. */
export function validateNpcScriptTextDefinition(value) {
  record(value, ["target", "strings"]);
  record(value.target, ["source", "kind", "id"], [], "target");
  enumeration(value.target.source, ["original"], "target/source");
  enumeration(value.target.kind, ["npc"], "target/kind");
  integer(value.target.id, 1, NPC_SCRIPT_TEXT_LIMITS.identity, "target/id");
  const entries = list(
    value.strings,
    NPC_SCRIPT_TEXT_LIMITS.entries,
    "strings",
  );
  requireContent(
    entries.length > 0,
    "Script-text overlay carries no strings",
    "strings",
  );
  const seen = new Set();
  for (const [index, entry] of entries.entries()) {
    const path = `strings/${index}`;
    record(entry, ["from", "to"], [], path);
    text(entry.from, NPC_SCRIPT_TEXT_LIMITS.text, `${path}/from`);
    text(entry.to, NPC_SCRIPT_TEXT_LIMITS.text, `${path}/to`);
    requireContent(
      !seen.has(entry.from),
      "Duplicate source string in script-text overlay",
      `${path}/from`,
    );
    seen.add(entry.from);
    // A menu's choice indices are parsed from its #L rows; the replacement must
    // keep the same rows, or the client's choices desync from the server's.
    requireContent(
      linkRowCount(entry.from) === linkRowCount(entry.to),
      "Localized text must keep the same #L link rows as the source",
      `${path}/to`,
    );
  }
}
