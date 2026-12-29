import * as THREE from 'three';
import { patchChunks, initSharedTextures, shared } from './core/Surface.js';
import { Renderer } from './Renderer.js';
import { Sky } from './Sky.js';
import { PhysicsSystem } from './PhysicsSystem.js';
import { CityGenerator, districtAt } from './CityGenerator.js';
import { cityU } from './CityMaterials.js';
import { Character } from './Character.js';
import { MAT } from './TitanGeometry.js';
import { WHEELS } from './VehicleController.js';
import { CameraSystem } from './CameraSystem.js';
import { InputManager } from './InputManager.js';
import { EffectsManager, COL } from './EffectsManager.js';
import { AudioSystem } from './AudioSystem.js';
import { CombatSystem } from './CombatSystem.js';
import { EnemyManager } from './EnemyAI.js';
import { MissionManager } from './MissionManager.js';
import { UIManager } from './UIManager.js';
import { SaveSystem } from './SaveSystem.js';
import { PerformanceManager } from './PerformanceManager.js';
import { Hangar } from './Hangar.js';
import { clamp, clamp01, damp, smoothstep } from './core/math.js';

const H = 1 / 60, _a = new THREE.Vector3(), _b = new THREE.Vector3();
/* Paint schemes: armour, accent */
export const PAINTS = [['PEARL TITANIUM', 0xd6d8d6, 0xe8700f], ['NIGHTSHIFT', 0x24282d, 0x13a9c9], ['DUNE RUNNER', 0xb39a6c, 0x2c2a26], ['VERDANT', 0x4c5a45, 0xd9a21b], ['SOLAR', 0xd79a1e, 0x1f2226]];
const SLASH = { slash1: 1, slash2: 1.05, slash3: 1.25, shift: 1.4 };

export class Game {
  constructor(canvas) {
    this.canvas = canvas; this.mode = 'boot'; this.time = 0; this.acc = 0; this.hs = 0; this.slowT = 0; this.slowK = 1; this.queue = []; this.difficulty = 1; this.threat = 0; this.god = false; this.scoreV = 0; this.intent = { fire: false, shield: false, melee: false, ult: false }; this.jump = false; this.last = 0; this.hurtK = 0; this.steps = 0; this.fadeT = 0; this.fade = 0; this.auto = true;
  }

  /** Real start-up work, one stage per frame so the progress bar reflects what is happening. */
  async load(report) {
    const stage = async (k, label) => { report(k, label); await new Promise((r) => { const c = new MessageChannel(); requestAnimationFrame(() => { c.port1.onmessage = r; c.port2.postMessage(0); }); setTimeout(r, 120); }); };
    await stage(0.03, 'SURFACE MAPS'); patchChunks(); initSharedTextures(); this.save = new SaveSystem(); this.R = new Renderer(this.canvas); this.input = new InputManager(this.canvas); this.audio = new AudioSystem();
    await stage(0.12, 'CITY GRID'); this.scene = new THREE.Scene(); this.phys = new PhysicsSystem(); this.city = new CityGenerator(this.scene, this.phys); this.sky = new Sky(this.scene, this.R); this.sky.casters = [this.city.facades, this.city.ground];
    await stage(0.34, 'TITAN-X6 FRAME'); this.ch = new Character(this.phys); this.scene.add(this.ch.rig.mesh); this.cam = new CameraSystem(this.phys); this.fx = new EffectsManager(this.scene); this.rim = new THREE.PointLight(0xa9c8ff, 0, 22, 1.6); this.scene.add(this.rim);
    await stage(0.48, 'HOSTILE MACHINES'); this.enemies = new EnemyManager(this); this.combat = new CombatSystem(this); this.enemies.warm();
    await stage(0.6, 'SERVICE HANGAR'); this.hangar = new Hangar(this.R); this.ui = new UIManager(this); this.missions = new MissionManager(this);
    await stage(0.7, 'REFLECTIONS'); this.ch.reset(0, -190, 0, true); this.ch.render(1, 0.016); this.city.props.update(0.016, -40, -40, 0); const hide = [this.ch.rig.mesh, this.fx.points, this.fx.streakMesh, this.fx.markMesh, this.fx.teleMesh]; this.sky.bakeEnvironment(hide, -20, 14, -160); this.hangar.bake(this.ch.rig.mesh);
    this.perf = new PerformanceManager(this); this.settings(true); this.paint(this.save.data.paint);
    await stage(0.82, 'SHADERS'); await this._precompile();
    await stage(0.97, 'FINAL CHECK'); addEventListener('resize', () => { this.R.resize(); this.ui.resize(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && this.mode === 'play') this.pause(); }); this.input.onUnlock = () => { if (this.mode === 'play' && !this.noPause) this.pause(); };
    this.toMenu(true); report(1, 'READY'); this.last = performance.now(); this.R.r.setAnimationLoop((t) => { if (this.auto) this.frame(t); });
  }

