import * as THREE from 'three';
import { Forge } from './core/Forge.js';
import { PARTS, MAT, DIM, wheel } from './TitanGeometry.js';
import { Palette, createMachineMaterial, bakeAO } from './core/Surface.js';
import { ease, clamp01, lerp } from './core/math.js';

/** Total length of the transformation, seconds. */
export const TRANSFORM_TIME = 0.8;

const AX = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) };
/** Quaternion from successive rotations about the PARENT axes: R('x', 90, 'z', 10) = rotX then rotZ. */
export function R(...a) {
  const q = new THREE.Quaternion(), t = new THREE.Quaternion();
  for (let i = 0; i < a.length; i += 2) { t.setFromAxisAngle(AX[a[i]], (a[i + 1] * Math.PI) / 180); q.premultiply(t); }
  return q;
}

/**
 * The shared mechanical rig. Every row is one physical component used by BOTH forms:
 *   robot pose, vehicle pose, parent pivot, timing window (seconds on the vehicle->robot
 *   clock), easing curve and an optional travel arc that keeps parts from cutting through
 *   each other. `lr` rows are built for the left (+X) side and mirrored.
 */
const T = [
  // name, parent, geometry, lr, robot [p, q], vehicle [p, q], window, easing, arc
  { n: 'pelvis', par: null, g: 'pelvis', r: [[0, 3.98, 0]], v: [[0, 1.15, -0.45]], w: [0.12, 0.46], e: 'inOut' },
  { n: 'deck', par: 'pelvis', g: 'deck', r: [[0, 0.16, -0.5], R('x', -80)], v: [[0, 0.52, -0.02]], w: [0.06, 0.36], arc: [0, 0.35, -0.2] },
  { n: 'spine', par: 'pelvis', g: 'spine', r: [[0, 0.3, 0]], v: [[0, 0.28, 0.0], R('x', 90)], w: [0.18, 0.48], e: 'inOutStrong' },
  { n: 'torso', par: 'spine', g: 'torso', r: [[0, 1.35, 0]], v: [[0, 1.35, 0], R('x', -90)], w: [0.18, 0.48], e: 'inOutStrong' },
  { n: 'reactor', par: 'torso', g: 'reactor', r: [[0, 0.32, 0.74], R('x', -4)], v: [[0, 0.24, 0.42]], w: [0.44, 0.62], e: 'latch' },

  { n: 'roof', par: 'torso', g: 'roof', r: [[0, 0.22, -0.98], R('x', -93)], v: [[0, 1.52, -0.66]], w: [0.14, 0.46], e: 'inOut', arc: [0, 0.75, -0.75] },
  { n: 'windshield', par: 'roof', g: 'windshield', r: [[0, -0.2, 0.62], R('x', 178)], v: [[0, -0.02, 0.69], R('x', 45)], w: [0.06, 0.3], e: 'inOut' },
  { n: 'sideWin', par: 'roof', g: 'sideWin', lr: 1, r: [[0.8, -0.2, 0], R('z', -86)], v: [[0.83, -0.05, 0.02], R('z', 5)], w: [0.05, 0.26], e: 'inOut' },
  { n: 'door', par: 'torso', g: 'door', lr: 1, r: [[0.9, -0.28, -0.12], R('x', -90, 'y', 6, 'z', -14)], v: [[0.93, 0.02, 0.02]], w: [0.08, 0.4], e: 'inOut', arc: [0.42, 0.05, -0.1] },

  { n: 'hood', par: 'torso', g: 'hood', lr: 1, r: [[0.21, 0.82, 0.68], R('x', 103, 'y', 13, 'z', 0)], v: [[0, 0.52, 0.86], R('x', 6)], w: [0.22, 0.52], e: 'inOut', arc: [0.12, 0.15, 0.35] },
  { n: 'nose', par: 'hood', g: 'nose', lr: 1, r: [[0, -0.12, 1.32], R('x', 84)], v: [[0, 0, 1.45]], w: [0.16, 0.42], e: 'inOut' },

  { n: 'clav', par: 'torso', g: 'clav', lr: 1, r: [[0.86, 0.74, -0.02]], v: [[0.5, 0.45, 0.05], R('z', -84)], w: [0.3, 0.54], e: 'inOut' },
  { n: 'fender', par: 'torso', g: 'fender', lr: 1, r: [[1.92, 0.74, -0.02], R('x', -10, 'z', -10)], v: [[1.28, -0.81, 1.74]], w: [0.32, 0.6], e: 'inOut', arc: [0.55, 0.35, 0.25] },
  { n: 'corner', par: 'fender', g: 'corner', lr: 1, r: [[0.06, 0.34, 0.86], R('x', 72)], v: [[0.0, 0.06, 0.95]], w: [0.42, 0.64], e: 'inOut', arc: [0, 0.15, 0.25] },
  { n: 'carrierF', par: 'torso', g: 'carrierF', lr: 1, r: [[1.16, 0.18, -1.12], R('y', 90, 'x', -8)], v: [[1.28, -0.81, 1.74]], w: [0.26, 0.56], e: 'inOut', arc: [0.85, 0.1, 0.0] },
  { n: 'wheelF', par: 'carrierF', g: 'wheel', lr: 1, r: [[0, 0, 0]], v: [[0, 0, 0]], w: [0, 0.1] },

  { n: 'upper', par: 'torso', g: 'upper', lr: 1, r: [[1.92, 0.74, -0.02]], v: [[1.34, -0.2, 0.86], R('x', 90)], w: [0.34, 0.62], e: 'inOut', arc: [0.4, 0, 0] },
  { n: 'fore', par: 'upper', g: 'fore', lr: 1, r: [[0, -DIM.upper, 0]], v: [[0, -1.18, 0]], w: [0.4, 0.65], e: 'inOut' },
  { n: 'hand', par: 'fore', g: 'hand', lr: 1, r: [[0, -DIM.fore, 0]], v: [[-0.02, -0.98, 0]], w: [0.5, 0.69], e: 'latch' },

  { n: 'collar', par: 'torso', g: 'collar', lr: 1, r: [[0.34, 0.96, -0.06], R('z', -8)], v: [[0.24, 0.3, -0.2]], w: [0.5, 0.68], e: 'latch' },
  { n: 'neck', par: 'torso', g: 'neck', r: [[0, 1.06, 0.04]], v: [[0, 0.3, -0.25]], w: [0.55, 0.72], e: 'latch' },
  { n: 'head', par: 'neck', g: 'head', r: [[0, 0.3, 0.02]], v: [[0, 0.16, 0], R('x', 12)], w: [0.57, 0.75], e: 'latch' },

  { n: 'thigh', par: 'pelvis', g: 'thigh', lr: 1, r: [[0.74, -0.1, 0]], v: [[0.55, -0.02, -0.1], R('x', 90)], w: [0.1, 0.4], e: 'inOut', arc: [0.12, 0, 0] },
  { n: 'shin', par: 'thigh', g: 'shin', lr: 1, r: [[0, -DIM.thigh, 0]], v: [[0, -DIM.thigh, 0]], w: [0.12, 0.42], e: 'inOut' },
  { n: 'knee', par: 'shin', g: 'knee', lr: 1, r: [[0, 0.02, 0.02]], v: [[0, -0.12, -0.16]], w: [0.28, 0.44], e: 'latch' },
  { n: 'foot', par: 'shin', g: 'foot', lr: 1, r: [[0, -DIM.shin, 0]], v: [[0, -1.78, 0]], w: [0.14, 0.38], e: 'inOut' },
  { n: 'toe', par: 'foot', g: 'toe', lr: 1, r: [[0, -0.28, 0.44]], v: [[0, -0.24, 0.5], R('x', -88)], w: [0.14, 0.34], e: 'inOut' },
  { n: 'carrierM', par: 'shin', g: 'carrierRear', lr: 1, r: [[0.70, -0.98, -0.08], R('y', 5)], v: [[0.76, -0.16, 0.53]], w: [0.08, 0.34], e: 'inOut', arc: [0.34, 0, 0] },
  { n: 'wheelM', par: 'carrierM', g: 'wheel', lr: 1, r: [[0, 0, 0]], v: [[0, 0, 0]], w: [0, 0.1] },
  { n: 'carrierR', par: 'shin', g: 'carrierRear', lr: 1, r: [[0.04, -0.94, -1.0], R('y', 90)], v: [[0.76, -1.56, 0.53]], w: [0.08, 0.36], e: 'inOut', arc: [0.75, 0, -0.2] },
  { n: 'wheelR', par: 'carrierR', g: 'wheel', lr: 1, r: [[0, 0, 0]], v: [[0, 0, 0]], w: [0, 0.1] },
  { n: 'skirt', par: 'pelvis', g: 'skirt', lr: 1, r: [[1.04, 0.16, 0.0], R('z', 12)], v: [[0.98, -0.06, 0.02], R('x', 90)], w: [0.06, 0.34], e: 'inOut', arc: [0.2, 0.1, 0] },

  { n: 'booster', par: 'torso', g: 'booster', lr: 1, r: [[0.36, -0.42, -0.72], R('x', 78, 'z', 6)], v: [[0.44, 0.4, -1.42]], w: [0.28, 0.54], e: 'inOut', arc: [0, 0.2, -0.45] },
  { n: 'turret', par: 'torso', g: 'turretBase', r: [[-0.62, 1.02, -0.72], R('x', -8)], v: [[0, 0.72, -1.42]], w: [0.34, 0.62], e: 'inOut', arc: [0, 0.6, -0.3] },
  { n: 'turretGun', par: 'turret', g: 'turretGun', r: [[0, 0.34, 0]], v: [[0, 0.34, 0]], w: [0.34, 0.62] },

  // Arm weapons live inside the gauntlets
  { n: 'cannon', par: 'foreR', g: 'cannon', r: [[-0.02, -0.55, 0.46]], v: [[-0.02, -0.42, 0.2]], w: [0.5, 0.7], e: 'inOut', mirrorGeo: true },
  { n: 'bladeBase', par: 'foreL', g: 'bladeBase', r: [[0.02, -0.7, 0.44]], v: [[0.02, -0.62, 0.18]], w: [0.5, 0.7], e: 'inOut' },
  { n: 'blade', par: 'bladeBase', g: 'blade', r: [[0, -0.86, 0]], v: [[0, -0.5, 0]], w: [0.5, 0.7] },
];

