import { MH3_C1, MH3_C2, MH3_FINAL1, MH3_FINAL2, MH3_FINAL3 } from "../constants.js";

/**
 * Murmur3-inspired hash.
 *
 * @param {number} a - First 32-bit unsigned number.
 * @param {number} b - Second 32-bit unsigned number.
 * @param {number} c - Third 32-bit unsigned number.
 * @returns {number} The computed 32-bit unsigned hash.
 */
export function murmur3(a: number, b: number, c: number): number {
  let h1 = c;
  let k1 = a & 0xffffffff;

  k1 = Math.imul(k1, MH3_C1);
  k1 = (k1 << 15) | (k1 >>> 17);
  k1 = Math.imul(k1, MH3_C2);
  h1 ^= k1;
  h1 = (h1 << 13) | (h1 >>> 19);
  h1 = Math.imul(h1, 5) + MH3_FINAL3;

  k1 = b & 0xffffffff;
  k1 = Math.imul(k1, MH3_C1);
  k1 = (k1 << 15) | (k1 >>> 17);
  k1 = Math.imul(k1, MH3_C2);
  h1 ^= k1;

  h1 ^= (a + b) >>> 0;
  h1 ^= h1 >>> 16;
  h1 = Math.imul(h1, MH3_FINAL1);
  h1 ^= h1 >>> 13;
  h1 = Math.imul(h1, MH3_FINAL2);
  h1 ^= h1 >>> 16;

  return h1 >>> 0;
}