  /** Draw every material once in both scenes so the first fight does not hitch. */
  async _precompile() {
    const c = this.cam.cam, ch = this.ch; this.cam.snap(ch); this.cam.update(ch, this.input, 0.016); const list = Object.values(this.enemies.pool).map((p) => p[0]); list.push(this.missions.boss); list.forEach((e, i) => { e.rig.mesh.visible = true; e.rig.root.makeTranslation((i - 3) * 4, 3, -150); e.rig.update(0.016); e.rig.mesh.boundingSphere.radius = 1e4; });
    ch.shieldOn = true; this.combat.shield.target = 1; this.combat.shield.k = 1; const fx = this.fx; fx.stepBegin(); for (let k = 0; k < 7; k++) fx.p(k, k, 3, -150, 0, 0, 0, 1, 1, 1, COL.cyan, 2); fx.streak(0, 2, -150, 4, 2, -150, 1, COL.cyan, 1); fx.tele(0, 0, -150, 4, 0.5); fx.scorch(0, -150, 2); fx.trail.push({ x: 0, y: 1, z: -150 }, { x: 0, y: 3, z: -150 }); fx.trail.push({ x: 1, y: 1, z: -150 }, { x: 1, y: 3, z: -150 }); fx.update(0.016, 0); shared.uTime.value += 0.02;
    try { await this.R.r.compileAsync(this.scene, c); } catch { /* the draw below compiles synchronously */ } this.R.render(this.scene, c); list.forEach((e) => { e.rig.mesh.visible = false; e.rig.mesh.boundingSphere.radius = { drone: 4, walker: 7, crusher: 10, raider: 5, omega: 34, pylon: 12 }[e.rig.type]; }); ch.shieldOn = false; this.combat.shield.target = this.combat.shield.k = 0; fx.clear();
    this.hangar.enter(ch, 'menu'); ch.render(1, 0.016); this.hangar.update(0.016, ch, this.audio); try { await this.R.r.compileAsync(this.hangar.scene, this.hangar.cam); } catch { /* same */ } this.hangar.render();
  }

  settings(first) {
    const S = this.save.settings, I = this.input; I.sens = S.sens; I.invert = S.invert; this.cam.shakeScale = S.shake; this.difficulty = [0.6, 1, 1.45][S.difficulty] ?? 1; Object.assign(this.audio.vol, { master: S.master, sfx: S.sfx, music: S.music }); this.audio.muted = S.muted; this.audio.apply();
    const q = S.quality + S.bloom + S.shadows; if (first || q !== this.qKey) { this.qKey = q; this.perf.set(S.quality); } if (!first) this.save.write();
  }
  paint(i) { const p = PAINTS[i] || PAINTS[0]; this.save.data.paint = i; this.ch.rig.palette.setColor(MAT.PEARL, p[1]); this.ch.rig.palette.setColor(MAT.ORANGE, p[2]); }

