import * as THREE from 'three';

/**
 * Forge - a hard-surface geometry builder.
 *
 * Every primitive is emitted with micro bevels whose vertices keep the normal of the
 * neighbouring flat faces ("face weighted normals"). Flat faces stay flat, edges catch light,
 * and the shader can detect edges for paint wear because the interpolated normal gets
 * shorter than 1 across a bevel.
 *
 * All vertices are written in the local space of the current bone, so one skinned mesh can
 * carry the complete machine in a single draw call.
 */
const _v = new THREE.Vector3();
const _n = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
// Pre-rotations that re-aim primitives without touching the caller's own rotation.
const PRE = {
  x: new THREE.Matrix4().makeRotationZ(-Math.PI / 2),
  z: new THREE.Matrix4().makeRotationX(Math.PI / 2),
  side: new THREE.Matrix4().makeRotationY(Math.PI / 2),
  deck: new THREE.Matrix4().makeRotationX(-Math.PI / 2),
};

export class Forge {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.mid = [];
    this.bone = [];
    this.idx = [];
    this.boneIndex = 0;
    this.material = 0;
    this.base = new THREE.Matrix4();
    this.baseFlip = false;
    this.cur = new THREE.Matrix4();
    this.curN = new THREE.Matrix3();
    this.flip = false;
  }

  /** Select the bone that receives the following primitives. side=-1 mirrors on X. */
  into(boneIndex, side = 1, scale = 1) {
    this.boneIndex = boneIndex;
    this.base.makeScale(side * scale, scale, scale);
    this.baseFlip = side < 0;
    return this;
  }

  _begin(o) {
    const p = o.p || [0, 0, 0];
    const r = o.r || [0, 0, 0];
    const s = o.s || 1;
    _e.set(r[0], r[1], r[2], o.order || 'YXZ');
    _q.setFromEuler(_e);
    if (typeof s === 'number') _s.set(s, s, s); else _s.set(s[0], s[1], s[2]);
    _m.compose(_p.set(p[0], p[1], p[2]), _q, _s);
    this.cur.multiplyMatrices(this.base, _m);
    if (o.pre) this.cur.multiply(o.pre);
    this.curN.getNormalMatrix(this.cur);
    this.flip = this.cur.determinant() < 0;
    this.mat = o.m !== undefined ? o.m : this.material;
  }

  vert(x, y, z, nx, ny, nz) {
    _v.set(x, y, z).applyMatrix4(this.cur);
    _n.set(nx, ny, nz).applyMatrix3(this.curN).normalize();
    this.pos.push(_v.x, _v.y, _v.z);
    this.nor.push(_n.x, _n.y, _n.z);
    this.mid.push(this.mat);
    this.bone.push(this.boneIndex);
    return this.pos.length / 3 - 1;
  }

  tri(a, b, c) { if (this.flip) this.idx.push(a, c, b); else this.idx.push(a, b, c); }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }

  /**
   * Beveled hexahedron from 8 corners ordered by bits x|y<<1|z<<2.
   */
  hexa(c, o = {}) {
    this._begin(o);
    const b = o.b !== undefined ? o.b : 0.03;
    const at = (i) => c[i];
    // Faces: corner loops (CCW seen from outside).
    const faces = [
      [1, 3, 7, 5], // +x
      [0, 4, 6, 2], // -x
      [2, 6, 7, 3], // +y
      [0, 1, 5, 4], // -y
      [4, 5, 7, 6], // +z
      [0, 2, 3, 1], // -z
    ];
    const vid = [];
    const dir = (i, j, len, out) => {
      const A = at(i), B = at(j);
      out.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
      const l = out.length() || 1;
      out.multiplyScalar(Math.min(len, l * 0.45) / l);
      return out;
    };
    for (let f = 0; f < 6; f++) {
      const L = faces[f];
      const P0 = at(L[0]), P1 = at(L[1]), P2 = at(L[2]), P3 = at(L[3]);
      _a.set(P2[0] - P0[0], P2[1] - P0[1], P2[2] - P0[2]);
      _b.set(P3[0] - P1[0], P3[1] - P1[1], P3[2] - P1[2]);
      const nrm = new THREE.Vector3().crossVectors(_a, _b).normalize();
      vid[f] = {};
      for (let k = 0; k < 4; k++) {
        const i = L[k], nx = L[(k + 1) % 4], pv = L[(k + 3) % 4];
        dir(i, nx, b, _a); dir(i, pv, b, _b);
        const A = at(i);
        vid[f][i] = this.vert(A[0] + _a.x + _b.x, A[1] + _a.y + _b.y, A[2] + _a.z + _b.z, nrm.x, nrm.y, nrm.z);
      }
      this.quad(vid[f][L[0]], vid[f][L[1]], vid[f][L[2]], vid[f][L[3]]);
    }
    if (b <= 0) return this;
    // Edge bevels: for each directed edge of each face find the face with the opposite edge.
    for (let f = 0; f < 6; f++) {
      const L = faces[f];
      for (let k = 0; k < 4; k++) {
        const i = L[k], j = L[(k + 1) % 4];
        for (let g = f + 1; g < 6; g++) {
          const M = faces[g];
          for (let h = 0; h < 4; h++) {
            if (M[h] === j && M[(h + 1) % 4] === i) this.quad(vid[f][j], vid[f][i], vid[g][i], vid[g][j]);
          }
        }
      }
    }
    // Corner triangles.
    const cx = [1, 0], cy = [3, 2], cz = [5, 4];
    for (let i = 0; i < 8; i++) {
      const fx = i & 1 ? 0 : 1, fy = i & 2 ? 2 : 3, fz = i & 4 ? 4 : 5;
      const sign = ((i & 1) ? 1 : -1) * ((i & 2) ? 1 : -1) * ((i & 4) ? 1 : -1);
      if (sign > 0) this.tri(vid[fx][i], vid[fy][i], vid[fz][i]);
      else this.tri(vid[fx][i], vid[fz][i], vid[fy][i]);
    }
    return this;
  }

  /**
   * Beveled box. Options: b bevel, t:[sx,sz] top scale, sh:[dx,dz] top shift,
   * f:[sx,sy] front (+z) scale, fs:[dx,dy] front shift, p/r placement, m material.
   */
  box(w, h, d, o = {}) {
    const t = o.t || [1, 1], sh = o.sh || [0, 0], f = o.f || [1, 1], fs = o.fs || [0, 0];
    const c = [];
    for (let i = 0; i < 8; i++) {
      let x = (i & 1 ? 0.5 : -0.5) * w, y = (i & 2 ? 0.5 : -0.5) * h, z = (i & 4 ? 0.5 : -0.5) * d;
      if (i & 4) { x = x * f[0] + fs[0]; y = y * f[1] + fs[1]; }
      if (i & 2) { x = x * t[0] + sh[0]; z = z * t[1] + sh[1]; }
      c.push([x, y, z]);
    }
    return this.hexa(c, o);
  }

  /** Offset a closed polygon inward by d (mitred). Polygon must be CCW. */
  static inset(poly, d) {
    if (!d) return poly;
    const n = poly.length, out = [];
    for (let i = 0; i < n; i++) {
      const p0 = poly[(i + n - 1) % n], p1 = poly[i], p2 = poly[(i + 1) % n];
      let ax = p1[0] - p0[0], ay = p1[1] - p0[1], bx = p2[0] - p1[0], by = p2[1] - p1[1];
      const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1;
      ax /= la; ay /= la; bx /= lb; by /= lb;
      const n1x = -ay, n1y = ax, n2x = -by, n2y = bx;
      const den = 1 + n1x * n2x + n1y * n2y;
      const k = d / Math.max(den, 0.35);
      out.push([p1[0] + (n1x + n2x) * k, p1[1] + (n1y + n2y) * k]);
    }
    return out;
  }

  static ccw(poly) {
    let a = 0;
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length];
      a += p[0] * q[1] - q[0] * p[1];
    }
    return a < 0 ? poly.slice().reverse() : poly;
  }

  /**
   * Armor plate: polygon in XY extruded along Z (centred), with optional wide front chamfer.
   * o.b micro bevel, o.ch [inset, depth] front chamfer, o.bch same for the back.
   */
  plate(poly, depth, o = {}) {
    this._begin(o);
    poly = Forge.ccw(poly);
    const b = o.b !== undefined ? o.b : 0.02;
    const h = depth / 2;
    const prof = [];
    if (o.bch) { prof.push([o.bch[0], -h], [0, -h + o.bch[1]]); } else prof.push([0, -h]);
    if (o.ch) { prof.push([0, h - o.ch[1]], [o.ch[0], h]); } else prof.push([0, h]);
    this._extrude(poly, prof, b, o.noBack);
    return this;
  }

  _extrude(poly, prof, b, noBack) {
    const n = poly.length;
    const segs = [];
    for (let k = 0; k < prof.length - 1; k++) {
      const [i0, z0] = prof[k], [i1, z1] = prof[k + 1];
      const l = Math.hypot(i1 - i0, z1 - z0) || 1;
      const e = Math.min(b, l * 0.45) / l;
      segs.push({
        a: [i0 + (i1 - i0) * e, z0 + (z1 - z0) * e],
        b: [i1 - (i1 - i0) * e, z1 - (z1 - z0) * e],
        di: (i1 - i0) / l, dz: (z1 - z0) / l,
      });
    }
    const rings = new Map();
    const ring = (i) => { const k = i.toFixed(5); if (!rings.has(k)) rings.set(k, Forge.inset(poly, i)); return rings.get(k); };
    const first = prof[0], last = prof[prof.length - 1];
    // Caps
    const capIdx = [];
    for (const [cap, inset, z, nz] of [[0, first[0] + b, first[1], -1], [1, last[0] + b, last[1], 1]]) {
      const R = ring(inset);
      const ids = R.map((p) => this.vert(p[0], p[1], z, 0, 0, nz));
      capIdx[cap] = ids;
      if (cap === 0 && noBack) continue;
      const tris = THREE.ShapeUtils.triangulateShape(R.map((p) => new THREE.Vector2(p[0], p[1])), []);
      for (const t of tris) {
        // triangulateShape preserves CCW order for CCW contours
        if (nz > 0) this.tri(ids[t[0]], ids[t[1]], ids[t[2]]);
        else this.tri(ids[t[0]], ids[t[2]], ids[t[1]]);
      }
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const ex = poly[j][0] - poly[i][0], ey = poly[j][1] - poly[i][1];
      const l = Math.hypot(ex, ey) || 1;
      const ox = ey / l, oy = -ex / l; // outward
      let prev = [capIdx[0][i], capIdx[0][j]];
      for (const s of segs) {
        const nx = ox * s.dz, ny = oy * s.dz, nz = s.di;
        const Ra = ring(s.a[0]), Rb = ring(s.b[0]);
        const a0 = this.vert(Ra[i][0], Ra[i][1], s.a[1], nx, ny, nz);
        const a1 = this.vert(Ra[j][0], Ra[j][1], s.a[1], nx, ny, nz);
        const b0 = this.vert(Rb[i][0], Rb[i][1], s.b[1], nx, ny, nz);
        const b1 = this.vert(Rb[j][0], Rb[j][1], s.b[1], nx, ny, nz);
        this.quad(prev[0], prev[1], a1, a0);
        this.quad(a0, a1, b1, b0);
        prev = [b0, b1];
      }
      this.quad(prev[0], prev[1], capIdx[1][j], capIdx[1][i]);
    }
  }

  /**
   * Surface of revolution around Y from a (r, y) profile listed bottom to top on the outside.
   * Corners get micro bevels, the surface is smooth around the axis.
   */
  lathe(profile, seg = 16, o = {}) {
    this._begin(o);
    const b = o.b !== undefined ? o.b : 0.015;
    const a0 = o.a0 || 0, a1 = o.a1 !== undefined ? o.a1 : Math.PI * 2;
    const rows = [];
    for (let k = 0; k < profile.length - 1; k++) {
      const [r0, y0] = profile[k], [r1, y1] = profile[k + 1];
      const l = Math.hypot(r1 - r0, y1 - y0);
      if (l < 1e-6) continue;
      const nr = (y1 - y0) / l, ny = -(r1 - r0) / l;
      const e0 = k === 0 ? 0 : Math.min(b, l * 0.45) / l;
      const e1 = k === profile.length - 2 ? 0 : Math.min(b, l * 0.45) / l;
      rows.push([r0 + (r1 - r0) * e0, y0 + (y1 - y0) * e0, nr, ny]);
      rows.push([r1 - (r1 - r0) * e1, y1 - (y1 - y0) * e1, nr, ny]);
    }
    const start = this.pos.length / 3;
    for (const [r, y, nr, ny] of rows) {
      for (let i = 0; i <= seg; i++) {
        const a = a0 + (a1 - a0) * (i / seg), s = Math.sin(a), c = Math.cos(a);
        this.vert(s * r, y, c * r, s * nr, ny, c * nr);
      }
    }
    for (let k = 0; k < rows.length - 1; k++) {
      for (let i = 0; i < seg; i++) {
        const A = start + k * (seg + 1) + i, B = A + 1, C = A + seg + 1, D = C + 1;
        if (rows[k][0] > 1e-5) this.tri(A, B, D);
        if (rows[k + 1][0] > 1e-5) this.tri(A, D, C);
      }
    }
    return this;
  }

  /** Capped cylinder along Y, centred. axis:'x'|'z' reorients it. */
  cyl(r0, r1, h, seg = 14, o = {}) {
    const oo = { ...o, pre: PRE[o.axis] };
    return this.lathe([[0, -h / 2], [r0, -h / 2], [r1, h / 2], [0, h / 2]], seg, oo);
  }

  /** Hollow ring / pipe along Y, centred. */
  ring(rOut, rIn, h, seg = 18, o = {}) {
    const oo = { ...o, pre: PRE[o.axis] };
    return this.lathe([[rIn, -h / 2], [rOut, -h / 2], [rOut, h / 2], [rIn, h / 2], [rIn, -h / 2]], seg, oo);
  }

  sphere(r, seg = 14, o = {}) {
    const p = [];
    const n = Math.max(5, Math.round(seg / 2));
    for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (Math.PI * i) / n; p.push([Math.cos(a) * r, Math.sin(a) * r]); }
    p[0][0] = 0; p[n][0] = 0;
    this._begin(o);
    const start = this.pos.length / 3;
    for (const [pr, py] of p) for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      this.vert(Math.sin(a) * pr, py, Math.cos(a) * pr, Math.sin(a) * pr / r, py / r, Math.cos(a) * pr / r);
    }
    for (let k = 0; k < n; k++) for (let i = 0; i < seg; i++) {
      const A = start + k * (seg + 1) + i, B = A + 1, C = A + seg + 1, D = C + 1;
      if (k > 0) this.tri(A, B, D);
      if (k < n - 1) this.tri(A, D, C);
    }
    return this;
  }

  /** Cable / hose through points. */
  tube(points, r, o = {}) {
    this._begin(o);
    const seg = o.seg || 6;
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const n = o.n || Math.max(4, points.length * 3);
    const fr = curve.computeFrenetFrames(n, false);
    const start = this.pos.length / 3;
    for (let k = 0; k <= n; k++) {
      curve.getPointAt(k / n, _c);
      const N = fr.normals[k], B = fr.binormals[k];
      for (let i = 0; i <= seg; i++) {
        const a = (i / seg) * Math.PI * 2, s = Math.sin(a), c = Math.cos(a);
        const nx = N.x * c + B.x * s, ny = N.y * c + B.y * s, nz = N.z * c + B.z * s;
        this.vert(_c.x + nx * r, _c.y + ny * r, _c.z + nz * r, nx, ny, nz);
      }
    }
    for (let k = 0; k < n; k++) for (let i = 0; i < seg; i++) {
      const A = start + k * (seg + 1) + i, B = A + 1, C = A + seg + 1, D = C + 1;
      this.quad(A, B, D, C);
    }
    return this;
  }

  /** Toothed gear, axis along X by default. */
  gear(r, w, teeth, o = {}) {
    const poly = [];
    for (let i = 0; i < teeth; i++) for (const [k, q] of [[-0.3, 0.86], [-0.18, 1], [0.18, 1], [0.3, 0.86]]) {
      const a = ((i + k) / teeth) * Math.PI * 2; poly.push([Math.cos(a) * r * q, Math.sin(a) * r * q]);
    }
    return this.side(poly, w, { b: 0.008, ...o });
  }

  /** Hex bolt head facing +Z by default (use r to aim). */
  bolt(r, o = {}) {
    const oo = { b: r * 0.2, ...o };
    const rot = o.r || [0, 0, 0];
    oo.r = rot;
    const poly = [];
    for (let i = 0; i < 6; i++) poly.push([Math.cos(i * Math.PI / 3) * r, Math.sin(i * Math.PI / 3) * r]);
    oo.noBack = true;
    return this.plate(poly, r * 0.8, oo);
  }

  /** Arc shell (fender, wheel arch, shoulder cap): annulus sector in YZ, extruded along X. */
  arch(rOut, rIn, width, a0, a1, seg, o = {}) {
    const poly = [];
    for (let i = 0; i <= seg; i++) { const a = a0 + (a1 - a0) * i / seg; poly.push([Math.cos(a) * rOut, Math.sin(a) * rOut]); }
    for (let i = seg; i >= 0; i--) { const a = a0 + (a1 - a0) * i / seg; poly.push([Math.cos(a) * rIn, Math.sin(a) * rIn]); }
    return this.side(poly, width, o);
  }

  /** Plate drawn in the YZ plane (points [z, y]), thickness along X, chamfered face towards +X. */
  side(points, thickness, o = {}) {
    return this.plate(points.map((p) => [-p[0], p[1]]), thickness, { ...o, pre: PRE.side });
  }

  /** Plate drawn in the XZ plane (points [x, z]), thickness along Y, chamfered face up. */
  deck(points, thickness, o = {}) {
    return this.plate(points.map((p) => [p[0], -p[1]]), thickness, { ...o, pre: PRE.deck });
  }

  get vertexCount() { return this.pos.length / 3; }
  get triangleCount() { return this.idx.length / 3; }

  build({ skinned = true } = {}) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('aMid', new THREE.Float32BufferAttribute(this.mid, 1));
    g.setAttribute('aAO', new THREE.BufferAttribute(new Uint8Array(this.pos.length / 3 * 2).fill(255), 2, true));
    if (skinned) {
      const si = new Uint16Array(this.pos.length / 3 * 4);
      for (let i = 0; i < this.bone.length; i++) si[i * 4] = this.bone[i];
      g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
    }
    const n = this.pos.length / 3;
    g.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(this.idx) : new Uint16Array(this.idx), 1));
    return g;
  }
}
