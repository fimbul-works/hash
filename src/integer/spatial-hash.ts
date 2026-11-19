import { SQR3_NOISE1, SQR3_NOISE2, SQR3_NOISE3 } from "../constants.js";

/**
 * Spatial hash inspired by Squirrel3.
 *
 * @param {number} a - First 32-bit unsigned number.
 * @param {number} b - Second 32-bit unsigned number.
 * @param {number} c - Third 32-bit unsigned number.
 * @returns {number} The computed 32-bit unsigned hash.
 */
export function spatialHash(a: number, b: number, c: number): number {
  let hash = (a * SQR3_NOISE2) ^ (b * SQR3_NOISE1) ^ (c * SQR3_NOISE3);
  hash *= hash;
  return (hash ^ (hash >>> 8)) >>> 0;
}