  /* ---------------- modes ---------------- */
  toMenu(first) { this.mode = 'menu'; this.input.enabled = false; this.input.unlock(); this.input.clear(); this.enemies.clear(); this.missions.reset(); this.combat.reset(); this.fx.clear(); this.queue.length = 0; this.ch.level = { ...this.save.data.up }; this.hangar.enter(this.ch, 'menu'); this.audio.suspend(true); this.ui.show('menu'); if (!first) this.fade = 1; }
  toGarage() { this.mode = 'garage'; this.hangar.enter(this.ch, 'garage'); this.ui.show('garage'); }
  play(id, cp = null) {
    this.save.data.started = true; this.audio.init(); this.audio.suspend(false); this.queue.length = 0; this.slowT = this.hs = 0; this.acc = 0; this.hurtK = 0; this.city.props.reset(); this.fx.clear(); this.combat.reset(); this.scene.add(this.ch.rig.mesh); this.ch.level = { ...this.save.data.up }; if (!id) this.sky.set(this.save.settings.night, true); this.ui.clearMessages(); this.missions.start(id, cp); this.ch.lights = this.sky.isNight; this.mode = 'play'; this.fade = 1; this.R.fade = 1; this.input.clear(); this.input.enabled = true; this.input.lock(); this.ui.show('hud'); this.ui.title(this.missions.def); this.perf.hold = 3; this.save.write();
  }
  pause() { if (this.mode !== 'play') return; this.mode = 'pause'; this.pausedAt = performance.now(); this.input.enabled = false; this.input.unlock(); this.input.clear(); this.audio.suspend(true); this.ui.show('pause'); }
  resume() { if (this.mode !== 'pause' && this.mode !== 'map') return; this.mode = 'play'; this.input.clear(); this.input.enabled = true; this.input.lock(); this.audio.suspend(false); this.ui.show('hud'); this.last = performance.now(); }
  map() { if (this.mode === 'map') { this.resume(); return; } if (this.mode !== 'play') return; this.mode = 'map'; this.noPause = true; this.input.unlock(); setTimeout(() => { this.noPause = false; }, 200); this.audio.suspend(true); this.ui.show('map'); }
  retry(fromCp = true) { const M = this.missions; this.play(M.id, fromCp ? M.cp : null); }
  playerDown() { const p = this.ch.body.pos; this.ch.dead = true; this.ch.attack = null; this.slowmo(0.3, 0.9); this.fx.explosion(p.x, p.y + 3, p.z, 2); this.audio.play('explosion', p, 1.3); this.cam.shake(0.8); this.later(1.6, () => this.missions.fail('TITAN-X6 OFFLINE')); }
  victory(res) { this.ch.victory = true; this.audio.play('win'); this.ui.banner('MISSION COMPLETE'); this.later(2.6, () => this._result(res)); }
  failed(res) { this.audio.play('fail'); this.later(this.ch.dead ? 0.7 : 1.8, () => this._result(res)); }
  _result(res) { this.mode = 'result'; this.input.enabled = false; this.input.unlock(); this.input.clear(); this.audio.suspend(true); this.ui.result(res); }

  /* ---------------- services used by the systems ---------------- */
  later(t, fn) { this.queue.push({ t: this.time + t, fn }); }
  shake(p, a) { const q = this.ch.body.pos, d = Math.hypot(p.x - q.x, p.z - q.z); this.cam.shake(a / (1 + (d / 24) ** 2)); }
  hitstop(t) { this.hs = Math.max(this.hs, t); }
  slowmo(k, t) { this.slowK = k; this.slowT = t; }
  addScore(v) { this.scoreV += v; }
  hurtFx(d, sx, sz) { this.hurtK = Math.min(1, this.hurtK + 0.18 + d * 0.022); this.cam.shake(clamp(d * 0.022, 0.1, 0.6)); this.ui.damageFrom(sx, sz); }

