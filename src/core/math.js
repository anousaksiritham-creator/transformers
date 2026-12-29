// Small allocation-free math helpers shared by every system.
export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => clamp01((v - a) / (b - a));
export const smooth = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
export const smoother = (t) => { t = clamp01(t); return t * t * t * (t * (t * 6 - 15) + 10); };
export const smoothstep = (a, b, v) => smooth((v - a) / (b - a));

/** Frame-rate independent exponential approach. */
export const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));

/** Shortest signed angle from a to b. */
export const angleDelta = (a, b) => {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
};
export const dampAngle = (a, b, lambda, dt) => a + angleDelta(a, b) * (1 - Math.exp(-lambda * dt));
export const approach = (v, target, step) => (v < target ? Math.min(v + step, target) : Math.max(v - step, target));

/** Deterministic PRNG (mulberry32). */
export function rng(seed) {
  let s = seed >>> 0;
  const f = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.range = (a, b) => a + (b - a) * f();
  f.int = (a, b) => Math.floor(a + (b - a + 1) * f());
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.chance = (p) => f() < p;
  return f;
}

/** Critically damped-ish spring used for recoil, landing compression, hit reactions. */
export class Spring {
  constructor(stiffness = 120, damping = 14) { this.k = stiffness; this.c = damping; this.x = 0; this.v = 0; this.target = 0; }
  kick(v) { this.v += v; }
  step(dt) {
    const n = dt > 0.012 ? Math.ceil(dt / 0.008) : 1;
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.v += ((this.target - this.x) * this.k - this.v * this.c) * h;
      this.x += this.v * h;
    }
    return this.x;
  }
  reset() { this.x = this.v = this.target = 0; }
}

export const ease = {
  linear: (t) => t,
  inOut: smooth,
  inOutStrong: smoother,
  out: (t) => 1 - Math.pow(1 - clamp01(t), 3),
  in: (t) => { t = clamp01(t); return t * t * t; },
  // Mechanical latch: quick travel with a small overshoot that settles.
  latch: (t) => {
    t = clamp01(t);
    const s = 1.15;
    const u = t - 1;
    return u * u * ((s + 1) * u + s) + 1;
  },
};
