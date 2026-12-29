import * as THREE from 'three';
import { clamp, clamp01, damp, lerp, smooth, smoothstep, angleDelta, Spring, TAU } from './core/math.js';
import { ROBOT } from './RobotController.js';

/* Pose channels. Arm values are authored for the left side; the right side is mirrored. */
const CH = ['px', 'py', 'pz', 'prx', 'pry', 'prz', 'srx', 'sry', 'srz', 'trx', 'try', 'trz', 'hrx', 'hry', 'hrz',
  'uLx', 'uLy', 'uLz', 'fLx', 'fLy', 'hLx', 'hLz', 'cL', 'uRx', 'uRy', 'uRz', 'fRx', 'fRy', 'hRx', 'hRz', 'cR'];
const I = {}; CH.forEach((n, i) => { I[n] = i; });

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _qT = new THREE.Quaternion(), _qP = new THREE.Quaternion();
const _e = new THREE.Euler(0, 0, 0, 'YXZ');
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _hip = new THREE.Vector3(), _ank = new THREE.Vector3();
const _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _n = new THREE.Vector3(), _pole = new THREE.Vector3();
const _m = new THREE.Matrix4();
const A = 1.75, B = 1.85;               // thigh, shin
const BALL = new THREE.Vector3(0, -0.5, 0.5), HEEL = new THREE.Vector3(0, -0.5, -0.66);

/* Attack clips: keys are [time, channel targets]. */
const CLIPS = {
  slash1: { len: 0.46, hit: [0.13, 0.3], keys: [
    [0.0, { uLx: -0.35, uLz: 1.55, uLy: 0.3, fLx: -0.75, sry: 0.75, srx: -0.05, pry: 0.2, uRx: -0.5, fRx: -1.2, py: -0.25 }],
    [0.12, { uLx: -0.6, uLz: 1.7, uLy: 0.35, fLx: -0.7, sry: 0.9, srx: 0, pry: 0.28, uRx: -0.6, fRx: -1.3, py: -0.35 }],
    [0.27, { uLx: -1.55, uLz: -0.45, uLy: -0.2, fLx: -0.12, sry: -0.75, srx: 0.22, pry: -0.3, uRx: 0.5, fRx: -0.9, py: -0.45 }],
    [0.46, { uLx: -1.25, uLz: -0.6, uLy: -0.3, fLx: -0.35, sry: -0.6, srx: 0.15, pry: -0.2, uRx: 0.35, fRx: -0.9, py: -0.3 }]] },
  slash2: { len: 0.44, hit: [0.1, 0.28], keys: [
    [0.0, { uLx: -1.35, uLz: -0.75, uLy: -0.4, fLx: -0.9, sry: -0.8, srx: 0.12, pry: -0.25, uRx: 0.3, fRx: -1, py: -0.35 }],
    [0.1, { uLx: -1.4, uLz: -0.85, uLy: -0.4, fLx: -1.0, sry: -0.95, srx: 0.12, pry: -0.3, uRx: 0.3, fRx: -1, py: -0.4 }],
    [0.25, { uLx: -1.25, uLz: 1.35, uLy: 0.2, fLx: -0.1, sry: 0.7, srx: 0.08, pry: 0.3, uRx: -0.7, fRx: -1.1, py: -0.45 }],
    [0.44, { uLx: -0.9, uLz: 1.3, uLy: 0.2, fLx: -0.4, sry: 0.5, srx: 0.05, pry: 0.2, uRx: -0.5, fRx: -1.1, py: -0.25 }]] },
  slash3: { len: 0.66, hit: [0.22, 0.42], keys: [
    [0.0, { uLx: -2.2, uLz: 0.35, fLx: -0.9, sry: 0.25, srx: -0.2, uRx: -2.0, uRz: 0.3, fRx: -0.9, py: 0 }],
    [0.2, { uLx: -2.95, uLz: 0.2, fLx: -0.8, sry: 0.3, srx: -0.38, uRx: -2.7, uRz: 0.1, fRx: -0.8, py: 0.02 }],
    [0.36, { uLx: -0.85, uLz: 0.0, fLx: -0.08, sry: -0.15, srx: 0.62, uRx: -0.8, uRz: 0, fRx: -0.2, py: -0.95 }],
    [0.66, { uLx: -0.75, uLz: 0.1, fLx: -0.25, sry: -0.1, srx: 0.45, uRx: -0.6, uRz: 0, fRx: -0.4, py: -0.6 }]] },
  shift: { len: 0.7, hit: [0.05, 0.6], keys: [
    [0.0, { uLx: -0.2, uLz: 1.6, uLy: 0.3, fLx: -0.3, sry: 1.0, srx: 0.2, pry: 0.3, uRx: -0.4, uRz: 0.6, fRx: -0.6, py: -1.2 }],
    [0.16, { uLx: -0.6, uLz: 1.8, uLy: 0.35, fLx: -0.3, sry: 1.1, srx: 0.3, pry: 0.4, uRx: -0.4, uRz: 0.7, fRx: -0.6, py: -1.4 }],
    [0.4, { uLx: -1.5, uLz: -0.7, uLy: -0.2, fLx: -0.05, sry: -1.0, srx: 0.35, pry: -0.4, uRx: 0.6, uRz: 0.5, fRx: -0.6, py: -1.4 }],
    [0.7, { uLx: -1.3, uLz: -0.7, fLx: -0.2, sry: -0.8, srx: 0.25, pry: -0.3, uRx: 0.4, uRz: 0.4, fRx: -0.7, py: -0.9 }]] },
};
export const ATTACKS = CLIPS;