  /* ---------------- frame ---------------- */
  frame(now) {
    const raw = Math.max(0, (now - this.last) / 1000); this.last = now; this.perf.frame(raw); const dt = Math.min(raw, 0.05); this.perf.begin();
    if (this.mode === 'play') { this._controls(); this.advance(dt); this.view(dt); this.R.render(this.scene, this.cam.cam); }
    else if (this.mode === 'menu' || this.mode === 'garage') { this.time += dt; shared.uTime.value += dt; const ch = this.ch; ch.cmd.moveX = ch.cmd.moveY = 0; this.acc += dt; while (this.acc >= H) { ch.step(H); this._formSounds(true); this.acc -= H; } ch.events.length = 0; ch.render(this.acc / H, dt); this.hangar.update(dt, ch, this.audio); this.audio.update(dt, ch, this.hangar.cam, { playing: false, night: 0, intensity: 0.12 }); this.hangar.render(); }
    else { this.audio.update(dt, this.ch, this.cam.cam, { playing: false, night: this.sky.k, intensity: 0.08 }); if ((this.idleT = (this.idleT || 0) - dt) < 0) { this.idleT = 0.05; this.R.render(this.scene, this.cam.cam); } }
    this.perf.end(); this.ui.update(dt); this.input.endFrame(dt);
  }

  _controls() {
    const I = this.input, ch = this.ch, c = ch.cmd, N = this.intent;
    if (I.hit('pause') && performance.now() - (this.pausedAt || 0) > 250) { this.pause(); return; } if (I.hit('map')) { this.map(); return; } if (I.hit('camera')) { this.ui.toast(this.cam.next() + ' CAMERA'); this.audio.play('uiMove'); } if (I.hit('night') && !this.missions.id) { this.sky.set(!this.sky.isNight); this.save.settings.night = this.sky.isNight; this.save.write(); this.ch.lights = this.sky.isNight; }
    if (I.hit('transform')) ch.toggleForm(); if (I.hit('melee')) N.melee = true; if (I.hit('ultimate')) { if (ch.ult >= 100 && ch.ultT <= 0) N.ult = true; else { this.audio.play('denied'); this.ui.toast('OVERDRIVE NOT CHARGED'); } } if (I.hit('jump')) this.jump = true;
    c.moveX = I.x; c.moveY = I.y; c.camYaw = this.cam.yaw; c.sprint = c.boost = !!I.down.sprint; c.jumpHeld = c.handbrake = !!I.down.jump; ch.aiming = c.aim = !!I.down.aim && ch.isRobot; N.fire = !!I.down.fire; N.shield = !!I.down.shield;
  }

  /** Fixed 60 Hz simulation, with hit-stop and slow motion applied to the clock only. */
  advance(dt) {
    let k = 1; if (this.hs > 0) { this.hs -= dt; k = 0.06; } else if (this.slowT > 0) { this.slowT -= dt; k = this.slowK; } this.sdt = dt * k; this.acc += this.sdt; let n = 0;
    while (this.acc >= H && this.mode === 'play') { if (++n > 4) { this.acc = 0; break; } this.step(H); this.acc -= H; }
  }
  step(h) {
    const ch = this.ch; this.time += h; this.steps++; for (let i = this.queue.length; i--;) if (this.queue[i].t <= this.time) { const q = this.queue.splice(i, 1)[0]; q.fn(); } if (this.mode !== 'play') return;
    ch.cmd.jumpPressed = this.jump; this.jump = false; this.fx.stepBegin(); ch.step(h); this._formSounds(false); this._events(); this.combat.step(h); this.combat.tryShift(); this.enemies.step(h); this.missions.step(h); this.fx.stepEnd();
  }

  _formSounds(menu) {
    const ch = this.ch, p = menu ? null : ch.vis; for (const e of ch.transform.events) {
      const back = ch.transform.dir < 0; let k = e.k === 'plant' ? 'clank' : e.k; if (back) k = k === 'final' ? 'unlock' : k === 'unlock' ? 'final' : k; this.audio.play(k, p, menu ? 0.7 : 1); if (menu) continue;
      if (e.k !== 'servo') for (const b of e.b) { ch.rig.point(b, 0, 0, 0, _a); this.fx.sparks(_a.x, _a.y, _a.z, 0, 0.5, 0, e.k === 'spark' ? 9 : 4, 10, COL.hot, 0.035); }
      if (k === 'final') { this.cam.shake(0.2); if (ch.body.grounded) { this.fx.ring(ch.vis.x, ch.vis.y + 0.2, ch.vis.z, back ? 5 : 4, 0.35, COL.cyan, 1.3); this.fx.dust(ch.vis.x, ch.vis.y + 0.2, ch.vis.z, 6, 2.2); } }
    }
  }

