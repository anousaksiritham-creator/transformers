import * as THREE from 'three';
import { clamp, rng } from './core/math.js';
import { groundMaterial, facadeMaterial, waterMaterial, signMaterial } from './CityMaterials.js';
import { buildPropGeometry, propMaterial, propPalette, PROP_TYPES, PROP_SLOT } from './CityProps.js';

export const PITCH = 125, ROAD = 12, WORLD = 750;
export const blockC = (i) => -687.5 + PITCH * i;
export const ARENA = { x: 0, z: 562.5, r: 146 };
export const DISTRICTS = { downtown: 'DOWNTOWN', industrial: 'KILN INDUSTRIAL', highway: 'SKYLINE HIGHWAY', harbor: 'EAST HARBOR', energy: 'ENERGY CORE' };
const HALF = PITCH / 2 - ROAD; // 50.5 m

export function districtAt(x, z) { return z < -375 ? 'highway' : z > 375 ? 'energy' : x < -375 ? 'industrial' : x > 375 ? 'harbor' : 'downtown'; }

/** Merged static geometry with a material-kind attribute. */
class StaticMesh {
  constructor() { this.p = []; this.n = []; this.a = []; this.i = []; }
  v(x, y, z, nx, ny, nz, k, s, u, w) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.a.push(k, s, u, w); return this.p.length / 3 - 1; }
  quad(P, n, k, s, uv) { const b = P.map((q, i) => this.v(q[0], q[1], q[2], n[0], n[1], n[2], k, s, uv ? uv[i][0] : 0, uv ? uv[i][1] : 0)); this.i.push(b[0], b[1], b[2], b[0], b[2], b[3]); }
  flat(x0, z0, x1, z1, y, k, s) { this.quad([[x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0]], [0, 1, 0], k, s); }
  /** Yawed box with an optional sloped top; uv: metres across / along. */
  box({ x, z, hx, hz, yaw = 0, y0 = 0, y1, ya = y1, yb = y1, y0b = y0 }, k = 3, s = 0, bottom = false) {
    const c = Math.cos(yaw), sn = Math.sin(yaw), W = (lx, lz) => [x + lx * c + lz * sn, z - lx * sn + lz * c];
    const [ax, az] = W(-hx, -hz), [bx, bz] = W(hx, -hz), [cx, cz] = W(hx, hz), [dx, dz] = W(-hx, hz);
    const L = Math.hypot(2 * hz, yb - ya), ny = (2 * hz) / L, nl = -(yb - ya) / L;
    this.quad([[ax, ya, az], [dx, yb, dz], [cx, yb, cz], [bx, ya, bz]], [nl * sn, ny, nl * c], k, s, [[-hx, 0], [-hx, 2 * hz], [hx, 2 * hz], [hx, 0]]);
    this.quad([[bx, y0, bz], [bx, ya, bz], [cx, yb, cz], [cx, y0b, cz]], [c, 0, -sn], k, s, [[9, 0], [9, 0], [9, 2 * hz], [9, 2 * hz]]);
    this.quad([[dx, y0b, dz], [dx, yb, dz], [ax, ya, az], [ax, y0, az]], [-c, 0, sn], k, s, [[9, 0], [9, 0], [9, 2 * hz], [9, 2 * hz]]);
    this.quad([[cx, y0b, cz], [cx, yb, cz], [dx, yb, dz], [dx, y0b, dz]], [sn, 0, c], k, s, [[9, 0], [9, 0], [9, 0], [9, 0]]);
    this.quad([[ax, y0, az], [ax, ya, az], [bx, ya, bz], [bx, y0, bz]], [-sn, 0, -c], k, s, [[9, 0], [9, 0], [9, 0], [9, 0]]);
    if (bottom) this.quad([[ax, y0, az], [bx, y0, bz], [cx, y0b, cz], [dx, y0b, dz]], [0, -1, 0], k, s);
  }
  build() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('aInfo', new THREE.Float32BufferAttribute(this.a, 4)); g.setIndex(this.i); return g;
  }
}

/** Instanced props with distance refill, breakage and tumbling wreckage. */
export class PropField {
  constructor(scene) {
    this.palette = propPalette(); this.mat = propMaterial(this.palette); this.geo = buildPropGeometry(); this.types = {}; this.cells = new Map(); this.flying = []; this.distK = 1; this.last = new THREE.Vector3(1e9, 0, 0); this.broken = [];
    for (const n in PROP_TYPES) {
      const T = PROP_TYPES[n]; const cap = { lamp: 260, sedan: 150, van: 60, container: 420, tree: 340, hedge: 120, cone: 90, crate: 120, barrel: 80, barrier: 120, acunit: 260 }[n] || 90;
      const g = this.geo[n]; g.setAttribute('iTint', new THREE.InstancedBufferAttribute(new Float32Array((cap + 12) * 3).fill(1), 3).setUsage(THREE.DynamicDrawUsage));
      const m = new THREE.InstancedMesh(g, this.mat, cap + 12); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.count = 0; m.castShadow = T.dist > 150; m.receiveShadow = true; m.frustumCulled = false; m.name = 'prop-' + n;
      m.onBeforeShadow = () => { m.userData.c = m.count; m.count = m.userData.near || 0; }; m.onAfterShadow = () => { m.count = m.userData.c; };
      scene.add(m); this.types[n] = { T, m, cap, list: [], fixed: 0 };
    }
  }
  add(n, x, y, z, yaw = 0, s = 1, tint = 0xffffff) {
    const ty = this.types[n], c = new THREE.Color(tint); const o = { n, x, y, z, yaw, s, r: c.r, g: c.g, b: c.b, on: true, hp: ty.T.hp || 0, T: ty.T };
    ty.list.push(o);
    if (ty.T.hp) { const k = this._k(x, z); let a = this.cells.get(k); if (!a) this.cells.set(k, a = []); a.push(o); }
    return o;
  }
  _k(x, z) { return (Math.floor((x + 900) / 16) << 8) | Math.floor((z + 900) / 16); }
  reset() { for (const o of this.broken) { o.on = true; o.hp = o.T.hp; } this.broken.length = 0; this.flying.length = 0; this.last.x = 1e9; }

