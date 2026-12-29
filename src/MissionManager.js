import * as THREE from 'three';
import { BossWarden } from './BossWarden.js';
import { sphere } from './CombatSystem.js';
import { COL } from './EffectsManager.js';
import { ARENA, districtAt, DISTRICTS } from './CityGenerator.js';
import { cityU } from './CityMaterials.js';
import { clamp, clamp01 } from './core/math.js';

const _a = new THREE.Vector3();
const KMH = 3.6, PI = Math.PI;

export const MISSIONS = [
  null,
  { id: 1, name: 'AWAKENING', place: 'DOWNTOWN', brief: 'Bring TITAN-X6 online. Learn to move, fight, shift form and strike at speed.', par: 240, score: 7200, night: false },
  { id: 2, name: 'HIGHWAY RUSH', place: 'SKYLINE HIGHWAY', brief: 'A raider convoy is running stolen cores along the elevated highway. Run them down.', par: 170, score: 6400, night: false },
  { id: 3, name: 'CITY DEFENSE', place: 'HELIOS STATION', brief: 'Four assault waves are closing on HELIOS station. Keep it standing.', par: 260, score: 12000, night: false },
  { id: 4, name: 'DARK FACTORY', place: 'KILN INDUSTRIAL', brief: 'Shut down three generators feeding the machine foundry, then break its guard.', par: 300, score: 17000, night: true },
  { id: 5, name: 'FINAL TITAN', place: 'ENERGY CORE', brief: 'OMEGA WARDEN has seized the core. Ram its pylons, strip its armor, destroy its heart.', par: 330, score: 14500, night: true },
];
export const RANKS = ['C', 'B', 'A', 'S'];

/** Destructible mission object that takes part in combat like an enemy. */
class Generator {
  constructor(G, x, z, i) {
    this.G = G; this.i = i; this.type = 'structure'; this.label = 'GENERATOR'; this.points = 500; this.pos = new THREE.Vector3(x, 0.2, z); this.vel = new THREE.Vector3(); this.radius = 4.2; this.height = 7; this.fly = 0; this.mass = 1; this.ghost = true; this.alerted = true; this.maxHp = this.hp = 620; this.dead = false; this.active = true; this.dist = 99; this.tag = 'gen';
    this.prop = G.city.props.add('generator', x, 0.2, z, 0, 1); G.city.props.last.x = 1e9; this.box = G.phys.add({ x, z, hx: 3, hz: 3, y0: 0, y1: 7, tag: 'generator' });
  }
  center(o) { return o.set(this.pos.x, 3.6, this.pos.z); }
  /** Aim at the near face: the centre is hidden by the generator's own collision box. */
  aimPoint(o) { const p = this.G.ch.body.pos, dx = p.x - this.pos.x, dz = p.z - this.pos.z, l = Math.hypot(dx, dz) || 1, r = Math.min(4.5, Math.max(3.4, l - 0.3)); return o.set(this.pos.x + dx / l * r, 3.6, this.pos.z + dz / l * r); }
  hitTest(x, y, z, dx, dy, dz, max, pad) { this.part = null; return sphere(this.pos.x, 3.6, this.pos.z, 4.3 + pad, x, y, z, dx, dy, dz, max); }
  damage(d, o) { if (this.dead) return 0; if (o.kind === 'melee' || o.kind === 'shift') d *= 1.6; this.hp -= d; const G = this.G; G.fx.sparks(o.x ?? this.pos.x, o.y ?? 3, o.z ?? this.pos.z, 0, 1, 0, 6, 14, COL.hot); if (this.hp <= 0) { this.dead = true; G.fx.explosion(this.pos.x, 3, this.pos.z, 3); G.fx.shock(this.pos.x, 0.2, this.pos.z, 20, COL.orange, 0.7); G.fx.debris(this.pos.x, 4, this.pos.z, 30, 22, [0.2, 0.2, 0.21], 0.7); G.audio.play('explosion', this.pos, 1.5); G.shake(this.pos, 1); G.combat.score('GENERATOR DOWN', 500, null); G.combat.stats.kills++; this.off(); } return d; }
  off() { this.dead = true; this.hp = 0; this.active = false; this.box.off = true; this.prop.on = false; this.G.city.props.last.x = 1e9; }
  remove() { this.off(); const L = this.G.city.props.types.generator.list, i = L.indexOf(this.prop); if (i >= 0) L.splice(i, 1); }
  step() { this.dist = Math.hypot(this.G.ch.body.pos.x - this.pos.x, this.G.ch.body.pos.z - this.pos.z); }
  render(dt) { if (Math.random() < dt * 5) this.G.fx.p(3, this.pos.x + (Math.random() - 0.5) * 3, 3 + Math.random() * 3, this.pos.z + (Math.random() - 0.5) * 3, 0, 1, 0, 0.3, 1.2, 0.5, COL.orange, 2.4, { add: 1 }); if (this.hp < this.maxHp * 0.6 && Math.random() < dt * 9) this.G.fx.smoke(this.pos.x, 6, this.pos.z, 2, 1.8); }
}

