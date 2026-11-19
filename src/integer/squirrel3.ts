import { SQR3_NOISE1, SQR3_NOISE2, SQR3_NOISE3 } from "../constants.js";

/**
 * Squirrel3 — by Squirrel Eiserloh (GDC 2017).
 * Fast, high-quality integer hash designed for procedural generation.
 * Maps any (position, seed) pair to a well-distributed 32-bit value.
 *
 * @param {number} n - 32-bit integer to hash.
 * @param {number} [seed=0] - Optional seed.
 * @returns {number} The computed 32-bit unsigned hash.
 */
export const squirrel3 = (n: number, seed: number = 0): number => {
  let m = n;
  m = Math.imul(m, SQR3_NOISE1);
  m += seed;
  m ^= m >>> 8;
  m += SQR3_NOISE2;
  m ^= m << 8;
  m = Math.imul(m, SQR3_NOISE3);
  m ^= m >>> 8;
  return m >>> 0;
};
