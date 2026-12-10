/**
 * Deterministic seeded PRNG (Mulberry32) + Box-Muller Gaussian generator.
 * Allows fully reproducible market, business, and marketing simulations offline.
 */
export class SeededRNG {
  private state: number;

  constructor(seed: number | string) {
    this.state = typeof seed === 'number' ? seed >>> 0 : hashStringToSeed(seed);
    if (this.state === 0) this.state = 0x9e3779b9;
  }

  /** Returns uniform float in [0, 1) */
  next(): number {
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /** Returns float in [min, max) */
  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  /** Standard normal N(0, 1) via Box-Muller transform */
  normal(mean = 0, stdDev = 1): number {
    const u1 = Math.max(1e-10, this.next());
    const u2 = this.next();
    const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
    return mean + z0 * stdDev;
  }

  getState(): number {
    return this.state;
  }

  static fromState(state: number): SeededRNG {
    const rng = new SeededRNG(1);
    rng.state = state >>> 0;
    return rng;
  }
}

export function hashStringToSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0 || 1337;
}
