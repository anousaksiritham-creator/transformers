/** Progress and settings in LocalStorage. Falls back to memory when storage is blocked. */
const KEY = 'titan-shift-steel-horizon.v1';
const FRESH = () => ({ unlocked: 1, best: {}, points: 0, up: { armor: 0, speed: 0, weapon: 0 }, cp: null, roam: 0, paint: 0, started: false });
export const DEFAULTS = { quality: 'auto', bloom: true, shadows: true, fps: false, sens: 1, invert: false, shake: 1, difficulty: 1, master: 0.8, sfx: 1, music: 0.55, muted: false, night: false };

export class SaveSystem {
  constructor() {
    this.data = FRESH(); this.settings = { ...DEFAULTS };
    try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) { if (s.data) this.data = { ...FRESH(), ...s.data, up: { ...FRESH().up, ...s.data.up } }; if (s.settings) this.settings = { ...DEFAULTS, ...s.settings }; } } catch { /* unreadable save: start fresh */ }
  }
  write() { try { localStorage.setItem(KEY, JSON.stringify({ data: this.data, settings: this.settings })); return true; } catch { return false; } }
  resetProgress() { const paint = this.data.paint; this.data = FRESH(); this.data.paint = paint; this.write(); }
  get hasProgress() { return this.data.started; }
}
