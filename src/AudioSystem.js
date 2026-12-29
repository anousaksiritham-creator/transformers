import { clamp, clamp01, damp, lerp } from './core/math.js';

/**
 * Fully synthesised audio. One-shots are built from oscillators and filtered noise; the engine,
 * tyres, wind, shield and city bed are continuous voices steered every frame. Nothing is sampled.
 */
export class AudioSystem {
  constructor() { this.ctx = null; this.vol = { master: 0.8, sfx: 1, music: 0.55 }; this.muted = false; this.lx = 0; this.ly = 0; this.lz = 0; this.rx = 1; this.rz = 0; this.voices = 0; this.last = {}; this.intensity = 0; this.beat = 0; }

  /** Must be called from a user gesture. */
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.ctx = new AC({ latencyHint: 'interactive' });
    this.master = c.createGain(); this.comp = c.createDynamicsCompressor(); this.comp.threshold.value = -16; this.comp.ratio.value = 5; this.comp.attack.value = 0.004; this.comp.release.value = 0.18; this.master.connect(this.comp); this.comp.connect(c.destination);
    const bus = () => { const g = c.createGain(); g.connect(this.master); return g; }; this.sfx = bus(); this.eng = bus(); this.amb = bus(); this.mus = bus(); this.ui = bus();
    const mk = (len, f) => { const b = c.createBuffer(1, c.sampleRate * len, c.sampleRate), d = b.getChannelData(0); f(d); return b; }; this.white = mk(2, (d) => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }); this.brown = mk(4, (d) => { let l = 0; for (let i = 0; i < d.length; i++) { l = (l + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.4; } });
    // Street reverb from decaying noise
    const ir = c.createBuffer(2, c.sampleRate * 1.7, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); } this.rev = c.createConvolver(); this.rev.buffer = ir; this.revG = c.createGain(); this.revG.gain.value = 0.22; this.rev.connect(this.revG); this.revG.connect(this.master);
    const curve = new Float32Array(512); for (let i = 0; i < 512; i++) { const x = i / 256 - 1; curve[i] = Math.tanh(x * 2.6); } this.curve = curve;
    this._continuous(); this.apply(); this.next = c.currentTime + 0.1; this.step = 0;
  }
  apply() { if (!this.ctx) return; const t = this.ctx.currentTime; this.master.gain.setTargetAtTime(this.muted ? 0 : this.vol.master, t, 0.03); this.sfx.gain.setTargetAtTime(this.vol.sfx, t, 0.03); this.ui.gain.setTargetAtTime(this.vol.sfx * 0.8, t, 0.03); this.mus.gain.setTargetAtTime(this.vol.music * 1.2, t, 0.05); }
  suspend(on) { if (this.ctx) { const t = this.ctx.currentTime; this.eng.gain.setTargetAtTime(on ? 0 : this.vol.sfx, t, 0.08); this.amb.gain.setTargetAtTime(on ? 0.35 : 1, t, 0.1); } }

  /* ---- building blocks ---- */
  _out(o) { // position -> gain, pan, air absorption
    const c = this.ctx, g = c.createGain(); let v = o.g ?? 0.5, pan = 0, cut = 0; if (o.pos) { const dx = o.pos.x - this.lx, dy = o.pos.y - this.ly, dz = o.pos.z - this.lz, d = Math.hypot(dx, dy, dz), ref = o.ref || 26; if (d > ref * 14) return null; v *= 1 / (1 + (d / ref) ** 1.7); pan = d > 1 ? clamp((dx * this.rx + dz * this.rz) / d, -1, 1) * 0.75 : 0; cut = 16000 / (1 + d / 90); }
    if (v < 0.004 || this.voices > 46) return null; let n = g; const p = c.createStereoPanner(); p.pan.value = pan; if (cut && cut < 12000) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; g.connect(f); f.connect(p); } else g.connect(p); p.connect(o.bus || this.sfx); if (o.rev) { const s = c.createGain(); s.gain.value = o.rev; p.connect(s); s.connect(this.rev); } n.v = v; return n;
  }
  _env(g, v, t, a, d) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  tone(o) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime + (o.at || 0), out = this._out(o); if (!out) return; const s = c.createOscillator(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.f0, t); if (o.f1) s.frequency.exponentialRampToValueAtTime(Math.max(8, o.f1), t + (o.sweep || o.d)); if (o.det) s.detune.value = o.det; let n = s; if (o.lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = o.q || 1; f.frequency.setValueAtTime(o.lp, t); if (o.lp1) f.frequency.exponentialRampToValueAtTime(o.lp1, t + o.d); n.connect(f); n = f; } if (o.drive) { const w = c.createWaveShaper(); w.curve = this.curve; n.connect(w); n = w; } n.connect(out); this._env(out, out.v, t, o.a || 0.003, o.d); s.start(t); s.stop(t + (o.a || 0.003) + o.d + 0.03); this.voices++; s.onended = () => { this.voices--; }; }
  noise(o) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime + (o.at || 0), out = this._out(o); if (!out) return; const s = c.createBufferSource(); s.buffer = o.brown ? this.brown : this.white; s.loop = true; s.playbackRate.value = o.rate || 1; const f = c.createBiquadFilter(); f.type = o.type || 'bandpass'; f.Q.value = o.q ?? 1; f.frequency.setValueAtTime(o.f0, t); if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, t + o.d); s.connect(f); let n = f; if (o.drive) { const w = c.createWaveShaper(); w.curve = this.curve; n.connect(w); n = w; } n.connect(out); this._env(out, out.v, t, o.a || 0.002, o.d); s.start(t, Math.random() * 1.5); s.stop(t + (o.a || 0.002) + o.d + 0.03); this.voices++; s.onended = () => { this.voices--; }; }
  _gate(k, ms) { const n = performance.now(); if (n - (this.last[k] || 0) < ms) return false; this.last[k] = n; return true; }

  /* ---- one-shots ---- */
  play(name, pos, k = 1) { if (!this.ctx || !this._gate(name, GATE[name] || 0)) return; const f = S[name]; if (f) f(this, pos, k); }

  /* ---- continuous voices ---- */
  _loop(buf, type, f, q, bus) { const c = this.ctx, s = c.createBufferSource(); s.buffer = buf; s.loop = true; const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(b); b.connect(g); g.connect(bus); s.start(); return { s, b, g }; }
  _continuous() {
    const c = this.ctx, o = (type, bus) => { const s = c.createOscillator(); s.type = type; s.frequency.value = 40; const g = c.createGain(); g.gain.value = 0; s.connect(g); g.connect(bus); s.start(); return { s, g }; };
    const mix = c.createGain(), ws = c.createWaveShaper(); ws.curve = this.curve; const lp = this.eLP = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400; lp.Q.value = 1.1; mix.connect(ws); ws.connect(lp); this.eG = c.createGain(); this.eG.gain.value = 0; lp.connect(this.eG); this.eG.connect(this.eng);
    this.e1 = o('sawtooth', mix); this.e2 = o('square', mix); this.e3 = o('sawtooth', mix); this.e1.g.gain.value = 0.34; this.e2.g.gain.value = 0.2; this.e3.g.gain.value = 0.22; this.whine = o('sine', this.eng); this.turbo = this._loop(this.white, 'bandpass', 2400, 2.2, this.eng); this.skid = this._loop(this.white, 'bandpass', 900, 3.4, this.eng); this.skid2 = this._loop(this.white, 'bandpass', 1750, 6, this.eng); this.wind = this._loop(this.brown, 'lowpass', 500, 0.6, this.eng); this.road = this._loop(this.brown, 'bandpass', 160, 0.8, this.eng);
    this.shieldV = o('triangle', this.eng); this.shieldV2 = o('sine', this.eng); this.cityV = this._loop(this.brown, 'lowpass', 260, 0.5, this.amb); this.hum = o('sine', this.amb); this.hum.s.frequency.value = 55; this.gustV = this._loop(this.brown, 'bandpass', 420, 0.7, this.amb); this.gear = 0; this.rpm = 0.2;
  }

  /** Per-frame steering of every sustained sound. */
  update(dt, ch, cam, st) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime, set = (p, v, k = 0.04) => p.setTargetAtTime(v, t, k); const p = cam.position; this.lx = p.x; this.ly = p.y; this.lz = p.z; const e = cam.matrixWorld.elements; this.rx = e[0]; this.rz = e[2];
    const on = st.playing ? 1 : 0, truck = 1 - ch.transform.k, sp = ch.speed, v = ch.vehicle, thr = Math.max(0, ch.cmd.moveY);
    // Five-speed automatic: rpm climbs and drops through the gears
    const gs = [0, 9, 19, 31, 45, 75]; let g = 1; while (g < 5 && sp > gs[g] * 1.02) g++; if (g !== this.gear) { if (g > this.gear && truck > 0.9 && on) this.noise({ f0: 1800, f1: 500, d: 0.09, g: 0.09, q: 0.7, bus: this.eng }); this.gear = g; } const lo = gs[g - 1] * 0.55, r = clamp01((sp - lo) / (gs[g] - lo)); this.rpm = damp(this.rpm, 0.18 + r * 0.72 + thr * 0.10 + (v.airTime > 0.1 ? thr * 0.3 : 0), 9, dt); const f = 26 + this.rpm * 78 + (v.boosting ? 14 : 0), load = 0.35 + thr * 0.65;
    set(this.e1.s.frequency, f); set(this.e2.s.frequency, f * 0.5); set(this.e3.s.frequency, f * 1.506); set(this.eLP.frequency, 180 + this.rpm * 900 * load + (v.boosting ? 700 : 0)); set(this.eG.gain, on * (0.05 + truck * (0.15 + 0.16 * load)) * (ch.dead ? 0 : 1)); set(this.whine.s.frequency, 300 + this.rpm * 1500 + (v.boosting ? 500 : 0)); set(this.whine.g.gain, on * truck * (0.006 + this.rpm * 0.012));
    const th = Math.max(ch.robot.thrust || 0, v.boosting ? 1 : 0); set(this.turbo.g.gain, on * th * 0.2, 0.05); set(this.turbo.b.frequency, 1300 + sp * 32); const dr = v.contacts >= 2 ? v.drift : 0, sl = ch.robot.sliding > 0.4 ? 0.9 : 0, sk = Math.max(dr * truck, sl); set(this.skid.g.gain, on * sk * 0.26); set(this.skid.b.frequency, 640 + sp * 9 + sl * 500); set(this.skid2.g.gain, on * dr * truck * 0.12); set(this.wind.g.gain, on * clamp01(sp / 60) ** 1.6 * 0.5); set(this.wind.b.frequency, 260 + sp * 14); set(this.road.g.gain, on * truck * (v.contacts >= 2 ? 1 : 0) * clamp01(sp / 40) * 0.5);
    const sh = ch.shieldOn ? 1 : 0; set(this.shieldV.g.gain, on * sh * 0.05); set(this.shieldV2.g.gain, on * sh * 0.05); set(this.shieldV.s.frequency, 118 + Math.sin(t * 7) * 3); set(this.shieldV2.s.frequency, 237 + Math.sin(t * 5.1) * 5);
    set(this.cityV.g.gain, 0.16 + 0.03 * Math.sin(t * 0.21), 0.3); set(this.hum.g.gain, 0.012 + st.night * 0.01, 0.3); set(this.gustV.g.gain, 0.05 + 0.05 * Math.max(0, Math.sin(t * 0.37) * Math.sin(t * 0.13)), 0.4);
    this.intensity = damp(this.intensity, st.intensity, st.intensity > this.intensity ? 1.4 : 0.35, dt); this._music();
  }

  /* ---- generative score: original D-minor pulse, layers follow the action ---- */
  _music() {
    const c = this.ctx, spb = 60 / 116 / 4; if (this.next < c.currentTime - 0.3) this.next = c.currentTime + 0.05; if (this.vol.music < 0.01 || this.muted) { this.next = c.currentTime + 0.1; return; }
    while (this.next < c.currentTime + 0.14) {
      const s = this.step++, t = this.next, b = s % 16, bar = Math.floor(s / 16), k = this.intensity; this.next += spb; const root = [38, 38, 34, 41, 38, 38, 43, 45][bar % 8]; const hz = (n) => 440 * 2 ** ((n - 69) / 12);
      if (b === 0) for (const [i, d] of [[12, -6], [19, 5], [24, 0], [bar % 2 ? 27 : 26, 7]]) this._pad(hz(root + i), t, spb * 17, 0.055 * (1 - k * 0.25), d, 500 + k * 900);
      if (k > 0.18) { const pat = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0]; if (pat[b]) this._pluck(hz(root + (b === 11 || b === 14 ? 12 : 0)), t, spb * 0.95, 0.15 * k, 220 + k * 1200 + (b % 4 === 0 ? 400 : 0)); }
      if (k > 0.4) { if (b % 4 === 0) this._kick(t, 0.42 * k); if (b % 8 === 4) this._snare(t, 0.17 * k); if (b % 2 === 1) this._hat(t, 0.035 * k); }
      if (k > 0.75) { const arp = [12, 15, 19, 24, 22, 19, 15, 24][(b + bar) % 8]; if (b % 2 === 0 || k > 0.92) this._pluck(hz(root + 12 + arp), t, spb * 1.4, 0.045 * k, 2600); }
    }
  }
  _v(t, a, d, g) { const c = this.ctx, n = c.createGain(); n.gain.setValueAtTime(0.0001, t); n.gain.linearRampToValueAtTime(g, t + a); n.gain.exponentialRampToValueAtTime(0.0001, t + d); n.connect(this.mus); return n; }
  _pad(f, t, d, g, det, cut) { const c = this.ctx, s = c.createOscillator(), l = c.createBiquadFilter(); s.type = 'sawtooth'; s.frequency.value = f; s.detune.value = det; l.type = 'lowpass'; l.frequency.setValueAtTime(cut * 0.5, t); l.frequency.linearRampToValueAtTime(cut, t + d * 0.5); s.connect(l); l.connect(this._v(t, d * 0.3, d, g)); s.start(t); s.stop(t + d); }
  _pluck(f, t, d, g, cut) { const c = this.ctx, s = c.createOscillator(), l = c.createBiquadFilter(); s.type = 'sawtooth'; s.frequency.value = f; l.type = 'lowpass'; l.Q.value = 5; l.frequency.setValueAtTime(cut, t); l.frequency.exponentialRampToValueAtTime(90, t + d); s.connect(l); l.connect(this._v(t, 0.004, d, g)); s.start(t); s.stop(t + d + 0.02); }
  _kick(t, g) { const c = this.ctx, s = c.createOscillator(); s.frequency.setValueAtTime(130, t); s.frequency.exponentialRampToValueAtTime(38, t + 0.11); s.connect(this._v(t, 0.002, 0.24, g)); s.start(t); s.stop(t + 0.26); }
  _nz(t, d, g, type, f) { const c = this.ctx, s = c.createBufferSource(); s.buffer = this.white; const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; s.connect(b); b.connect(this._v(t, 0.002, d, g)); s.start(t, Math.random()); s.stop(t + d + 0.02); }
  _snare(t, g) { this._nz(t, 0.17, g, 'bandpass', 1900); } _hat(t, g) { this._nz(t, 0.05, g, 'highpass', 8200); }
}

