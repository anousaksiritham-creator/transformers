import { clamp } from './core/math.js';

export const PRESETS = {
  low: { dprCap: 0.9, samples: 2, bloom: false, shadow: 1024, radius: 44, far: 2048, dist: 0.55, cone: 0.36, fx: 0.4, lights: false, floor: 0.6 },
  medium: { dprCap: 1, samples: 2, bloom: true, shadow: 1536, radius: 54, far: 2048, dist: 0.8, cone: 0.32, fx: 0.7, lights: true, floor: 0.62 },
  high: { dprCap: 1.25, samples: 4, bloom: true, shadow: 2048, radius: 62, far: 4096, dist: 1, cone: 0.3, fx: 1, lights: true, floor: 0.7 },
  ultra: { dprCap: 2, samples: 4, bloom: true, shadow: 4096, radius: 84, far: 4096, dist: 1.3, cone: 0.24, fx: 1.3, lights: true, floor: 0.85 },
};
const ORDER = ['low', 'medium', 'high', 'ultra'];

/**
 * Frame pacing: measures CPU and GPU time, scales the internal resolution first and only then
 * steps the preset down. Input and simulation rate are never touched.
 */
export class PerformanceManager {
  constructor(G) {
    this.G = G; this.level = 'high'; this.auto = true; this.avg = 1 / 60; this.fps = 60; this.gpu = 0; this.cpu = 0; this.hold = 2; this.bad = 0; this.good = 0; this.hist = new Float32Array(600); this.hi = 0; this.n = 0;
    const gl = this.gl = G.R.gl; this.ext = gl.getExtension('EXT_disjoint_timer_query_webgl2'); this.q = []; this.free = []; this.refresh = 1 / 60; this.minDt = 1;
  }
  /** First guess from the device, refined while playing. */
  guess() {
    const gl = this.gl, d = gl.getExtension('WEBGL_debug_renderer_info'), n = d ? String(gl.getParameter(d.UNMASKED_RENDERER_WEBGL)) : ''; this.gpuName = n;
    if (this.G.input.isTouch || /Mali|Adreno|PowerVR|Apple GPU/i.test(n)) return 'low'; if (/SwiftShader|llvmpipe|Software|Basic Render/i.test(n)) return 'low'; if (/Intel|Radeon\(TM\) Graphics|Vega|UHD|Iris/i.test(n) && !/Arc/i.test(n)) return 'medium'; return 'high';
  }
  set(q) { this.auto = q === 'auto'; this.apply(this.auto ? this.guess() : q); }
  apply(level) {
    const P = PRESETS[level], G = this.G, S = G.save.settings; this.level = level; this.P = P; const R = G.R; R.configure({ dprCap: P.dprCap * (G.input.isTouch ? 1.4 : 1), samples: P.samples, bloom: P.bloom && S.bloom }); R.scale = 1;
    G.sky.setShadowQuality(P.shadow, P.radius); G.sky.sun.castShadow = S.shadows; if (G.hangar) G.hangar.key.castShadow = S.shadows; if (G.sky.farSize !== P.far) { G.sky.farSize = P.far; G.sky.bakeFar(); } G.city.props.distK = P.dist; G.city.props.cone = P.cone; G.city.props.shadowR = P.radius * 1.5; G.city.props.last.x = 1e9; G.fx.q = P.fx; G.fx.useLights = P.lights; this.hold = 2.5; this.bad = this.good = 0;
  }
  begin() { this.t0 = performance.now(); const e = this.ext, gl = this.gl; if (!e || this.open || this.q.length > 3) return; const q = this.free.pop() || gl.createQuery(); gl.beginQuery(e.TIME_ELAPSED_EXT, q); this.open = q; }
  end() {
    this.cpu += (performance.now() - this.t0 - this.cpu) * 0.08; const e = this.ext, gl = this.gl; if (!e) return; if (this.open) { gl.endQuery(e.TIME_ELAPSED_EXT); this.q.push(this.open); this.open = null; }
    while (this.q.length && gl.getQueryParameter(this.q[0], gl.QUERY_RESULT_AVAILABLE)) { const q = this.q.shift(); if (!gl.getParameter(e.GPU_DISJOINT_EXT)) { const ms = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6; this.gpu += (ms - this.gpu) * (this.gpu ? 0.1 : 1); } this.free.push(q); }
  }
  /** dt: real time between displayed frames. */
  frame(dt) {
    if (dt <= 0 || dt > 0.4) return; this.hist[this.hi] = dt; this.hi = (this.hi + 1) % this.hist.length; this.n = Math.min(this.hist.length, this.n + 1); this.avg += (dt - this.avg) * 0.06; this.fps = 1 / this.avg; if ((this.hold -= dt) > 0 || document.hidden) return;
    const R = this.G.R, target = this.G.input.isTouch ? 1 / 44 : 1 / 60, slow = this.avg > target * 1.09, gpuBusy = this.gpu ? this.gpu > target * 1000 * 0.82 : slow, roomy = this.gpu ? this.gpu < target * 1000 * 0.58 : this.avg < target * 1.02; const min = this.P.floor;
    if (slow && gpuBusy) { this.good = 0; this.bad += dt; if (this.bad > 0.35) { const over = clamp(this.avg / target, 1, 1.6); const s = clamp(R.scale / Math.sqrt(over) - 0.02, min, 1); if (R.scale > min + 0.01) { R.scale = s; this.hold = 0.5; } else if (this.auto && this.bad > 3 && this.level !== 'low') { this.apply(ORDER[ORDER.indexOf(this.level) - 1]); this.stepped = true; } if (R.scale > min + 0.01) this.bad = 0; } }
    else if (roomy && !slow) { this.bad = 0; this.good += dt; if (this.good > 1.4 && R.scale < 1) { R.scale = Math.min(1, R.scale + 0.05); this.good = 0.7; } } else { this.bad = Math.max(0, this.bad - dt); this.good = 0; }
  }
  stats() { const a = Array.from(this.hist.slice(0, this.n)).sort((x, y) => x - y), n = a.length || 1; const avg = a.reduce((s, v) => s + v, 0) / n; return { fps: 1 / avg, low1: 1 / (a[Math.floor(n * 0.99)] || avg), ms: avg * 1000, p95: (a[Math.floor(n * 0.95)] || avg) * 1000, gpu: this.gpu, cpu: this.cpu, scale: this.G.R.scale, level: this.level, calls: this.G.R.calls, tris: this.G.R.tris, w: this.G.R.W, h: this.G.R.H }; }
}
