/**
 * Deterministic seeded pseudo-random utilities.
 * Use these instead of Math.random() in render paths to avoid
 * server/client hydration mismatches in Next.js SSR.
 */

export function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Returns a stable array of deterministic pseudo-random floats [0,1)
 * for the given seed and count. Identical across server and client.
 * Values are rounded to avoid floating-point precision mismatches
 * between Node.js and browser V8 engines.
 */
export function seededFloats(seed: number, count: number): number[] {
  const r = mulberry32(seed);
  return Array.from({ length: count }, () => Math.round(r() * 1000) / 1000);
}

/**
 * Map a float [0,1) into an arbitrary range.
 * Result rounded to 2 decimals for hydration safety.
 */
export function inRange(rnd: number, min: number, max: number): number {
  return Math.round((min + rnd * (max - min)) * 100) / 100;
}

