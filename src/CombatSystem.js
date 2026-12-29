import * as THREE from 'three';
import { clamp, clamp01, angleDelta, lerp } from './core/math.js';
import { ATTACKS } from './AnimationSystem.js';
import { COL } from './EffectsManager.js';
import { cityU } from './CityMaterials.js';

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3(), _t = new THREE.Vector3();
const COMBO = ['slash1', 'slash2', 'slash3'], MELEE = { slash1: [46, 9], slash2: [46, 9], slash3: [92, 20], shift: [135, 26] };
const KMH = 3.6, ONE = [0], TRUCK = [3.2, 0, -2.8];

/** Projectiles, melee, ramming, shield, ultimate and everything that deals damage. */
export class CombatSystem {
  constructor(G) { this.G = G; this.shots = Array.from({ length: 150 }, () => ({ on: false, x: 0, y: 0, z: 0, px: 0, py: 0, pz: 0, vx: 0, vy: 0, vz: 0, life: 0, dmg: 0, own: 0, kind: 0, r: 0.3, hp: 0, col: COL.cyan, w: 0.2 })); this.shield = G.fx.makeShield(); this.reset(); }
  reset() { for (const s of this.shots) s.on = false; this.cool = 0; this.side = 1; this.queue = false; this.ramT = 0; this.ramCd = 0; this.chain = []; this.chainT = 0; this.mult = 1; this.hitMark = 0; this.killMark = 0; this.lock = null; this.pulses = []; this.slowT = 0; this.stats = { shots: 0, hits: 0, kills: 0, damage: 0, taken: 0 }; cityU.uPulse.value.w = 0; }

  /* ---------------- player intent (fixed step) ---------------- */
  step(dt) {
    const G = this.G, ch = G.ch, inp = G.intent, B = ch.body; this.cool -= dt; this.ramCd -= dt; this.ramT -= dt; this.hitMark = Math.max(0, this.hitMark - dt * 5); this.killMark = Math.max(0, this.killMark - dt * 2.5); if ((this.chainT -= dt) <= 0 && this.chain.length) { this.chain.length = 0; this.mult = 1; }
    if (!ch.dead && !ch.victory) {
      this._aim();
      // shield
      const want = inp.shield && ch.energy > (ch.shieldOn ? 0 : 15) && !ch.shieldLock && !ch.attack; if (want && !ch.shieldOn) { ch.shieldOn = true; G.audio.play('shieldOn', B.pos); } else if (!want) ch.shieldOn = false;
      ch.firing = inp.fire && !ch.shieldOn && !ch.overheat && !ch.attack && !(ch.transform.active && ch.transform.k > 0.15 && ch.transform.k < 0.9);
      if (ch.firing) { ch.fireHold = 0.45; if (this.cool <= 0) this._fire(); }
      if (inp.melee) { inp.melee = false; this._melee(); }
      if (inp.ult) { inp.ult = false; if (ch.ult >= 100 && ch.ultT <= 0) this._ultimate(); }
      if (this.queue && (!ch.attack || ch.attack.t > ch.attack.len * 0.62)) { this.queue = false; this._combo(); }
      if (ch.attack) this._swing(dt); if (ch.isRobot) this._crush(); this._ram(dt); this._bodies(dt);
    } else { ch.firing = false; ch.shieldOn = false; }
    this._shots(dt); this._pulse(dt);
  }

  /** Crosshair ray -> aim point, with light magnetism towards enemies. */
  _aim() {
    const G = this.G, ch = G.ch, cam = G.cam, o = cam.cam.position, d = cam.dir; let best = null, bs = 1e9; const truck = !ch.isRobot; const cone = G.input.isTouch ? 0.24 : truck ? 0.2 : ch.aiming ? 0.045 : 0.065; let L = 320; const h = G.phys.raycast(o.x, o.y, o.z, d.x, d.y, d.z, 320); if (h) L = Math.max(h.d, ch.isRobot ? 11 : 15);
    for (const e of G.enemies.list) { if (e.dead) continue; const c = e.aimPoint(_a, o, d); const dx = c.x - o.x, dy = c.y - o.y, dz = c.z - o.z, l = Math.hypot(dx, dy, dz); if (l > 210) continue; const dot = (dx * d.x + dy * d.y + dz * d.z) / l; if (dot < 0.6) continue; const ang = Math.acos(Math.min(1, dot)) - Math.min(0.12, e.radius / l); if (ang < cone + (e.boss ? 0.02 : 0) && ang + l * 0.0004 < bs) { if (!G.phys.clear3(ch.body.pos.x, ch.body.pos.y + 5, ch.body.pos.z, c.x, c.y, c.z)) continue; bs = ang + l * 0.0004; best = e; _t.copy(c); this.lockD = l; } }
    this.lock = best; const P = this.point || (this.point = new THREE.Vector3()); if (best) { const lead = clamp(Math.hypot(_t.x - B(ch).x, _t.z - B(ch).z) / 270, 0, 0.8); P.set(_t.x + (best.vel ? best.vel.x : 0) * lead, _t.y, _t.z + (best.vel ? best.vel.z : 0) * lead); } else P.set(o.x + d.x * L, o.y + d.y * L, o.z + d.z * L);
    const base = ch.isRobot ? 5.4 : 2.6; const ax = P.x - ch.body.pos.x, ay = P.y - ch.body.pos.y - base, az = P.z - ch.body.pos.z; ch.aimYaw = Math.atan2(ax, az); ch.aimPitch = clamp(Math.atan2(ay, Math.hypot(ax, az)), -0.9, 1.1);
  }