const FINGERS = [-0.165, -0.055, 0.055, 0.165];

/** Hydraulic rams spanning two bones: [boneA, anchorA, boneB, anchorB] (left side, mirrored). */
const RAMS = [
  ['pelvis', [0.42, 0.18, 0.12], 'thigh', [0.12, -0.62, 0.34], true],
  ['thigh', [0.1, -0.7, -0.42], 'shin', [0.1, -0.42, -0.36], true],
  ['shin', [0.24, -1.25, 0.2], 'foot', [0.2, -0.14, 0.3], true],
  ['upper', [0.0, -0.55, 0.32], 'fore', [0.0, -0.36, 0.36], true],
  ['pelvis', [0.32, 0.18, 0.2], 'torso', [0.36, -0.34, 0.34], true],
  ['torso', [0.55, 0.3, 0.42], 'upper', [-0.1, -0.42, 0.24], true],
];

export function titanPalette() {
  const p = [];
  p[MAT.PEARL] = { c: 0xd6d8d6, metal: 0.38, rough: 0.38, wear: 1.0, detail: 0.85, coat: 0.85 };
  p[MAT.ORANGE] = { c: 0xe8700f, metal: 0.5, rough: 0.4, wear: 1.0, detail: 0.6, coat: 0.9 };
  p[MAT.GRAPHITE] = { c: 0x2a2e33, metal: 0.86, rough: 0.42, wear: 0.7, detail: 0.9, coat: 0 };
  p[MAT.ALU] = { c: 0xb9bdc2, metal: 1.0, rough: 0.3, wear: 0.3, detail: 0.15, coat: 0 };
  p[MAT.DARK] = { c: 0x121417, metal: 0.8, rough: 0.5, wear: 0.45, detail: 0.6, coat: 0 };
  p[MAT.RUBBER] = { c: 0x0e0e0f, metal: 0.0, rough: 0.86, wear: 0.0, detail: 0.0, coat: 0 };
  p[MAT.CARBON] = { c: 0x17181a, metal: 0.4, rough: 0.35, wear: 0.1, detail: 0.3, coat: 0.7 };
  p[MAT.GLASS] = { c: 0x05080b, metal: 0.55, rough: 0.05, wear: 0.0, detail: 0.0, coat: 1 };
  p[MAT.CYAN] = { c: 0x021014, metal: 0, rough: 0.4, e: 0x08b4e8, ei: 2.6, wear: 0, detail: 0 };
  p[MAT.VISOR] = { c: 0x021014, metal: 0, rough: 0.15, e: 0x10c4f0, ei: 3.0, wear: 0, detail: 0 };
  p[MAT.REACTOR] = { c: 0x021014, metal: 0, rough: 0.2, e: 0x22ccf4, ei: 3.2, wear: 0, detail: 0 };
  p[MAT.HEAD] = { c: 0x222222, metal: 0, rough: 0.2, e: 0xdff4ff, ei: 3.5, wear: 0, detail: 0 };
  p[MAT.BRAKE] = { c: 0x1a0202, metal: 0, rough: 0.3, e: 0xff1c0a, ei: 1.2, wear: 0, detail: 0 };
  p[MAT.THRUST] = { c: 0x05080a, metal: 0, rough: 0.5, e: 0x3fc8ff, ei: 0.4, wear: 0, detail: 0 };
  p[MAT.PLASMA] = { c: 0x001018, metal: 0, rough: 0.5, e: 0x5feaff, ei: 9, wear: 0, detail: 0 };
  p[MAT.AMBER] = { c: 0x140800, metal: 0, rough: 0.4, e: 0xff8a1e, ei: 2.5, wear: 0, detail: 0 };
  p[MAT.STEEL] = { c: 0x8a8f95, metal: 1.0, rough: 0.22, wear: 0.2, detail: 0, coat: 0 };
  return new Palette(p);
}

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
const _p = new THREE.Vector3(), _p2 = new THREE.Vector3(), _one = new THREE.Vector3(1, 1, 1);
const _m = new THREE.Matrix4(), _y = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);

