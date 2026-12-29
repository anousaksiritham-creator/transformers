/** Keyboard, mouse (pointer lock) and touch input merged into one action state. */
const MAP = {
  KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  KeyF: 'transform', ShiftLeft: 'sprint', ShiftRight: 'sprint', Space: 'jump', KeyE: 'melee', KeyQ: 'shield', KeyR: 'ultimate',
  KeyC: 'camera', KeyM: 'map', Escape: 'pause', KeyP: 'pause', KeyN: 'night', Enter: 'confirm',
};

export class InputManager {
  constructor(el) {
    this.el = el;
    this.down = {}; this.pressed = {};
    this.mx = 0; this.my = 0; this.wheel = 0;
    this.sens = 1; this.invert = false; this.enabled = false; this.locked = false;
    this.touch = { x: 0, y: 0, active: false };
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window && navigator.maxTouchPoints > 0 && !matchMedia('(pointer: fine)').matches;
    this.lastLook = -10; this.time = 0;
    addEventListener('keydown', (e) => {
      const a = MAP[e.code]; if (!a) return;
      if (this.enabled && (e.code === 'Space' || e.code.startsWith('Arrow'))) e.preventDefault();
      if (e.repeat) return;
      this.press(a);
    });
    addEventListener('keyup', (e) => { const a = MAP[e.code]; if (a) this.release(a); });
    addEventListener('blur', () => { this.down = {}; });
    el.addEventListener('mousedown', (e) => {
      if (!this.enabled) return;
      if (!this.locked && !this.isTouch) this.lock();
      this.press(e.button === 2 ? 'aim' : e.button === 0 ? 'fire' : 'melee');
    });
    addEventListener('mouseup', (e) => this.release(e.button === 2 ? 'aim' : e.button === 0 ? 'fire' : 'melee'));
    addEventListener('contextmenu', (e) => { if (this.enabled) e.preventDefault(); });
    addEventListener('mousemove', (e) => {
      if (!this.enabled || (!this.locked && !(e.buttons & 3))) return;
      this.look(e.movementX * 0.0023, e.movementY * 0.0021);
    });
    addEventListener('wheel', (e) => { if (this.enabled) this.wheel += Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      const was = this.locked; this.locked = document.pointerLockElement === el;
      if (was && !this.locked && this.enabled && this.onUnlock) this.onUnlock();
    });
  }
  /** Browsers refuse a new lock for about a second after Escape, so a refused request is repeated once. */
  lock(retry = true) { if (this.isTouch) return; clearTimeout(this.rl); const refused = () => { if (retry) this.rl = setTimeout(() => { if (this.enabled && !this.locked) this.lock(false); }, 1350); }; try { const p = this.el.requestPointerLock(); if (p && p.catch) p.catch(refused); } catch { refused(); } }
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
  press(a) { if (!this.down[a]) this.pressed[a] = true; this.down[a] = true; }
  release(a) { this.down[a] = false; }
  look(dx, dy) { this.mx += dx * this.sens; this.my += dy * this.sens * (this.invert ? -1 : 1); this.lastLook = this.time; }
  hit(a) { return !!this.pressed[a]; }
  get x() { const k = (this.down.right ? 1 : 0) - (this.down.left ? 1 : 0); return k || this.touch.x; }
  get y() { const k = (this.down.up ? 1 : 0) - (this.down.down ? 1 : 0); return k || this.touch.y; }
  endFrame(dt) { this.pressed = {}; this.mx = 0; this.my = 0; this.wheel = 0; this.time += dt; }
  clear() { this.down = {}; this.pressed = {}; this.mx = this.my = 0; this.touch.x = this.touch.y = 0; }
}