export class AnimationSystem {
  constructor(rig, phys) {
    this.rig = rig; this.phys = phys;
    this.c = new Float32Array(CH.length);
    this.out = new Float32Array(CH.length);
    this.first = true;
    this.phase = 0; this.speed = 0; this.state = 'idle'; this.time = 0;
    this.feet = [0, 1].map((i) => ({ i, side: i ? -1 : 1, pos: new THREE.Vector3(), from: new THREE.Vector3(), yaw: 0, fromYaw: 0, swing: -1, pitch: 0, lift: 0, down: true, cur: new THREE.Vector3(), curPitch: 0 }));
    this.crouch = new Spring(150, 15); this.recoil = new Spring(420, 26); this.hitP = new Spring(110, 11); this.hitR = new Spring(110, 11);
    this.w = { move: 0, run: 0, air: 0, slide: 0, aim: 0, melee: 0, shield: 0, death: 0, victory: 0, slam: 0, heavy: 0 };
    this.leanF = 0; this.leanS = 0; this.aimYaw = 0; this.aimPitch = 0; this.armed = 0; this.blade = 0;
    this.vx = 0; this.vz = 0; this.bodyY = 0; this.footfall = [];
    const b = (n) => rig.bone(n);
    this.b = {
      pelvis: b('pelvis'), spine: b('spine'), torso: b('torso'), neck: b('neck'), head: b('head'), hood: [b('hoodL'), b('hoodR')],
      upper: [b('upperL'), b('upperR')], fore: [b('foreL'), b('foreR')], hand: [b('handL'), b('handR')], fender: [b('fenderL'), b('fenderR')],
      thigh: [b('thighL'), b('thighR')], shin: [b('shinL'), b('shinR')], foot: [b('footL'), b('footR')], toe: [b('toeL'), b('toeR')], knee: [b('kneeL'), b('kneeR')],
      skirt: [b('skirtL'), b('skirtR')], cannon: b('cannon'), bladeBase: b('bladeBase'), bladeP: b('blade'), turret: b('turret'), gun: b('turretGun'), deck: b('deck'),
      fa: ['L', 'R'].map((s) => [0, 1, 2, 3].map((i) => b('fa' + i + s))), fb: ['L', 'R'].map((s) => [0, 1, 2, 3].map((i) => b('fb' + i + s))),
      ta: [b('taL'), b('taR')], tb: [b('tbL'), b('tbR')], booster: [b('boosterL'), b('boosterR')],
    };
    this.b.bladeP.scaleY = 0.001;
  }

  /** Snap the feet under the body (spawn, or first frame after truck form). */
  plant(ch) {
    const s = Math.sin(ch.vis.yaw), c = Math.cos(ch.vis.yaw);
    for (const f of this.feet) {
      const ox = f.side * 0.8, oz = f.side * 0.12;
      f.pos.set(ch.vis.x + c * ox + s * oz, 0, ch.vis.z - s * ox + c * oz);
      f.pos.y = this.phys.ground(f.pos.x, f.pos.z, ch.vis.y, 1.2);
      f.yaw = ch.vis.yaw; f.swing = -1; f.pitch = 0; f.down = true; f.cur.copy(f.pos);
    }
    this.phase = 0;
  }