export class MissionManager {
  constructor(G) { this.G = G; this.id = 0; this.stage = null; this.objects = []; this.boss = new BossWarden(G.enemies); this.reset(); }
  reset() { for (const o of this.objects) o.remove(); this.objects.length = 0; this.stages = []; this.i = -1; this.stage = null; this.time = 0; this.state = 'idle'; this.v = {}; this.goal = null; this.beacon = null; this.data = {}; this.gen = null; this.onSlam = null; this.G.enemies.goal = null; cityU.uArena.value.set(1, 0.35, 0.08, 0.6); }

  /** Start a mission, optionally from a stored checkpoint. */
  start(id, cp = null) {
    const G = this.G; G.enemies.clear(); this.reset(); this.id = id; const M = MISSIONS[id]; this.def = M; G.threat = id ? id - 1 : 2; if (M) G.sky.set(M.night, true);
    this.data = cp ? { ...cp.data } : {}; this.time = cp ? cp.time : 0; G.scoreV = cp ? cp.score : 0; this.taken = cp ? cp.taken : 0; this.stages = id ? BUILD[id](this) : ROAM(this); this.state = 'run'; this.i = cp ? cp.stage : 0; const at = this.stages[this.i].at || this.stages[0].at; const [x, z, yaw, robot] = typeof at === 'function' ? at() : at; G.ch.reset(x, z, yaw, robot); G.cam.snap(G.ch); if (!cp) this.cp = null; else this.cp = cp; this._enter(this.i, true);
  }
  _enter(i, first) { const s = this.stage = this.stages[i]; this.i = i; this.t = 0; this.v = {}; if (s.cp && !first) this.checkpoint(i); if (s.enter) s.enter(this.v); if (s.say) this.G.ui.say(s.say); if (s.hint) this.G.ui.hint(typeof s.hint === 'function' ? s.hint() : s.hint, 7); if (!first) this.G.audio.play('objective'); }
  checkpoint(i) { const G = this.G; this.cp = { mission: this.id, stage: i, score: G.scoreV, time: this.time, taken: this.taken + G.combat.stats.taken, data: { ...this.data } }; G.save.data.cp = this.cp; G.save.write(); G.ui.toast('CHECKPOINT SAVED', 'ok'); G.audio.play('checkpoint'); const c = G.ch; c.hp = Math.min(c.maxHp, c.hp + c.maxHp * 0.5); c.armor = c.maxArmor; }
  next() { if (this.i + 1 < this.stages.length) this._enter(this.i + 1); else this.complete(); }
  step(dt) {
    if (this.state !== 'run' || !this.stage) return; this.time += dt; this.t += dt; const s = this.stage; if (s.step) s.step(dt, this.v); if (this.state === 'run' && s.done && s.done(this.v)) { if (s.pts) this.G.combat.score('OBJECTIVE', s.pts, null); this.next(); }
    const m = this.marker; if (m && m.r) this._beam(m, dt);
  }
  get text() { const s = this.stage; return s ? (typeof s.text === 'function' ? s.text(this.v) : s.text) : ''; }
  get sub() { const s = this.stage; return s && s.sub ? s.sub(this.v) : ''; }
  get marker() { const s = this.stage; return s && s.mark ? s.mark(this.v) : null; }
  /** Light column over a location objective. */
  _beam(m) { const fx = this.G.fx; fx.streak(m.x, 0, m.z, m.x, 46, m.z, 0.5, m.c || COL.cyan, 0.5, true); if ((this.rt = (this.rt || 0) - 1) < 0) { this.rt = 40; fx.ring(m.x, (m.y || 0) + 0.2, m.z, m.r, 1.0, m.c || COL.cyan, 1.6); } }
  near(x, z, r) { const p = this.G.ch.body.pos; return Math.hypot(p.x - x, p.z - z) < r; }