  _fire() {
    const G = this.G, ch = G.ch, od = ch.ultT > 0; this.cool = od ? 0.062 : 0.088; this.side = -this.side; const robot = ch.isRobot;
    if (robot) ch.rig.point('cannon', 0, -1.55, 0, _a); else ch.rig.point('turretGun', this.side * 0.075, 0.02, 1.15, _a);
    if (robot && _a.distanceTo(ch.body.pos) > 11) _a.set(ch.body.pos.x, ch.body.pos.y + 5, ch.body.pos.z);
    _d.subVectors(this.point, _a); const L = _d.length(); if (L < 4) _d.copy(G.cam.dir); else _d.divideScalar(L); const sp = (ch.aiming || this.lock ? 0.003 : 0.008) + ch.heat * 0.00006; _d.x += (Math.random() - 0.5) * sp; _d.y += (Math.random() - 0.5) * sp; _d.z += (Math.random() - 0.5) * sp; _d.normalize();
    const v = 290, dmg = (robot ? 9.5 : 8) * (1 + ch.level.weapon * 0.14) * (od ? 1.7 : 1); this.shoot(_a.x, _a.y, _a.z, _d.x * v, _d.y * v, _d.z * v, { dmg, own: 1, kind: od ? 1 : 0, life: 1.1, col: od ? COL.orange : COL.cyan, w: od ? 0.24 : 0.15 });
    this.stats.shots++; G.fx.muzzle(_a.x, _a.y, _a.z, _d.x, _d.y, _d.z, od ? COL.orange : COL.cyan, od ? 1.3 : 1); G.audio.play('shot', _a, od ? 1.2 : 1); ch.anim.recoil.kick(robot ? 7 : 3); G.cam.kick.kick(robot ? 1.7 : 1.0); ch.recoilT = 0.06;
    if (!od) { ch.heat += 2.5; if (ch.heat >= 100) { ch.heat = 100; ch.overheat = true; G.audio.play('overheat', _a); G.ui.toast('WEAPON OVERHEAT', 'warn'); for (let i = 0; i < 6; i++) G.fx.smoke(_a.x, _a.y, _a.z, 0.8, 1.1, [0.5, 0.5, 0.52], 0.35); } }
  }

  shoot(x, y, z, vx, vy, vz, o) { let s = this.shots.find((q) => !q.on); if (!s) { s = this.shots[0]; for (const q of this.shots) if (q.own === 0 && q.kind !== 2 && q.life < s.life) s = q; } Object.assign(s, { on: true, x, y, z, px: x, py: y, pz: z, vx, vy, vz, life: 3, t: 0, dmg: 5, own: 0, kind: 0, r: 0.35, hp: 0, col: COL.red, w: 0.2, from: null }, o); return s; }
  /** Homing missile that can be shot down. */
  missile(x, y, z, vx, vy, vz, dmg) { const s = this.shoot(x, y, z, vx, vy, vz, { kind: 2, life: 7, dmg, r: 0.7, hp: 14, col: COL.orange, w: 0.4 }); s.smoke = 0; this.G.audio.play('missile', s); return s; }
  /** Ballistic shell towards a marked spot. */
  mortar(x, y, z, tx, tz, time, dmg, rad) { const g = 26, ty = this.G.phys.ground(tx, tz, 2, 3); this.shoot(x, y, z, (tx - x) / time, (ty - y) / time + 0.5 * g * time, (tz - z) / time, { kind: 3, life: time + 0.4, dmg, r: rad, col: COL.orange, w: 0.36, g, tx, tz, ty, T: time }); }

