import { Vector3 } from 'three';
import { clamp, damp, approach, smoothstep } from './core/math.js';

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0);

const G = 26;
/** Wheel layout in the machine frame: [x, z]. Order matches the rig: F, M, R for L then R. */
export const WHEELS = [
  { n: 'wheelFL', c: 'carrierFL', x: 1.28, z: 2.64, front: true }, { n: 'wheelFR', c: 'carrierFR', x: -1.28, z: 2.64, front: true },
  { n: 'wheelML', c: 'carrierML', x: 1.31, z: -2.46 }, { n: 'wheelMR', c: 'carrierMR', x: -1.31, z: -2.46 },
  { n: 'wheelRL', c: 'carrierRL', x: 1.31, z: -3.86 }, { n: 'wheelRR', c: 'carrierRR', x: -1.31, z: -3.86 },
];
const ZC = -1.23;           // centre of mass, puts equal load on the three axles
const K = 17, D = 2.4;      // spring / damper per wheel, unit mass
const SAG = G / (6 * K);
export const V_MAX = 220 / 3.6;      // turbo limit
export const V_CRUISE = 172 / 3.6;   // without turbo
const LR = 3.16;            // machine origin to the rear axle group
const WB = 5.8;             // wheel base

/**
 * Arcade truck: planar bicycle model with a grip budget, plus a heave / pitch / roll suspension
 * solved from six wheel springs. Planar motion can never flip the truck, so it stays
 * predictable at 220 km/h while the body still reacts to every bump.
 */
export class VehicleController {
  constructor(phys) {
    this.phys = phys;
    this.wheels = WHEELS.map(() => ({ comp: 0, prev: 0, spin: 0, contact: true, slip: 0, y: 0 }));
    this.reset();
  }

  reset() {
    this.steer = 0; this.yawRate = 0; this.throttle = 0; this.brake = 0; this.drift = 0;
    this.pitch = 0; this.roll = 0; this.pr = 0; this.rr = 0; this.u = 0; this.v = 0;
    this.airTime = 0; this.contacts = 6; this.hitForce = 0; this.landForce = 0; this.boosting = false;
    this.heave = 0; this.accel = 0; this.latAcc = 0; this.handbrake = false; this.reverse = false;
  }

  /** Take over from the robot without touching momentum. */
  enter(body) {
    const f = Math.sin(body.yaw), c = Math.cos(body.yaw);
    this.u = body.vel.x * f + body.vel.z * c;
    this.v = body.vel.x * c - body.vel.z * f;
    this.yawRate = 0; this.pitch = this.roll = this.pr = this.rr = 0; this.airTime = body.grounded ? 0 : 0.2;
    this.steer = 0;
    for (const w of this.wheels) { w.comp = w.prev = 0; }
  }