  blend(map, w) { if (w <= 0.001) return; const c = this.c; for (const k in map) { const i = I[k]; c[i] += (map[k] - c[i]) * w; } }
  add(k, v) { this.c[I[k]] += v; }

  sampleClip(clip, t) {
    const K = clip.keys; let a = K[0], b = K[K.length - 1];
    for (let i = 0; i < K.length - 1; i++) if (t >= K[i][0] && t <= K[i + 1][0]) { a = K[i]; b = K[i + 1]; break; }
    const u = b === a ? 1 : smooth((t - a[0]) / (b[0] - a[0] || 1));
    const m = this._clip || (this._clip = {}); for (const k in m) delete m[k];
    for (const k in b[1]) m[k] = lerp(a[1][k] !== undefined ? a[1][k] : b[1][k], b[1][k], u);
    return m;
  }

  update(ch, dt) {
    const c = this.c, w = this.w, rc = ch.robot, vis = ch.vis;
    this.time += dt;
    this.footfall.length = 0;
    const sy = Math.sin(vis.yaw), cy = Math.cos(vis.yaw);
    this.vx = damp(this.vx, ch.body.vel.x, 25, dt); this.vz = damp(this.vz, ch.body.vel.z, 25, dt);
    const speed = Math.hypot(this.vx, this.vz); this.speed = speed;
    const vf = this.vx * sy + this.vz * cy, vs = this.vx * cy - this.vz * sy;
    const grounded = ch.body.grounded;
    const dead = ch.dead;

    /* ---- layer weights ---- */
    const slideT = rc.sliding > 0.45 && grounded ? 1 : 0;
    w.move = damp(w.move, grounded && !slideT ? smoothstep(0.3, 3.5, speed) : 0, 14, dt);
    w.run = damp(w.run, smoothstep(7, 15, speed), 9, dt);
    w.air = damp(w.air, grounded ? 0 : 1, grounded ? 18 : 12, dt);
    w.slide = damp(w.slide, slideT, 12, dt);
    w.aim = damp(w.aim, ch.aimW, 16, dt);
    w.shield = damp(w.shield, ch.shieldOn ? 1 : 0, 14, dt);
    w.death = damp(w.death, dead ? 1 : 0, 2.6, dt);
    w.victory = damp(w.victory, ch.victory ? 1 : 0, 6, dt);
    w.slam = damp(w.slam, rc.slam ? 1 : 0, 20, dt);
    w.heavy = damp(w.heavy, 0, 3.2, dt);
    const atk = ch.attack;
    w.melee = damp(w.melee, atk ? 1 : 0, atk ? 28 : 9, dt);
    if (rc.landImpulseVis > 0) {
      const k = rc.landImpulseVis; this.crouch.kick(-clamp(k * 0.28, 1, 11)); if (k > 34) w.heavy = 1;
      rc.landImpulseVis = 0;
    }
    this.crouch.step(dt); this.recoil.step(dt); this.hitP.step(dt); this.hitR.step(dt);
    const accF = rc.accX * sy + rc.accZ * cy, accS = rc.accX * cy - rc.accZ * sy;
    this.leanF = damp(this.leanF, clamp(accF * 0.0052, -0.24, 0.26), 8, dt);
    this.leanS = damp(this.leanS, clamp(accS * 0.004 + rc.turn * speed * 0.004, -0.2, 0.2), 8, dt);

    this._feet(ch, dt, speed, vf, vs, grounded, slideT);

    /* ---- base: idle ---- */
    const t = this.time, br = Math.sin(t * 1.5), sw = Math.sin(t * 0.72);
    c.fill(0);
    this.blend({ py: -0.1 + br * 0.014, px: sw * 0.035, prz: sw * 0.01, pry: 0.06, srx: 0.02 + br * 0.012, sry: -0.05 + sw * 0.03, trx: 0.015, hrx: 0.02 - br * 0.012, hry: Math.sin(t * 0.31) * 0.22,
      uLx: 0.08, uLz: 0.24 + br * 0.012, uLy: 0.12, fLx: -0.5, hLx: 0, cL: 0.75, uRx: 0.1, uRz: 0.26 - br * 0.012, uRy: 0.12, fRx: -0.62, cR: 0.75 }, 1);

    /* ---- locomotion ---- */
    const p = this.phase * TAU, m = w.move, r = w.run;
    if (m > 0.001) {
      const cs = Math.cos(p), c2 = Math.cos(p * 2 - lerp(0.5, 1.5, r));
      const dirF = speed > 0.5 ? clamp(vf / speed, -1, 1) : 1;
      this.blend({
        py: lerp(-0.2, -0.46, r) - c2 * lerp(0.055, 0.15, r), px: Math.sin(p) * lerp(0.13, 0.05, r), prz: Math.sin(p) * lerp(0.045, 0.06, r),
        pry: -cs * lerp(0.12, 0.2, r) * dirF, prx: 0.05 * r,
        srx: lerp(0.05, 0.24, r) * dirF, sry: cs * lerp(0.2, 0.42, r) * dirF, srz: -Math.sin(p) * lerp(0.03, 0.05, r), trx: 0.03,
        hrx: -0.12 * r, hry: -cs * 0.14 * dirF,
        uLx: cs * lerp(0.42, 0.95, r) * dirF - 0.12 * r, uLz: lerp(0.2, 0.3, r), uLy: 0.1, fLx: lerp(-0.45, -1.35, r) - Math.max(0, -cs) * 0.3 * r, cL: 1.0,
        uRx: -cs * lerp(0.42, 0.95, r) * dirF - 0.12 * r, uRz: lerp(0.22, 0.3, r), uRy: 0.1, fRx: lerp(-0.5, -1.35, r) - Math.max(0, cs) * 0.3 * r, cR: 1.0,
      }, m);
    }
    /* ---- momentum slide ---- */
    this.blend({ py: -1.35, pz: -0.25, pry: 0.35, prx: -0.1, srx: 0.22, sry: 0.25, srz: -0.12, hrx: -0.15, hry: -0.4, uLx: 0.6, uLz: 1.0, fLx: -0.7, cL: 1, uRx: -0.75, uRz: 0.45, fRx: -0.5, cR: 0.3 }, w.slide);
    /* ---- airborne ---- */
    if (w.air > 0.001) {
      const up = smoothstep(-8, 10, ch.body.vel.y);
      this.blend({ py: 0, srx: lerp(0.12, -0.02, up), hrx: lerp(0.18, -0.1, up), uLx: lerp(-0.3, 0.35, up), uLz: lerp(1.05, 0.42, up), fLx: lerp(-0.7, -0.9, up), cL: 0.6, uRx: lerp(-0.1, 0.35, up), uRz: lerp(1.0, 0.45, up), fRx: lerp(-0.7, -0.9, up), cR: 0.6 }, w.air);
    }
    if (w.slam > 0.001) {
      const dive = rc.slam === 2 ? 1 : 0; this.slamK = damp(this.slamK || 0, dive, 22, dt);
      const k = this.slamK;
      this.blend({ srx: lerp(-0.35, 0.6, k), uLx: lerp(-2.9, -1.1, k), uLz: 0.18, fLx: lerp(-0.7, -0.1, k), uRx: lerp(-2.9, -1.1, k), uRz: 0.18, fRx: lerp(-0.7, -0.1, k), cL: 1.3, cR: 1.3, hrx: 0.2 }, w.slam);
    } else this.slamK = 0;
    this.blend({ py: -1.5, srx: 0.62, trx: 0.1, uLx: -0.75, uLz: 0.35, fLx: -0.25, uRx: -0.75, uRz: 0.35, fRx: -0.25, cL: 1.3, cR: 1.3, hrx: -0.25 }, smooth(w.heavy) * (grounded ? 1 : 0));

    /* ---- shield / melee / story poses ---- */
    this.blend({ uLx: -1.25, uLz: -0.1, uLy: -0.55, fLx: -1.25, cL: 1.3, sry: -0.18, srx: 0.1, py: -0.35 }, w.shield * (1 - w.melee));
    if (atk) this.lastAtk = this.sampleClip(CLIPS[atk.name], atk.t);
    if (w.melee > 0.001 && this.lastAtk) { this.blend(this.lastAtk, w.melee); this.blend({ cL: 1.4, cR: 1.2 }, w.melee); }
    this.blend({ srx: -0.14, sry: 0.1, hrx: -0.18, uLx: -2.75, uLz: 0.28, fLx: -0.2, uRx: 0.1, uRz: 0.45, fRx: -1.1, cL: 1.4, cR: 1.4, py: -0.05 }, w.victory);
    if (w.death > 0.001) {
      const k = smooth(w.death), j = Math.sin(t * 38) * 0.02 * (1 - k);
      this.blend({ py: -2.35, pz: -0.35, prx: 0.2, srx: 0.75 + j, srz: 0.12, trx: 0.2, hrx: 0.55, hry: 0.2, uLx: -0.35, uLz: 0.28, fLx: -0.3, uRx: -0.55, uRz: 0.2, fRx: -0.35, cL: 0.4, cR: 0.4 }, k);
    }

    /* ---- additive layers ---- */
    const g = 1 - w.death;
    this.add('py', clamp(this.crouch.x, -1.5, 0.25) * g);
    this.add('srx', (this.leanF + this.hitP.x + Math.max(0, -this.crouch.x) * 0.16 - this.recoil.x * 0.05) * g);
    this.add('srz', (this.leanS + this.hitR.x) * g);
    this.add('prz', this.leanS * 0.4 * g);

    /* ---- write body ---- */
    const o = this.out, k = this.first ? 1 : 1 - Math.exp(-30 * dt); this.first = false;
    for (let i = 0; i < c.length; i++) o[i] += (c[i] - o[i]) * k;
    const O = (n) => o[I[n]], b = this.b;
    // Pelvis follows the average foot height so slopes and curbs do not stretch the legs
    const fl = Math.min(this.feet[0].cur.y, this.feet[1].cur.y) - vis.y;
    this.bodyY = damp(this.bodyY, grounded ? clamp(fl, -1.1, 0.4) : 0, 14, dt);
    b.pelvis.ap.set(O('px'), O('py') + this.bodyY, O('pz'));
    this._set(b.pelvis, O('prx'), O('pry'), O('prz'));
    const twist = w.aim * clamp(angleDelta(vis.yaw, ch.aimYaw), -0.8, 0.8) * 0.5;
    this._set(b.spine, O('srx') - w.aim * ch.aimPitch * 0.25, O('sry') * (1 - w.aim * 0.7) + twist, O('srz'));
    this._set(b.torso, O('trx'), O('try'), O('trz'));
    this._set(b.neck, 0, 0, 0);

    // Orientation of the torso in the machine frame (for aiming)
    _qP.copy(b.pelvis.aq).multiply(b.spine.aq); _qT.copy(_qP).multiply(b.torso.aq);
    _q2.copy(_qT).invert();
    const ay = angleDelta(vis.yaw, ch.aimYaw), ap = ch.aimPitch;
    _v.set(Math.sin(ay) * Math.cos(ap), Math.sin(ap), Math.cos(ay) * Math.cos(ap)).applyQuaternion(_q2); // aim direction in torso space
    const look = Math.max(w.aim, 0.0);
    const hy = Math.atan2(_v.x, _v.z), hp = -Math.asin(clamp(_v.y, -1, 1));
    this._set(b.head, lerp(O('hrx'), clamp(hp, -0.6, 0.6), look), lerp(O('hry'), clamp(hy, -1.1, 1.1), look), O('hrz'));

    // Arms
    for (let i = 0; i < 2; i++) {
      const s = i ? -1 : 1, S = i ? 'R' : 'L';
      _q.setFromEuler(_e.set(O('u' + S + 'x'), O('u' + S + 'y') * s, O('u' + S + 'z') * s));
      let fx = O('f' + S + 'x'), fy = O('f' + S + 'y') * s;
      if (i === 1 && w.aim > 0.001) {
        // Right arm: point -Y of the arm along the aim direction, elbow slightly bent under recoil
        _y.copy(_v).negate(); _x.set(1, 0, 0).addScaledVector(_y, -_y.x).normalize(); _z.crossVectors(_x, _y);
        _m.makeBasis(_x, _y, _z); _q2.setFromRotationMatrix(_m);
        _n.set(1, 0, 0); _q2.multiply(_qP.setFromAxisAngle(_n, 0.1 + this.recoil.x * 0.25));
        _q.slerp(_q2, w.aim); fx = lerp(fx, -0.1 - this.recoil.x * 0.35, w.aim); fy *= 1 - w.aim;
      }
      b.upper[i].aq.copy(_q);
      // The pauldron follows the shoulder part of the way and shoulders shrug outwards
      _q2.identity().slerp(_q, 0.5); b.fender[i].aq.copy(_q2);
      this._set(b.fore[i], fx, fy, 0);
      this._set(b.hand[i], O('h' + S + 'x'), 0, O('h' + S + 'z') * s);
      const curl = clamp(O('c' + S), 0, 1.5);
      for (let j = 0; j < 4; j++) { this._set(b.fa[i][j], 0, 0, -s * curl * (0.92 + j * 0.05)); this._set(b.fb[i][j], 0, 0, -s * curl * 1.05); }
      this._set(b.tb[i], 0, 0, -s * curl * 0.5);
      this._set(b.skirt[i], clamp(-this.hipAngle(i) * 0.35, -0.5, 0.35), 0, s * (0.05 + w.slide * 0.3));
      this._set(b.booster[i], (rc.thrust > 0.1 ? 0.12 : 0) + (w.move * w.run) * 0.18, 0, 0);
      b.hood[i].ap.set(0, 0, br * 0.004);
    }
    this._set(b.deck, clamp(-w.run * 0.28 - w.air * 0.2, -0.5, 0.1), 0, 0);

    // Weapons
    this.armed = damp(this.armed, ch.aimW > 0.05 ? 1 : 0, 14, dt);
    b.cannon.ap.set(0, 0.42 * (1 - this.armed) + this.recoil.x * 0.16, 0);
    this.blade = damp(this.blade, ch.bladeOn ? 1 : 0, ch.bladeOn ? 26 : 12, dt);
    b.bladeBase.ap.set(0, 0.45 * (1 - this.blade), 0);
    b.bladeP.scaleY = Math.max(0.001, this.blade);
    this.aimTurret(ch, _v);

    // Legs
    for (const f of this.feet) this._leg(ch, f);
    this._name(ch, speed, vf, vs, grounded);
  }