  _shots(dt) {
    const G = this.G, ch = G.ch, P = G.phys, fx = G.fx, p = ch.body.pos;
    for (const s of this.shots) {
      if (!s.on) continue; s.t += dt; s.life -= dt; if (s.life <= 0) { if (s.kind >= 2) this._burst(s); s.on = false; continue; }
      if (s.kind === 2) { // steer, wobble, smoke
        const spd = Math.min(46, Math.hypot(s.vx, s.vy, s.vz) + 30 * dt); if (s.t > 0.45) { _d.set(p.x - s.x, p.y + (ch.isRobot ? 4 : 1.4) - s.y, p.z - s.z).normalize(); const k = 1 - Math.exp(-(s.t > 4.5 ? 0.3 : 2.1) * dt); _b.set(s.vx, s.vy, s.vz).normalize().lerp(_d, k).normalize(); s.vx = _b.x * spd; s.vy = _b.y * spd; s.vz = _b.z * spd; } if ((s.smoke -= dt) <= 0) { s.smoke = 0.045; fx.smoke(s.x, s.y, s.z, 0.75, 0.9, [0.55, 0.53, 0.5], 0.42, 0.4); fx.glow(s.x, s.y, s.z, 1.1, 0.08, COL.orange, 4); } }
      else if (s.kind === 3) { s.vy -= s.g * dt; if ((s.smoke = (s.smoke || 0) - dt) <= 0) { s.smoke = 0.06; fx.smoke(s.x, s.y, s.z, 0.6, 0.6, [0.3, 0.28, 0.26], 0.4, 0); } }
      s.px = s.x; s.py = s.y; s.pz = s.z; const L = Math.hypot(s.vx, s.vy, s.vz), dx = s.vx / L, dy = s.vy / L, dz = s.vz / L; let len = L * dt; const h = P.raycast(s.x, s.y, s.z, dx, dy, dz, len + 0.05); let wall = null; if (h && h.d < len) { len = h.d; wall = { nx: h.nx, ny: h.ny, nz: h.nz, tag: h.box.tag }; }
      let hit = null, ht = len;
      if (s.own) { for (const e of G.enemies.list) { if (e.dead) continue; const t = e.hitTest(s.x, s.y, s.z, dx, dy, dz, ht, 0.25); if (t >= 0 && t <= ht) { ht = t; hit = e; this.part = e.part; } } for (const m of this.shots) if (m.on && m.kind === 2 && !m.own) { const t = sphere(m.x, m.y, m.z, 1.5, s.x, s.y, s.z, dx, dy, dz, ht); if (t >= 0) { ht = t; hit = m; } } }
      else { const t = this._hitPlayer(s.x, s.y, s.z, dx, dy, dz, len, s.kind === 2 ? 0.7 : 0.25); if (t >= 0) { ht = t; hit = ch; } }
      s.x += dx * ht; s.y += dy * ht; s.z += dz * ht;
      if (hit) {
        s.on = false; if (hit === ch) { if (s.kind >= 2) this._burst(s); else { fx.hit(s.x, s.y, s.z, -dx, 0.2, -dz, s.col, 1); this.hurt(s.dmg, s.x - dx * 8, s.z - dz * 8, { x: s.x, y: s.y, z: s.z }); } }
        else if (hit.kind === 2) { hit.hp -= s.dmg; fx.hit(s.x, s.y, s.z, -dx, 0, -dz, s.col); if (hit.hp <= 0) { hit.on = false; fx.explosion(hit.x, hit.y, hit.z, 0.6); G.audio.play('explosion', hit, 0.5); this.score('INTERCEPT', 40, null); } }
        else { this.stats.hits++; hit.part = this.part; const d = hit.damage(s.dmg, { kind: 'gun', x: s.x, y: s.y, z: s.z, dx, dz, part: this.part }); fx.hit(s.x, s.y, s.z, -dx, 0.25, -dz, s.col, d > 0 ? 1.1 : 0.6); this._confirm(d, hit, s); if (s.kind === 1) this.blast(s.x, s.y, s.z, 5, s.dmg * 0.6, 1, hit, true); }
      } else if (wall) { s.on = false; if (s.kind >= 2) this._burst(s); else { fx.hit(s.x, s.y, s.z, wall.nx, wall.ny, wall.nz, s.col, 0.8); fx.dust(s.x, s.y, s.z, 1, 0.9, [0.5, 0.48, 0.45], 0.35); G.audio.play('hit', s, 0.6); if (s.kind === 1) this.blast(s.x, s.y, s.z, 5, s.dmg * 0.6, 1, null, true); } }
      else if (s.own && s.y < 14) G.city.props.query(s.x, s.y, s.z, 0.35, (o) => { if (!s.on) return; s.on = false; fx.hit(s.x, s.y, s.z, -dx, 0.3, -dz, s.col, 0.8); this.breakProp(o, s.dmg, dx * 9, 5, dz * 9); });
    }
  }
  _burst(s) { const G = this.G, big = s.kind === 3; G.fx.explosion(s.x, Math.max(0.4, s.y), s.z, big ? 1.15 : 0.9); G.audio.play('explosion', s, big ? 0.8 : 0.65); G.shake(s, big ? 0.4 : 0.32); if (s.own) this.blast(s.x, s.y, s.z, 7, s.dmg, 1); else { const p = G.ch.body.pos, d = Math.hypot(p.x - s.x, (p.y + 1.5 - s.y) * 0.5, p.z - s.z), R = big ? s.r : 6; if (d < R + 1.4) this.hurt(s.dmg * (1 - 0.5 * clamp01(d / R)), s.x, s.z, { x: s.x, y: s.y, z: s.z, knock: big ? 9 : 5 }); } G.city.props.query(s.x, 0, s.z, 5, (o) => this.breakProp(o, 60, (o.x - s.x) * 2.4, 8, (o.z - s.z) * 2.4)); }
  _hitPlayer(x, y, z, dx, dy, dz, len, pad) { const ch = this.G.ch, p = ch.body.pos; if (ch.dead) return -1; const sh = ch.shieldOn ? 1.6 : 0; let b = -1; if (ch.isRobot) for (const [h, r] of [[1.6, 1.3], [3.8, 1.5], [5.9, 1.8]]) { const t = sphere(p.x, p.y + h, p.z, r + pad + sh, x, y, z, dx, dy, dz, len); if (t >= 0 && (b < 0 || t < b)) b = t; } else { const s = Math.sin(ch.body.yaw), c = Math.cos(ch.body.yaw); for (const o of [2.4, 0, -2.6]) { const t = sphere(p.x + s * o, p.y + 1.4, p.z + c * o, 1.7 + pad + sh, x, y, z, dx, dy, dz, len); if (t >= 0 && (b < 0 || t < b)) b = t; } } return b; }

