import { clamp, damp, dampAngle, angleDelta, smoothstep } from './core/math.js';

export const ROBOT = { walk: 6, run: 14.5, sprint: 24, jump: 20.5, gravity: 38, radius: 1.35, height: 7.9 };

/** Heavy but immediately responsive biped locomotion with momentum carry-over. */
export class RobotController {
  constructor(phys) { this.phys = phys; this.reset(); }

  reset() {
    this.sliding = 0; this.airTime = 0; this.land = 0; this.landImpulse = 0; this.jumps = 0; this.coyote = 0;
    this.jumpBuf = 0; this.hover = 0; this.turn = 0; this.thrust = 0; this.slam = 0; this.accX = 0; this.accZ = 0;
  }

  enter(body) {
    this.sliding = Math.hypot(body.vel.x, body.vel.z) > ROBOT.sprint * 1.05 ? 1 : 0;
    this.airTime = body.grounded ? 0 : 0.1; this.jumps = 0; this.land = 0; this.slam = 0; this.fallFrom = body.pos.y;
  }

  step(body, input, dt, mods) {
    const P = this.phys;
    this.landImpulse = 0; this.jumped = 0; this.hitForce = 0;
    let vx = body.vel.x, vz = body.vel.z;
    const speed = Math.hypot(vx, vz);
    const mag = clamp(Math.hypot(input.moveX, input.moveY), 0, 1);

    // Camera relative wish direction
    const cy = input.camYaw;
    let wx = 0, wz = 0;
    if (mag > 0.05) {
      const fx = Math.sin(cy), fz = Math.cos(cy);
      wx = fx * input.moveY - fz * input.moveX; wz = fz * input.moveY + fx * input.moveX;
      const l = Math.hypot(wx, wz) || 1; wx /= l; wz /= l;
    }
    const top = (input.sprint && !input.aim ? ROBOT.sprint : input.aim ? 9.5 : ROBOT.run) * mods.speed * mods.move;
    const want = mag > 0.05 ? top * Math.max(0.35, mag) : 0;

    if (body.grounded) {
      if (speed > ROBOT.sprint * mods.speed * 1.08) {
        // Momentum slide: keep the truck's speed, bleed it off, allow carving.
        this.sliding = 1;
        const dec = (mag > 0.05 ? 17 : 30) * dt;
        const ns = Math.max(0, speed - dec);
        let dx = vx / speed, dz = vz / speed;
        if (mag > 0.05) { const k = 1 - Math.exp(-1.9 * dt); dx += (wx - dx) * k; dz += (wz - dz) * k; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; }
        vx = dx * ns; vz = dz * ns;
      } else {
        this.sliding = damp(this.sliding, 0, 9, dt);
        const lam = want > 0 ? (speed < want ? 7.5 : 6) : 9.5;
        vx = damp(vx, wx * want, lam, dt); vz = damp(vz, wz * want, lam, dt);
      }
    } else if (mag > 0.05) {
      const airTop = Math.max(speed, ROBOT.run * mods.speed);
      vx += wx * 26 * dt; vz += wz * 26 * dt;
      const l = Math.hypot(vx, vz); if (l > airTop) { vx *= airTop / l; vz *= airTop / l; }
      this.sliding = damp(this.sliding, 0, 4, dt);
    }
    this.accX = damp(this.accX, (vx - body.vel.x) / dt, 9, dt); this.accZ = damp(this.accZ, (vz - body.vel.z) / dt, 9, dt);

    // Facing: aim/attack locks to the camera, otherwise follow travel
    const prevYaw = body.yaw;
    if (mods.faceYaw !== null) body.yaw = dampAngle(body.yaw, mods.faceYaw, 16, dt);
    else if (this.sliding > 0.5 && speed > 6) body.yaw = dampAngle(body.yaw, Math.atan2(vx, vz), 10, dt);
    else if (mag > 0.05) body.yaw = dampAngle(body.yaw, Math.atan2(wx, wz), body.grounded ? 9.5 : 4, dt);
    this.turn = damp(this.turn, angleDelta(prevYaw, body.yaw) / dt, 12, dt);

    // Jump, with coyote time and buffering; second jump uses the boosters
    this.coyote = body.grounded ? 0.1 : this.coyote - dt;
    this.jumpBuf = input.jumpPressed ? 0.12 : this.jumpBuf - dt;
    let vy = body.vel.y;
    if (this.jumpBuf > 0 && mods.canAct) {
      if (this.coyote > 0) { vy = ROBOT.jump; this.jumpBuf = 0; this.coyote = 0; this.jumps = 1; this.jumped = 1; body.grounded = false; this.airTime = 0.01; this.fallFrom = body.pos.y; }
      else if (this.jumps < 2 && !this.slam) { vy = Math.max(vy, 0) + ROBOT.jump * 0.82; this.jumpBuf = 0; this.jumps = 2; this.jumped = 2; this.thrust = 1; this.fallFrom = body.pos.y; }
    }
    this.thrust = damp(this.thrust, input.jumpHeld && !body.grounded && vy < 4 && this.jumps >= 2 ? 0.7 : 0, 6, dt);

    // Ground slam: brief hang, then a dive
    if (this.slam === 1) { this.slamT += dt; vy = damp(vy, 6, 14, dt); vx *= 1 - 2.5 * dt; vz *= 1 - 2.5 * dt; if (this.slamT > 0.2) { this.slam = 2; vy = -58; } }

    if (!body.grounded) {
      const g = this.slam === 2 ? 60 : ROBOT.gravity * (vy > 0 && input.jumpHeld ? 0.86 : vy < 0 ? 1.12 : 1);
      vy -= g * dt * (1 - this.thrust * 0.62);
      vy = Math.max(vy, -70);
      this.airTime += dt;
    }

    // Integrate with sub steps so nothing tunnels at slide speed
    const travel = Math.hypot(vx, vz) * dt, sub = Math.max(1, Math.ceil(travel / 0.7));
    const p = body.pos;
    for (let i = 0; i < sub; i++) {
      p.x += (vx * dt) / sub; p.z += (vz * dt) / sub;
      const push = P.resolve(p, ROBOT.radius, p.y, p.y + mods.height, body.grounded ? 1.15 : 0.5);
      if (push > 0) {
        const vn = vx * P.nx + vz * P.nz;
        if (vn < 0) { this.hitForce = Math.max(this.hitForce, -vn); this.hitBox = P.pushBox; vx -= P.nx * vn; vz -= P.nz * vn; }
      }
    }
    this.sprinting = input.sprint && speed > 12;

    // Ceiling
    if (vy > 0) { const c = P.ceiling(p.x, p.z, p.y + 2.5); if (p.y + mods.height + vy * dt > c) vy = Math.min(vy, 0); }

    // Ground
    const wasAir = !body.grounded;
    const gy = P.ground(p.x, p.z, p.y, wasAir ? Math.max(0.5, -vy * dt + 0.3) : 1.2);
    if (wasAir) {
      p.y += vy * dt;
      if (p.y <= gy && vy <= 0) {
        this.landImpulse = -vy; p.y = gy; vy = 0; body.grounded = true; this.jumps = 0; this.airTime = 0; this.thrust = 0;
      }
    } else if (gy < p.y - 0.9) { body.grounded = false; this.airTime = 0.01; this.fallFrom = p.y; vy = 0; }
    else { // stick to slopes and curbs; the animator hides the step with foot IK
      const d = gy - p.y; p.y += clamp(d, -14 * dt - Math.abs(d) * 0.3, 14 * dt + Math.abs(d) * 0.3); vy = 0;
    }
    body.vel.x = vx; body.vel.z = vz; body.vel.y = vy;
    return smoothstep(0, 1, speed);
  }

  startSlam(body) { if (body.grounded || this.slam) return false; this.slam = 1; this.slamT = 0; return true; }
}