  /** Turret tracks the aim in both forms (dir is in torso space). */
  aimTurret(ch, dir) {
    const b = this.b, yaw = clamp(Math.atan2(dir.x, dir.z), -2.6, 2.6), pit = clamp(-Math.asin(clamp(dir.y, -1, 1)), -0.7, 0.25);
    _q.setFromEuler(_e.set(0, yaw, 0)); b.turret.aq.copy(_q); b.turret.uq.copy(_q);
    _q.setFromEuler(_e.set(pit, 0, 0)); b.gun.aq.copy(_q); b.gun.uq.copy(_q);
  }

  hipAngle(i) { return this.feet[i].hipA || 0; }

  _set(b, x, y, z) { b.aq.setFromEuler(_e.set(x, y, z)); }

  /* World-space foot planting: a stance foot never moves, a swing foot travels to where the
     body will be. This is what prevents foot sliding at any speed or turn rate. */
  _feet(ch, dt, speed, vf, vs, grounded, slide) {
    const vis = ch.vis, P = this.phys, sy = Math.sin(vis.yaw), cy = Math.cos(vis.yaw);
    const moving = speed > 1.1 && grounded && !slide && !ch.dead;
    const S = 3.2 + speed * 0.62;                                     // metres per full cycle
    const D = lerp(0.62, 0.3, smoothstep(4, 20, speed));              // stance fraction
    const T = S / Math.max(speed, 1.6);
    if (moving) this.phase = (this.phase + dt / T) % 1;
    const wide = lerp(0.78, 0.5, smoothstep(5, 18, speed));
    for (const f of this.feet) {
      const other = this.feet[1 - f.i];
      if (!grounded || slide || ch.dead) {
        // Follow the body; re-plant on landing
        const ox = f.side * (slide ? 1.05 : ch.dead ? 1.0 : 0.72), oz = slide ? (f.side > 0 ? 1.75 : -1.45) : ch.dead ? (f.side > 0 ? 0.9 : -1.2) : f.side > 0 ? 0.55 : -0.5;
        const tx = vis.x + cy * ox + sy * oz, tz = vis.z - sy * ox + cy * oz;
        const k = 1 - Math.exp(-(slide || !grounded ? 30 : 6) * dt);
        f.pos.x += ch.body.vel.x * dt * (ch.dead ? 0 : 1); f.pos.z += ch.body.vel.z * dt * (ch.dead ? 0 : 1);
        f.pos.x += (tx - f.pos.x) * k; f.pos.z += (tz - f.pos.z) * k;
        f.pos.y = grounded ? P.ground(f.pos.x, f.pos.z, vis.y, 1.2) : vis.y;
        f.yaw = vis.yaw + (slide ? f.side * 0.25 : 0); f.swing = -1; f.down = grounded;
        f.lift = damp(f.lift, grounded ? 0 : (f.side > 0 ? 0.95 : 0.35) * smoothstep(-14, 8, ch.body.vel.y) + 0.12, 12, dt);
        f.pitch = damp(f.pitch, grounded ? 0 : 0.35, 12, dt);
        f.cur.copy(f.pos); f.cur.y += f.lift; f.curPitch = f.pitch;
        continue;
      }
      let sw = -1;                                                    // swing progress or -1
      if (moving) {
        const ph = (this.phase + (f.i ? 0.5 : 0)) % 1;
        if (ph >= D) {
          sw = (ph - D) / (1 - D);
          if (f.swing < 0) { f.from.copy(f.pos); f.fromYaw = f.yaw; }
          const remain = (1 - sw) * (1 - D) * T, ahead = remain + T * D * 0.5;
          // Predict yaw so turning steps land aligned
          const yw = vis.yaw + clamp(ch.robot.turn, -4, 4) * remain * 0.8, s2 = Math.sin(yw), c2 = Math.cos(yw);
          const ox = f.side * wide;
          const tx = vis.x + ch.body.vel.x * ahead + c2 * ox, tz = vis.z + ch.body.vel.z * ahead - s2 * ox;
          const e = smooth(sw);
          f.pos.x = lerp(f.from.x, tx, e); f.pos.z = lerp(f.from.z, tz, e);
          const gy = P.ground(f.pos.x, f.pos.z, vis.y, 1.3);
          f.pos.y = lerp(f.from.y, gy, e);
          f.yaw = f.fromYaw + angleDelta(f.fromYaw, yw) * e;
          f.lift = Math.sin(Math.PI * Math.pow(sw, 0.85)) * lerp(0.42, 1.25, smoothstep(4, 20, speed));
          f.pitch = lerp(0.75, 0, smoothstep(0, 0.45, sw)) - 0.28 * smoothstep(0.55, 0.95, sw) * (vf > -0.5 ? 1 : 0);
        } else {
          if (f.swing >= 0) { this._step(ch, f, speed); f.pos.y = P.ground(f.pos.x, f.pos.z, vis.y, 1.3); }
          const st = ph / D;
          f.lift = 0;
          f.pitch = st < 0.18 ? lerp(-0.28, 0, st / 0.18) * (vf > -0.5 ? 1 : 0) : smoothstep(0.55, 1, st) * 0.75;
        }
      } else {
        // Standing: re-step only when the stance is badly off
        const ox = f.side * 0.8, oz = f.side * 0.14;
        const tx = vis.x + cy * ox + sy * oz, tz = vis.z - sy * ox + cy * oz;
        const err = Math.hypot(tx - f.pos.x, tz - f.pos.z), ey = Math.abs(angleDelta(f.yaw, vis.yaw));
        if (f.swing >= 0) sw = Math.min(1, f.swing + dt / 0.26);
        else if ((err > 0.55 || ey > 0.42) && other.swing < 0) { sw = 0; f.from.copy(f.pos); f.fromYaw = f.yaw; }
        if (sw >= 0) {
          const e = smooth(sw);
          f.pos.x = lerp(f.from.x, tx, e); f.pos.z = lerp(f.from.z, tz, e);
          f.pos.y = lerp(f.from.y, P.ground(f.pos.x, f.pos.z, vis.y, 1.3), e);
          f.yaw = f.fromYaw + angleDelta(f.fromYaw, vis.yaw) * e;
          f.lift = Math.sin(Math.PI * sw) * 0.34; f.pitch = damp(f.pitch, 0, 12, dt);
          if (sw >= 1) { sw = -1; this._step(ch, f, 3); }
        } else { f.lift = damp(f.lift, 0, 16, dt); f.pitch = damp(f.pitch, 0, 10, dt); }
      }
      f.swing = sw; f.down = sw < 0;
      f.cur.copy(f.pos); f.cur.y += f.lift; f.curPitch = f.pitch;
    }
  }