  _events() {
    const ch = this.ch, B = ch.body, p = B.pos, fx = this.fx, A = this.audio;
    for (const e of ch.events) switch (e) {
      case 'denied': A.play('denied', p); this.ui.toast('NOT ENOUGH CLEARANCE', 'warn'); break;
      case 'toRobot': case 'toTruck': A.play('unlock', p); fx.light(p.x, p.y + 3, p.z, COL.cyan, 260, 0.6, 22); this.forms = (this.forms || 0) + 1; break;
      case 'slam': this.combat.slam(); if (this.missions.onSlam) this.missions.onSlam(); break;
      case 'land': A.play('land', p, clamp(ch.landed / 30, 0.4, 1)); fx.dust(p.x, p.y + 0.2, p.z, 5, 2); this.cam.shake(0.12); break;
      case 'heavyLand': A.play('land', p, 1.6); fx.dust(p.x, p.y + 0.2, p.z, 14, 3.2); fx.ring(p.x, p.y + 0.15, p.z, 7, 0.4, [0.7, 0.65, 0.55], 0.7); this.cam.shake(0.4); break;
      case 'jump': A.play('jump', p); fx.dust(p.x, p.y + 0.2, p.z, 4, 1.8); break;
      case 'jet': A.play('jet', p); for (const f of ['footL', 'footR']) { ch.rig.point(f, 0, -0.45, 0, _a); fx.glow(_a.x, _a.y, _a.z, 2, 0.2, COL.cyan, 4); fx.p(2, _a.x, _a.y, _a.z, 0, -9, 0, 0.25, 0.8, 0.3, COL.cyan, 3, { add: 1 }); } break;
      case 'truckLand': A.play('land', p, clamp(ch.vehicle.landForce / 14, 0.4, 1.5)); fx.dust(p.x, p.y + 0.2, p.z, 10, 3); this.cam.shake(clamp(ch.vehicle.landForce * 0.03, 0.1, 0.55)); break;
      case 'crash': { const v = ch.vehicle, f = v.hitForce; A.play('crash', p, clamp(f / 22, 0.35, 1.4)); fx.sparks(v.hitX ?? p.x, p.y + 1.2, v.hitZ ?? p.z, v.hitNx || 0, 0.4, v.hitNz || 0, clamp(f, 6, 26), 18); this.cam.shake(clamp(f * 0.022, 0.1, 0.7)); break; }
      case 'shieldBreak': A.play('shieldBreak', p); fx.ring(p.x, p.y + 4, p.z, 7, 0.4, COL.cyan, 3, false); this.ui.toast('SHIELD DEPLETED', 'warn'); break;
      case 'ultEnd': this.ui.toast('OVERDRIVE ENDED'); A.play('final', p, 0.6); break;
      case 'splash': A.play('splash', p); this.ui.toast('RECOVERED FROM THE CANAL'); this.cam.snap(ch); this.fade = 0.8; break;
      default: if (SLASH[e]) A.play('slash', p, SLASH[e]);
    } ch.events.length = 0;
  }