  _confirm(d, e, p) { if (d <= 0) return; this.hitMark = 1; this.G.audio.play('hit', p, 0.8); this.G.audio.play('confirm'); this.stats.damage += d; this.G.ch.ult = Math.min(100, this.G.ch.ult + d * 0.055); void e; }

  /** Damage enemies (own = 1) around a point. */
  blast(x, y, z, r, dmg, own, skip = null, quiet = false) { const G = this.G; for (const e of G.enemies.list) { if (e.dead || e === skip) continue; const c = e.center(_a), d = Math.hypot(c.x - x, (c.y - y) * 0.6, c.z - z) - e.radius; if (d > r) continue; const k = 1 - 0.6 * clamp01(d / r); const q = e.damage(dmg * k, { kind: 'blast', x: c.x, y: c.y, z: c.z, dx: (c.x - x) / (d + e.radius + 0.1), dz: (c.z - z) / (d + e.radius + 0.1), knock: quiet ? 1 : 9 }); if (own && q > 0) this._confirm(q, e, c); } if (!quiet) G.city.props.query(x, y, z, r * 0.8, (o) => this.breakProp(o, dmg, (o.x - x) * 2, 9, (o.z - z) * 2)); }

  breakProp(o, dmg, vx, vy, vz) {
    if (!o.on) return; o.hp -= dmg; const G = this.G; if (o.hp > 0) { G.audio.play('metal', o, 0.5); return; }
    G.city.props.smash(o, vx, vy, vz); const T = o.T; if (T.wood) G.fx.debris(o.x, o.y + 2, o.z, 8, 7, [0.10, 0.16, 0.05], 0.3); else { G.fx.sparks(o.x, o.y + 1, o.z, 0, 1, 0, 7, 11); G.fx.debris(o.x, o.y + 1, o.z, 4, 8); } G.audio.play('prop', o, clamp(T.mass * 1.4, 0.4, 1.2)); G.fx.dust(o.x, o.y + 0.3, o.z, 2, 2); this.smashed = (this.smashed || 0) + 1;
    if (T.explosive) { const q = { x: o.x, y: o.y + 0.8, z: o.z }; G.later(0.06 + Math.random() * 0.12, () => { G.fx.explosion(q.x, q.y, q.z, 1.25); G.audio.play('explosion', q, 0.9); G.shake(q, 0.5); this.blast(q.x, q.y, q.z, 10, 70, 1); const p = G.ch.body.pos; if (Math.hypot(p.x - q.x, p.z - q.z) < 6 && p.y < 5) this.hurt(8, q.x, q.z, { ...q, knock: 5 }); }); } else if (T.car && dmg > 30) { const q = { x: o.x, y: o.y + 0.8, z: o.z }; G.fx.explosion(q.x, q.y, q.z, 0.7); G.audio.play('explosion', q, 0.45); }
  }

