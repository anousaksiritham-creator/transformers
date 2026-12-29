import { clamp } from './core/math.js';

/**
 * Lightweight static collision world: yaw-rotated boxes, optionally with a sloped top (ramps,
 * bridge decks), hashed into a uniform grid. Everything is allocation free at run time.
 *
 * Collider: { x, z, hx, hz, c, s, y0 (bottom), ya / yb (top height at local -Z / +Z), tag }
 */
const CELL = 25;
const HALF = 900;
const N = Math.ceil((HALF * 2) / CELL);

export class PhysicsSystem {
  constructor() {
    this.boxes = [];
    this.grid = Array.from({ length: N * N }, () => []);
    this.stamp = 0;
    this.seen = new Uint32Array(0);
    this.hit = { d: 0, nx: 0, ny: 0, nz: 0, box: null };
    this.water = [];
  }

  clear() { this.boxes.length = 0; for (const g of this.grid) g.length = 0; this.water.length = 0; }

  add(o) {
    const yaw = o.yaw || 0;
    const b = {
      x: o.x, z: o.z, hx: o.hx, hz: o.hz, c: Math.cos(yaw), s: Math.sin(yaw),
      y0: o.y0 !== undefined ? o.y0 : -1, ya: o.ya !== undefined ? o.ya : o.y1, yb: o.yb !== undefined ? o.yb : o.y1,
      tag: o.tag || '', off: false, id: this.boxes.length, floor: o.floor || false,
    };
    b.top = Math.max(b.ya, b.yb);
    this.boxes.push(b);
    const ex = Math.abs(b.c) * b.hx + Math.abs(b.s) * b.hz, ez = Math.abs(b.s) * b.hx + Math.abs(b.c) * b.hz;
    b.ex = ex; b.ez = ez;
    const x0 = this._c(b.x - ex), x1 = this._c(b.x + ex), z0 = this._c(b.z - ez), z1 = this._c(b.z + ez);
    for (let i = z0; i <= z1; i++) for (let j = x0; j <= x1; j++) this.grid[i * N + j].push(b);
    return b;
  }

  _c(v) { return clamp(Math.floor((v + HALF) / CELL), 0, N - 1); }
  cell(x, z) { return this.grid[this._c(z) * N + this._c(x)]; }

  /** Top height of box b under local point, or -Infinity when outside its footprint. */
  _top(b, x, z) {
    const dx = x - b.x, dz = z - b.z;
    const lx = dx * b.c - dz * b.s, lz = dx * b.s + dz * b.c;
    if (lx < -b.hx || lx > b.hx || lz < -b.hz || lz > b.hz) return -Infinity;
    return b.ya + (b.yb - b.ya) * ((lz + b.hz) / (2 * b.hz));
  }

  isWater(x, z) {
    for (const w of this.water) if (x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1) return true;
    return false;
  }

  /** Highest walkable surface not above yRef + step. */
  ground(x, z, yRef, step = 0.9) {
    let h = this.isWater(x, z) ? -14 : 0;
    if (yRef + step < 0 && h === 0) h = 0;
    const g = this.cell(x, z), lim = yRef + step;
    for (let i = 0; i < g.length; i++) {
      const b = g[i];
      if (b.off || b.top <= h) continue;
      const t = this._top(b, x, z);
      if (t > h && t <= lim) h = t;
    }
    return h;
  }

  /** Lowest underside above y (for clearance checks). */
  ceiling(x, z, y) {
    let c = Infinity;
    const g = this.cell(x, z);
    for (let i = 0; i < g.length; i++) {
      const b = g[i];
      if (b.off || b.y0 <= y || b.y0 >= c) continue;
      if (this._top(b, x, z) > -Infinity) c = b.y0;
    }
    return c;
  }