  complete() {
    const G = this.G, D = this.def, S = G.save.data; this.state = 'done'; G.enemies.goal = null; const taken = this.taken + G.combat.stats.taken; const tb = Math.max(0, Math.round((D.par - this.time) * 12)), db = Math.max(0, Math.round(1200 - taken * 5)); const score = G.scoreV + tb + db; const q = score / D.score; const rank = q > 1.35 ? 3 : q > 1 ? 2 : q > 0.65 ? 1 : 0; const old = S.best[this.id]; const pts = 1 + (rank >= 2 ? 1 : 0) + (rank === 3 ? 1 : 0) + (old ? 0 : 1);
    S.points += pts; S.best[this.id] = { score: Math.max(score, old ? old.score : 0), rank: Math.max(rank, old ? old.rank : 0), time: old ? Math.min(old.time, this.time) : this.time }; S.unlocked = Math.max(S.unlocked, Math.min(5, this.id + 1)); S.cp = this.id < 5 ? { mission: this.id + 1, stage: 0, score: 0, time: 0, taken: 0, data: {} } : null; if (this.id === 5) S.finished = true; G.save.write(); this.result = { win: true, id: this.id, name: D.name, base: G.scoreV, tb, db, score, rank: RANKS[rank], time: this.time, kills: G.combat.stats.kills, taken, pts, best: old && old.score > score }; G.victory(this.result);
  }
  fail(reason) { if (this.state !== 'run') return; this.state = 'failed'; const G = this.G; this.result = { win: false, id: this.id, name: this.def ? this.def.name : 'FREE ROAM', reason, score: G.scoreV, time: this.time, kills: G.combat.stats.kills, cp: this.cp && this.cp.stage > 0 }; G.failed(this.result); }
}

/* ---------------- helpers for stage scripts ---------------- */
const spawnAround = (M, list, x, z, r0, r1, o = {}) => { for (const t of list) { const p = M.G.city.free(x, z, r0, r1); M.G.enemies.spawn(t, p[0], p[1], { alert: true, ...o }); } };
const allDead = (M, tag) => M.G.enemies.alive(tag) === 0;
const nearestFoe = (M, tag) => { const p = M.G.ch.body.pos; let b = 1e9, r = null; for (const e of M.G.enemies.list) if (!e.dead && (!tag || e.tag === tag)) { const d = Math.hypot(e.pos.x - p.x, e.pos.z - p.z); if (d < b) { b = d; r = e; } } return r ? { x: r.pos.x, y: r.pos.y + (r.fly || 0) + (r.height || 4) + 1, z: r.pos.z, foe: true } : null; };
const key = (M, k, t) => (M.G.input.isTouch ? t : k);