  /* ---------------- melee ---------------- */
  _melee() { const G = this.G, ch = G.ch; if (!ch.isRobot || (ch.transform.active && ch.transform.k < 0.6)) { this._ramBurst(); return; } if (!ch.body.grounded && ch.robot.airTime > 0.12) { if (ch.robot.startSlam(ch.body)) { ch.attack = null; G.audio.play('servo', ch.body.pos, 1.5); } return; } if (ch.shiftT > 0 && ch.speed > 16) { this._shift(true); return; } if (ch.attack) { this.queue = true; return; } this._combo(); }
  _combo() { const G = this.G, ch = G.ch, B = ch.body; const n = COMBO[ch.combo % 3]; ch.combo++; ch.comboT = 1.1; let best = null, bd = 24; for (const e of G.enemies.list) { if (e.dead) continue; const d = Math.hypot(e.pos.x - B.pos.x, e.pos.z - B.pos.z) - e.radius, a = Math.abs(angleDelta(G.cam.yaw, Math.atan2(e.pos.x - B.pos.x, e.pos.z - B.pos.z))); if (d < bd && a < 1.15) { bd = d; best = e; } } ch.attackYaw = best ? Math.atan2(best.pos.x - B.pos.x, best.pos.z - B.pos.z) : G.cam.yaw; if (!ch.bladeOn) G.audio.play('blade', B.pos); ch.startAttack(n); ch.attack.lunge = best ? clamp(bd - 3.2, 0, 15) : 3.5; this.queue = false; }
  /** Signature move: sliding cut out of a high-speed transformation. */
  _shift(manual) { const G = this.G, ch = G.ch, B = ch.body; ch.shiftT = 0; ch.attackYaw = Math.atan2(B.vel.x, B.vel.z); ch.startAttack('shift'); ch.attack.shift = true; ch.attack.lunge = 0; G.fx.shock(B.pos.x, B.pos.y, B.pos.z, 9, COL.cyan, 0.45); G.audio.play('ult', B.pos, 0.6); G.ui.banner('MOMENTUM SHIFT'); this.shifts = (this.shifts || 0) + 1; void manual; }
  tryShift() { const G = this.G, ch = G.ch, B = ch.body; if (ch.shiftT <= 0 || ch.attack || !ch.isRobot || ch.transform.tau < 0.42) return; const sp = ch.speed || 1; for (const e of G.enemies.list) { if (e.dead) continue; const dx = e.pos.x - B.pos.x, dz = e.pos.z - B.pos.z, d = Math.hypot(dx, dz); if (d < 34 + e.radius && (dx * B.vel.x + dz * B.vel.z) / (d * sp) > 0.72 && Math.abs(e.pos.y - B.pos.y) < 16) { this._shift(false); return; } } }
  _swing(dt) {
    const G = this.G, ch = G.ch, A = ch.attack, B = ch.body, C = ATTACKS[A.name]; if (A.lunge > 0 && A.t < 0.2 && B.grounded && ch.robot.sliding < 0.3) { const v = A.lunge / 0.2; B.vel.x = lerp(B.vel.x, Math.sin(ch.attackYaw) * v, 0.5); B.vel.z = lerp(B.vel.z, Math.cos(ch.attackYaw) * v, 0.5); }
    if (A.shift) { const v = ch.speed; if (v > 5) ch.attackYaw = Math.atan2(B.vel.x, B.vel.z); } if (A.t < C.hit[0] || A.t > C.hit[1]) return; const [dmg, knock] = MELEE[A.name], reach = A.shift ? 8 : 6.6, arc = A.shift ? 3.2 : 1.35;
    for (const e of G.enemies.list) { if (e.dead || A.hits.has(e)) continue; const c = e.meleePoint ? e.meleePoint(_a, B.pos) : e.center(_a); const dx = c.x - B.pos.x, dz = c.z - B.pos.z, d = Math.hypot(dx, dz); if (d - e.radius > reach || c.y - e.radius > B.pos.y + 11 || Math.abs(angleDelta(ch.attackYaw, Math.atan2(dx, dz))) > arc) continue; A.hits.add(e); const q = e.damage(dmg * (1 + ch.level.weapon * 0.12) * (ch.ultT > 0 ? 1.6 : 1), { kind: A.shift ? 'shift' : 'melee', x: c.x, y: c.y, z: c.z, dx: dx / (d || 1), dz: dz / (d || 1), knock, heavy: A.name === 'slash3' || A.shift, part: e.part }); this._confirm(q, e, c); const mx = B.pos.x + dx * 0.7, mz = B.pos.z + dz * 0.7, my = clamp(c.y, B.pos.y + 1, B.pos.y + 7); G.fx.hit(mx, my, mz, -dx / d, 0.4, -dz / d, COL.cyan, 2.6); G.fx.sparks(mx, my, mz, dx / d, 0.4, dz / d, 14, 22, COL.hot, 0.07); G.audio.play('bladeHit', c, A.name === 'slash3' ? 1.2 : 0.9); G.hitstop(A.name === 'slash3' || A.shift ? 0.075 : 0.045); G.shake(c, 0.34); }
    if (!A.prop) { A.prop = true; const s = Math.sin(ch.attackYaw) * 4, c = Math.cos(ch.attackYaw) * 4; G.city.props.query(B.pos.x + s, B.pos.y, B.pos.z + c, 4, (o) => this.breakProp(o, 90, s * 5 + (Math.random() - 0.5) * 6, 9, c * 5 + (Math.random() - 0.5) * 6)); if (ch.ultT > 0) this.shoot(B.pos.x + s, B.pos.y + 4, B.pos.z + c, s * 32, 0, c * 32, { dmg: 60, own: 1, kind: 1, life: 0.8, col: COL.orange, w: 1.1 }); }
  }
  slam() { const G = this.G, p = G.ch.body.pos, od = G.ch.ultT > 0 ? 1.5 : 1; G.fx.shock(p.x, p.y, p.z, 17, COL.cyan, 0.55); G.fx.sparks(p.x, p.y + 0.4, p.z, 0, 1, 0, 26, 24, COL.cyan, 0.07); G.fx.light(p.x, p.y + 2, p.z, COL.cyan, 700, 0.4, 32); G.fx.debris(p.x, p.y, p.z, 14, 13, [0.3, 0.29, 0.28], 0.35); G.fx.scorch(p.x, p.z, 5, p.y + 0.04); G.audio.play('slam', p); G.shake(p, 0.8); G.hitstop(0.05); this.pulse(p.x, p.z, 26, 34); let n = 0; for (const e of G.enemies.list) { if (e.dead) continue; const c = e.center(_a), d = Math.hypot(e.pos.x - p.x, e.pos.z - p.z) - e.radius; if (d > 16 || c.y - p.y > 15 + e.radius) continue; n++; const q = e.damage(118 * od * (1 - 0.55 * clamp01(d / 16)), { kind: 'slam', x: c.x, y: c.y, z: c.z, dx: (c.x - p.x) / (d + e.radius + 0.1), dz: (c.z - p.z) / (d + e.radius + 0.1), knock: 18, heavy: true }); this._confirm(q, e, c); } G.city.props.query(p.x, p.y, p.z, 13, (o, d) => this.breakProp(o, 80, (o.x - p.x) * 14 / (d + 1), 11, (o.z - p.z) * 14 / (d + 1))); if (n > 1) this.score('CRATER x' + n, 60 * n, null); }
  _crush() { const ch = this.G.ch, B = ch.body; if (!B.grounded && B.vel.y > 0) return; const sp = ch.speed; this.G.city.props.query(B.pos.x, B.pos.y, B.pos.z, 1.25, (o) => { if (sp > 4 || o.T.mass < 0.3) this.breakProp(o, 20 + sp * 6, B.vel.x * 0.8 + (Math.random() - 0.5) * 4, 4 + sp * 0.2, B.vel.z * 0.8 + (Math.random() - 0.5) * 4); }); }

