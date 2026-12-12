/**
 * Resolve a de-duplicated map manifest into the inline form every scene consumer
 * expects. A default character actor's animation set (`actions`, `avatar`) and the
 * atlas textures only that actor uses are identical across every map, so extraction
 * stores them once as a shared, content-addressed "character-actions" bundle and leaves
 * each map manifest holding a small `actionsRef` instead of the multi-megabyte blob.
 *
 * `schemaVersion` 3 marks a de-duplicated manifest; version 2 is the legacy inline form
 * and passes through untouched. Resolution reconstructs the exact schema-2 structure, so
 * `validateManifest` and all downstream rendering see identical input either way.
 */
import { validateDescriptor } from "../assets/resource-validation.js";
import { manifest as validateManifest } from "./stream-validation.js";

/**
 * Splice the shared bundle back into a schema-3 manifest; return schema-2 untouched.
 * The one transport-agnostic core: `fetchBundle(descriptor)` returns the parsed JSON of
 * a content-addressed descriptor however the caller reaches it — the browser over the
 * network, or the server from disk — so client and server share this logic with no fork.
 */
export async function resolveManifestWith(fetchBundle, raw) {
  if (raw?.schemaVersion !== 3) return raw;
  if (!Array.isArray(raw.actors)) {
    throw new Error("De-duplicated manifest has no actors");
  }
  const ref = raw.actors.find((actor) => actor?.actionsRef)?.actionsRef;
  if (!ref) {
    throw new Error("De-duplicated manifest lacks a character actionsRef");
  }
  const bundle = await fetchBundle(
    validateDescriptor({ url: ref.url, sha256: ref.sha256, bytes: ref.bytes }),
  );
  if (
    bundle?.kind !== "character-actions" ||
    !bundle.actions ||
    typeof bundle.actions !== "object"
  ) {
    throw new Error("Invalid character-actions bundle");
  }
  const actors = raw.actors.map((actor) => {
    if (!actor.actionsRef) return actor;
    const rest = { ...actor };
    delete rest.actionsRef;
    return { ...rest, actions: bundle.actions, avatar: bundle.avatar };
  });
  return {
    ...raw,
    schemaVersion: 2,
    textures: { ...raw.textures, ...bundle.textures },
    atlases: { ...raw.atlases, ...bundle.atlases },
    actors,
  };
}

/** Browser entry: reach the shared bundle through the content-addressed network layer. */
export async function resolveManifest(
  network,
  raw,
  signal,
  background = false,
) {
  return resolveManifestWith(
    (descriptor) => network.json(descriptor, signal, background),
    raw,
  );
}

/** Fetch, resolve and validate a map manifest; the single entry point scenes use. */
export async function loadManifest(
  network,
  descriptor,
  signal,
  background = false,
) {
  const raw = await network.json(descriptor, signal, background);
  return validateManifest(
    await resolveManifest(network, raw, signal, background),
  );
}