const BUILD = {
  1: (M) => {
    const G = M.G, ch = G.ch, C = G.combat; const goto = (x, z, r) => ({ mark: () => ({ x, z, r }), done: () => M.near(x, z, r) });
    const gates = [[0, 125], [125, 125], [125, 0], [250, 0], [250, -125], [125, -125], [0, -125]];
    return [
      { at: [0, -190, 0, true], text: 'MOVE TO THE BEACON', hint: () => key(M, '[W A S D] MOVE   [MOUSE] LOOK', '[LEFT STICK] MOVE   [SWIPE] LOOK'), say: 'Titan-X6, systems are live. Walk it off and find your balance.', ...goto(0, -140, 6), pts: 50 },
      { text: 'SPRINT TO THE NEXT BEACON', hint: () => key(M, 'HOLD [SHIFT] TO SPRINT', 'HOLD [TURBO] TO SPRINT'), ...goto(0, -50, 7), pts: 50 },
      { text: 'BOOST JUMP', sub: (v) => `${Math.min(1, v.n || 0)} / 1`, hint: () => key(M, '[SPACE] JUMP   [SPACE] AGAIN IN THE AIR TO BOOST', 'TAP [JUMP] TWICE'), step: (dt, v) => { if (ch.robot.jumps >= 2) v.n = 1; }, done: (v) => v.n >= 1 && ch.body.grounded, pts: 50 },
      { text: 'SHOOT DOWN THE TARGET DRONES', sub: () => `${3 - G.enemies.alive('t')} / 3`, hint: () => key(M, '[LEFT MOUSE] FIRE   [RIGHT MOUSE] AIM', 'HOLD [FIRE]'), say: 'Range drones are up. Your cannon heats up, so fire in bursts.', enter: () => { const p = ch.body.pos; for (const k of [-1, 0, 1]) { const e = G.enemies.spawn('drone', k * 7, p.z + 34 + Math.abs(k) * 5, { passive: true, tag: 't', hpK: 0.7 }); e.home = { x: k * 7, z: e.pos.z }; e.alt = 6 + Math.abs(k) * 2; } }, mark: () => nearestFoe(M, 't'), done: () => allDead(M, 't'), pts: 100 },
      { text: 'CUT DOWN THE WALKER', hint: () => key(M, '[E] PLASMA BLADE - PRESS THREE TIMES FOR A COMBO', '[BLADE] THREE TIMES FOR A COMBO'), enter: () => { const p = ch.body.pos; const e = G.enemies.spawn('walker', 0, clamp(p.z + 24, -120, 90), { passive: true, tag: 't', yaw: PI, hpK: 1.4 }); e.home = { x: 0, z: e.pos.z }; }, mark: () => nearestFoe(M, 't'), done: () => allDead(M, 't'), pts: 100 },
      { text: 'BLOCK INCOMING FIRE', sub: (v) => `${Math.min(3, v.n || 0)} / 3`, hint: () => key(M, 'HOLD [Q] TO RAISE THE SHIELD', 'HOLD [SHIELD]'), say: 'Live fire now. Raise the shield and take the hits.', enter: (v) => { const p = ch.body.pos; v.e = G.enemies.spawn('drone', p.x + 4, p.z + 26, { alert: true, tag: 's', hpK: 30 }); v.n = 0; v.b0 = C.blocks || 0; }, step: (dt, v) => { v.n = (C.blocks || 0) - v.b0; ch.hp = Math.max(ch.hp, 40); }, mark: () => nearestFoe(M, 's'), done: (v) => { if (v.n < 3) return false; v.e.maxHp = 30; v.e.hp = Math.min(v.e.hp, 6); return true; }, pts: 100 },
      { cp: true, at: [0, 0, 0, true], text: 'SHIFT TO TRUCK FORM', hint: () => key(M, '[F] TRANSFORM', '[SHIFT] TRANSFORM'), say: 'Good. Now the part they built you for. Shift.', done: () => !ch.isRobot && !ch.transform.active, pts: 100 },
      { text: 'DRIVE THROUGH THE GATES', sub: (v) => `${v.n || 0} / ${gates.length}`, hint: () => key(M, '[W S] THROTTLE   [A D] STEER   [SPACE] HANDBRAKE DRIFT', '[STICK] DRIVE   [JUMP] HANDBRAKE'), enter: (v) => { v.n = 0; }, mark: (v) => ({ x: gates[v.n % gates.length][0], z: gates[v.n % gates.length][1], r: 11 }), step: (dt, v) => { const g = gates[v.n]; if (g && M.near(g[0], g[1], 14)) { v.n++; G.audio.play('checkpoint'); C.score('GATE', 40, null); } }, done: (v) => v.n >= gates.length, pts: 150 },
      { text: 'HIT 170 KM/H WITH TURBO', sub: () => `${Math.round(ch.speed * KMH)} KM/H`, hint: () => key(M, 'HOLD [SHIFT] FOR TURBO ON A LONG STRAIGHT', 'HOLD [TURBO] ON A LONG STRAIGHT'), done: () => !ch.isRobot && ch.speed * KMH > 170, pts: 150 },
      { cp: true, at: [0, -150, 0, true], text: 'GROUND SLAM', hint: () => key(M, 'ROBOT FORM: [SPACE] THEN [E] IN THE AIR', 'ROBOT FORM: [JUMP] THEN [BLADE] IN THE AIR'), enter: (v) => { v.s = 0; M.onSlam = () => { v.s = 1; }; }, done: (v) => v.s > 0, pts: 150 },
      { text: 'MOMENTUM SHIFT', sub: (v) => (v.w > 0 ? 'TARGETS RESET' : 'TRANSFORM ABOVE 100 KM/H NEXT TO THE TARGETS'), hint: () => key(M, 'DRIVE AT THE TARGETS ABOVE 100 KM/H, THEN [F] - THE BLADE DOES THE REST', 'DRIVE AT THE TARGETS ABOVE 100 KM/H, THEN [SHIFT]'), say: 'Signature move. Hit them at speed and shift. Let momentum carry the blade.', enter: (v) => { v.s0 = C.shifts || 0; v.w = 0; v.p = 0; }, step: (dt, v) => { v.w -= dt; if (allDead(M, 'm') && v.w <= 0) { const p = ch.body.pos; const spots = [[0, 160], [0, -160], [250, 60], [-250, -60]]; spots.sort((a, b) => Math.hypot(b[0] - p.x, b[1] - p.z) - Math.hypot(a[0] - p.x, a[1] - p.z)); const s = spots[(v.p++) % 2]; for (const k of [-1, 0, 1]) { const e = G.enemies.spawn('walker', s[0] + k * 5, s[1] + Math.abs(k) * 4, { passive: true, tag: 'm', hpK: 0.9 }); e.home = { x: e.pos.x, z: e.pos.z }; e.anchor = true; } v.w = 3; } }, mark: () => nearestFoe(M, 'm'), done: (v) => (C.shifts || 0) > v.s0, pts: 300 },
      { cp: true, at: [0, -40, PI, true], text: 'CLEAR THE PLAZA', sub: () => `${G.enemies.alive('w')} HOSTILES`, say: 'Hostiles in the plaza, and these ones shoot back. Use everything.', enter: () => { for (const e of G.enemies.list) if (e.tag === 'm') e.passive = false; ch.ult = Math.max(ch.ult, 70); spawnAround(M, ['drone', 'drone', 'drone', 'walker', 'walker'], -62.5, -62.5, 10, 38, { tag: 'w' }); }, hint: () => key(M, '[R] TITAN OVERDRIVE WHEN THE GAUGE IS FULL', '[OVERDRIVE] WHEN THE GAUGE IS FULL'), mark: () => nearestFoe(M, 'w'), done: () => allDead(M, 'w'), pts: 300 },
    ];
  },

  2: (M) => {
    const G = M.G, ch = G.ch, E = G.enemies; M.v2 = { t: 0 };
    const chase = (n, first) => ({
      text: 'DESTROY THE RAIDER CONVOY', sub: (v) => `${n - E.alive('r')} / ${n}   ${fmt(v.t)}`, enter: (v) => { v.t = 170; v.k = E.alive('r'); const s0 = E.loop.near(ch.body.pos.x, ch.body.pos.z); for (let i = 0; i < n; i++) E.spawn('raider', 0, 0, { s: s0 + (first ? 46 : 60) + i * 26, lat: i % 2 ? 4 : -4, gap: 24 + i * 15, tag: 'r', alert: true, quiet: true }); v.last = n; },
      step: (dt, v) => { v.t -= dt; const a = E.alive('r'); if (a < v.last) { v.t = Math.min(170, v.t + 25); ch.armor = Math.min(ch.maxArmor, ch.armor + 40); G.audio.play('pickup'); G.ui.toast('ARMOR SALVAGED', 'ok'); v.last = a; if (a > 0) spawnAround(M, ['drone'], ch.body.pos.x + Math.sin(ch.body.yaw) * 90, ch.body.pos.z + Math.cos(ch.body.yaw) * 90, 0, 24, { tag: 'x' }); } if (v.t <= 0) M.fail('THE CONVOY ESCAPED'); }, mark: () => nearestFoe(M, 'r'), done: () => allDead(M, 'r'), pts: 400,
    });
    return [
      { at: [-500, -196, PI, false], text: 'CATCH THE CONVOY', hint: () => key(M, '[SHIFT] TURBO   [E] RAM BURST   [LEFT MOUSE] TURRET', '[TURBO] + [BLADE] TO RAM   [FIRE] TURRET'), say: 'Convoy is climbing the west ramp. Stay on their tail and take them apart.', ...chase(3, true) },
      { cp: true, at: [-500, -196, PI, false], say: 'Second group ahead, heavier escort. Momentum Shift cuts straight through them.', ...chase(4, false) },
      { text: 'CLEAR THE ESCORT', sub: () => `${E.alive()} LEFT`, mark: () => nearestFoe(M), done: () => allDead(M), pts: 200 },
    ];
  },

  3: (M) => {
    const G = M.G, ch = G.ch, E = G.enemies, [sx, sz] = G.city.poi.station; const S = M.goal = { x: sx, y: 7, z: sz, r: 9, hp: 900, max: 900, name: 'HELIOS STATION', hit(d) { if (this.hp <= 0 || G.god) return; this.hp = Math.max(0, this.hp - d * G.difficulty); G.fx.sparks(sx + (Math.random() - 0.5) * 12, 4 + Math.random() * 8, sz + (Math.random() - 0.5) * 12, 0, 1, 0, 6, 12); if (!this.w || G.time > this.w) { this.w = G.time + 14; if (this.hp < 450) G.ui.toast('STATION UNDER HEAVY ATTACK', 'warn'); } if (this.hp <= 0) { for (let i = 0; i < 5; i++) G.later(i * 0.3, () => { G.fx.explosion(sx + (Math.random() - 0.5) * 12, 6 + Math.random() * 8, sz + (Math.random() - 0.5) * 12, 3); G.audio.play('explosion', { x: sx, y: 5, z: sz }, 1.5); }); M.fail('HELIOS STATION DESTROYED'); } } };
    E.goal = S; S.hp = M.data.hp || 900;
    const wave = (n, list, extra) => ({ text: `HOLD THE STATION   WAVE ${n} / 4`, sub: () => `${E.alive('w')} HOSTILES`, enter: (v) => { v.q = list.slice(); v.n = 0; G.ui.banner('WAVE ' + n); }, step: (dt, v) => { v.n -= dt; if (v.q.length && v.n <= 0 && E.alive('w') < 8) { v.n = 0.7; const a = v.a = (v.a ?? Math.random() * 6) + 2.1 + Math.random(); const t = v.q.shift(); const p = G.city.free(clamp(sx + Math.cos(a) * 118, -730, 730), clamp(sz + Math.sin(a) * 118, -730, 730), 0, 30); E.spawn(t, p[0], p[1], { goal: S, tag: 'w', alert: true }); } }, mark: () => nearestFoe(M, 'w'), done: (v) => { if (v.q.length || !allDead(M, 'w')) return false; S.hp = Math.min(900, S.hp + 135); M.data.hp = S.hp; return true; }, pts: 300, ...extra });
    return [
      { at: [sx, sz - 34, PI, true], text: 'TAKE POSITION AT THE STATION', sub: () => `${Math.max(0, Math.ceil(6 - M.t))}`, say: 'HELIOS feeds half the city. They will aim for it, not for you. Pull them off it.', hint: 'GET CLOSE TO AN ENEMY TO DRAW ITS FIRE AWAY FROM THE STATION', done: () => M.t > 6 },
      wave(1, ['drone', 'drone', 'walker', 'drone', 'walker', 'walker', 'drone']), wave(2, ['walker', 'drone', 'walker', 'drone', 'drone', 'walker', 'walker', 'drone', 'walker', 'drone']),
      wave(3, ['crusher', 'drone', 'walker', 'drone', 'walker', 'drone', 'walker'], { cp: true, at: [sx, sz - 34, PI, true], say: 'Crusher inbound. Its front plate shrugs off gunfire. Use the blade, or shoot the reactor on its back.' }),
      wave(4, ['crusher', 'walker', 'drone', 'walker', 'drone', 'crusher', 'walker', 'drone', 'walker', 'drone'], { cp: true, at: [sx, sz - 34, PI, true], say: 'Last wave. Everything they have left.' }),
    ];
  },

  4: (M) => {
    const G = M.G, ch = G.ch, E = G.enemies, P = G.city.poi, gens = P.gens; const down = () => M.data.down || (M.data.down = []);
    const make = () => { M.gen = gens.map(([x, z], i) => { const g = new Generator(G, x, z, i); M.objects.push(g); if (down().includes(i)) g.off(); else { E.list.push(g); const cr = G.city.free(x, z, 12, 26); E.spawn('crusher', cr[0], cr[1], { tag: 'g' + i, hpK: 0.85, quiet: true }); spawnAround(M, ['walker', 'walker', 'drone', 'drone'], x, z, 14, 38, { tag: 'g' + i, alert: false, quiet: true }); } return g; }); };
    const near = () => { const p = ch.body.pos; let b = 1e9, r = null; for (const g of M.gen) if (!g.dead) { const d = Math.hypot(g.pos.x - p.x, g.pos.z - p.z); if (d < b) { b = d; r = g; } } return r; };
    const one = (n) => ({ cp: n > 0, at: [-352, -62, -PI / 2, false], text: 'DESTROY THE GENERATORS', sub: () => { const g = near(); return `${down().length} / 3${g && g.hp < g.maxHp ? '   ' + Math.ceil(g.hp / g.maxHp * 100) + '%' : ''}`; }, enter: () => { if (!M.gen) make(); }, mark: () => { const g = near(); return g ? { x: g.pos.x, y: 9, z: g.pos.z } : null; }, done: () => { for (const g of M.gen) if (g.dead && !down().includes(g.i)) down().push(g.i); return down().length > n; }, pts: 300 });
    return [
      { ...one(0), say: 'Three generators keep the foundry alive. Each yard is guarded. Go in fast, come out loud.', hint: 'GENERATORS TAKE EXTRA DAMAGE FROM THE BLADE' }, { ...one(1), say: 'One down. The guards know you are here.' }, { ...one(2), say: 'Two down. Last one.' },
      { cp: true, at: [-500, -62, -PI / 2, true], text: 'BREAK THE FOUNDRY GUARD', sub: () => `${E.alive('f')} HOSTILES`, say: 'Power is out. The foundry guard is all that is left.', enter: () => { if (!M.gen) make(); for (const e of E.list) if (!e.dead && e.tag && e.tag[0] === 'g' && e.type !== 'structure') e.alerted = true; const [fx, fz] = P.factory; spawnAround(M, ['crusher', 'crusher', 'walker', 'walker', 'walker', 'drone', 'drone'], fx + 62, fz, 0, 30, { tag: 'f' }); }, mark: () => nearestFoe(M, 'f'), done: () => allDead(M, 'f'), pts: 500 },
      { text: 'REACH EXTRACTION', hint: 'GET CLEAR - THE FOUNDRY IS GOING UP', sub: (v) => fmt(v.t), enter: (v) => { v.t = 75; v.b = 0; }, step: (dt, v) => { v.t -= dt; v.b -= dt; if (v.b <= 0) { v.b = 1.1 + Math.random(); const [fx, fz] = P.factory; const x = fx + (Math.random() - 0.5) * 90, z = fz + (Math.random() - 0.5) * 60; G.fx.explosion(x, 8 + Math.random() * 14, z, 3); G.audio.play('explosion', { x, y: 8, z }, 1.4); G.shake({ x, y: 0, z }, 0.7); } if (v.t <= 0) M.fail('CAUGHT IN THE BLAST'); }, mark: () => ({ x: -250, z: -125, r: 12 }), done: () => M.near(-250, -125, 14), pts: 300 },
    ];
  },

  5: (M) => {
    const G = M.G, ch = G.ch, B = M.boss, { x, z } = ARENA; const at = [x, z - 118, 0, false], arr = (r, g, b, i) => cityU.uArena.value.set(r, g, b, i);
    const boss = (p) => { if (!B.active) { B.spawn(p); B.state = p > 1 ? 'idle' : 'intro'; } };
    return [
      { at: [0, 388, 0, false], text: 'ENTER THE CORE ARENA', say: 'It is bigger than anything on file. Codename: OMEGA WARDEN. Finish this, Titan.', ...{ mark: () => ({ x, z: z - 108, r: 14 }), done: () => M.near(x, z, 118) } },
      { cp: true, at, text: 'RAM THE SHIELD PYLONS', sub: () => `${B.pylons ? B.pylons.filter((p) => p.dead).length : 0} / 4   90 KM/H OR FASTER`, hint: () => key(M, 'TRUCK FORM: [SHIFT] TURBO   [E] RAM BURST', 'TRUCK FORM: [TURBO] + [BLADE]'), say: 'Four pylons feed its shield. Nothing cracks them but mass and speed.', enter: () => { arr(0.6, 0.3, 1, 1.4); boss(1); }, mark: () => { const p = ch.body.pos; let b = 1e9, r = null; for (const q of B.pylons || []) if (!q.dead) { const d = Math.hypot(q.pos.x - p.x, q.pos.z - p.z); if (d < b) { b = d; r = q; } } return r ? { x: r.pos.x, y: 13, z: r.pos.z } : null; }, done: () => B.phase >= 2, pts: 600 },
      { cp: true, at, text: 'STRIP THE ARMOR', sub: () => `${B.plates.filter((p) => !p.on).length} / 6 PLATES`, hint: () => key(M, 'ROBOT FORM: CANNON, BLADE AND SLAM', 'ROBOT FORM: CANNON, BLADE AND SLAM'), say: 'Shield is down. Get on your feet and tear those plates off.', enter: () => { arr(1, 0.35, 0.08, 1.4); boss(2); }, done: () => B.phase >= 3, pts: 900 },
      { cp: true, at, text: 'DESTROY THE CORES', sub: () => `${B.cores.filter((c) => !c.on).length} / 4 CORES`, hint: 'JUMP THE SHOCKWAVES - STRIKE WHEN IT OVERHEATS', say: 'Cores are open. It will burn itself out. Survive the waves, then hit it with everything.', enter: () => { arr(1, 0.12, 0.05, 1.8); boss(3); ch.ult = Math.max(ch.ult, 60); }, done: () => B.dead && B.gone, pts: 1500 },
    ];
  },
};

