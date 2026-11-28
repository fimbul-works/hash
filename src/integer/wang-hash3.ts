/**
 * Wang hash inspired implementation.
 *
 * @param {number} a - First 32-bit unsigned number.
 * @param {number} b - Second 32-bit unsigned number.
 * @param {number} c - Third 32-bit unsigned number.
 * @returns {number} The computed 32-bit unsigned hash.
 */
export function wangHash3(a: number, b: number, c: number): number {
  let hash = c;

  hash = (hash + a) >>> 0;
  hash = hash + (hash << 10);
  hash = (hash ^ (hash >>> 6)) >>> 0;

  hash = (hash + b) >>> 0;
  hash = hash + (hash << 10);
  hash = (hash ^ (hash >>> 6)) >>> 0;

  hash = hash + (hash << 3);
  hash = (hash ^ (hash >>> 11)) >>> 0;
  hash = hash + (hash << 15);

  return hash >>> 0;
}
