import * as THREE from 'three';
import { MechanicalRig, TRANSFORM_TIME } from './MechanicalRig.js';
import { MAT } from './TitanGeometry.js';
import { AnimationSystem, ATTACKS } from './AnimationSystem.js';
import { Transformation } from './Transformation.js';
import { VehicleController } from './VehicleController.js';
import { RobotController, ROBOT } from './RobotController.js';
import { angleDelta, clamp, clamp01, damp, lerp } from './core/math.js';

const _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _p = new THREE.Vector3(), _one = new THREE.Vector3(1, 1, 1), _v = new THREE.Vector3();

/** TITAN-X6: one body, one rig, two controllers. */
export class Character {
  constructor(phys) {
    this.phys = phys;
    this.rig = new MechanicalRig();
    this.anim = new AnimationSystem(this.rig, phys);
    this.transform = new Transformation();
    this.vehicle = new VehicleController(phys);
    this.robot = new RobotController(phys);
    this.robot.landImpulseVis = 0;
    this.body = { pos: new THREE.Vector3(), vel: new THREE.Vector3(), yaw: 0, grounded: true };
    this.prev = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0 };
    this.vis = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0 };
    this.cmd = { moveX: 0, moveY: 0, camYaw: 0, sprint: false, boost: false, handbrake: false, jumpPressed: false, jumpHeld: false, aim: false };
    this.mods = { speed: 1, accel: 1, move: 1, canBoost: true, canAct: true, faceYaw: null, height: ROBOT.height };
    this.level = { armor: 0, speed: 0, weapon: 0 };
    this.events = [];
    this.reset();
  }

  get isRobot() { return this.transform.dir > 0; }
  get maxHp() { return 100 + this.level.armor * 22; }
  get maxArmor() { return 80 + this.level.armor * 20; }
  get speed() { return Math.hypot(this.body.vel.x, this.body.vel.z); }

  reset(x = 0, z = 0, yaw = 0, robot = true) {
    this.body.pos.set(x, this.phys.ground(x, z, 3, 3), z); this.body.vel.set(0, 0, 0); this.body.yaw = yaw; this.body.grounded = true;
    this.vehicle.reset(); this.robot.reset(); this.transform.setForm(robot);
    this.hp = this.maxHp; this.armor = this.maxArmor; this.energy = 100; this.boost = 100; this.heat = 0; this.overheat = false; this.ult = 0; this.ultT = 0;
    this.sinceHit = 99; this.sinceShield = 99; this.dead = false; this.victory = false; this.attack = null; this.combo = 0; this.comboT = 0;
    this.aimYaw = yaw; this.aimPitch = 0; this.aimW = 0; this.aiming = false; this.firing = false; this.fireHold = 0; this.shieldOn = false; this.bladeOn = false; this.bladeT = 0;
    this.shiftT = 0; this.denied = 0; this.flash = 0; this.dashT = 0; this.invuln = 0; this.safe = { x, z, yaw };
    this._store(); Object.assign(this.vis, this.prev);
    this.anim.first = true; this.anim.plant(this);
  }

  teleport(x, z, yaw) { this.body.pos.set(x, this.phys.ground(x, z, 3, 3), z); this.body.vel.set(0, 0, 0); this.body.yaw = yaw; this._store(); Object.assign(this.vis, this.prev); this.anim.plant(this); this.vehicle.enter(this.body); }

  _store() { const b = this.body, p = this.prev; p.x = b.pos.x; p.y = b.pos.y; p.z = b.pos.z; p.yaw = b.yaw; p.pitch = this.vehicle.pitch; p.roll = this.vehicle.roll; }

  /** Is there room to stand up here? Checks the ceiling over the whole footprint. */
  clearance() {
    const p = this.body.pos;
    for (const [ox, oz] of [[0, 0], [1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]]) if (this.phys.ceiling(p.x + ox, p.z + oz, p.y + 2.2) < p.y + ROBOT.height + 0.35) return false;
    return true;
  }

  toggleForm() {
    if (this.dead) return false;
    const toRobot = !this.isRobot;
    if (toRobot && !this.clearance()) { this.denied = 1; this.events.push('denied'); return false; }
    const sp = this.speed;
    this.transform.start(toRobot);
    if (toRobot) { this.robot.enter(this.body); this.anim.plant(this); this.shiftT = sp > 100 / 3.6 ? 1.5 : 0; }
    else { this.vehicle.enter(this.body); this.attack = null; this.robot.slam = 0; this.shiftT = 0; }
    this.events.push(toRobot ? 'toRobot' : 'toTruck');
    return true;
  }

  startAttack(name) {
    this.attack = { name, t: 0, hits: new Set(), len: ATTACKS[name].len };
    this.bladeOn = true; this.bladeT = 1.4;
    this.events.push(name);
  }

  /** Fixed 60 Hz simulation. */
  step(dt) {
    this._store();
    const b = this.body, m = this.mods, tr = this.transform;
    m.speed = 1 + (this.ultT > 0 ? 0.22 : 0) ; m.accel = (1 + this.level.speed * 0.09) * (this.ultT > 0 ? 1.25 : 1);
    m.move = 1 + this.level.speed * 0.04;
    m.canBoost = this.boost > 1 && !this.boostLock; m.canAct = !this.dead; m.height = tr.active ? tr.height : ROBOT.height;
    tr.step(dt);

    const cmd = this.cmd;
    if (this.dead || this.victory) { cmd.moveX = cmd.moveY = 0; cmd.sprint = cmd.boost = cmd.jumpPressed = cmd.jumpHeld = cmd.handbrake = false; }

    if (this.isRobot) {
      const lockFace = this.attack ? this.attackYaw : this.aimW > 0.3 || this.shieldOn ? this.aimYaw : null;
      m.faceYaw = this.dead ? null : lockFace;
      if (this.attack) { cmd.sprint = false; }
      const wasY = b.vel.y;
      this.robot.step(b, cmd, dt, m);
      if (tr.active) this.vehicle.collide(b, 1 - clamp01(tr.tau / 0.35));
      if (tr.active && tr.dir > 0 && tr.tau < TRANSFORM_TIME * 0.75 && !this.clearance()) { // drove under something: fold back safely
        tr.start(false); this.vehicle.enter(b); this.denied = 1; this.events.push('denied');
      }
      if (this.robot.landImpulse > 0) {
        this.robot.landImpulseVis = this.robot.landImpulse;
        this.landed = this.robot.landImpulse;
        if (this.robot.slam === 2) { this.events.push('slam'); this.robot.slam = 0; this.robot.landImpulseVis = 45; } else this.events.push(this.robot.landImpulse > 34 ? 'heavyLand' : 'land');
        this.robot.slam = 0;
      }
      if (this.robot.jumped === 1) this.events.push('jump'); else if (this.robot.jumped === 2) this.events.push('jet');
      this.vehicle.boosting = false;
      this.vehicle.latAcc = damp(this.vehicle.latAcc, 0, 6, dt); this.vehicle.drift = damp(this.vehicle.drift, 0, 6, dt);
      this.vehicle.pitch = damp(this.vehicle.pitch, 0, 9, dt); this.vehicle.roll = damp(this.vehicle.roll, 0, 9, dt);
      for (const w of this.vehicle.wheels) { w.spinV = damp(w.spinV || 0, 0, 1.6, dt); w.spin += w.spinV * dt; w.comp = damp(w.comp, 0, 8, dt); }
      void wasY;
    } else {
      this.vehicle.step(b, cmd, dt, m);
      if (this.vehicle.landForce > 5) this.events.push('truckLand');
      if (this.vehicle.hitForce > 6) this.events.push('crash');
      for (const w of this.vehicle.wheels) w.spinV = this.vehicle.u / 0.62;
      this.robot.sliding = 0; this.robot.thrust = 0;
    }

    /* resources */
    this.sinceHit += dt; this.invuln = Math.max(0, this.invuln - dt);
    if (this.vehicle.boosting) { this.boost = Math.max(0, this.boost - 17 * dt); if (this.boost <= 1) this.boostLock = true; } else this.boost = Math.min(100, this.boost + 13 * dt);
    if (this.boostLock && this.boost > 22) this.boostLock = false;
    if (this.shieldOn) { this.energy = Math.max(0, this.energy - 13 * dt); this.sinceShield = 0; if (this.energy <= 0) { this.shieldOn = false; this.shieldLock = 1.6; this.events.push('shieldBreak'); } }
    else { this.sinceShield += dt; if (this.sinceShield > 1.3) this.energy = Math.min(100, this.energy + 20 * dt); }
    this.shieldLock = Math.max(0, (this.shieldLock || 0) - dt);
    this.heat = Math.max(0, this.heat - (this.overheat ? 38 : this.firing ? 9 : 30) * dt); if (this.overheat && this.heat <= 0) this.overheat = false;
    if (this.sinceHit > 6 && !this.dead) this.armor = Math.min(this.maxArmor, this.armor + 9 * dt);
    if (this.ultT > 0) { this.ultT -= dt; if (this.ultT <= 0) this.events.push('ultEnd'); }
    this.shiftT = Math.max(0, this.shiftT - dt); this.comboT -= dt; if (this.comboT <= 0) this.combo = 0;
    if (this.attack) { this.attack.t += dt; if (this.attack.t >= this.attack.len) this.attack = null; }
    if (this.bladeT > 0) { this.bladeT -= dt; if (this.bladeT <= 0) this.bladeOn = false; }
    this.fireHold = Math.max(0, this.fireHold - dt);

    // Water / out of world: return to the last safe road position
    if (b.grounded && b.pos.y > -0.5 && !this.phys.isWater(b.pos.x, b.pos.z)) { this.safeT = (this.safeT || 0) + dt; if (this.safeT > 0.6) { this.safeT = 0; this.safe.x = b.pos.x; this.safe.z = b.pos.z; this.safe.yaw = b.yaw; } }
    if (b.pos.y < -7) { this.events.push('splash'); const s = this.safe; this.teleport(s.x, s.z, s.yaw); }
  }

  /** Per-frame visuals: interpolate the simulation, animate, solve the rig. */
  render(alpha, dt) {
    const b = this.body, p = this.prev, v = this.vis;
    v.x = lerp(p.x, b.pos.x, alpha); v.y = lerp(p.y, b.pos.y, alpha); v.z = lerp(p.z, b.pos.z, alpha);
    v.yaw = p.yaw + angleDelta(p.yaw, b.yaw) * alpha; v.pitch = lerp(p.pitch, this.vehicle.pitch, alpha); v.roll = lerp(p.roll, this.vehicle.roll, alpha);
    const tr = this.transform, k = tr.k, rig = this.rig;
    const wantAim = !this.dead && !this.attack && (this.aiming || this.fireHold > 0) && this.isRobot && !this.shieldOn ? 1 : 0;
    this.aimW = damp(this.aimW, wantAim, wantAim ? 18 : 7, dt);
    if (tr.tau > 0) this.anim.update(this, dt);
    else { // truck: only the turret needs aiming
      _e.set(-v.pitch, v.yaw, v.roll); _q.setFromEuler(_e).invert();
      _v.set(Math.sin(this.aimYaw) * Math.cos(this.aimPitch), Math.sin(this.aimPitch), Math.cos(this.aimYaw) * Math.cos(this.aimPitch)).applyQuaternion(_q);
      this.anim.aimTurret(this, _v); this.anim.state = 'vehicle'; this.anim.footfall.length = 0;
    }
    this.vehicle.apply(rig, dt);
    const tilt = 1 - clamp01(tr.tau / 0.5);
    _e.set(-v.pitch * tilt, v.yaw, v.roll * tilt); _q.setFromEuler(_e);
    rig.root.compose(_p.set(v.x, v.y, v.z), _q, _one);
    rig.pose(tr.tau, b.grounded ? 1 : 0);

    /* lights & materials */
    const P = rig.palette, u = rig.uniforms, t = this.anim.time;
    const od = this.ultT > 0 ? 1 : 0; this.odV = damp(this.odV || 0, od, 6, dt);
    const visor = clamp01((tr.tau - 0.66) / 0.1) * (this.dead ? Math.max(0, 0.3 - this.anim.w.death) : 1);
    const pulse = 1 + Math.sin(t * 2.2) * 0.12;
    P.glow(MAT.VISOR, (0.1 + 3.1 * visor) * (1 + this.odV * 0.8));
    P.glow(MAT.REACTOR, (0.4 + 3.0 * clamp01((tr.tau - 0.42) / 0.2)) * pulse * (this.dead ? 0.1 : 1) * (1 + this.odV * 1.4));
    P.glow(MAT.CYAN, (2.2 + tr.glow * 3 + this.odV * 3.5) * (this.dead ? 0.1 : 1));
    P.glow(MAT.HEAD, this.dead ? 0 : this.lights ? 9 : 3.2);
    const br = !this.isRobot && (this.cmd.moveY < 0 && this.vehicle.u > 0.6 || this.cmd.handbrake);
    P.glow(MAT.BRAKE, br ? 7 : this.lights ? 2.2 : 1.0);
    this.thr = damp(this.thr || 0, this.vehicle.boosting ? 1 : this.robot.thrust > 0.05 ? this.robot.thrust : 0, 14, dt);
    P.glow(MAT.THRUST, 0.5 + this.thr * 16);
    P.glow(MAT.PLASMA, 7 + this.odV * 5);
    this.flash = damp(this.flash, 0, 11, dt); u.uFlash.value.w = this.flash;
    const seam = Math.max(tr.glow * 1.6, this.odV * (1.5 + Math.sin(t * 9) * 0.35));
    u.uSeam.value.set(lerp(0.06, 1.0, this.odV), lerp(0.75, 0.35, this.odV), lerp(1.0, 0.05, this.odV), seam);
  }

  hurtPose(dx, dz, k) { const s = Math.sin(this.vis.yaw), c = Math.cos(this.vis.yaw); this.anim.hitP.kick(clamp((dx * s + dz * c) * k, -4, 4)); this.anim.hitR.kick(clamp(-(dx * c - dz * s) * k, -4, 4)); }
}
