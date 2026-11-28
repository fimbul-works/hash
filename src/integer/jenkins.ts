/**
 * Jenkins inspired hash.
 *
 * @param {number} a - First 32-bit unsigned number.
 * @param {number} b - Second 32-bit unsigned number.
 * @param {number} c - Third 32-bit unsigned number.
 * @returns {number} The computed 32-bit unsigned hash.
 */
export function jenkins(a: number, b: number, c: number): number {
  let hash = c;

  hash += a & 0xffffffff;
  hash += hash << 10;
  hash ^= hash >>> 6;

  hash += b & 0xffffffff;
  hash += hash << 10;
  hash ^= hash >>> 6;

  hash += hash << 3;
  hash ^= hash >>> 11;
  hash += hash << 15;

  return hash >>> 0;
}