const GATE = { step: 90, hit: 28, spark: 40, shot: 40, enemyShot: 30, metal: 50, prop: 45, explosion: 45, servo: 30, hover: 30, crash: 110, shieldHit: 50 };
const S = {
  step: (a, p, k) => { a.tone({ f0: 74, f1: 30, d: 0.19, g: 0.5 * k, pos: p, ref: 30 }); a.noise({ f0: 420, f1: 110, d: 0.15, g: 0.28 * k, q: 0.8, pos: p, ref: 30 }); a.noise({ f0: 2600, d: 0.05, g: 0.05 * k, q: 3, pos: p, at: 0.03 }); },
  servo: (a, p, k) => { const f = 260 + Math.random() * 180; a.tone({ type: 'sawtooth', f0: f, f1: f * (1.5 + Math.random() * 0.7), d: 0.16, g: 0.06 * k, lp: 1700, pos: p }); a.tone({ type: 'square', f0: f * 2.02, f1: f * 2.8, d: 0.13, g: 0.022 * k, lp: 2600, pos: p }); },
  hydraulic: (a, p, k) => a.noise({ f0: 900, f1: 3800, d: 0.24, g: 0.12 * k, q: 1.6, a: 0.02, pos: p }),
  unlock: (a, p) => { a.noise({ f0: 3400, f1: 900, d: 0.06, g: 0.3, q: 2.4, pos: p }); a.tone({ type: 'square', f0: 190, f1: 90, d: 0.08, g: 0.16, lp: 1400, pos: p }); a.noise({ f0: 2100, f1: 5200, d: 0.26, g: 0.13, q: 1.2, a: 0.03, pos: p, at: 0.03 }); },
  clank: (a, p, k) => { for (const f of [212, 367, 581, 934]) a.tone({ type: 'triangle', f0: f * (0.97 + Math.random() * 0.06), d: 0.13 + 40 / f, g: 0.1 * k, pos: p, rev: 0.2 }); a.noise({ f0: 1500, d: 0.05, g: 0.28 * k, q: 1.1, pos: p }); },
  lock: (a, p, k) => { a.tone({ f0: 118, f1: 42, d: 0.2, g: 0.5 * k, pos: p }); S.clank(a, p, 0.9 * k); },
  spark: (a, p, k) => a.noise({ f0: 5200, f1: 2600, d: 0.09, g: 0.11 * k, q: 2, pos: p }),
  visor: (a, p) => { a.tone({ f0: 620, f1: 1860, d: 0.2, g: 0.08, pos: p, rev: 0.3 }); a.tone({ f0: 930, f1: 2480, d: 0.26, g: 0.045, pos: p, at: 0.05, rev: 0.3 }); },
  final: (a, p, k) => { a.tone({ f0: 88, f1: 26, d: 0.42, g: 0.85 * k, pos: p, rev: 0.25 }); a.noise({ f0: 700, f1: 90, d: 0.32, g: 0.4 * k, q: 0.6, pos: p }); S.clank(a, p, 1.2 * k); },
  shot: (a, p, k) => { a.tone({ type: 'sawtooth', f0: 1150 + Math.random() * 120, f1: 170, d: 0.1, g: 0.17 * k, lp: 5200, lp1: 700, pos: p }); a.tone({ f0: 190, f1: 62, d: 0.09, g: 0.34 * k, pos: p }); a.noise({ f0: 3600, f1: 900, d: 0.07, g: 0.12 * k, q: 0.8, pos: p }); },
  enemyShot: (a, p, k) => { a.tone({ type: 'square', f0: 520, f1: 120, d: 0.15, g: 0.13 * k, lp: 2400, pos: p }); a.noise({ f0: 1500, f1: 420, d: 0.1, g: 0.1 * k, pos: p }); },
  hit: (a, p, k) => { a.noise({ f0: 2900, f1: 900, d: 0.06, g: 0.19 * k, q: 1.2, pos: p }); a.tone({ type: 'triangle', f0: 540 + Math.random() * 260, d: 0.07, g: 0.1 * k, pos: p }); },
  confirm: (a, p, k) => a.tone({ type: 'square', f0: 1480, d: 0.035, g: 0.05 * k, lp: 4200, bus: a.ui }),
  kill: (a) => { a.tone({ type: 'square', f0: 990, d: 0.06, g: 0.07, lp: 3800, bus: a.ui }); a.tone({ type: 'square', f0: 1480, d: 0.1, g: 0.07, lp: 3800, bus: a.ui, at: 0.06 }); },
  slash: (a, p, k) => { a.noise({ f0: 700, f1: 4600, d: 0.17, g: 0.34 * k, q: 1.3, a: 0.03, pos: p }); a.tone({ type: 'sawtooth', f0: 210, f1: 640, d: 0.18, g: 0.08 * k, lp: 2400, pos: p }); },
  bladeHit: (a, p, k) => { S.clank(a, p, 1.1 * k); a.noise({ f0: 4200, f1: 1200, d: 0.2, g: 0.32 * k, q: 0.8, pos: p }); a.tone({ f0: 150, f1: 48, d: 0.18, g: 0.45 * k, pos: p }); },
  blade: (a, p) => { a.tone({ type: 'sawtooth', f0: 130, f1: 520, d: 0.2, g: 0.09, lp: 3000, pos: p }); a.noise({ f0: 1800, f1: 6000, d: 0.18, g: 0.1, pos: p }); },
  explosion: (a, p, k) => { a.tone({ f0: 96, f1: 24, d: 0.62 * Math.sqrt(k), g: 0.95 * Math.min(1.3, k), pos: p, ref: 46, rev: 0.4 }); a.noise({ f0: 1500, f1: 80, d: 0.72 * Math.sqrt(k), g: 0.75 * Math.min(1.3, k), q: 0.45, type: 'lowpass', drive: true, pos: p, ref: 46, rev: 0.5 }); a.noise({ f0: 3800, f1: 700, d: 0.16, g: 0.24, pos: p, ref: 36 }); },
  shieldOn: (a, p) => { a.tone({ f0: 170, f1: 520, d: 0.24, g: 0.18, pos: p }); a.noise({ f0: 900, f1: 3400, d: 0.22, g: 0.12, pos: p }); },
  shieldHit: (a, p, k) => { a.tone({ type: 'triangle', f0: 820, f1: 260, d: 0.16, g: 0.2 * k, pos: p, rev: 0.3 }); a.noise({ f0: 2400, f1: 5200, d: 0.1, g: 0.12 * k, q: 3, pos: p }); },
  shieldBreak: (a, p) => { a.noise({ f0: 5200, f1: 500, d: 0.5, g: 0.34, q: 0.8, pos: p, rev: 0.4 }); a.tone({ type: 'sawtooth', f0: 700, f1: 60, d: 0.45, g: 0.2, lp: 3000, pos: p }); },
  slam: (a, p) => { a.tone({ f0: 74, f1: 18, d: 0.95, g: 1.15, pos: p, ref: 50, rev: 0.5 }); a.noise({ f0: 900, f1: 50, d: 0.85, g: 0.8, type: 'lowpass', q: 0.5, drive: true, pos: p, ref: 50, rev: 0.4 }); S.clank(a, p, 1.2); },
  land: (a, p, k) => { a.tone({ f0: 70, f1: 26, d: 0.28, g: 0.62 * k, pos: p }); a.noise({ f0: 520, f1: 90, d: 0.24, g: 0.34 * k, q: 0.7, pos: p }); a.noise({ f0: 1400, f1: 3000, d: 0.24, g: 0.08 * k, q: 1.4, a: 0.03, pos: p, at: 0.05 }); },
  jump: (a, p) => { S.hydraulic(a, p, 1.5); a.tone({ f0: 60, f1: 130, d: 0.18, g: 0.3, pos: p }); }, jet: (a, p) => { a.noise({ f0: 500, f1: 2600, d: 0.42, g: 0.42, q: 0.6, pos: p, rev: 0.2 }); a.tone({ type: 'sawtooth', f0: 80, f1: 190, d: 0.34, g: 0.16, lp: 900, pos: p }); },
  crash: (a, p, k) => { a.noise({ f0: 1300, f1: 160, d: 0.34, g: 0.5 * k, q: 0.6, drive: true, pos: p }); a.tone({ f0: 104, f1: 34, d: 0.26, g: 0.6 * k, pos: p }); S.clank(a, p, k); },
  prop: (a, p, k) => { a.noise({ f0: 2400, f1: 500, d: 0.16, g: 0.27 * k, q: 0.9, pos: p }); a.tone({ type: 'triangle', f0: 330 + Math.random() * 300, f1: 120, d: 0.12, g: 0.16 * k, pos: p }); }, metal: (a, p, k) => S.clank(a, p, 0.5 * k),
  hurt: (a, p, k) => { a.noise({ f0: 800, f1: 200, d: 0.16, g: 0.3 * k, q: 0.9 }); a.tone({ type: 'square', f0: 140, f1: 60, d: 0.14, g: 0.16 * k, lp: 700 }); },
  missile: (a, p) => { a.noise({ f0: 600, f1: 2200, d: 0.5, g: 0.36, q: 0.8, pos: p, ref: 40 }); a.tone({ type: 'sawtooth', f0: 90, f1: 220, d: 0.4, g: 0.12, lp: 800, pos: p }); }, charge: (a, p, k) => a.tone({ type: 'sawtooth', f0: 90, f1: 760, d: 0.8 * k, g: 0.16, lp: 600, lp1: 3600, a: 0.1, pos: p, ref: 46 }), beam: (a, p) => { a.tone({ type: 'sawtooth', f0: 74, d: 0.5, g: 0.28, lp: 1500, pos: p, ref: 50 }); a.noise({ f0: 1700, d: 0.5, g: 0.16, q: 0.8, pos: p, ref: 50 }); },
  detect: (a, p) => { a.tone({ type: 'square', f0: 620, d: 0.07, g: 0.12, lp: 2600, pos: p, ref: 40 }); a.tone({ type: 'square', f0: 880, d: 0.1, g: 0.12, lp: 2600, pos: p, ref: 40, at: 0.09 }); }, roar: (a, p) => { a.tone({ type: 'sawtooth', f0: 62, f1: 34, d: 1.5, g: 0.6, lp: 800, drive: true, a: 0.12, pos: p, ref: 90, rev: 0.6 }); a.tone({ type: 'sawtooth', f0: 93, f1: 47, d: 1.3, g: 0.3, lp: 1200, a: 0.15, pos: p, ref: 90, rev: 0.6 }); a.noise({ f0: 320, f1: 120, d: 1.2, g: 0.4, q: 0.7, a: 0.1, pos: p, ref: 90 }); },
  ult: (a, p) => { a.tone({ type: 'sawtooth', f0: 55, f1: 440, d: 0.8, g: 0.3, lp: 400, lp1: 5200, pos: p, rev: 0.4 }); a.tone({ f0: 220, f1: 880, d: 0.9, g: 0.16, pos: p, rev: 0.5 }); a.tone({ f0: 58, f1: 24, d: 0.9, g: 0.8, pos: p, at: 0.35 }); a.noise({ f0: 400, f1: 5200, d: 0.7, g: 0.22, pos: p }); }, overheat: (a, p) => { a.noise({ f0: 4200, f1: 1600, d: 0.7, g: 0.2, q: 0.8, pos: p }); a.tone({ type: 'square', f0: 300, f1: 190, d: 0.24, g: 0.08, lp: 1200, bus: a.ui }); },
  denied: (a) => { a.tone({ type: 'square', f0: 210, d: 0.09, g: 0.1, lp: 1100, bus: a.ui }); a.tone({ type: 'square', f0: 158, d: 0.14, g: 0.1, lp: 1100, bus: a.ui, at: 0.1 }); }, uiMove: (a) => a.tone({ type: 'triangle', f0: 1250, d: 0.03, g: 0.05, bus: a.ui }), uiClick: (a) => { a.tone({ type: 'triangle', f0: 760, f1: 1240, d: 0.07, g: 0.12, bus: a.ui }); a.noise({ f0: 4000, d: 0.03, g: 0.05, bus: a.ui }); }, uiBack: (a) => a.tone({ type: 'triangle', f0: 900, f1: 520, d: 0.09, g: 0.1, bus: a.ui }),
  objective: (a) => { [587, 740, 880].forEach((f, i) => a.tone({ type: 'triangle', f0: f, d: 0.26, g: 0.1, bus: a.ui, at: i * 0.09, rev: 0.3 })); }, checkpoint: (a) => { a.tone({ type: 'triangle', f0: 880, d: 0.14, g: 0.11, bus: a.ui }); a.tone({ type: 'triangle', f0: 1174, d: 0.24, g: 0.11, bus: a.ui, at: 0.08 }); }, win: (a) => { [294, 440, 587, 740, 880, 1174].forEach((f, i) => a.tone({ type: 'sawtooth', f0: f, d: 1.2, g: 0.06, lp: 2400, bus: a.ui, at: i * 0.1, rev: 0.5 })); }, fail: (a) => { [294, 262, 220, 147].forEach((f, i) => a.tone({ type: 'sawtooth', f0: f, d: 0.9, g: 0.08, lp: 1100, bus: a.ui, at: i * 0.2, rev: 0.5 })); }, warn: (a) => { for (let i = 0; i < 2; i++) a.tone({ type: 'square', f0: 480, d: 0.13, g: 0.07, lp: 1700, bus: a.ui, at: i * 0.22 }); }, pickup: (a) => { a.tone({ f0: 660, f1: 1320, d: 0.16, g: 0.12, bus: a.ui }); }, splash: (a, p) => a.noise({ f0: 900, f1: 260, d: 0.7, g: 0.5, q: 0.6 }),
};
void lerp;
