/**
 * FNV-1a inspired hash.
 *
 * @param {number} a - First 32-bit unsigned number.
 * @param {number} b - Second 32-bit unsigned number.
 * @param {number} c - Third 32-bit unsigned number.
 * @returns {number} The computed 32-bit unsigned hash.
 */
export function fnv1a(a: number, b: number, c: number): number {
  const FNV_PRIME = 16777619;
  const FNV1A_OFFSET_BASIS = 2166136261;

  let hash = c ^ FNV1A_OFFSET_BASIS;
  hash ^= a & 0xffffffff;
  hash *= FNV_PRIME;
  
  hash ^= b & 0xffffffff;
  hash *= FNV_PRIME;
  return hash >>> 0;
}