  step(body, input, dt, mods) {
    const P = this.phys;
    const s = Math.sin(body.yaw), c = Math.cos(body.yaw);
    let u = body.vel.x * s + body.vel.z * c;     // forward speed
    let v = body.vel.x * c - body.vel.z * s;     // lateral speed (+ = left)
    const speed = Math.abs(u);
    const grounded = this.contacts >= 2;
    this.hitForce = 0; this.landForce = 0;

    /* --- driver input --- */
    const thr = clamp(input.moveY, -1, 1);
    const st = -clamp(input.moveX, -1, 1);      // positive steering turns left (+yaw)
    this.boosting = !!(input.boost && mods.canBoost && (thr >= 0) && u > -1);
    this.handbrake = !!input.handbrake;
    // Steering lock shrinks with speed; steering itself is quick so the truck never feels lazy.
    const lock = 0.62 / (1 + Math.pow(speed / 15, 1.35));
    const target = st * lock;
    const rate = (Math.abs(target) > Math.abs(this.steer) ? 3.4 : 5.2) * (0.35 + lock);
    this.steer = approach(this.steer, target, rate * dt * 1.6);

    /* --- longitudinal --- */
    const vmax = (this.boosting ? V_MAX : V_CRUISE) * mods.speed;
    let a = 0;
    this.reverse = false;
    if (grounded) {
      if (this.boosting) a += 23 * mods.accel * (1 - smoothstep(vmax * 0.82, vmax, u));
      if (thr > 0) {
        if (u < -0.5) a += 38 * thr;
        else a += thr * mods.accel * 15 * (1 - Math.pow(clamp(u / vmax, 0, 1), 2.2)) * (0.72 + 0.28 * smoothstep(0, 6, u));
      } else if (thr < 0) {
        if (u > 0.6) a -= 36 * -thr;
        else { a -= 13 * -thr * (1 - clamp(-u / 14, 0, 1)); this.reverse = true; }
      }
      a -= u * 0.045 + Math.sign(u) * (thr === 0 && !this.boosting ? 2.6 : 0.35) * Math.min(1, speed);
      if (this.handbrake) a -= Math.sign(u) * Math.min(11, speed * 3);
      if (u > vmax) a -= (u - vmax) * 0.9;
      a -= Math.sin(this.pitch) * G * 0.35;
    } else if (this.boosting) a += 7;
    u += a * dt;
    if (Math.abs(u) < 0.25 && thr === 0 && !this.boosting) u = damp(u, 0, 12, dt);
    this.accel = damp(this.accel, a, 10, dt);

    /* --- lateral / yaw --- */
    if (grounded) {
      const grip = this.handbrake ? 11 : 26;                       // max lateral acceleration
      let yr = (u * Math.tan(this.steer)) / WB;
      const lim = grip / Math.max(speed, 6);
      const sat = Math.abs(yr) > lim ? lim / Math.abs(yr) : 1;
      yr *= sat;
      if (this.handbrake && speed > 7) yr = clamp((u * Math.tan(st * 0.5)) / WB, -1.75, 1.75) * smoothstep(5, 16, speed);
      this.yawRate = damp(this.yawRate, yr, this.handbrake ? 4.2 : 9.5, dt);
      // Tyres pull the body's lateral velocity towards rolling motion
      const vt = this.yawRate * LR * (this.handbrake ? 0.0 : 1);
      const dv = vt - v;
      const maxDv = (this.handbrake ? 9 : 44) * dt;
      v += clamp(dv * (1 - Math.exp(-(this.handbrake ? 1.5 : 11) * dt)), -maxDv, maxDv);
      this.latAcc = damp(this.latAcc, u * this.yawRate, 8, dt);
    } else {
      this.yawRate = damp(this.yawRate, st * 0.9, 1.6, dt);         // air control
      this.latAcc = damp(this.latAcc, 0, 4, dt);
    }
    const slip = grounded ? Math.abs(v - this.yawRate * LR * 0.4) : 0;
    this.drift = damp(this.drift, smoothstep(3.0, 10, slip) * smoothstep(4, 10, speed) + (this.handbrake && speed > 8 ? 0.35 : 0), 8, dt);

    // Side force scrubs a little speed in long drifts but keeps momentum rewarding.
    const ns = Math.sin(body.yaw + this.yawRate * dt), nc = Math.cos(body.yaw + this.yawRate * dt);
    body.yaw += this.yawRate * dt;
    // Keep world velocity while the nose rotates (real drift), then re-project.
    const wx = u * s + v * c, wz = u * c - v * s;
    if (this.handbrake || !grounded) { body.vel.x = wx; body.vel.z = wz; }
    else { body.vel.x = u * ns + v * nc; body.vel.z = u * nc - v * ns; }

    /* --- planar integration with three collision circles --- */
    const travel = Math.hypot(body.vel.x, body.vel.z) * dt;
    const sub = Math.max(1, Math.ceil(travel / 0.8));
    for (let i = 0; i < sub; i++) {
      body.pos.x += (body.vel.x * dt) / sub; body.pos.z += (body.vel.z * dt) / sub;
      this.collide(body, 1);
    }

    /* --- suspension --- */
    this._suspend(body, dt, thr, st);

    const s2 = Math.sin(body.yaw), c2 = Math.cos(body.yaw);
    this.u = body.vel.x * s2 + body.vel.z * c2;
    this.v = body.vel.x * c2 - body.vel.z * s2;
    // wheel spin
    for (let i = 0; i < 6; i++) {
      const w = this.wheels[i];
      let ws = this.u / 0.62;
      if (this.handbrake && !WHEELS[i].front && grounded) ws *= 0.12;
      else if (thr > 0.5 && grounded && Math.abs(this.u) < 9 && !WHEELS[i].front) ws += 9 * (1 - Math.abs(this.u) / 9);
      w.spin += ws * dt;
    }
  }

  /** Separate the hull from walls. k scales the circle offsets (0 = robot, 1 = truck). */
  collide(body, k) {
    const P = this.phys, tmp = this._t || (this._t = { x: 0, z: 0 });
    const s = Math.sin(body.yaw), c = Math.cos(body.yaw);
    const r = 1.5;
    for (const off of k > 0.05 ? [2.9, -0.3, -3.3] : [0]) {
      const o = off * k;
      tmp.x = body.pos.x + s * o; tmp.z = body.pos.z + c * o;
      const px = tmp.x, pz = tmp.z;
      const base = body.pos.y + Math.sin(this.pitch) * o;
      const yLo = Math.max(body.pos.y - 0.4, P.ground(tmp.x, tmp.z, base, 1.1));
      const push = P.resolve(tmp, r, yLo, yLo + 3, 0.75);
      if (push <= 0) continue;
      const dx = tmp.x - px, dz = tmp.z - pz;
      body.pos.x += dx; body.pos.z += dz;
      const L = Math.hypot(dx, dz) || 1, nx = dx / L, nz = dz / L;
      const vn = body.vel.x * nx + body.vel.z * nz;
      if (vn < 0) {
        const bounce = 1 + 0.18 * smoothstep(8, 30, -vn);
        body.vel.x -= nx * vn * bounce; body.vel.z -= nz * vn * bounce;
        // scrub along the wall
        body.vel.x *= 1 - 0.05; body.vel.z *= 1 - 0.05;
        this.hitForce = Math.max(this.hitForce, -vn);
        this.hitX = body.pos.x + s * o - nx * r; this.hitZ = body.pos.z + c * o - nz * r;
        this.hitNx = nx; this.hitNz = nz; this.hitBox = P.pushBox;
        // steer the nose along the wall instead of sticking to it
        if (off > 0) { const side = c * nx - s * nz; this.yawRate += clamp(side * -vn * 0.05, -1.2, 1.2); }
        else if (off < 0) { const side = c * nx - s * nz; this.yawRate -= clamp(side * -vn * 0.03, -0.8, 0.8); }
      }
    }
  }