const mirrorP = (p) => [-p[0], p[1], p[2]];
const mirrorQ = (q) => new THREE.Quaternion(q.x, -q.y, -q.z, q.w);

let sharedGeometry = null;

export class MechanicalRig {
  constructor() {
    this.bones = [];
    this.index = {};
    this._buildBones();
    this.palette = titanPalette();
    this.material = createMachineMaterial(this.palette, { coat: true, key: 'titan' });
    this.uniforms = this.material.userData.uniforms;
    this.uniforms.uDirt.value = 0.85;
    if (!sharedGeometry) sharedGeometry = this._buildGeometry();
    this.geometry = sharedGeometry;
    this.three = this.bones.map(() => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; return b; });
    const id = new THREE.Matrix4();
    this.skeleton = new THREE.Skeleton(this.three, this.three.map(() => id));
    this.mesh = new THREE.SkinnedMesh(this.geometry, this.material);
    this.mesh.bind(this.skeleton, id);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 9);
    this.mesh.boundingBox = new THREE.Box3();
    this.mesh.matrixAutoUpdate = false;

    this.root = new THREE.Matrix4();     // world transform of the machine frame
    this.tau = 0;                         // 0 = truck, TRANSFORM_TIME = robot
    this.contactLift = 0;
    // Per-bone animation overrides. Robot layer: additive to the robot rest pose.
    for (const b of this.bones) {
      b.aq = new THREE.Quaternion(); b.ap = new THREE.Vector3(); b.hasA = false;
      b.uq = new THREE.Quaternion(); b.up = new THREE.Vector3(); b.hasU = false; // truck layer
      b.scaleY = 1;
    }
    this.pose(TRANSFORM_TIME);
  }

  _add(def) {
    const b = {
      name: def.name, parent: def.parent === null ? -1 : this.index[def.parent], side: def.side || 0, geo: def.geo,
      rp: new THREE.Vector3(...def.rp), rq: def.rq || new THREE.Quaternion(),
      vp: new THREE.Vector3(...def.vp), vq: def.vq || new THREE.Quaternion(),
      w: def.w || [0, TRANSFORM_TIME], ease: ease[def.e || 'inOut'], arc: def.arc ? new THREE.Vector3(...def.arc) : null,
      f: 1, local: new THREE.Matrix4(), m: new THREE.Matrix4(), i: this.bones.length, ram: null, mirrorGeo: def.mirrorGeo,
    };
    if (b.parent === undefined) throw new Error('rig parent missing: ' + def.name + ' -> ' + def.parent);
    this.index[def.name] = b.i;
    this.bones.push(b);
    return b;
  }

  _buildBones() {
    const lrSet = new Set(T.filter((t) => t.lr).map((t) => t.n));
    for (const t of T) {
      const rp = t.r[0], rq = t.r[1] || new THREE.Quaternion(), vp = t.v[0], vq = t.v[1] || new THREE.Quaternion();
      if (!t.lr) {
        this._add({ name: t.n, parent: t.par, geo: t.g, rp, rq, vp, vq, w: t.w, e: t.e, arc: t.arc, mirrorGeo: t.mirrorGeo });
        continue;
      }
      for (const s of [1, -1]) {
        const sx = s > 0 ? 'L' : 'R';
        const par = lrSet.has(t.par) ? t.par + sx : t.par;
        // Right side runs a few hundredths later: overlapping, not robotic-symmetric, motion.
        const d = s > 0 ? 0 : 0.012;
        this._add({
          name: t.n + sx, parent: par, side: s, geo: t.g,
          rp: s > 0 ? rp : mirrorP(rp), rq: s > 0 ? rq : mirrorQ(rq), vp: s > 0 ? vp : mirrorP(vp), vq: s > 0 ? vq : mirrorQ(vq),
          w: [Math.min(t.w[0] + d, TRANSFORM_TIME - 0.02), Math.min(t.w[1] + d, TRANSFORM_TIME)], e: t.e, arc: t.arc ? (s > 0 ? t.arc : mirrorP(t.arc)) : null,
        });
      }
    }
    for (const s of [1, -1]) {
      const sx = s > 0 ? 'L' : 'R';
      FINGERS.forEach((z, i) => {
        const w = [0.56 + i * 0.015, 0.7 + i * 0.015];
        const curl = s > 0 ? R('z', -80) : mirrorQ(R('z', -80));
        this._add({ name: 'fa' + i + sx, parent: 'hand' + sx, side: s, geo: 'finger1', rp: [0.03 * s, -0.42, z], vp: [0.03 * s, -0.42, z], vq: curl, w });
        this._add({ name: 'fb' + i + sx, parent: 'fa' + i + sx, side: s, geo: 'finger2', rp: [0, -0.25, 0], vp: [0, -0.25, 0], vq: curl, w });
      });
      const tq = s > 0 ? R('x', -38, 'y', 25) : mirrorQ(R('x', -38, 'y', 25));
      this._add({ name: 'ta' + sx, parent: 'hand' + sx, side: s, geo: 'thumb1', rp: [-0.03 * s, -0.16, 0.22], rq: tq, vp: [-0.03 * s, -0.16, 0.2], w: [0.58, 0.74] });
      this._add({ name: 'tb' + sx, parent: 'ta' + sx, side: s, geo: 'thumb2', rp: [0, -0.2, 0], vp: [0, -0.2, 0], w: [0.58, 0.74] });
    }
    // Hydraulic rams (solved every frame from their two anchors)
    this.rams = [];
    RAMS.forEach(([a, pa, b, pb, lr], k) => {
      for (const s of lr ? [1, -1] : [1]) {
        const sx = s > 0 ? 'L' : 'R';
        const na = this.index[a] !== undefined ? a : a + sx, nb = this.index[b] !== undefined ? b : b + sx;
        const A = this._add({ name: `ramA${k}${sx}`, parent: null, geo: 'ramA', rp: [0, 0, 0], vp: [0, 0, 0] });
        const B = this._add({ name: `ramB${k}${sx}`, parent: null, geo: 'ramB', rp: [0, 0, 0], vp: [0, 0, 0] });
        A.ram = B.ram = true;
        this.rams.push({ A, B, a: this.index[na], b: this.index[nb], pa: new THREE.Vector3(pa[0] * s, pa[1], pa[2]), pb: new THREE.Vector3(pb[0] * s, pb[1], pb[2]) });
      }
    });
  }

  _buildGeometry() {
    const f = new Forge();
    for (const b of this.bones) {
      f.into(b.i, b.side < 0 || b.mirrorGeo ? -1 : 1, b.geo === 'head' ? 1.14 : 1);
      if (b.geo === 'wheel') wheel(f); else PARTS[b.geo](f);
    }
    const g = f.build();
    this.stats = { vertices: f.vertexCount, triangles: f.triangleCount };
    g.userData.stats = this.stats;
    // Bake ambient occlusion for both forms.
    this.root = new THREE.Matrix4();
    for (const b of this.bones) { b.aq = new THREE.Quaternion(); b.ap = new THREE.Vector3(); b.uq = new THREE.Quaternion(); b.up = new THREE.Vector3(); b.scaleY = 1; }
    this.contactLift = 0;
    this._solve(TRANSFORM_TIME); bakeAO(g, this.bones.map((b) => b.m), 0);
    this._solve(0); bakeAO(g, this.bones.map((b) => b.m), 1);
    return g;
  }

  bone(name) { return this.bones[this.index[name]]; }

  /** Forward kinematics in machine space for the given transformation clock. */
  _solve(tau) {
    const bones = this.bones;
    for (let i = 0; i < bones.length; i++) {
      const b = bones[i];
      if (b.ram) continue;
      const u = clamp01((tau - b.w[0]) / (b.w[1] - b.w[0]));
      const f = tau >= TRANSFORM_TIME ? 1 : tau <= 0 ? 0 : b.ease(u);
      b.f = f;
      if (f >= 1 && u >= 1) {
        _q.copy(b.rq).multiply(b.aq); _p.copy(b.rp).add(b.ap);
      } else if (f <= 0 && u <= 0) {
        _q.copy(b.vq).multiply(b.uq); _p.copy(b.vp).add(b.up);
      } else {
        _q.copy(b.vq).multiply(b.uq); _q2.copy(b.rq).multiply(b.aq);
        _q.slerp(_q2, f);
        _p.copy(b.vp).add(b.up); _p2.copy(b.rp).add(b.ap);
        _p.x = lerp(_p.x, _p2.x, f); _p.y = lerp(_p.y, _p2.y, f); _p.z = lerp(_p.z, _p2.z, f);
        if (b.arc) _p.addScaledVector(b.arc, Math.sin(Math.PI * clamp01(f)));
      }
      _s.set(1, b.scaleY, 1);
      b.local.compose(_p, _q, _s);
      if (b.parent >= 0) b.m.multiplyMatrices(bones[b.parent].m, b.local); else b.m.copy(b.local);
    }
    for (const r of this.rams) {
      _p.copy(r.pa).applyMatrix4(bones[r.a].m); _p2.copy(r.pb).applyMatrix4(bones[r.b].m);
      _d.subVectors(_p2, _p); const L = _d.length() || 1; _d.multiplyScalar(1 / L);
      _q.setFromUnitVectors(_y, _d);
      r.A.m.compose(_p, _q, _one);
      // Rod is drawn from B towards A; it telescopes into the cylinder.
      _d.negate(); _q.setFromUnitVectors(_y, _d);
      _s.set(1, L < 1.0 ? Math.max(0.3, (L - 0.06) / 0.96) : L > 1.5 ? (L - 0.5) / 0.95 : 1, 1);
      r.B.m.compose(_p2, _q, _s);
    }
  }

  /** Lowest contact point (sole corners, toes, tyre bottoms) in machine space. */
  lowest() {
    let y = 1e9;
    const e = (name, x, py, z) => { const m = this.bones[this.index[name]].m.elements; const v = m[1] * x + m[5] * py + m[9] * z + m[13]; if (v < y) y = v; };
    for (const s of ['L', 'R']) {
      e('foot' + s, 0, -0.5, 0.35); e('foot' + s, 0, -0.5, -0.7); e('toe' + s, 0, -0.25, 0.8);
      for (const w of ['wheelF', 'wheelM', 'wheelR']) {
        const m = this.bones[this.index[w + s]].m.elements;
        // disc of radius R around local X: lowest = centre - R * |horizontal part of axis|
        const ay = m[1]; const v = m[13] - DIM.wheelR * Math.sqrt(Math.max(0, 1 - ay * ay)) - Math.abs(ay) * DIM.wheelW * 0.5;
        if (v < y) y = v;
      }
    }
    return y;
  }

  /**
   * Solve the pose for clock tau and write world matrices.
   * grounded: 0..1 how strongly the machine rests on the ground (legs push the body up).
   */
  pose(tau, grounded = 1) {
    this.tau = tau;
    this._solve(tau);
    let lift = 0;
    if (tau > 0 && tau < TRANSFORM_TIME) {
      const lo = this.lowest();
      const k = Math.min(1, Math.min(tau, TRANSFORM_TIME - tau) / 0.05);
      lift = lo < 0 ? -lo * k : -lo * grounded * k;
    }
    this.contactLift = lift;
    _m.copy(this.root);
    if (lift) { const e = _m.elements; e[12] += e[4] * lift; e[13] += e[5] * lift; e[14] += e[6] * lift; }
    for (let i = 0; i < this.bones.length; i++) this.three[i].matrixWorld.multiplyMatrices(_m, this.bones[i].m);
    this.mesh.boundingSphere.center.setFromMatrixPosition(this.root);
    this.mesh.boundingSphere.center.y += 3;
    this.uniforms.uPose.value = 1 - clamp01((tau - 0.15) / 0.45);
  }

  /** World position of a point in a bone's space. */
  point(name, x, y, z, out) { return out.set(x, y, z).applyMatrix4(this.three[this.index[name]].matrixWorld); }
  dir(name, x, y, z, out) { return out.set(x, y, z).transformDirection(this.three[this.index[name]].matrixWorld); }

  resetLayers() {
    for (const b of this.bones) { b.aq.identity(); b.ap.set(0, 0, 0); b.uq.identity(); b.up.set(0, 0, 0); }
  }
}
