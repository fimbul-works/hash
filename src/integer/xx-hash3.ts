import { XXH32_P1, XXH32_P2, XXH32_P3, XXH32_P4, XXH32_P5 } from "../constants.js";

/**
 * xxHash inspired implementation.
 *
 * @param {number} a - First 32-bit unsigned number.
 * @param {number} b - Second 32-bit unsigned number.
 * @param {number} c - Third 32-bit unsigned number.
 * @returns {number} The computed 32-bit unsigned hash.
 */
export function xxHash3(a: number, b: number, c: number): number {


  let hash = c + XXH32_P5;

  hash += a * XXH32_P1;
  hash = (hash << 17) | (hash >>> 15);
  hash *= XXH32_P4;

  hash += b * XXH32_P3;
  hash = (hash << 17) | (hash >>> 15);
  hash *= XXH32_P4;

  hash ^= hash >>> 15;
  hash *= XXH32_P2;
  hash ^= hash >>> 13;
  hash *= XXH32_P3;
  hash ^= hash >>> 16;

  return hash >>> 0;
}