function ROAM(M) {
  const G = M.G, ch = G.ch; return [{ at: () => { const p = [[0, -190, 0], [-375, 60, 0], [375, -60, 0], [-250, -400, PI / 2]][Math.floor(Math.random() * 4)]; return [...p, false]; }, text: 'FREE ROAM', sub: () => DISTRICTS[districtAt(ch.body.pos.x, ch.body.pos.z)], hint: () => key(M, '[M] CITY MAP   [N] DAY / NIGHT   [C] CAMERA', 'EXPLORE THE CITY'), enter: (v) => { v.t = 8; v.n = 0; }, step: (dt, v) => { v.t -= dt; if (v.t <= 0) { v.t = 22 + Math.random() * 12; if (G.enemies.alive() < 5) { v.n++; const p = ch.body.pos, a = Math.random() * 6.283, x = clamp(p.x + Math.cos(a) * 110, -700, 700), z = clamp(p.z + Math.sin(a) * 110, -700, 700); const S = [['drone', 'drone'], ['walker', 'drone'], ['walker', 'walker', 'drone'], ['crusher', 'drone']]; spawnAround(M, S[Math.min(S.length - 1, Math.floor(Math.random() * (1 + v.n * 0.6)))], x, z, 0, 28, { alert: false }); } } for (const e of G.enemies.list) if (!e.dead && e.dist > 330) { e.dead = true; e.remove(); } const j = ch.isRobot ? 0 : ch.vehicle.airTime; if (j > 0.45) v.air = Math.max(v.air || 0, j); else if (v.air && ch.body.grounded) { G.combat.score('AIRTIME ' + v.air.toFixed(1) + 'S', Math.round(v.air * 80), null); v.air = 0; } }, done: () => false }];
}
export const fmt = (t) => { t = Math.max(0, t || 0); return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`; };
void clamp01; void _a;
