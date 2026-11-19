import { MASK_64 } from "../constants.js";

/**
 * wangHash64 — A 64-bit integer mixer that provides high avalanche.
 * This is based on Thomas Wang's 64-bit mix function.
 *
 * This function uses BigInt internally for 64-bit precision, which has
 * higher overhead than 32-bit integer arithmetic.
 *
 * @param {bigint} n - The 64-bit integer to hash.
 * @returns {bigint} The mixed 64-bit integer.
 */
export const wangHash64 = (n: bigint): bigint => {
  n = (~n + (n << 21n)) & MASK_64;
  n = n ^ (n >> 24n);
  n = (n + (n << 3n) + (n << 8n)) & MASK_64;
  n = n ^ (n >> 14n);
  n = (n + (n << 2n) + (n << 4n)) & MASK_64;
  n = n ^ (n >> 28n);
  n = (n + (n << 31n)) & MASK_64;
  return n;
};