  _step(ch, f, speed) { this.footfall.push({ x: f.pos.x, y: f.pos.y, z: f.pos.z, k: clamp01(speed / ROBOT.sprint), side: f.side }); }

  /** Analytic two-bone IK in the machine frame. */
  _leg(ch, f) {
    const b = this.b, i = f.i, vis = ch.vis;
    const sy = Math.sin(vis.yaw), cy = Math.cos(vis.yaw);
    const dx = f.cur.x - vis.x, dz = f.cur.z - vis.z;
    const lx = dx * cy - dz * sy, lz = dx * sy + dz * cy, ly = f.cur.y - vis.y;
    const fy = angleDelta(vis.yaw, f.yaw), pit = f.curPitch;
    // Ankle from the pivot (ball for toe-off, heel for strike)
    const piv = pit >= 0 ? BALL : HEEL;
    _q.setFromEuler(_e.set(pit, fy, 0));
    _q2.setFromEuler(_e.set(0, fy, 0));
    _ank.copy(piv).applyQuaternion(_q2);                // pivot relative to the flat ankle
    _v.copy(piv).applyQuaternion(_q);
    _ank.sub(_v); _ank.x += lx; _ank.y += ly + 0.5; _ank.z += lz - 0.05;
    // Hip in the machine frame
    _hip.copy(b.thigh[i].rp).applyQuaternion(b.pelvis.aq).add(b.pelvis.rp).add(b.pelvis.ap);
    _n.subVectors(_ank, _hip);
    let L = _n.length(); _n.multiplyScalar(1 / (L || 1));
    const max = A + B - 0.015; const over = L > max; if (over) L = max;
    if (L < 0.7) L = 0.7;
    const cosK = clamp((A * A + B * B - L * L) / (2 * A * B), -1, 1), bend = Math.PI - Math.acos(cosK);
    const cosH = clamp((A * A + L * L - B * B) / (2 * A * L), -1, 1), h = Math.acos(cosH);
    // Pole: knee points forward, turned out with the foot
    _pole.set(Math.sin(fy * 0.6 + f.side * 0.16), 0.0, Math.cos(fy * 0.6 + f.side * 0.16)).applyQuaternion(b.pelvis.aq);
    _pole.addScaledVector(_n, -_pole.dot(_n)).normalize();
    _y.copy(_n).multiplyScalar(-Math.cos(h)).addScaledVector(_pole, -Math.sin(h)); // -thigh direction
    _x.crossVectors(_y, _pole).normalize(); _z.crossVectors(_x, _y);
    _m.makeBasis(_x, _y, _z); _q2.setFromRotationMatrix(_m);                   // thigh orientation, machine frame
    b.thigh[i].aq.copy(b.pelvis.aq).invert().multiply(_q2);
    _v2.set(1, 0, 0);
    b.shin[i].aq.setFromAxisAngle(_v2, bend);
    _q2.multiply(b.shin[i].aq);                                                  // shin orientation
    b.foot[i].aq.copy(_q2).invert().multiply(_q);
    if (over) { // out of reach: point the toes instead of stretching the leg
      _v2.set(1, 0, 0); b.foot[i].aq.multiply(_qP.setFromAxisAngle(_v2, 0.2));
    }
    this._set(b.toe[i], pit > 0 && f.lift < 0.05 ? -pit * 0.9 : clamp(-pit * 0.2, -0.2, 0.2), 0, 0);
    f.hipA = Math.atan2(-_y.z, _y.y); f.bend = bend;
    this._set(b.knee[i], 0, 0, 0); b.knee[i].ap.set(0, -bend * 0.03, bend * 0.05);
  }

  _name(ch, speed, vf, vs, grounded) {
    let s = 'idle';
    if (ch.dead) s = 'destruction';
    else if (ch.transform.active) s = 'transformation';
    else if (ch.victory) s = 'victory';
    else if (ch.attack) s = 'melee';
    else if (ch.robot.slam) s = 'groundSlam';
    else if (!grounded) s = ch.body.vel.y > 1 ? 'jump' : 'falling';
    else if (this.w.heavy > 0.25) s = 'heavyLanding';
    else if (this.crouch.x < -0.28) s = 'landing';
    else if (ch.shieldOn) s = 'shield';
    else if (Math.abs(this.hitP.x) > 0.12) s = 'damage';
    else if (ch.firing) s = 'shooting';
    else if (ch.aiming) s = 'aiming';
    else if (this.w.slide > 0.5) s = 'slide';
    else if (speed > 1.1) s = vf < -1 ? 'backward' : Math.abs(vs) > Math.abs(vf) * 1.2 ? 'strafing' : speed > 18 ? 'sprint' : speed > 8.5 ? 'run' : 'walk';
    else if (Math.abs(ch.robot.turn) > 0.5) s = 'turning';
    this.state = s;
  }
}
