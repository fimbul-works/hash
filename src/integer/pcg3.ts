import { PHI_FRACTION, XXH32_P2 } from "../constants.js";

/**
 * PCG-inspired hash.
 *
 * @param {number} a - First 32-bit unsigned number.
 * @param {number} b - Second 32-bit unsigned number.
 * @param {number} c - Third 32-bit unsigned number.
 * @returns {number} The computed 32-bit unsigned hash.
 */
export function pcg3(a: number, b: number, c: number): number {
  let hash = c + a * PHI_FRACTION + b * XXH32_P2;

  hash = ((hash >> ((hash >> 28) + 4)) ^ hash) * 0x108ef2d9;
  hash = ((hash >> 22) ^ hash) * 0xfeeb929d;
  hash = (hash >> 16) ^ hash;

  return hash >>> 0;
}
