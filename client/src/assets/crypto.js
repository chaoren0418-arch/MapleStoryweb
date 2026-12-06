import { createCipheriv } from "node:crypto";

// Original PCOM.dll table at 0x50c170b0: first DWORD from each 16-byte group.
// See docs/asset-evidence.md; direct Character.wz probe decodes 00002000.img.
const KEY = Buffer.from(
  "130000000800000006000000b40000001b0000000f0000003300000052000000",
  "hex",
);
// Original GMS string IV; the four-byte seed word repeated across the AES block.
// Other regions reuse the same AES key with a different seed (e.g. TMS b97d63e9),
// so the active seed is scoped per call rather than baked into the module.
const GMS_IV = "4d23c72b";
// AES-256 output-feedback byte stream, grown on demand and cached per IV seed.
const streams = new Map();
let activeIv = GMS_IV;
/** Expand a four-byte seed word into the sixteen-byte AES block. @param {string} ivHex */
function ivBlock(ivHex) {
  const word = Buffer.from(ivHex, "hex");
  return Buffer.concat([word, word, word, word]);
}
/** Original AES-256 output-feedback byte stream for the active IV, shared read-only.
 * @param {number} length @returns {Buffer}
 */
export function keyStream(length) {
  if (
    !Number.isSafeInteger(length) ||
    length < 0 ||
    length > 16 * 1024 * 1024
  ) {
    throw new RangeError("Invalid cipher stream length");
  }
  const stream = streams.get(activeIv) ?? Buffer.alloc(0);
  if (stream.length >= length) return stream;
  const next = Buffer.alloc(Math.ceil(length / 4096) * 4096);
  next.set(stream);
  const cipher = createCipheriv("aes-256-ecb", KEY, null);
  cipher.setAutoPadding(false);
  let block = stream.length ? stream.subarray(-16) : ivBlock(activeIv);
  for (let p = stream.length; p < next.length; p += 16) {
    block = cipher.update(block);
    next.set(block, p);
  }
  cipher.final();
  streams.set(activeIv, next);
  return next;
}
/** Run `fn` with the AES string stream seeded by a non-default four-byte IV word,
 * restoring the previous seed afterwards. `fn` must be synchronous: every WZ read
 * (archive directory names and IMG strings) is synchronous and must complete inside
 * the call. Default callers never touch this and keep the original GMS behavior.
 * @template T @param {string} ivHex eight hex digits @param {() => T} fn @returns {T}
 */
export function withWzIV(ivHex, fn) {
  if (typeof ivHex !== "string" || !/^[0-9a-fA-F]{8}$/.test(ivHex)) {
    throw new RangeError(`Invalid WZ string IV seed: ${ivHex}`);
  }
  const previous = activeIv;
  activeIv = ivHex.toLowerCase();
  try {
    return fn();
  } finally {
    activeIv = previous;
  }
}