  /**
   * Push a vertical cylinder out of every solid. p has x,z and is modified.
   * Returns the accumulated push length; the last normal is in this.nx / this.nz.
   */
  resolve(p, r, yLo, yHi, step = 0.9) {
    let total = 0;
    this.nx = 0; this.nz = 0; this.pushBox = null;
    for (let it = 0; it < 3; it++) {
      let moved = false;
      const x0 = this._c(p.x - r), x1 = this._c(p.x + r), z0 = this._c(p.z - r), z1 = this._c(p.z + r);
      for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
        const g = this.grid[cz * N + cx];
        for (let i = 0; i < g.length; i++) {
          const b = g[i];
          if (b.off || b.floor || b.top <= yLo + step || b.y0 >= yHi) continue;
          const dx = p.x - b.x, dz = p.z - b.z;
          if (dx > b.ex + r || dx < -b.ex - r || dz > b.ez + r || dz < -b.ez - r) continue;
          const lx = dx * b.c - dz * b.s, lz = dx * b.s + dz * b.c;
          const qx = clamp(lx, -b.hx, b.hx), qz = clamp(lz, -b.hz, b.hz);
          if (b.ya !== b.yb) { // ramps only block where their surface is above step height
            const t = b.ya + (b.yb - b.ya) * ((qz + b.hz) / (2 * b.hz));
            if (t <= yLo + step) continue; // measured under the circle centre, so slopes stay drivable
          }
          let ex = lx - qx, ez = lz - qz;
          let d = Math.hypot(ex, ez);
          let push;
          if (d > 1e-5) { if (d >= r) continue; push = r - d; ex /= d; ez /= d; }
          else { // centre is inside: leave through the nearest side
            const px = b.hx - Math.abs(lx), pz = b.hz - Math.abs(lz);
            if (px < pz) { ex = lx >= 0 ? 1 : -1; ez = 0; push = px + r; } else { ex = 0; ez = lz >= 0 ? 1 : -1; push = pz + r; }
          }
          const nx = ex * b.c + ez * b.s, nz = -ex * b.s + ez * b.c;
          p.x += nx * push; p.z += nz * push;
          this.nx = nx; this.nz = nz; this.pushBox = b;
          total += push; moved = true;
        }
      }
      if (!moved) break;
    }
    return total;
  }

  /** Is a cylinder free of solids (used for transformation clearance and AI). */
  blocked(x, z, r, yLo, yHi, step = 0.9) {
    const x0 = this._c(x - r), x1 = this._c(x + r), z0 = this._c(z - r), z1 = this._c(z + r);
    for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
      const g = this.grid[cz * N + cx];
      for (let i = 0; i < g.length; i++) {
        const b = g[i];
        if (b.off || b.floor || b.top <= yLo + step || b.y0 >= yHi) continue;
        const dx = x - b.x, dz = z - b.z;
        const lx = dx * b.c - dz * b.s, lz = dx * b.s + dz * b.c;
        const ex = lx - clamp(lx, -b.hx, b.hx), ez = lz - clamp(lz, -b.hz, b.hz);
        if (b.ya !== b.yb && b.ya + (b.yb - b.ya) * ((clamp(lz, -b.hz, b.hz) + b.hz) / (2 * b.hz)) <= yLo + step) continue;
        if (ex * ex + ez * ez < r * r) return b;
      }
    }
    return null;
  }

  /** Ray against boxes and the ground plane. Returns this.hit or null. */
  raycast(ox, oy, oz, dx, dy, dz, max, pad = 0) {
    const H = this.hit;
    let best = max, box = null, nx = 0, ny = 0, nz = 0;
    if (dy < -1e-6) {
      const t = (pad - oy) / dy;
      if (t > 0 && t < best && !this.isWater(ox + dx * t, oz + dz * t)) { best = t; ny = 1; box = GROUND; }
    }
    // DDA over grid cells
    let cx = this._c(ox), cz = this._c(oz);
    const sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1;
    const tdx = Math.abs(dx) > 1e-9 ? CELL / Math.abs(dx) : Infinity, tdz = Math.abs(dz) > 1e-9 ? CELL / Math.abs(dz) : Infinity;
    let tmx = Math.abs(dx) > 1e-9 ? ((cx + (dx > 0 ? 1 : 0)) * CELL - HALF - ox) / dx : Infinity;
    let tmz = Math.abs(dz) > 1e-9 ? ((cz + (dz > 0 ? 1 : 0)) * CELL - HALF - oz) / dz : Infinity;
    if (this.seen.length < this.boxes.length) this.seen = new Uint32Array(this.boxes.length + 256);
    const stamp = ++this.stamp;
    for (let guard = 0; guard < 200; guard++) {
      const g = this.grid[cz * N + cx];
      for (let i = 0; i < g.length; i++) {
        const b = g[i];
        if (b.off || this.seen[b.id] === stamp) continue;
        this.seen[b.id] = stamp;
        const rx = ox - b.x, rz = oz - b.z;
        const lx = rx * b.c - rz * b.s, lz = rx * b.s + rz * b.c;
        const vx = dx * b.c - dz * b.s, vz = dx * b.s + dz * b.c;
        let t0 = 0, t1 = best, ax = 0, as = 0;
        const hx = b.hx + pad, hz = b.hz + pad;
        if (Math.abs(vx) < 1e-9) { if (lx < -hx || lx > hx) continue; } else {
          let a = (-hx - lx) / vx, c = (hx - lx) / vx, s = -1; if (a > c) { const q = a; a = c; c = q; s = 1; }
          if (a > t0) { t0 = a; ax = 1; as = s; } if (c < t1) t1 = c; if (t0 > t1) continue;
        }
        if (Math.abs(vz) < 1e-9) { if (lz < -hz || lz > hz) continue; } else {
          let a = (-hz - lz) / vz, c = (hz - lz) / vz, s = -1; if (a > c) { const q = a; a = c; c = q; s = 1; }
          if (a > t0) { t0 = a; ax = 2; as = s; } if (c < t1) t1 = c; if (t0 > t1) continue;
        }
        // bottom plane y >= y0 - pad
        const b0 = b.y0 - pad;
        if (dy > 1e-9) { const a = (b0 - oy) / dy; if (a > t0) { t0 = a; ax = 3; } } else if (dy < -1e-9) { const c = (b0 - oy) / dy; if (c < t1) t1 = c; } else if (oy < b0) continue;
        if (t0 > t1) continue;
        // top plane (tilted along local z): y <= k0 + k1 * lz
        const k1 = (b.yb - b.ya) / (2 * b.hz), k0 = (b.ya + b.yb) / 2 + pad;
        const f0 = oy - k0 - k1 * lz, fd = dy - k1 * vz; // inside when f <= 0
        if (Math.abs(fd) < 1e-9) { if (f0 > 0) continue; } else {
          const t = -f0 / fd;
          if (fd < 0) { if (t > t0) { t0 = t; ax = 4; } } else if (t < t1) t1 = t;
        }
        if (t0 > t1 || t0 >= best || t0 <= 0) { if (!(t0 === 0 && ax === 0)) continue; if (t0 >= t1) continue; }
        best = t0; box = b;
        if (ax === 1) { nx = as * b.c; nz = -as * b.s; ny = 0; } else if (ax === 2) { nx = as * b.s; nz = as * b.c; ny = 0; } else if (ax === 3) { nx = 0; ny = -1; nz = 0; } else { nx = 0; ny = 1; nz = 0; }
      }
      const tn = Math.min(tmx, tmz);
      if (tn >= best) break;
      if (tmx < tmz) { cx += sx; tmx += tdx; } else { cz += sz; tmz += tdz; }
      if (cx < 0 || cz < 0 || cx >= N || cz >= N) break;
    }
    if (!box) return null;
    H.d = best; H.nx = nx; H.ny = ny; H.nz = nz; H.box = box;
    return H;
  }

  /** True when nothing solid sits between two points. */
  clear3(ax, ay, az, bx, by, bz) {
    const dx = bx - ax, dy = by - ay, dz = bz - az, L = Math.hypot(dx, dy, dz) || 1;
    const h = this.raycast(ax, ay, az, dx / L, dy / L, dz / L, L);
    return !h || h.d >= L - 0.5;
  }
}
const GROUND = { tag: 'ground' };
