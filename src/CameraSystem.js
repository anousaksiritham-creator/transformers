import * as THREE from 'three';
import { clamp, damp, dampAngle, lerp, smooth, smoothstep, angleDelta, Spring } from './core/math.js';

export const CAM_MODES = ['STANDARD', 'ACTION', 'CINEMATIC', 'COCKPIT'];
/* Per mode: [truck dist, truck height, robot dist, robot height, shoulder, fov] */
const SET = [
  [12.5, 2.9, 12.2, 6.7, 2.5, 60],
  [9.2, 2.6, 8.4, 6.9, 2.3, 64],
  [19, 3.6, 19.5, 6.2, 1.2, 50],
  [0, 0, 7.4, 7.2, 1.9, 72],
];
const _f = new THREE.Vector3(), _r = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Vector3(), _t = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ');

export class CameraSystem {
  constructor(phys) {
    this.cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.3, 3200);
    this.phys = phys; this.mode = 0;
    this.yaw = 0; this.pitch = -0.1; this.dist = 12; this.fov = 60; this.roll = 0; this.height = 5; this.shoulder = 2;
    this.boom = 12; this.pivot = new THREE.Vector3(); this.shakeAmt = 0; this.shakeT = 0; this.lockT = 0; this.kick = new Spring(180, 20);
    this.shakeScale = 1; this.look = new THREE.Vector3(); this.dir = new THREE.Vector3(0, 0, 1); this.ahead = 0; this.cine = null; this.blendIn = 1; this.zoom = 1; this.aimK = 0; this.cock = 0;
  }
  next() { this.mode = (this.mode + 1) % CAM_MODES.length; return CAM_MODES[this.mode]; }
  shake(a) { this.shakeAmt = Math.min(0.9, Math.max(this.shakeAmt, a)); }

  snap(ch) { this.yaw = ch.body.yaw; this.pitch = -0.12; this.pivot.set(ch.body.pos.x, ch.body.pos.y + 4, ch.body.pos.z); this.boom = this.dist = 12; this.first = true; }

  update(ch, input, dt, world) {
    const k = smooth(ch.transform.k);                                    // 0 truck .. 1 robot
    const S = SET[this.mode], vis = ch.vis;
    const vx = ch.body.vel.x, vz = ch.body.vel.z, speed = Math.hypot(vx, vz);
    const truck = 1 - k;
    this.zoom = clamp(this.zoom + input.wheel * 0.08, 0.7, 1.6);
    const aimK = this.aimK = damp(this.aimK, input.down.aim && k > 0.5 ? 1 : 0, 12, dt);

    // Mouse orbit
    const sens = lerp(1, 0.6, aimK);
    this.yaw -= input.mx * sens; this.pitch = clamp(this.pitch - input.my * sens, -1.05, 0.62);

    // Truck: swing behind the direction of travel once the mouse rests
    const idle = input.time - input.lastLook;
    const rear = input.down.aim && truck > 0.5;
    if (truck > 0.3 && idle > 0.9) {
      const travel = speed > 6 && ch.vehicle.u > 0 ? Math.atan2(vx, vz) : vis.yaw;
      const mix = vis.yaw + clamp(angleDelta(vis.yaw, travel), -0.7, 0.7) * 0.55;
      const g = smoothstep(0.9, 1.7, idle) * smoothstep(0.5, 9, speed) * truck;
      this.yaw = dampAngle(this.yaw, mix, 4.2 * g, dt);
      this.pitch = damp(this.pitch, -0.13, 2.4 * g, dt);
    }

    // Boom parameters interpolate with the transformation, so there is never a cut
    const sp = smoothstep(8, 60, speed) * truck;
    const wantH = lerp(S[1], S[3], k), wantD = lerp(S[0] + sp * 3.2 - (ch.vehicle.boosting ? 1 : 0), S[2], k) * this.zoom * lerp(1, 0.62, aimK) + Math.sin(Math.PI * ch.transform.k) * 2.2;
    this.height = damp(this.height, wantH, 9, dt); this.dist = damp(this.dist, wantD, 6, dt);
    this.shoulder = damp(this.shoulder, S[4] * k * lerp(1, 1.15, aimK), 8, dt);
    this.ahead = damp(this.ahead, sp * 3.4, 3, dt);

    // Pivot: horizontal follow is tight, vertical is stabilised
    const lamXZ = lerp(28, 22, k);
    _t.set(vis.x + Math.sin(vis.yaw) * this.ahead, vis.y + this.height + (k > 0.5 ? (ch.anim.out ? ch.anim.out[1] * 0.35 : 0) : 0), vis.z + Math.cos(vis.yaw) * this.ahead);
    if (this.first) { this.pivot.copy(_t); this.first = false; }
    // compensate lag by moving with the body first
    this.pivot.x += (vis.x - (this.lx !== undefined ? this.lx : vis.x)); this.pivot.z += (vis.z - (this.lz !== undefined ? this.lz : vis.z));
    this.lx = vis.x; this.lz = vis.z;
    this.pivot.x = damp(this.pivot.x, _t.x, lamXZ, dt); this.pivot.z = damp(this.pivot.z, _t.z, lamXZ, dt); this.pivot.y = damp(this.pivot.y, _t.y, ch.body.grounded ? 9 : 14, dt);

    const yaw = this.yaw + (rear ? Math.PI : 0);
    _e.set(-this.pitch, yaw, 0); _q.setFromEuler(_e);
    _f.set(0, 0, 1).applyQuaternion(_q);                                  // view direction
    _r.set(-Math.cos(yaw), 0, Math.sin(yaw));                            // screen right
    this.dir.copy(_f);

    // Shoulder offset, checked against walls
    _p.copy(this.pivot);
    let sh = this.shoulder;
    if (sh > 0.05) { const h = this.phys.raycast(_p.x, _p.y, _p.z, _r.x, 0, _r.z, sh + 0.6, 0); if (h) sh = Math.max(0, h.d - 0.6); }
    _p.addScaledVector(_r, sh);
    // Boom collision: pull in at once, ease out
    let d = this.dist;
    const h = this.phys.raycast(_p.x, _p.y, _p.z, -_f.x, -_f.y, -_f.z, d + 0.8, 0.45);
    if (h) d = Math.max(1.2, h.d - 0.35);
    this.boom = d < this.boom ? damp(this.boom, d, 40, dt) : damp(this.boom, d, 5, dt);
    if (this.boom > d + 0.4) this.boom = d + 0.4;
    _c.copy(_p).addScaledVector(_f, -this.boom);
    const gy = this.phys.ground(_c.x, _c.z, _c.y + 0.4, 0.2) + 0.7; if (_c.y < gy) _c.y = gy;

    // Cockpit
    this.cock = damp(this.cock, this.mode === 3 && truck > 0.96 ? 1 : 0, 10, dt);
    this.cam.position.copy(_c);
    this.kick.step(dt);
    _e.set(this.pitch - this.kick.x * 0.01, yaw + Math.PI, 0);
    this.cam.quaternion.setFromEuler(_e);
    if (this.cock > 0.001) {
      ch.rig.point('torso', 0.0, 1.32, 0.52, _t);
      this.cam.position.lerp(_t, this.cock);
    }

    // Shake: short, small, decays fast
    this.shakeAmt = damp(this.shakeAmt, 0, 7, dt); this.shakeT += dt * 34;
    const a = this.shakeAmt * this.shakeScale, st = this.shakeT;
    if (a > 0.002) {
      this.cam.position.x += Math.sin(st * 1.3) * a * 0.32; this.cam.position.y += Math.sin(st * 1.7 + 1) * a * 0.32;
      this.roll += Math.sin(st * 1.1 + 2) * a * 0.004;
    }
    // Cornering roll and stabilised horizon
    this.roll = damp(this.roll, -clamp(ch.vehicle.latAcc, -30, 30) * 0.0011 * truck, 5, dt);
    this.cam.rotateZ(this.roll);

    const fov = S[5] + sp * 15 + (ch.vehicle.boosting && truck > 0.5 ? 7 : 0) - aimK * 14 + (ch.robot.sprinting && k > 0.5 ? 5 : 0);
    this.fov = damp(this.fov, fov, 5, dt);
    if (Math.abs(this.cam.fov - this.fov) > 0.01) { this.cam.fov = this.fov; this.cam.updateProjectionMatrix(); }
    this.cam.updateMatrixWorld();
  }
}