  /* ---------------- truck contact ---------------- */
  _ramBurst() { const G = this.G, ch = G.ch, B = ch.body; if (this.ramCd > 0 || ch.boost < 12) return; ch.boost -= 14; this.ramCd = 1.7; this.ramT = 0.7; const s = Math.sin(B.yaw), c = Math.cos(B.yaw); B.vel.x += s * 15; B.vel.z += c * 15; ch.vehicle.u += 15; G.audio.play('jet', B.pos); G.fx.ring(B.pos.x - s * 4, B.pos.y + 1.4, B.pos.z - c * 4, 5, 0.35, COL.cyan, 3, false); G.cam.shake(0.22); }
  _ram(dt) {
    const G = this.G, ch = G.ch, B = ch.body; if (ch.transform.k > 0.6) return; const s = Math.sin(B.yaw), c = Math.cos(B.yaw), sp = ch.speed;
    for (const o of [2.7, 0, -2.8]) G.city.props.query(B.pos.x + s * o, B.pos.y, B.pos.z + c * o, 1.45, (q) => { if (sp < 3) return; const m = q.T.mass; this.breakProp(q, sp * 7 + 8, B.vel.x * 1.05 + (Math.random() - 0.5) * 7, 4 + sp * 0.18, B.vel.z * 1.05 + (Math.random() - 0.5) * 7); if (!q.on) { const k = 1 - m * 0.055; B.vel.x *= k; B.vel.z *= k; G.cam.shake(0.1 + m * 0.24); ch.vehicle.pr -= m * 0.12; if (m > 0.6) this.score('ROADKILL', 5, null, true); } });
    for (const e of G.enemies.list) { if (e.dead || (e.ramCd || 0) > G.time) continue; if (e.pos.y + (e.fly || 0) > B.pos.y + 5.5 || e.pos.y < B.pos.y - 5) continue; let near = 1e9; for (const o of [3.2, 0, -2.8]) near = Math.min(near, Math.hypot(e.pos.x - B.pos.x - s * o, e.pos.z - B.pos.z - c * o)); if (near > e.radius + 1.9) continue; const nx = (e.pos.x - B.pos.x), nz = (e.pos.z - B.pos.z), l = Math.hypot(nx, nz) || 1; const rel = ((B.vel.x - (e.vel ? e.vel.x : 0)) * nx + (B.vel.z - (e.vel ? e.vel.z : 0)) * nz) / l; if (rel < 7) continue; e.ramCd = G.time + 0.45; const kmh = rel * KMH, turbo = ch.vehicle.boosting || this.ramT > 0 ? 1.5 : 1; _a.set(e.pos.x - nx / l * e.radius, B.pos.y + 1.6, e.pos.z - nz / l * e.radius); const q = e.damage(kmh * 1.05 * turbo, { kind: 'ram', kmh, x: _a.x, y: _a.y, z: _a.z, dx: nx / l, dz: nz / l, knock: 8 + rel * 0.55, heavy: true }); this._confirm(q, e, _a); const k = 1 - (e.mass || 0.2) * 0.5; B.vel.x *= k; B.vel.z *= k; G.fx.sparks(_a.x, _a.y, _a.z, -nx / l, 0.5, -nz / l, 26, 26, COL.hot, 0.08); G.fx.glow(_a.x, _a.y, _a.z, 5, 0.15, COL.hot, 5); G.audio.play('crash', _a, 1.1); G.shake(_a, 0.7); G.hitstop(0.05); if (q > 0) this.score(turbo > 1 ? 'TURBO RAM' : 'RAM', 30, 'ram'); }
    void dt;
  }
  /** Keep the player and enemies from standing inside each other, in either form. */
  _bodies() {
    const G = this.G, ch = G.ch, B = ch.body, robot = ch.transform.k > 0.5, sn = Math.sin(B.yaw), cs = Math.cos(B.yaw), top = robot ? 7 : 3;
    for (const e of G.enemies.list) {
      if (e.dead || e.boss || e.type === 'structure' || (e.ghost && robot)) continue; if (e.pos.y + (e.fly || 0) > B.pos.y + top || B.pos.y > e.pos.y + (e.fly || 0) + e.height) continue;
      let dx = 0, dz = 0, d = 1e9; for (const o of robot ? ONE : TRUCK) { const x = B.pos.x + sn * o - e.pos.x, z = B.pos.z + cs * o - e.pos.z, l = Math.hypot(x, z); if (l < d) { d = l; dx = x; dz = z; } } const m = e.radius + 1.3; if (d >= m || d < 0.01) continue; const p = m - d, w = e.mass > 0.5 || e.ghost ? 1 : robot ? 0.5 : 0.15; dx /= d; dz /= d;
      B.pos.x += dx * p * w; B.pos.z += dz * p * w; if (e.shove) e.shove(-dx * p * (1 - w), -dz * p * (1 - w)); if (!robot) { const vn = (B.vel.x - (e.vel ? e.vel.x : 0)) * dx + (B.vel.z - (e.vel ? e.vel.z : 0)) * dz; if (vn < 0) { B.vel.x -= dx * vn * w * 0.9; B.vel.z -= dz * vn * w * 0.9; } }
    }
  }