  /** Everything that happens once per displayed frame. */
  view(dt) {
    const ch = this.ch, fx = this.fx, a = clamp01(this.acc / H), sdt = this.sdt; shared.uTime.value += sdt; fx.begin(); ch.render(a, sdt); this.cam.update(ch, this.input, dt); this.enemies.render(sdt, a); this.combat.render(a, sdt); this._truckFx(sdt); for (const f of ch.anim.footfall) { this.audio.play('step', f, 0.5 + f.k * 0.6); if (f.k > 0.3) fx.dust(f.x, f.y + 0.1, f.z, f.k > 0.7 ? 3 : 1, 1.3 + f.k); if (f.k > 0.55) this.cam.shake(0.05 + f.k * 0.05); }
    const c = this.cam.cam.position, d = this.cam.dir, l = Math.hypot(d.x, d.z) || 1; this.city.props.update(sdt, c.x, c.z, this.sky.k, d.x / l, d.z / l); this.sky.update(dt, ch.vis, d.x / l, d.z / l); fx.update(sdt, this.sky.k); this._blobs(); this._lamp();
    const R = this.R; this.hurtK = damp(this.hurtK, 0, 2.4, dt); const low = !ch.dead && ch.hp < ch.maxHp * 0.3 ? 0.35 + 0.15 * Math.sin(this.time * 5) : 0; R.hurt = Math.max(this.hurtK, low, ch.dead ? 0.8 : 0); R.overdrive = damp(R.overdrive, ch.ultT > 0 ? 1 : 0, 5, dt); R.speed = damp(R.speed, this.cam.mode === 3 ? 0 : smoothstep(38, 62, ch.speed) * (1 - ch.transform.k) * (ch.vehicle.boosting ? 1 : 0.5), 4, dt); this.fade = Math.max(0, this.fade - dt * 1.6); R.fade = this.fade * this.fade;
    const b = this.missions.boss, e = this.enemies.engaged(); const heat = b.active && !b.dead ? 0.95 : clamp(e * 0.16 + (e ? 0.3 : 0) + (ch.ultT > 0 ? 0.2 : 0) + ch.speed * 0.003, 0.12, 1); this.audio.update(dt, ch, this.cam.cam, { playing: true, night: this.sky.k, intensity: heat });
  }

