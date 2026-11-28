import { MH3_FINAL1, MH3_FINAL2, PHI_FRACTION } from "../constants.js";

/**
 * Hashing function opimized for coordinate scrambling.
 *
 * @param {number} a - First 32-bit unsigned number.
 * @param {number} b - Second 32-bit unsigned number.
 * @param {number} c - Third 32-bit unsigned number.
 * @returns {number} The computed 32-bit unsigned hash.
 */
export function tileHash(a: number, b: number, c: number): number {
  let hash = c;

  // Mix x coordinate
  hash ^= a + PHI_FRACTION + (hash << 6) + (hash >>> 2);

  // Mix y coordinate
  hash ^= b + PHI_FRACTION + (hash << 6) + (hash >>> 2);

  // Final avalanche
  hash ^= hash >>> 16;
  hash *= MH3_FINAL1;
  hash ^= hash >>> 13;
  hash *= MH3_FINAL2;
  hash ^= hash >>> 16;

  return hash >>> 0;
}