  _ultimate() { const G = this.G, ch = G.ch, p = ch.body.pos; ch.ult = 0; ch.ultT = 12; ch.heat = 0; ch.overheat = false; ch.boost = 100; ch.energy = 100; ch.invuln = 0.8; G.fx.shock(p.x, p.y, p.z, 24, COL.orange, 0.7); G.fx.glow(p.x, p.y + 4, p.z, 13, 0.35, COL.orange, 6); G.fx.light(p.x, p.y + 4, p.z, COL.orange, 2600, 0.7, 60); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; G.fx.p(1, p.x + Math.cos(a) * 2, p.y + 1 + Math.random() * 5, p.z + Math.sin(a) * 2, Math.cos(a) * 12, 14 + Math.random() * 12, Math.sin(a) * 12, 0.8, 0.09, 0.03, COL.orange, 8, { drag: 1.2, grav: 10, add: 1 }); } G.audio.play('ult', p); G.shake(p, 0.7); G.slowmo(0.35, 0.35); G.ui.banner('TITAN OVERDRIVE'); this.blast(p.x, p.y + 2, p.z, 24, 90, 1); this.score('OVERDRIVE', 50, 'ult'); }

  /* ---------------- player damage ---------------- */
  hurt(d, sx, sz, o = {}) {
    const G = this.G, ch = G.ch; if (ch.dead || ch.invuln > 0 || ch.victory || G.god) return 0; const p = ch.body.pos; d *= G.difficulty;
    if (ch.shieldOn && !o.pierce) { ch.energy -= d * 0.75; this.blocks = (this.blocks || 0) + 1; this.shield.hit(o.x ?? sx, o.y ?? p.y + 4, o.z ?? sz); G.audio.play('shieldHit', p); if (ch.energy <= 0) { ch.energy = 0; ch.shieldOn = false; ch.shieldLock = 1.8; ch.events.push('shieldBreak'); } return 0; }
    this.stats.taken += d; ch.sinceHit = 0; const ab = Math.min(ch.armor, d * 0.72); ch.armor -= ab; ch.hp -= d - ab; ch.flash = Math.min(1, 0.25 + d * 0.025); G.hurtFx(d, sx, sz); G.audio.play('hurt', p, clamp(d / 12, 0.4, 1.3)); const dx = p.x - sx, dz = p.z - sz, l = Math.hypot(dx, dz) || 1; if (ch.isRobot) ch.hurtPose(dx / l, dz / l, clamp(d * 0.16, 0.6, 3)); if (o.knock) { ch.body.vel.x += dx / l * o.knock; ch.body.vel.z += dz / l * o.knock; } if (ch.hp <= 0) { ch.hp = 0; G.playerDown(); } return d;
  }

  /* ---------------- score and form combos ---------------- */
  score(name, pts, kind, quiet) { const G = this.G; if (kind) { if (this.chain[this.chain.length - 1] !== kind) this.chain.push(kind); if (this.chain.length > 6) this.chain.shift(); this.chainT = 5; this.mult = Math.min(5, new Set(this.chain).size); } const v = Math.round(pts * this.mult); G.addScore(v); if (!quiet) G.ui.feed(name, v, this.mult); }
  onKill(e, info) { this.stats.kills++; this.killMark = 1; const G = this.G, ch = G.ch; G.audio.play('kill'); const k = info ? info.kind : 'gun'; const label = { gun: 'DESTROYED', blast: 'BLASTED', melee: 'SLICED', slam: 'SLAMMED', ram: 'RAMMED', shift: 'SHIFT KILL' }[k] || 'DESTROYED'; this.score(e.label + ' ' + label, e.points, k === 'gun' ? (ch.isRobot ? 'gun' : 'turret') : k); ch.hp = Math.min(ch.maxHp, ch.hp + (k === 'melee' || k === 'shift' ? 14 : 6)); ch.energy = Math.min(100, ch.energy + 12); ch.boost = Math.min(100, ch.boost + 18); ch.ult = Math.min(100, ch.ult + 4 + e.points * 0.03); }

  /* expanding ground pulses: visual only for the player, damaging for the boss */
  pulse(x, z, r, v, o = null) { this.pulses.push({ x, z, r: 2, max: r, v, o, hit: false }); }
  _pulse(dt) { const G = this.G, ch = G.ch, u = cityU.uPulse.value; for (let i = this.pulses.length; i--;) { const p = this.pulses[i]; p.r += p.v * dt; if (p.o && !p.hit) { const d = Math.hypot(ch.body.pos.x - p.x, ch.body.pos.z - p.z); if (Math.abs(d - p.r) < 1.6 + p.v * dt && ch.body.pos.y < (ch.isRobot ? 1.7 : 1.1)) { p.hit = true; this.hurt(p.o.dmg, p.x, p.z, { knock: 14 }); G.shake(ch.body.pos, 0.6); } if ((p.d = (p.d || 0) - dt) <= 0) { p.d = 0.05; const n = 9; for (let k = 0; k < n; k++) { const a = Math.random() * 6.283; G.fx.p(2, p.x + Math.cos(a) * p.r, 0.5, p.z + Math.sin(a) * p.r, 0, 5, 0, 0.35, 0.9, 1.7, COL.orange, 2.4, { add: 0.9 }); } } } if (p.r > p.max) this.pulses.splice(i, 1); } const q = this.pulses[this.pulses.length - 1]; if (q) u.set(q.x, q.z, q.r, (1 - q.r / q.max) * (q.o ? 5 : 3)); else u.w = 0; }

  /** Frame visuals: bolts, shield bubble, blade ribbon. */
  render(alpha) {
    const G = this.G, fx = G.fx, ch = G.ch; for (const s of this.shots) { if (!s.on) continue; const x = lerp(s.px, s.x, alpha), y = lerp(s.py, s.y, alpha), z = lerp(s.pz, s.z, alpha), L = Math.hypot(s.vx, s.vy, s.vz) || 1, k = s.own ? Math.min(6.5, s.t * L) : s.kind === 2 ? 1.6 : s.kind === 3 ? 1.1 : 2.6; fx.streak(x - s.vx / L * k, y - s.vy / L * k, z - s.vz / L * k, x, y, z, s.w * (s.own ? 1 : 1.5), s.col, s.own ? 3.4 : 4.4); }
    const S = this.shield, r = ch.transform.k; S.target = ch.shieldOn ? 1.15 : 0; if (S.k > 0.01 || ch.shieldOn) { S.mesh.position.set(ch.vis.x, ch.vis.y + lerp(1.5, 4.1, r), ch.vis.z); S.mesh.rotation.y = ch.vis.yaw; S.mesh.scale.set(lerp(2.9, 4.1, r), lerp(2.7, 5.0, r), lerp(5.7, 4.1, r)); }
    if (ch.bladeOn && ch.attack && ch.isRobot && ch.attack.t > 0.03) { ch.rig.point('blade', 0, -0.4, 0, _a); ch.rig.point('blade', 0, -2.75, 0.14, _b); const c = ch.ultT > 0 ? COL.orange : COL.cyan; fx.trail.u.col.value.set(c[0], c[1], c[2]); fx.trail.u.k.value = 2.6; fx.trail.push(_a, _b); }
  }
}
const B = (ch) => ch.body.pos;
/** Ray vs sphere: distance or -1. */
export function sphere(cx, cy, cz, r, x, y, z, dx, dy, dz, max) { const ex = cx - x, ey = cy - y, ez = cz - z, b = ex * dx + ey * dy + ez * dz, d2 = ex * ex + ey * ey + ez * ez, r2 = r * r; if (d2 < r2) return 0; if (b < 0) return -1; const h = r2 - (d2 - b * b); if (h < 0) return -1; const t = b - Math.sqrt(h); return t <= max ? t : -1; }