  _truckFx(dt) {
    const ch = this.ch, v = ch.vehicle, vis = ch.vis, fx = this.fx, k = ch.transform.k, sp = ch.speed, s = Math.sin(vis.yaw), c = Math.cos(vis.yaw); const slip = Math.max(v.drift * (sp > 5 ? 1 : 0), ch.cmd.handbrake && sp > 6 ? 0.8 : 0, ch.cmd.moveY > 0.5 && sp < 7 && !ch.isRobot ? 0.5 : 0);
    if (k < 0.2 && ch.body.grounded) for (let i = 0; i < 6; i++) { const W = WHEELS[i], w = v.wheels[i], x = vis.x + W.x * c + W.z * s, z = vis.z - W.x * s + W.z * c, q = w.contact && (i > 1 || slip > 0.6) ? slip : 0; fx.tyre(i, x, vis.y + 0.02, z, s, c, q > 0.3 ? q : 0); if (q > 0.35 && i !== 2 && i !== 3 && Math.random() < dt * 26 * q * fx.q) fx.p(0, x, vis.y + 0.3, z, ch.body.vel.x * 0.22 + (Math.random() - 0.5) * 2, 0.8 + Math.random(), ch.body.vel.z * 0.22 + (Math.random() - 0.5) * 2, 0.9 + Math.random() * 0.6, 0.9, 3.2, [0.72, 0.72, 0.74], 0.34 * q, { drag: 1.6, spin: (Math.random() - 0.5) * 1.4 }); }
    else for (let i = 0; i < 6; i++) fx.lastMark[i] = null;
    const th = v.boosting ? 1 : 0; for (let i = 0; i < 2; i++) { const n = i ? 'boosterR' : 'boosterL'; if (th && k < 0.3) { ch.rig.point(n, 0, 0, -0.45, _a); ch.rig.point(n, 0, 0, -1, _b); _b.sub(_a).normalize(); const L = 2.6 + Math.random() * 1.1; fx.streak(_a.x + _b.x * L, _a.y + _b.y * L, _a.z + _b.z * L, _a.x, _a.y, _a.z, 0.34, COL.cyan, 2.6); _b.copy(_a); _b.y += 0.12; _a.y -= 0.12; fx.boost[i].u.k.value = 1.5; fx.boost[i].life = 0.34; fx.boost[i].u.soft.value = 1; fx.boost[i].push(_a, _b); } }
    if (th && k < 0.3) fx.light(vis.x - s * 4.6, vis.y + 1.6, vis.z - c * 4.6, COL.cyan, 60, 0.08, 14); const jt = ch.robot.thrust; if (ch.isRobot && jt > 0.1) for (const f of ['footL', 'footR']) { ch.rig.point(f, 0, -0.46, 0, _a); fx.streak(_a.x, _a.y - 2.4 * jt, _a.z, _a.x, _a.y, _a.z, 0.3, COL.cyan, 3 * jt); }
    if (ch.isRobot && ch.robot.sliding > 0.4 && ch.body.grounded && sp > 10) for (const f of ['footL', 'footR']) if (Math.random() < dt * 60) { ch.rig.point(f, 0, -0.4, 0.2, _a); fx.sparks(_a.x, vis.y + 0.1, _a.z, -ch.body.vel.x / sp, 0.5, -ch.body.vel.z / sp, 2, 14, COL.hot, 0.04); if (Math.random() < 0.4) fx.dust(_a.x, vis.y + 0.2, _a.z, 1, 2); }
    if (ch.hp < ch.maxHp * 0.35 && Math.random() < dt * 5) { ch.rig.point('torso', 0.3, 0.6, -0.4, _a); fx.smoke(_a.x, _a.y, _a.z, 0.8, 1.2); } if (!ch.isRobot && sp > 20 && Math.random() < dt * sp * 0.12) fx.dust(vis.x - s * 4.4 + (Math.random() - 0.5) * 2, vis.y + 0.1, vis.z - c * 4.4, 1, 1.6, undefined, 0.14);
  }
  _blobs() {
    const U = cityU.uBlob.value, ch = this.ch, v = ch.vis, k = ch.transform.k, s = Math.sin(v.yaw), c = Math.cos(v.yaw), h = clamp01(1 - (v.y - this.phys.ground(v.x, v.z, v.y, 1)) / 6); if (k > 0.5 && ch.anim.w) { ch.rig.point('footL', 0, 0, 0.1, _a); ch.rig.point('footR', 0, 0, 0.1, _b); U[0].set(_a.x, _a.z, 1.5, h * 0.7 * clamp01(1.4 - (_a.y - v.y))); U[1].set(_b.x, _b.z, 1.5, h * 0.7 * clamp01(1.4 - (_b.y - v.y))); } else { U[0].set(v.x + s * 1.9, v.z + c * 1.9, 3.1, h * 0.85); U[1].set(v.x - s * 2.1, v.z - c * 2.1, 3.1, h * 0.85); }
    let i = 2; for (const e of this.enemies.list) { if (i >= 10) break; if (e.dead || e.boss || e.dist > 90 || e.type === 'structure') continue; U[i++].set(e.vis.x, e.vis.z, e.radius * 1.25, e.fly > 4 ? 0.22 : 0.7); } const b = this.missions.boss; if (b.active) for (const f of b.feet) if (i < 10) U[i++].set(f.x, f.z, 3.4, 0.8 * clamp01(1 - f.y * 0.4)); for (; i < 10; i++) U[i].w = 0;
  }
  _lamp() { const L = this.fx.head2, ch = this.ch, v = ch.vis, s = Math.sin(v.yaw), c = Math.cos(v.yaw), on = ch.lights && !ch.dead ? this.sky.k : 0; const k = 1 - ch.transform.k; L.intensity = damp(L.intensity, on * (260 + 760 * k), 6, 0.016); if (k > 0.4) { L.position.set(v.x + s * 3.7, v.y + 1.3, v.z + c * 3.7); L.target.position.set(v.x + s * 34, v.y - 0.4, v.z + c * 34); } else { L.position.set(v.x + s * 1.4, v.y + 6.2, v.z + c * 1.4); L.target.position.set(v.x + s * 26, v.y + 1, v.z + c * 26); } L.target.updateMatrixWorld();
    // Night rim: a soft light above and behind the hero, on the camera side, so the silhouette always reads
    const M = this.rim, q = this.cam.cam.position, dx = q.x - v.x, dz = q.z - v.z, l = Math.hypot(dx, dz) || 1; M.intensity = this.sky.k * (150 * (1 - k) + 260 * k * 0.6 + 60); M.position.set(v.x + dx / l * 6 - dz / l * 5, v.y + 10, v.z + dz / l * 6 + dx / l * 5); }
  get district() { return districtAt(this.ch.body.pos.x, this.ch.body.pos.z); }
}