  _suspend(body, dt, thr, st) {
    const P = this.phys;
    const s = Math.sin(body.yaw), c = Math.cos(body.yaw);
    const sub = 2, h = dt / sub;
    // yc = height of the centre of mass reference
    let yc = body.pos.y + ZC * Math.sin(this.pitch), vy = body.vel.y;
    let contacts = 0, maxPen = 0;
    const vyIn = vy;
    for (let k = 0; k < sub; k++) {
      let F = -G, Tp = 0, Tr = 0;
      contacts = 0; maxPen = 0;
      const sp = Math.sin(this.pitch), sr = Math.sin(this.roll);
      for (let i = 0; i < 6; i++) {
        const W = WHEELS[i], w = this.wheels[i];
        const dz = W.z - ZC;
        if (k === 0) {
          const wx = body.pos.x + s * W.z + c * W.x, wz = body.pos.z + c * W.z - s * W.x;
          w.y = P.ground(wx, wz, yc + dz * sp + 0.2, 1.0);
        }
        const hgt = yc + dz * sp + W.x * sr;
        const comp = w.y - hgt;                     // >0 pushed into the ground
        const x = comp + SAG;
        w.contact = x > 0;
        if (x > 0) {
          contacts++;
          const rate = -(vy + dz * this.pr + W.x * this.rr);
          let f = K * x + D * rate;
          if (comp > 0.22) f += (comp - 0.22) * 160;  // bump stop
          if (f < 0) f = 0;
          F += f; Tp += f * dz; Tr += f * W.x;
        }
        if (comp > maxPen) maxPen = comp;
        w.comp = clamp(comp, -0.26, 0.24);
      }
      const on = contacts > 0 ? 1 : 0;
      vy += F * h;
      this.pr += (Tp / 8.2 + on * clamp(this.accel, -30, 30) * 0.055) * h;
      this.rr += (Tr / 1.35 + on * clamp(this.latAcc, -30, 30) * 0.42) * h;
      const dmp = on ? 2.2 : 0.8;
      this.pr -= this.pr * dmp * h; this.rr -= this.rr * dmp * h;
      if (!on) { // airborne: gentle self-levelling plus player pitch
        this.pr += (-this.pitch * 2.2 - thr * 1.5) * h;
        this.rr += -this.roll * 6 * h;
      }
      yc += vy * h; this.pitch += this.pr * h; this.roll += this.rr * h;
      if (maxPen > 0.42) { yc += maxPen - 0.42; if (vy < 0) vy *= 0.35; }
      this.pitch = clamp(this.pitch, -0.62, 0.62); this.roll = clamp(this.roll, -0.32, 0.32);
      if (Math.abs(this.roll) >= 0.32) this.rr *= 0.2;
    }
    if (contacts >= 2) { if (this.airTime > 0.35) this.landForce = Math.max(0, -vyIn); this.airTime = 0; } else this.airTime += dt;
    this.contacts = contacts;
    body.grounded = contacts >= 2;
    body.vel.y = vy;
    body.pos.y = yc - ZC * Math.sin(this.pitch);
  }

  /** Write steering, spin and suspension travel into the truck layer of the rig. */
  apply(rig, dt) {
    for (let i = 0; i < 6; i++) {
      const W = WHEELS[i], w = this.wheels[i];
      const wheel = rig.bone(W.n), car = rig.bone(W.c);
      const side = W.x > 0 ? 1 : -1;
      wheel.uq.setFromAxisAngle(X, w.spin % (Math.PI * 2));
      wheel.aq.copy(wheel.uq);
      w.vis = damp(w.vis || 0, w.comp, 30, dt);
      if (W.front) { car.uq.setFromAxisAngle(Y, this.steer); car.up.set(0, w.vis, 0); } else car.up.set(0, 0, -w.vis);
    }
  }
}