  /** Visit breakable props inside a cylinder. */
  query(x, y, z, r, fn) {
    const i0 = Math.floor((x - r - 2 + 900) / 16), i1 = Math.floor((x + r + 2 + 900) / 16), j0 = Math.floor((z - r - 2 + 900) / 16), j1 = Math.floor((z + r + 2 + 900) / 16);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const a = this.cells.get((i << 8) | j); if (!a) continue; for (const o of a) { if (!o.on || y > o.y + o.T.h * o.s + 0.3 || y < o.y - 4) continue; const d = Math.hypot(o.x - x, o.z - z); if (d < r + o.T.r * o.s) fn(o, d); } }
  }
  /** Knock a prop loose. */
  smash(o, vx, vy, vz) {
    if (!o.on) return; o.on = false; this.broken.push(o); this.dirty = true;
    if (this.flying.length > 22) this.flying.shift();
    const a = Math.random() * 6.28; this.flying.push({ o, x: o.x, y: o.y + 0.1, z: o.z, vx, vy, vz, q: new THREE.Quaternion().setFromAxisAngle(_up, o.yaw), ax: new THREE.Vector3(vz + Math.cos(a) * 3, Math.sin(a) * 3, -vx).normalize(), w: Math.min(9, 1.5 + Math.hypot(vx, vy, vz) * 0.22), t: 0, half: o.T.h * 0.3 });
  }
  update(dt, px, pz, night, dx = 0, dz = 0) {
    for (const f of this.flying) {
      f.t += dt; f.vy -= 24 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; _q.setFromAxisAngle(f.ax, f.w * dt); f.q.premultiply(_q);
      if (f.y < f.half * 0.5 && f.vy < 0) { f.y = f.half * 0.5; f.vy *= -0.32; f.vx *= 0.6; f.vz *= 0.6; f.w *= 0.55; if (Math.abs(f.vy) < 1.5) { f.vy = 0; f.w = 0; } }
    }
    const had = this.flying.length; if (had && this.flying[0].t > 7) this.flying.shift();
    const moved = (px - this.last.x) ** 2 + (pz - this.last.z) ** 2 > 196 || dx * this.ldx + dz * this.ldz < 0.965;
    if (moved || this.dirty) { this.last.set(px, 0, pz); this.ldx = dx; this.ldz = dz; this.dirty = false; this.fill(px, pz, dx, dz); }
    if (had) this._fly(true); else if (this.flew) this._fly(false); this.flew = had > 0;
    const P = this.palette; P.glow(PROP_SLOT.LAMP, 0.15 + night * 7); const ph = (performance.now() * 0.001) % 12; P.glow(PROP_SLOT.GREEN, ph < 6 ? 4 : 0.1); P.glow(PROP_SLOT.AMBER, ph >= 6 && ph < 7.4 ? 4 : 0.1); P.glow(PROP_SLOT.RED, ph >= 7.4 ? 4 : 1.2);
  }
  /** Refill instance buffers: nearby ones first (they cast shadows), then whatever lies in the view cone. */
  fill(px, pz, dx, dz) {
    const cone = dx || dz ? this.cone ?? 0.3 : -2, R0 = (this.shadowR || 100) ** 2;
    for (const n in this.types) {
      const t = this.types[n], A = t.m.instanceMatrix.array, C = t.m.geometry.attributes.iTint.array, D = (t.T.dist * this.distK) ** 2; let k = 0;
      for (let pass = 0; pass < 2; pass++) {
        for (const o of t.list) {
          if (!o.on || k >= t.cap) continue; const ex = o.x - px, ez = o.z - pz, d2 = ex * ex + ez * ez;
          if (pass === 0 ? d2 > R0 : d2 <= R0 || d2 > D || ex * dx + ez * dz < cone * Math.sqrt(d2)) continue;
          const c = Math.cos(o.yaw) * o.s, s = Math.sin(o.yaw) * o.s, i = k * 16;
          A[i] = c; A[i + 1] = 0; A[i + 2] = -s; A[i + 3] = 0; A[i + 4] = 0; A[i + 5] = o.s; A[i + 6] = 0; A[i + 7] = 0; A[i + 8] = s; A[i + 9] = 0; A[i + 10] = c; A[i + 11] = 0; A[i + 12] = o.x; A[i + 13] = o.y; A[i + 14] = o.z; A[i + 15] = 1;
          C[k * 3] = o.r; C[k * 3 + 1] = o.g; C[k * 3 + 2] = o.b; k++;
        }
        if (pass === 0) t.m.userData.near = k;
      }
      t.fixed = k; t.m.count = k; t.m.visible = k > 0; t.m.instanceMatrix.needsUpdate = true; t.m.geometry.attributes.iTint.needsUpdate = true;
    }
  }
  _fly(on) {
    for (const n in this.types) this.types[n].m.count = this.types[n].fixed;
    if (on) for (const f of this.flying) { const t = this.types[f.o.n]; if (t.m.count >= t.cap + 12) continue; const k = t.m.count++; _p.set(f.x, f.y, f.z); _s.setScalar(f.o.s * (f.t > 6 ? Math.max(0.01, 7 - f.t) : 1)); _m.compose(_p, f.q, _s); t.m.setMatrixAt(k, _m); const C = t.m.geometry.attributes.iTint; C.setXYZ(k, f.o.r * 0.5, f.o.g * 0.5, f.o.b * 0.5); t.m.instanceMatrix.needsUpdate = true; C.needsUpdate = true; t.m.visible = true; }
    else for (const n in this.types) this.types[n].m.visible = this.types[n].fixed > 0;
  }
}
const _up = new THREE.Vector3(0, 1, 0), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4();

