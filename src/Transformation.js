import { TRANSFORM_TIME } from './MechanicalRig.js';
import { approach, clamp01 } from './core/math.js';
import { ROBOT } from './RobotController.js';

/**
 * Transformation clock and choreography events. The rig samples every component's own timing
 * window from `tau`; reversing simply runs the same clock backwards, so nothing can snap.
 */
const EVENTS = [
  { t: 0.02, k: 'unlock', b: ['doorL', 'doorR'] }, { t: 0.06, k: 'servo', b: ['roof'] }, { t: 0.1, k: 'spark', b: ['carrierML', 'carrierMR'] },
  { t: 0.17, k: 'servo', b: ['thighL', 'thighR'] }, { t: 0.24, k: 'clank', b: ['footL', 'footR'] }, { t: 0.31, k: 'servo', b: ['spine'] },
  { t: 0.38, k: 'plant', b: ['footL', 'footR'] }, { t: 0.46, k: 'lock', b: ['torso'] }, { t: 0.52, k: 'spark', b: ['hoodL', 'hoodR'] },
  { t: 0.58, k: 'servo', b: ['foreL', 'foreR'] }, { t: 0.64, k: 'clank', b: ['fenderL', 'fenderR'] }, { t: 0.7, k: 'visor', b: ['head'] },
  { t: 0.785, k: 'final', b: ['torso'] },
];

export class Transformation {
  constructor() { this.tau = TRANSFORM_TIME; this.dir = 1; this.rate = 0; this.active = false; this.count = 0; this.cool = 0; this.events = []; this.glow = 0; }

  get k() { return clamp01(this.tau / TRANSFORM_TIME); }   // 0 truck .. 1 robot

  /** Height the machine needs right now (used as the intermediate collision shape). */
  get height() { const k = clamp01((this.tau - 0.12) / 0.4); return 3 + (ROBOT.height - 3) * k; }

  setForm(robot) { this.tau = robot ? TRANSFORM_TIME : 0; this.dir = robot ? 1 : -1; this.rate = 0; this.active = false; this.glow = 0; }

  start(toRobot) {
    const d = toRobot ? 1 : -1;
    // From rest the clock runs at full speed at once (0.8 s total); mid-way it swings around.
    if (!this.active) { this.rate = d; this.count++; }
    this.dir = d; this.active = true;
  }

  step(dt) {
    this.events.length = 0;
    this.glow += ((this.active ? 1 : 0) - this.glow) * (1 - Math.exp(-(this.active ? 30 : 5) * dt));
    if (!this.active) return;
    this.rate = approach(this.rate, this.dir, 14 * dt);
    const a = this.tau;
    this.tau += this.rate * dt;
    for (const e of EVENTS) if ((a < e.t && this.tau >= e.t) || (a >= e.t && this.tau < e.t)) this.events.push(e);
    if (this.dir > 0 && this.tau >= TRANSFORM_TIME) { this.tau = TRANSFORM_TIME; this.active = false; this.rate = 0; }
    if (this.dir < 0 && this.tau <= 0) { this.tau = 0; this.active = false; this.rate = 0; }
  }
}