/* ---- sign atlas: 4 x 8 cells ---- */
const SIGNS = ['NOVA CITY', 'HELIOS ENERGY', 'VANTA MOTORS', 'ORBITAL CARGO', 'KILN STEEL', 'AERO NOODLE', 'OPEN 24H', 'QUARTZ BANK', 'DRIFT CLUB', 'PULSE RADIO', 'EAST HARBOR', 'LUMEN HOTEL', 'GRID TRANSIT', 'MERIDIAN', 'CORE SECTOR', 'SKYLINE 09'];
function signAtlas() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 2048, 1024);
  const cols = ['#22cfff', '#ff7a1c', '#ff3d86', '#5dffb0', '#a37bff', '#ffd34d']; const r = rng(77);
  for (let i = 0; i < 16; i++) { // wide signs, top half
    const x = (i % 4) * 512, y = Math.floor(i / 4) * 128, col = cols[i % 6]; g.save(); g.beginPath(); g.rect(x, y, 512, 128); g.clip(); g.fillStyle = i % 3 === 1 ? col : '#07090c'; g.fillRect(x + 4, y + 4, 504, 120);
    g.strokeStyle = col; g.lineWidth = 5; g.strokeRect(x + 12, y + 12, 488, 104); g.fillStyle = i % 3 === 1 ? '#040506' : col; g.textAlign = 'center'; g.textBaseline = 'middle'; let fs = 74; g.font = `700 ${fs}px Bahnschrift, "Segoe UI", sans-serif`; while (g.measureText(SIGNS[i]).width > 440) { fs -= 4; g.font = `700 ${fs}px Bahnschrift, "Segoe UI", sans-serif`; } g.fillText(SIGNS[i], x + 256, y + 68); g.restore();
  }
  for (let i = 0; i < 8; i++) { // billboards 2:1, bottom half
    const x = (i % 4) * 512, y = 512 + Math.floor(i / 4) * 256, a = cols[i % 6], b = cols[(i + 2) % 6]; g.save(); g.beginPath(); g.rect(x, y, 512, 256); g.clip(); const gr = g.createLinearGradient(x, y, x + 512, y + 256); gr.addColorStop(0, '#06090f'); gr.addColorStop(1, i % 2 ? '#1c0f08' : '#08131c'); g.fillStyle = gr; g.fillRect(x, y, 512, 256);
    g.globalAlpha = 0.85; for (let k = 0; k < 9; k++) { g.strokeStyle = k % 3 ? a : b; g.lineWidth = 2 + r() * 7; g.beginPath(); const q = r() * 512; g.moveTo(x + q, y + 256); g.lineTo(x + q + 130, y + 90 + r() * 60); g.lineTo(x + q + 420, y - 10); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = 'rgba(4,6,9,.72)'; g.fillRect(x, y + 140, 512, 92); g.fillStyle = '#eef6ff'; g.font = '700 54px Bahnschrift, "Segoe UI", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(['BUILT TO MOVE', 'POWER FOR ALL', 'DRIVE HEAVIER', 'SHIP BEYOND', 'FORGED HERE', 'STAY CHARGED', 'ABOVE THE GRID', 'HOLD THE LINE'][i], x + 24, y + 176, 460); g.fillStyle = a; g.font = '600 24px Bahnschrift, "Segoe UI", sans-serif'; g.fillText(SIGNS[(i * 5 + 1) % 16], x + 26, y + 214); g.fillRect(x + 26, y + 26, 90, 10); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.colorSpace = THREE.NoColorSpace; return t;
}
const signUv = (i) => (i < 16 ? [(i % 4) / 4, 1 - (Math.floor(i / 4) + 1) / 8, 1 / 4, 1 / 8] : [((i - 16) % 4) / 4, 0.5 - (Math.floor((i - 16) / 4) + 1) / 4, 1 / 4, 1 / 4]);

/* ------------------------------------------------------------------ */
export class CityGenerator {
  constructor(scene, phys, seed = 20261) {
    this.scene = scene; this.phys = phys; this.r = rng(seed); this.S = new StaticMesh(); this.fac = []; this.signs = []; this.map = []; this.poi = {}; this.props = new PropField(scene); this.kickers = [];
    phys.clear();
    this._ground(); this._highway(); this._tunnel(); this._canal();
    for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) this._block(i, j);
    this._energy(); this._street(); this._edge(); this._skyline(); this._finish();
    this._nav();
  }

  /* -- helpers -- */
  /** Building volume: facade instance + collider. st: 0 curtain 1 office 2 bands 3 industrial 4 residential 5 tech 7 trim */
  vol(x, z, w, d, y0, h, st, col, { yaw = 0, glow = 0, hue = this.r(), solid = true, tag = 'building', cap = true } = {}) {
    this.fac.push({ x, y: y0, z, w, h, d, yaw, st, col, glow, hue, seed: this.r() });
    if (solid) this.phys.add({ x, z, hx: w / 2, hz: d / 2, yaw, y0: y0 - (y0 < 1 ? 1 : 0), y1: y0 + h, tag });
    if (cap && w > 6) { // parapet
      const c = 0x4a4d50, t = 0.5; for (const s of [-1, 1]) { this._trim(x, z, yaw, 0, s * (d / 2 - t / 2 + 0.12), w + 0.24, t, y0 + h - 0.35, 1.3, c); this._trim(x, z, yaw, s * (w / 2 - t / 2 + 0.12), 0, t, d - 0.8, y0 + h - 0.35, 1.3, c); }
    }
  }
  _trim(x, z, yaw, lx, lz, w, d, y, h, col) { const c = Math.cos(yaw), s = Math.sin(yaw); this.fac.push({ x: x + lx * c + lz * s, y, z: z - lx * s + lz * c, w, h, d, yaw, st: 7, col, glow: 0, hue: 0, seed: 0.3 }); }
  solid(o, k, s, tag) { this.S.box(o, k, s, true); return this.phys.add({ ...o, y0: Math.min(o.y0 ?? 0, o.y0b ?? 1e9), tag }); }
  prop(n, x, z, yaw = 0, y = null, s = 1, tint) {
    const T = PROP_TYPES[n]; if (y === null) y = this.phys.ground(x, z, 0.5, 0.5); const o = this.props.add(n, x, y, z, yaw, s, tint);
    if (T.solid) this.phys.add({ x, z, hx: T.solid[0] * s, hz: T.solid[1] * s, yaw, y0: y - 0.5, y1: y + T.h * s, tag: n }); return o;
  }
  sign(i, x, y, z, yaw, w, h) { this.signs.push({ i, x, y, z, yaw, w, h, seed: this.r() }); }
  roofStuff(x, z, w, d, y, tall) {
    const r = this.r; const n = Math.min(4, Math.floor((w * d) / 260)); for (let k = 0; k < n; k++) this.props.add('acunit', x + r.range(-0.36, 0.36) * w, y, z + r.range(-0.36, 0.36) * d, r.pick([0, Math.PI / 2]), r.range(0.8, 1.35));
    if (w > 16 && d > 16) this.vol(x + r.range(-0.15, 0.15) * w, z + r.range(-0.15, 0.15) * d, w * 0.3, d * 0.28, y, r.range(3, 5.5), 7, 0x5b6066, { cap: false }); if (tall && r.chance(0.55)) this.props.add('mast', x, y, z, r() * 6, r.range(0.9, 1.7));
  }

  _ground() {
    const S = this.S, cx0 = blockC(10) - HALF, cx1 = blockC(10) + HALF, z0 = -363, z1 = 363, B = 760; // canal hole
    for (const [x0, x1] of [[-B, -375], [-375, 0], [0, 375], [375, cx0], [cx1, B]]) for (let z = -B; z < B; z += 190) S.flat(x0, z, x1, Math.min(B, z + 190), 0, 0, 0);
    S.flat(cx0, -B, cx1, z0, 0, 0, 0); S.flat(cx0, z1, cx1, B, 0, 0, 0);
    for (const [x0, za, x1, zb] of [[-2600, -2600, 2600, -B], [-2600, B, 2600, 2600], [-2600, -B, -B, B], [B, -B, 2600, B]]) S.flat(x0, za, x1, zb, -0.4, 6, 0);
  }

  _strip(pts, hw, y0of, opts = {}) { // mitred road deck with fascia and safety rails, plus box colliders
    const S = this.S, n = pts.length, L = [], T = []; let acc = 0;
    for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dz = b[2] - a[2]; const l = Math.hypot(dx, dz); dx /= l; dz /= l; T.push([dx, dz]); if (i) acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]); L.push(acc); }
    const at = (i, lat, y) => [pts[i][0] + T[i][1] * lat, y, pts[i][2] - T[i][0] * lat]; // +lat = left of travel
    for (let i = 0; i < n - 1; i++) {
      const ya = pts[i][1], yb = pts[i + 1][1], b0 = y0of(i), b1 = y0of(i + 1), l = L[i + 1] - L[i] || 1; const sl = (yb - ya) / l, nn = 1 / Math.hypot(1, sl); const N = [-T[i][0] * sl * nn, nn, -T[i][1] * sl * nn];
      S.quad([at(i, hw, ya), at(i, -hw, ya), at(i + 1, -hw, yb), at(i + 1, hw, yb)].reverse().map((p) => p), N, 2, 0, [[hw, L[i + 1]], [-hw, L[i + 1]], [-hw, L[i]], [hw, L[i]]]);
      S.quad([at(i, hw, b0), at(i + 1, hw, b1), at(i + 1, -hw, b1), at(i, -hw, b0)].reverse(), [0, -1, 0], 3, 1);
      for (const s of [1, -1]) {
        const e = hw * s, n1 = [T[i][1] * s, 0, -T[i][0] * s]; const f = (P, nr) => S.quad(s > 0 ? P : P.slice().reverse(), nr, 3, 0);
        f([at(i, e, b0), at(i + 1, e, b1), at(i + 1, e, yb + 1.1), at(i, e, ya + 1.1)], n1);
        const q = e - s * 0.5; f([at(i, q, ya + 1.1), at(i + 1, q, yb + 1.1), at(i + 1, q, yb), at(i, q, ya)], [-n1[0], 0, -n1[2]]); f([at(i, e, ya + 1.1), at(i + 1, e, yb + 1.1), at(i + 1, q, yb + 1.1), at(i, q, ya + 1.1)], [0, 1, 0]);
        S.quad([at(i, q - s * 0.02, ya + 0.85), at(i + 1, q - s * 0.02, yb + 0.85), at(i + 1, q - s * 0.02, yb + 0.7), at(i, q - s * 0.02, ya + 0.7)].slice()[s > 0 ? 'slice' : 'reverse'](), [-n1[0], 0, -n1[2]], 4, opts.hue || 0, [[0, L[i]], [0, L[i + 1]], [0.4, L[i + 1]], [0.4, L[i]]]);
      }
      const yaw = Math.atan2(pts[i + 1][0] - pts[i][0], pts[i + 1][2] - pts[i][2]), mx = (pts[i][0] + pts[i + 1][0]) / 2, mz = (pts[i][2] + pts[i + 1][2]) / 2, bt = Math.min(b0, b1), over = opts.over ?? 0.5;
      this.phys.add({ x: mx, z: mz, hx: hw, hz: l / 2 + over, yaw, y0: bt, ya: ya - sl * over, yb: yb + sl * over, tag: 'deck' });
      for (const s of [1, -1]) { const lx = s * (hw - 0.25), c = Math.cos(yaw), sn = Math.sin(yaw); this.phys.add({ x: mx + lx * c, z: mz - lx * sn, hx: 0.3, hz: l / 2 + over, yaw, y0: bt, ya: ya + 1.1 - sl * over, yb: yb + 1.1 + sl * over, tag: 'rail' }); }
    }
  }

  _highway() {
    const Y = 16, pts = []; const seg = (x, y, z) => pts.push([x, y, z]);
    // west end up, arc, main deck, arc, east end down: one continuous centre line
    seg(-500, 0, -262); seg(-500, 10.4, -352); seg(-500, Y, -400); for (let i = 1; i <= 7; i++) { const a = (i / 8) * Math.PI / 2; seg(-400 - Math.cos(a) * 100, Y, -400 - Math.sin(a) * 100); }
    for (let x = -400; x <= 400; x += 100) seg(x, Y, -500);
    for (let i = 1; i <= 7; i++) { const a = (i / 8) * Math.PI / 2; seg(400 + Math.sin(a) * 100, Y, -400 - Math.cos(a) * 100); } seg(500, Y, -400); seg(500, 10.4, -352); seg(500, 0, -262);
    // Rails are left open where the centre ramp joins, so split the deck there
    const iA = pts.findIndex((p) => p[0] === 0 && p[2] === -500); const west = pts.slice(0, iA), east = pts.slice(iA + 1);
    west.push([-13, Y, -500]); east.unshift([13, Y, -500]);
    const base = (P) => (i) => (P[i][1] < 1 ? -1 : P[i][1] < 11 ? P[i][1] - 1.4 : Y - 1.5);
    this._strip(west, 11, base(west)); this._strip(east, 11, base(east));
    this.S.box({ x: 0, z: -500, hx: 13, hz: 11, y0: Y - 1.5, y1: Y }, 2, 0, true); this.phys.add({ x: 0, z: -500, hx: 13.4, hz: 11, y0: Y - 1.5, y1: Y, tag: 'deck' }); this.solid({ x: 0, z: -510.75, hx: 13.2, hz: 0.25, y0: Y - 1.5, y1: Y + 1.1 }, 3, 0, 'rail');
    // centre ramp down to the boulevard
    this._strip([[0, Y, -489.2], [0, Y - 0.6, -482], [0, 0.6, -396], [0, 0, -389]], 7, (i) => [Y - 1.5, Y - 2.1, -1, -1][i], { hue: 1, over: 0.4 });
    for (const s of [-1, 1]) this.solid({ x: s * 10.2, z: -489.25, hx: 3, hz: 0.25, y0: Y - 1.5, y1: Y + 1.1 }, 3, 0, 'rail');
    for (let x = -360; x <= 360; x += 40) { if (Math.abs(x) < 20) continue; if (Math.abs(((x + 625) % 125) - 0) < 13 || Math.abs(((x + 625) % 125) - 125) < 13) continue; this.solid({ x, z: -500, hx: 1.1, hz: 2.6, y0: 0, y1: Y - 1.4 }, 3, 0, 'pillar'); this.S.box({ x, z: -500, hx: 1.4, hz: 9.5, y0: Y - 3, y1: Y - 1.45 }, 3, 0, true); this.S.box({ x, z: -500, hx: 1.25, hz: 2.75, y0: 0, y1: 1.3 }, 3, 2); }
    for (const s of [-1, 1]) for (const a of [0.3, 0.7, 1.15]) { const x = s * (400 + Math.sin(a) * 100), z = -400 - Math.cos(a) * 100; this.solid({ x, z, hx: 1.6, hz: 1.6, yaw: a, y0: 0, y1: Y - 1.4 }, 3, 0, 'pillar'); }
    // closed loop used by the raiders in mission 2: [x, z]
    this.poi.loop = []; for (const p of pts) this.poi.loop.push([p[0], p[2]]); for (const q of [[500, -238], [478, -250], [250, -250], [0, -250], [-250, -250], [-478, -250], [-500, -238]]) this.poi.loop.push(q);
    this.map.push({ t: 'deck', pts: pts.map((p) => [p[0], p[2]]), w: 22 }, { t: 'deck', pts: [[0, -500], [0, -389]], w: 14 });
  }

  _tunnel() { // low cover over z = -625, x -238 .. 238: trucks fit, robots do not
    const y = 6.3, o = { x: 0, z: -625, hx: 238.5, hz: 13.6 }; this.S.box({ ...o, y0: y, y1: 8.6 }, 3, 3, true); this.phys.add({ ...o, y0: y, y1: 8.6, tag: 'tunnel' });
    for (const s of [-1, 1]) for (let i = 4; i < 8; i++) this.solid({ x: blockC(i), z: -625 + s * 12.6, hx: HALF, hz: 0.7, y0: 0, y1: y + 0.1 }, 3, 3, 'tunnel');
    for (const s of [-1, 1]) { this.S.box({ x: s * 239.2, z: -625, hx: 0.7, hz: 14, y0: y - 0.2, y1: 9.8 }, 3, 2, true); this.sign(14, s * 240.05, 8.1, -625, s * Math.PI / 2, 9, 2.1); }
    for (let x = -220; x < 230; x += 18) if (Math.abs(((x + 625) % 125) - 62) < 60) this.prop('hedge', x, -625 + this.r.range(-6, 6), Math.PI / 2, 8.6); this.map.push({ t: 'tunnel', x: 0, z: -625, hx: 238, hz: 13 });
  }

  _canal() {
    const x = blockC(10), x0 = x - HALF, x1 = x + HALF; this.phys.water.push({ x0, x1, z0: -363, z1: 363 }); this.canal = { x0, x1 };
    const W = new THREE.PlaneGeometry(HALF * 2, 726, 1, 1).rotateX(-Math.PI / 2); this.water = new THREE.Mesh(W, waterMaterial()); this.water.position.set(x, -2.3, 0); this.water.receiveShadow = true; this.scene.add(this.water);
    for (const [a, s] of [[x0, 1], [x1, -1]]) this.S.quad(s > 0 ? [[a, -14, -363], [a, 0, -363], [a, 0, 363], [a, -14, 363]].reverse() : [[a, -14, -363], [a, 0, -363], [a, 0, 363], [a, -14, 363]], [s, 0, 0], 3, 0); for (const s of [-1, 1]) this.S.quad(s < 0 ? [[x0, -14, -363], [x1, -14, -363], [x1, 0, -363], [x0, 0, -363]] : [[x0, 0, 363], [x1, 0, 363], [x1, -14, 363], [x0, -14, 363]], [0, 0, -s], 3, 0);
    for (const z of [-250, -125, 125, 250]) { // bridges level with the street
      const o = { x, z, hx: HALF + 0.5, hz: ROAD, y0: -1.6, y1: 0.02 }; this.S.box(o, 3, 1, true); this.S.quad([[x0, 0.03, z - ROAD], [x0, 0.03, z + ROAD], [x1, 0.03, z + ROAD], [x1, 0.03, z - ROAD]], [0, 1, 0], 2, 0, [[-ROAD, 0], [ROAD, 0], [ROAD, 101], [-ROAD, 101]]); this.phys.add({ ...o, tag: 'deck' });
      for (const s of [-1, 1]) { this.solid({ x, z: z + s * (ROAD - 0.4), hx: HALF, hz: 0.35, y0: -1, y1: 1.2 }, 3, 0, 'rail'); if (Math.abs(z) === 125) for (const q of [-30, 30]) { this.solid({ x: x + q, z: z + s * (ROAD + 0.8), hx: 0.9, hz: 0.9, y0: -13, y1: 19 }, 3, 1, 'pillar'); for (const e of [-1, 1]) this.S.box({ x: x + q + e * 12, z: z + s * (ROAD + 0.8), hx: 13.5, hz: 0.12, y0: 0, y1: 0.3, ya: e > 0 ? 19 : 1, yb: e > 0 ? 19 : 1 }, 3, 1); } }
      this.map.push({ t: 'bridge', x, z, hx: HALF, hz: ROAD });
    }
    // broken bridge on z = 0: a turbo jump across the harbour
    for (const s of [-1, 1]) { this.solid({ x: x - s * 36, z: 0, hx: ROAD, hz: 15, yaw: s * Math.PI / 2, y0: -1.6, ya: 0.02, yb: 5.4 }, 2, 0, 'ramp'); this.S.box({ x: x - s * 21.2, z: 0, hx: ROAD, hz: 0.25, yaw: s * Math.PI / 2, y0: 4.2, y1: 5.42 }, 3, 2, true); for (const e of [-1, 1]) this.solid({ x: x - s * 36, z: e * (ROAD - 0.4), hx: 0.35, hz: 15, yaw: s * Math.PI / 2, y0: -1, ya: 1.2, yb: 6.6 }, 3, 0, 'rail'); }
    this.map.push({ t: 'bridge', x: x - 36, z: 0, hx: 15, hz: ROAD }, { t: 'bridge', x: x + 36, z: 0, hx: 15, hz: ROAD });
    for (const s of [-1, 1]) for (let z = -350; z < 352; z += 12) { const nz = Math.round(z / 125) * 125; if (Math.abs(z - nz) < 17) continue; this.S.box({ x: x + s * (HALF - 0.4), z, hx: 0.3, hz: 0.5, y0: 0, y1: 0.9 }, 3, 2); }
  }

  _slab(i, j, st) { const x = blockC(i), z = blockC(j); this.S.box({ x, z, hx: HALF, hz: HALF, y0: -0.2, y1: 0.2 }, 1, st); this.phys.add({ x, z, hx: HALF, hz: HALF, y0: -1, y1: 0.2, floor: true, tag: 'lot' }); this.map.push({ t: 'lot', x, z, hx: HALF, hz: HALF, st }); }

  _block(i, j) {
    const x = blockC(i), z = blockC(j), r = this.r; if (i === 10 && j >= 3 && j <= 8) return; if (i >= 4 && i <= 7 && j >= 9) return;
    const D = districtAt(x, z); if (D === 'downtown') this._downtown(i, j, x, z, r); else if (D === 'industrial') this._industrial(i, j, x, z, r); else if (D === 'harbor') this._harbor(i, j, x, z, r); else if (D === 'highway') this._suburb(i, j, x, z, r); else this._energyLot(i, j, x, z, r);
  }

  tower(x, z, w, d, h, st, col, o = {}) { // stepped tower with trims, fins and roof kit
    const r = this.r, glow = o.glow ?? (r.chance(0.45) ? r.range(0.6, 1.2) : 0), hue = r(); let y = o.y0 ?? 0.2;
    if (h > 44) { const h1 = h * r.range(0.5, 0.7), k = r.range(0.72, 0.86); this.vol(x, z, w, d, y, h1, st, col, { glow: glow * 0.7, hue }); const h2 = h - h1; if (h > 90) { this.vol(x, z, w * k, d * k, y + h1, h2 * 0.65, st, col, { hue }); this.vol(x, z, w * k * 0.72, d * k * 0.72, y + h1 + h2 * 0.65, h2 * 0.35, st, col, { glow, hue }); this.roofStuff(x, z, w * k * 0.72, d * k * 0.72, y + h, true); } else { this.vol(x, z, w * k, d * k, y + h1, h2, st, col, { glow, hue }); this.roofStuff(x, z, w * k, d * k, y + h, true); }
      if (r.chance(0.5)) for (const sx of [-1, 1]) for (const sz of [-1, 1]) this._trim(x, z, 0, sx * (w / 2 + 0.1), sz * (d / 2 + 0.1), 1.3, 1.3, y, h1 + 1.5, 0x55595e);
    } else { this.vol(x, z, w, d, y, h, st, col, { glow, hue }); this.roofStuff(x, z, w, d, y + h, h > 26); }
    if (r.chance(o.sign ?? 0.6) && h > 12) { const face = r.int(0, 3), yw = face * Math.PI / 2, off = (face % 2 ? w : d) / 2 + 0.35, sw = Math.min(16, (face % 2 ? d : w) * 0.62); this.sign(r.int(0, 15), x + Math.sin(yw) * off, y + Math.min(h - 3, r.range(7, 13)), z + Math.cos(yw) * off, yw, sw, sw / 4); }
  }

  _downtown(i, j, x, z, r) {
    const dist = Math.hypot(x, z), H = 26 + 118 * Math.exp(-((dist / 235) ** 2)); const cols = [0x8f9aa3, 0xb7aea0, 0x6f7880, 0xa39488, 0x7d8a94, 0xc2bdb2, 0x59636c];
    if (i === 5 && j === 5) { // central plaza, start of the campaign
      this._slab(i, j, 0); this.prop('monument', x, z, 0, 0.2); this.poi.plaza = [x, z]; for (let k = 0; k < 12; k++) { const a = (k / 12) * 6.283 + 0.13; this.prop('tree', x + Math.cos(a) * 39, z + Math.sin(a) * 39, r() * 6, null, r.range(0.9, 1.2)); } for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283; this.prop('bench', x + Math.cos(a) * 15, z + Math.sin(a) * 15, -a + Math.PI / 2); } for (const [a, b] of [[-42, 0], [42, 0]]) this.prop('kiosk', x + a, z + b, a > 0 ? -1.57 : 1.57, null, 1, r.pick([0xc05a1e, 0x2c6f86])); return;
    }
    if (r.chance(0.14)) { // park
      this._slab(i, j, 2); for (let k = 0; k < 20; k++) { const a = r.range(-43, 43), b = r.range(-43, 43); if (Math.abs(a) > 7 && Math.abs(b) > 7) this.prop(r.chance(0.75) ? 'tree' : 'pine', x + a, z + b, r() * 6, null, r.range(0.85, 1.4)); } for (const s of [-1, 1]) this.prop('bench', x + s * 8, z, s * 1.57); this.solid({ x, z, hx: 8, hz: 13, y0: 0, ya: 0.2, yb: 3.6, yaw: r.pick([0, 1.571, 3.142]) }, 3, 2, 'ramp'); return;
    }
    this._slab(i, j, r.chance(0.7) ? 0 : 1); const t = r(), st = () => r.pick([0, 0, 1, 2, 4, 5]);
    if (t < 0.36) { const h = H * r.range(0.85, 1.35); this.vol(x, z, 78, 74, 0.2, 9.5, 1, r.pick(cols)); this.sign(r.int(0, 15), x, 7.6, z + 37.35, 0, 14, 3.5); this.sign(r.int(0, 15), x, 7.6, z - 37.35, Math.PI, 14, 3.5); this.tower(x, z, r.range(38, 50), r.range(36, 48), h, st(), r.pick(cols), { y0: 9.7 }); for (let k = 0; k < 6; k++) this.props.add('hedge', x + r.pick([-33, 33]), 9.7, z + r.range(-28, 28), 0); }
    else if (t < 0.72) for (const sx of [-1, 1]) for (const sz of [-1, 1]) this.tower(x + sx * 24.5, z + sz * 24.5, r.range(28, 34), r.range(28, 34), H * r.range(0.35, 1.0), st(), r.pick(cols));
    else if (t < 0.88) { this.tower(x - 26, z, 28, 86, H * r.range(0.4, 0.8), st(), r.pick(cols)); this.tower(x + 24, z - 27, 34, 30, H * r.range(0.6, 1.2), st(), r.pick(cols)); for (let k = 0; k < 6; k++) this.prop('tree', x + 10 + (k % 3) * 14, z + 12 + Math.floor(k / 3) * 20, r() * 6); this.prop('kiosk', x + 30, z + 22, 0, null, 1, 0x2c6f86); }
    else { this.tower(x, z - 29, 84, 26, H * r.range(0.4, 0.75), st(), r.pick(cols)); this.tower(x, z + 29, 84, 26, H * r.range(0.4, 0.75), st(), r.pick(cols)); for (let k = -2; k <= 2; k++) this.prop('tree', x + k * 15, z, r() * 6); }
  }

  _industrial(i, j, x, z, r) {
    this._slab(i, j, 3); const cols = [0x7c6a58, 0x6a7378, 0x8a8274, 0x59666b, 0x7a4f38], hall = (a, b, w, d, h) => { this.vol(x + a, z + b, w, d, 0.2, h, 3, r.pick(cols)); this.roofStuff(x + a, z + b, w, d, 0.2 + h, false); };
    const gens = [[1, 4], [2, 6], [0, 6]].findIndex((g) => g[0] === i && g[1] === j);
    if (gens >= 0) { // walled generator yard with two gates
      for (const s of [-1, 1]) { for (const q of [-1, 1]) this.solid({ x: x + s * 44, z: z + q * 28, hx: 0.8, hz: 17, y0: 0.2, y1: 6.2 }, 3, 0, 'wall'); this.solid({ x, z: z + s * 45, hx: 44, hz: 0.8, y0: 0.2, y1: 6.2 }, 3, 0, 'wall'); }
      (this.poi.gens || (this.poi.gens = []))[gens] = [x, z]; for (const [a, b] of [[-30, -34], [30, 34]]) this.prop('tank', x + a, z + b, 0, null, 0.8, r.pick(cols)); for (const [a, b] of [[24, -26], [-24, 26], [26, -22], [-26, 22]]) this.prop('container', x + a, z + b, r.pick([0, 1.57]), null, 1, r.pick([0x7a3a1e, 0x3e5563, 0x6b6a4a])); for (let k = 0; k < 7; k++) this.prop(r.chance(0.5) ? 'barrel' : 'crate', x + r.range(-38, 38), z + r.pick([-1, 1]) * r.range(16, 38), r() * 6, null, 1, 0x7b6a48); this.map.push({ t: 'bld', x, z, hx: 5, hz: 5, h: 8 }); return;
    }
    if (i === 1 && j === 5) { // the dark factory itself
      hall(0, -18, 84, 44, 22); hall(-26, 27, 30, 26, 14); this.prop('chimney', x + 34, z + 20, 0); this.prop('chimney', x + 24, z + 33, 0, null, 0.86); this.sign(4, x, 17, z + 4.4, 0, 22, 5.5); this.poi.factory = [x, z]; for (let k = 0; k < 4; k++) this.prop('barrel', x + 2 + k * 1.4, z + 14, 0); return;
    }
    const t = r(); if (t < 0.34) { hall(-20, 0, 42, 82, r.range(10, 16)); this.prop('piperack', x + 14, z - 20, 0, null, 1, 0xb05a22); this.prop('piperack', x + 14, z + 4, 0, null, 1, 0xb05a22); for (let k = 0; k < 3; k++) this.prop('tank', x + 34, z - 32 + k * 15, r() * 6, null, 0.62, r.pick(cols)); }
    else if (t < 0.6) { hall(0, -26, 84, 32, r.range(9, 14)); hall(-28, 26, 28, 30, r.range(8, 18)); this.prop('chimney', x + 6, z + 26, 0, null, r.range(0.7, 1.05)); for (const a of [22, 36]) this.prop('container', x + a, z + 26, 0, null, 1, r.pick([0x7a3a1e, 0x3e5563])); }
    else if (t < 0.82) { for (const [a, b] of [[-28, -28], [0, -28], [28, -28], [-28, 0], [0, 0]]) this.prop('tank', x + a, z + b, r() * 6, null, 1.15, r.pick([0xa8a59c, 0x8b8f90, 0xb08a5a])); hall(24, 26, 34, 26, 8); this.prop('piperack', x - 22, z + 30, 1.57, null, 1, 0x4d7e8c); }
    else { hall(-24, -24, 34, 34, 12); hall(24, 24, 34, 34, 15); for (let k = 0; k < 10; k++) this.prop(r.chance(0.5) ? 'crate' : 'barrel', x + r.range(8, 42), z - r.range(8, 42), r() * 6, null, 1, 0x7b6a48); }
  }

  _harbor(i, j, x, z, r) {
    this._slab(i, j, 3); const c = [0xa8432a, 0x2f5d73, 0x7a7f86, 0x3f6b4a, 0xb77a2c, 0x5b4a78, 0x8c2f2f];
    if (i === 9 || i === 11) { // quay with cranes
      const s = i === 9 ? 1 : -1; const yaw = s > 0 ? 0 : Math.PI; const cx = x + s * 30; this.props.add('crane', cx, 0.2, z, yaw, 1, r.pick([0xb5521c, 0x2c6a80, 0xc09a2a])); for (const a of [-9, 9]) for (const b of [-9, 9]) this.phys.add({ x: cx + a, z: z + b, hx: 1.8, hz: 1.1, y0: 0, y1: 33, tag: 'crane' });
      this._stacks(x - s * 22, z, 3, 6, r, c); return;
    }
    if (r.chance(0.55)) { this._stacks(x, z, 6, 6, r, c); } else { this.vol(x, z - 22, 82, 38, 0.2, r.range(9, 13), 3, r.pick([0x55707c, 0x86796a])); this.roofStuff(x, z - 22, 82, 38, 11, false); this._stacks(x, z + 26, 5, 2, r, c); }
  }
  _stacks(x, z, nx, nz, r, c) { // container rows with drivable aisles
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz / 2; b++) { const h = r.int(0, 4); const px = x + (a - (nx - 1) / 2) * 14 + (a % 2 ? -4.2 : 0), pz = z + (b - (nz / 2 - 1) / 2) * 27; for (let k = 0; k < h; k++) { const t = r.pick(c); this.props.add('container', px, 0.2 + k * 2.68, pz, r.chance(0.5) ? 0 : Math.PI, 1, t); } if (h) { this.phys.add({ x: px, z: pz, hx: 1.25, hz: 6.15, y0: 0, y1: 0.2 + h * 2.68, tag: 'container' }); this.map.push({ t: 'bld', x: px, z: pz, hx: 1.6, hz: 6, h: 5 }); } }
    for (let k = 0; k < 3; k++) this.prop('crate', x + r.range(-18, 18), z + 13.5, r() * 6, null, 1, 0x7b6a48);
  }

  _suburb(i, j, x, z, r) {
    const cols = [0xb7a58f, 0x98a3a4, 0xa88672, 0x84918a, 0xc3b9a4]; const tunnel = (j === 0 || j === 1) && i >= 4 && i <= 7;
    if (tunnel || r.chance(0.2)) { this._slab(i, j, 2); for (let k = 0; k < 24; k++) { const a = r.range(-44, 44), b = r.range(-40, 40); this.prop(r.chance(0.5) ? 'pine' : 'tree', x + a, z + b, r() * 6, null, r.range(0.9, 1.7)); } if (!tunnel) this.solid({ x, z, hx: 7, hz: 14, y0: 0, ya: 0.2, yb: 4.2, yaw: r.pick([0, 1.571]) }, 3, 2, 'ramp'); return; }
    this._slab(i, j, r.chance(0.5) ? 1 : 2); const n = r.int(2, 4); for (let k = 0; k < n; k++) { const a = (k % 2 ? 1 : -1) * 25, b = (k > 1 ? 1 : -1) * 25; this.tower(x + a, z + b, r.range(20, 34), r.range(18, 32), r.range(8, 24), r.pick([1, 2, 4, 4]), r.pick(cols), { sign: 0.8 }); } for (let k = 0; k < 5; k++) this.prop(r.chance(0.7) ? 'sedan' : 'van', x + r.range(-7, 7), z - 38 + k * 16, r.pick([1.57, -1.57]), null, 1, r.pick(CARS));
    if (r.chance(0.6)) this.prop('billboard', x + r.pick([-1, 1]) * 2, z + 42, r.pick([0, Math.PI])) && this._bill();
  }
  _bill() { const o = this.props.types.billboard.list.at(-1); const c = Math.cos(o.yaw), s = Math.sin(o.yaw); this.sign(16 + this.r.int(0, 7), o.x + s * -0.16, o.y + 11.6, o.z + c * -0.16, o.yaw, 12.1, 6.1); this.phys.add({ x: o.x, z: o.z, hx: 4.9, hz: 0.6, yaw: o.yaw, y0: 0, y1: 1, off: true, tag: 'sign' }); for (const e of [-4.4, 4.4]) this.phys.add({ x: o.x + e * c - 0.5 * s, z: o.z - e * s - 0.5 * c, hx: 0.4, hz: 0.4, yaw: o.yaw, y0: 0, y1: 9, tag: 'sign' }); }

  _energyLot(i, j, x, z, r) {
    this._slab(i, j, 4);
    if (i === 2 && j === 9) { // HELIOS station, mission 3
      this.poi.station = [x, z]; this.props.add('reactor', x, 0.2, z, 0, 1, 0xc7ccd0); this.stationBox = this.phys.add({ x, z, hx: 6.6, hz: 6.6, y0: 0, y1: 17, tag: 'station' }); this.map.push({ t: 'bld', x, z, hx: 7, hz: 7, h: 16 });
      for (const [a, b] of [[-36, -36], [36, -36], [-36, 36], [36, 36]]) this.prop('coil', x + a, z + b, 0, null, 0.85, 0x9aa4ad); for (const [a, b, y] of [[-24, 0, 1.57], [24, 0, 1.57], [0, -24, 0], [0, 24, 0]]) for (const k of [-1, 1]) this.prop('barrier', x + a + (y ? 0 : k * 3.4), z + b + (y ? k * 3.4 : 0), y ? 0 : 1.57); return;
    }
    const t = r(); if (t < 0.45) { this.tower(x, z, r.range(34, 46), r.range(34, 46), r.range(24, 62), 5, 0x3c444c, { glow: 1.3 }); for (const [a, b] of [[-37, -37], [37, 37], [-37, 37], [37, -37]]) this.prop('coil', x + a, z + b, 0, null, 0.8, 0x8b959e); }
    else if (t < 0.8) { for (const a of [-26, 0, 26]) for (const b of [-26, 26]) this.prop('coil', x + a, z + b, 0, null, 1.1, r.pick([0x8b959e, 0xb0652c])); this.vol(x, z, 70, 14, 0.2, 9, 5, 0x3c444c, { glow: 1.1, hue: 0.1 }); }
    else { this.vol(x - 20, z, 40, 76, 0.2, 16, 5, 0x474f57, { glow: 1, hue: 0.3 }); this.prop('tank', x + 26, z - 22, 0, null, 1.2, 0xb9bec2); this.prop('tank', x + 26, z + 22, 0, null, 1.2, 0xb9bec2); }
    for (const s of [-1, 1]) this.S.box({ x: x + s * 46.5, z, hx: 0.55, hz: 44, y0: 0.2, y1: 1.25 }, 4, i % 2), this.phys.add({ x: x + s * 46.5, z, hx: 0.55, hz: 44, y0: 0, y1: 1.25, tag: 'conduit' });
  }

  _energy() { // boss arena dressing
    const { x, z } = ARENA; this.poi.arena = [x, z]; this.poi.pylons = [0, 1, 2, 3].map((k) => { const a = Math.PI / 4 + k * Math.PI / 2; return [x + Math.cos(a) * 104, z + Math.sin(a) * 104]; });
    for (let k = 0; k < 16; k++) { const a = (k + 0.5) / 16 * 6.283, px = x + Math.cos(a) * 158, pz = z + Math.sin(a) * 158; if (pz > 740) continue; this.vol(px, pz, 9, 5, 0, 13 + (k % 3) * 5, 5, 0x39414a, { yaw: Math.PI / 2 - a, glow: 1.6, hue: 0.3, cap: false }); }
    for (const s of [-1, 1]) for (const q of [-1, 1]) { const px = x + s * 205, pz = z + q * 140; this.vol(px, pz, 40, 44, 0, 46, 5, 0x3a4149, { glow: 1.8, hue: q > 0 ? 0.3 : 0.1 }); this.props.add('mast', px, 46, pz, 0, 1.5); this.props.add('pylon', px - s * 34, 0, pz, 1.57, 1.2); }
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) this.S.box({ x: x + s * 192, z: z - 60 + k * 60, hx: 0.8, hz: 26, y0: 0, y1: 1.4 }, 4, 1), this.phys.add({ x: x + s * 192, z: z - 60 + k * 60, hx: 0.8, hz: 26, y0: 0, y1: 1.4, tag: 'conduit' });
  }

  _street() { // lamps, signals, parked cars, trees and clutter along every road
    const r = this.r, ok = (x, z) => !this.phys.isWater(x, z) && !this.phys.blocked(x, z, 1.2, 0.2, 6, 0.3) && !(Math.abs(x) < 236 && z > 388) && this.phys.ceiling(x, z, 1) > 12;
    for (let k = -5; k <= 5; k++) for (const s of [-1, 1]) for (let q = -23; q <= 23; q++) { // both axes share the 31.25 m rhythm used by the light pools
      const a = k * PITCH + s * 12.75, b = (q + 0.5) * 31.25; if (Math.abs(b) > 738) continue;
      if (ok(a, b)) this.prop('lamp', a, b, s > 0 ? 0 : Math.PI); if (ok(b, a)) this.prop('lamp', b, a, s > 0 ? -Math.PI / 2 : Math.PI / 2);
      if (r.chance(0.30)) { const c = b + r.range(-7, 7), t = a - s * 2.6; const near = Math.abs(((c % PITCH) + PITCH) % PITCH); if (near > 24 && near < 101 && ok(t, c) && Math.abs(c) < 700) this.prop(r.chance(0.72) ? 'sedan' : 'van', t, c, s > 0 ? Math.PI : 0, null, 1, r.pick(CARS)); }
      if (r.chance(0.26)) { const c = b + r.range(-7, 7), t = a - s * 2.6; const near = Math.abs(((c % PITCH) + PITCH) % PITCH); if (near > 24 && near < 101 && ok(c, t) && Math.abs(c) < 700) this.prop(r.chance(0.72) ? 'sedan' : 'van', c, t, s > 0 ? Math.PI / 2 : -Math.PI / 2, null, 1, r.pick(CARS)); }
      const o = a + s * 2.2, m = b + 15.6; for (const [px, pz] of [[o, m], [m, o]]) { if (!ok(px, pz) || Math.abs(m - Math.round(m / PITCH) * PITCH) < 17 || Math.abs(m) > 735) continue; const D = districtAt(px, pz); const w = r(); if (D === 'downtown' || D === 'highway') { if (w < 0.62) this.prop('tree', px, pz, r() * 6, null, r.range(0.85, 1.2)); else if (w < 0.72) this.prop('bench', px, pz, px === o ? (s > 0 ? 1.57 : -1.57) : 0); else if (w < 0.82) this.prop('bin', px, pz); else if (w < 0.9) this.prop('hydrant', px, pz); } else if (w < 0.2) this.prop('barrel', px, pz); else if (w < 0.36) this.prop('crate', px, pz, r() * 6, null, 1, 0x7b6a48); else if (w < 0.44) this.prop('barrier', px, pz, px === o ? 0 : 1.57); }
    }
    for (let a = -4; a <= 4; a++) for (let b = -4; b <= 2; b++) { const x = a * PITCH, z = b * PITCH; if (z < -376) continue; if (ok(x + 13, z + 13)) this.prop('signal', x + 13, z + 13, 0); if (ok(x - 13, z - 13)) this.prop('signal', x - 13, z - 13, Math.PI); }
    for (const [x, z, yaw] of [[125, 190, 0], [-250, 60, Math.PI], [-60, 250, Math.PI / 2], [-500, 190, 0], [380, -125, 0], [250, -310, 0]]) { this.solid({ x, z, hx: 4.2, hz: 9, yaw, y0: 0, ya: 0.02, yb: 3.1 }, 3, 2, 'ramp'); this.kickers.push([x, z, yaw]); const c = Math.cos(yaw), s = Math.sin(yaw); for (const e of [-1, 1]) this.prop('cone', x + e * 5.4 * c - s * 10, z - e * 5.4 * s - c * 10); }
  }

  _edge() { // city limit: retaining wall
    const B = 750; for (const s of [-1, 1]) { this.solid({ x: 0, z: s * (B + 1.5), hx: B + 3, hz: 1.5, y0: -1, y1: 9 }, 3, 0, 'edge'); this.solid({ x: s * (B + 1.5), z: 0, hx: 1.5, hz: B, y0: -1, y1: 9 }, 3, 0, 'edge'); this.S.box({ x: 0, z: s * (B + 0.02), hx: B, hz: 0.12, y0: 0.2, y1: 1.6 }, 3, 2); this.S.box({ x: s * (B + 0.02), z: 0, hx: 0.12, hz: B, y0: 0.2, y1: 1.6 }, 3, 2); this.S.box({ x: 0, z: s * (B - 0.2), hx: B, hz: 0.1, y0: 7.2, y1: 7.7 }, 4, 0); this.S.box({ x: s * (B - 0.2), z: 0, hx: 0.1, hz: B, y0: 7.2, y1: 7.7 }, 4, 0); for (const q of [-1, 1]) this.phys.add({ x: q > 0 ? 0 : s * (B + 5), z: q > 0 ? s * (B + 5) : 0, hx: q > 0 ? B : 3, hz: q > 0 ? 3 : B, y0: -1, y1: 300, tag: 'edge' }); }
  }

  _skyline() {
    const r = this.r; for (let k = 0; k < 230; k++) { const a = r() * 6.283, R = r.range(880, 1750), x = Math.cos(a) * R, z = Math.sin(a) * R; if (Math.max(Math.abs(x), Math.abs(z)) < 800) continue; const h = r.range(30, 130) + (r.chance(0.16) ? r.range(80, 190) : 0), w = r.range(26, 62); this.vol(x, z, w, r.range(26, 62), -0.5, h, r.pick([0, 1, 2, 5]), r.pick([0x7f8a94, 0x9b948a, 0x666f78]), { solid: false, cap: false, yaw: r() * 3, glow: r.chance(0.3) ? 1 : 0 }); if (r.chance(0.4)) this.vol(x, z, w * 0.6, w * 0.6, h - 0.5, h * 0.3, 0, 0x7f8a94, { solid: false, cap: false }); }
  }

  _finish() {
    const g = this.S.build(); this.ground = new THREE.Mesh(g, groundMaterial()); this.ground.receiveShadow = true; this.ground.castShadow = true; this.ground.frustumCulled = false; this.ground.name = 'ground'; this.scene.add(this.ground); this.S = null;
    const n = this.fac.length, box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0); const sz = new Float32Array(n * 3), fa = new Float32Array(n * 4), co = new Float32Array(n * 3); const M = this.facades = new THREE.InstancedMesh(box, facadeMaterial(), n), c = new THREE.Color();
    this.fac.forEach((f, i) => { _q.setFromAxisAngle(_up, f.yaw); _m.compose(_p.set(f.x, f.y, f.z), _q, _s.set(f.w, f.h, f.d)); M.setMatrixAt(i, _m); sz.set([f.w, f.h, f.d], i * 3); fa.set([f.st, f.seed, f.hue, f.glow], i * 4); c.set(f.col); co.set([c.r, c.g, c.b], i * 3); if (f.st !== 7 && Math.max(Math.abs(f.x), Math.abs(f.z)) < 750 && f.y < 12) this.map.push({ t: 'bld', x: f.x, z: f.z, hx: f.w / 2, hz: f.d / 2, yaw: f.yaw, h: f.h }); });
    box.setAttribute('iSize', new THREE.InstancedBufferAttribute(sz, 3)); box.setAttribute('iFac', new THREE.InstancedBufferAttribute(fa, 4)); box.setAttribute('iCol', new THREE.InstancedBufferAttribute(co, 3)); M.castShadow = M.receiveShadow = true; M.frustumCulled = false; M.name = 'facades'; this.scene.add(M); this.fac = null;
    const m = this.signs.length, sb = new THREE.BoxGeometry(1, 1, 1); const uv = new Float32Array(m * 4), sd = new Float32Array(m); const G = this.signMesh = new THREE.InstancedMesh(sb, signMaterial(signAtlas()), m); this.signs.forEach((s, i) => { _q.setFromAxisAngle(_up, s.yaw); _m.compose(_p.set(s.x, s.y, s.z), _q, _s.set(s.w, s.h, 0.45)); G.setMatrixAt(i, _m); uv.set(signUv(s.i), i * 4); sd[i] = s.seed; }); sb.setAttribute('iUv', new THREE.InstancedBufferAttribute(uv, 4)); sb.setAttribute('iSeed', new THREE.InstancedBufferAttribute(sd, 1)); G.frustumCulled = false; G.name = 'signs'; this.scene.add(G); this.signs = null;
  }

  /* Coarse occupancy for AI path fields */
  _nav() { const C = this.navCell = 6.25, N = this.navN = 240, g = this.nav = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = -WORLD + (i + 0.5) * C, z = -WORLD + (j + 0.5) * C; const w = this.phys.isWater(x, z) && this.phys.ground(x, z, 1, 1) < -1; g[j * N + i] = w || this.phys.blocked(x, z, 2.5, 0.2, 6, 1.3) ? 1 : 0; } }
  navBlocked(x, z) { const i = Math.floor((x + WORLD) / this.navCell), j = Math.floor((z + WORLD) / this.navCell); return i < 0 || j < 0 || i >= this.navN || j >= this.navN || this.nav[j * this.navN + i] === 1; }
  /** Nearest free cell centre around a point. */
  free(x, z, minR = 0, maxR = 40, rand = Math.random) { for (let k = 0; k < 60; k++) { const a = rand() * 6.283, d = minR + (maxR - minR) * Math.min(1, (k + 6) / 40) * rand(); const px = clamp(x + Math.cos(a) * d, -738, 738), pz = clamp(z + Math.sin(a) * d, -738, 738); if (!this.navBlocked(px, pz)) return [px, pz]; } return [x, z]; }
}
const CARS = [0xd8d8d4, 0x2a2d31, 0x8c9298, 0x8a1f1a, 0x1f3f66, 0xc07a20, 0x3c5a48, 0xe6e2d6, 0x515860];
