// Stage 1 testbed: controllers, transformation, camera and collisions on a simple track.
import * as THREE from 'three';
import { patchChunks, initSharedTextures } from '../src/core/Surface.js';
import { PhysicsSystem } from '../src/PhysicsSystem.js';
import { Character } from '../src/Character.js';
import { CameraSystem } from '../src/CameraSystem.js';
import { InputManager } from '../src/InputManager.js';
patchChunks(); initSharedTextures();
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setSize(innerWidth, innerHeight); document.body.appendChild(r.domElement);
r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8fa6bd);
const env = new THREE.Scene(); env.background = new THREE.Color(0x7d8ea0);
const sunM = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 8, 7), side: 2 })); sunM.position.set(-8, 12, 4); sunM.lookAt(0, 0, 0); env.add(sunM);
const gm = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshBasicMaterial({ color: 0x33363a, side: 2 })); gm.position.y = -6; gm.rotation.x = Math.PI / 2; env.add(gm);
scene.environment = new THREE.PMREMGenerator(r).fromScene(env, 0.02).texture;
const sun = new THREE.DirectionalLight(0xfff0dd, 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 140 }); sun.shadow.normalBias = 0.05; scene.add(sun, sun.target);
const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.fillStyle = '#565b61'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#7d848c'; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256);
const tx = new THREE.CanvasTexture(cv); tx.wrapS = tx.wrapT = 1000; tx.repeat.set(160, 160); tx.anisotropy = 8;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.85 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
const phys = new PhysicsSystem();
const mat = new THREE.MeshStandardMaterial({ color: 0x8a919a, roughness: 0.6 });
function box(o) {
  const b = phys.add(o); const y1 = b.top, geo = new THREE.BoxGeometry(b.hx * 2, y1 - b.y0, b.hz * 2); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, p.getY(i) - (y1 - (p.getZ(i) < 0 ? b.ya : b.yb)));
  geo.computeVertexNormals(); const m = new THREE.Mesh(geo, mat); m.position.set(b.x, (y1 + b.y0) / 2, b.z); m.rotation.y = o.yaw || 0; m.castShadow = m.receiveShadow = true; scene.add(m); return b;
}
box({ x: 40, z: 60, hx: 14, hz: 14, y0: 0, y1: 30 }); box({ x: -40, z: 90, hx: 12, hz: 20, y0: 0, y1: 24, yaw: 0.5 });
box({ x: 0, z: 160, hx: 8, hz: 14, y0: -1, ya: 0, yb: 5 });
box({ x: 0, z: 480, hx: 30, hz: 4, y0: 0, y1: 20 });
box({ x: -90, z: 0, hx: 6, hz: 20, y0: 5.5, y1: 7 }); // low roof
for (let i = 0; i < 6; i++) box({ x: 20, z: -20 - i * 6, hx: 5, hz: 1, y0: 0, y1: 0.35 });
const ch = new Character(phys); scene.add(ch.rig.mesh); ch.reset(0, 0, 0, true);
const cam = new CameraSystem(phys); cam.snap(ch); const input = new InputManager(r.domElement); input.enabled = true;
cam.cam.aspect = innerWidth / innerHeight; cam.cam.updateProjectionMatrix();
const H = 1 / 60; let acc = 0;
function sim(dt) {
  if (input.hit('transform')) ch.toggleForm();
  const c = ch.cmd; c.moveX = input.x; c.moveY = input.y; c.camYaw = cam.yaw; c.sprint = c.boost = !!input.down.sprint; c.handbrake = c.jumpHeld = !!input.down.jump; c.jumpPressed = input.hit('jump') || c.jumpPressed;
  ch.aiming = c.aim = !!input.down.aim; if (input.down.fire) ch.fireHold = 0.4;
  ch.aimYaw = cam.yaw; ch.aimPitch = cam.pitch;
  acc += Math.min(dt, 0.05); while (acc >= H) { ch.step(H); c.jumpPressed = false; acc -= H; }
  ch.events.length = 0; ch.render(acc / H, dt); cam.update(ch, input, dt); input.endFrame(dt);
}
function draw() { sun.position.set(ch.vis.x - 40, 60, ch.vis.z + 30); sun.target.position.set(ch.vis.x, 0, ch.vis.z); r.render(scene, cam.cam); }
let auto = !location.search.includes('manual'), last = performance.now();
r.setAnimationLoop((t) => { if (!auto) return; sim((t - last) / 1000); last = t; draw(); });
Object.assign(window, { ch, cam, input, phys, sim, draw, THREE, scene });
// scripted run: list of [seconds, {down:[..]}, onStart?]; returns samples
window.run = (secs, keys = [], each) => { input.down = {}; for (const k of keys) input.press(k); const n = Math.round(secs * 60); for (let i = 0; i < n; i++) { sim(1 / 60); if (each) each(i / 60); } };
window.ready = true;
const c2 = new THREE.PerspectiveCamera(34, 1, 0.1, 900);
window.grid = (n, cols, stepFn, view) => { // renders n successive states in a grid
  const W = innerWidth, Ht = innerHeight, rows = Math.ceil(n / cols), w = W / cols, h = Ht / rows;
  r.setScissorTest(true);
  for (let i = 0; i < n; i++) {
    stepFn(i);
    const x = (i % cols) * w, y = Ht - (Math.floor(i / cols) + 1) * h; r.setViewport(x, y, w, h); r.setScissor(x, y, w, h);
    const v = typeof view === 'function' ? view(i) : view; const a = (v[0] * Math.PI) / 180 + ch.vis.yaw, e = (v[1] * Math.PI) / 180;
    c2.aspect = w / h; c2.updateProjectionMatrix();
    const ty = ch.vis.y + v[3];
    c2.position.set(ch.vis.x + Math.sin(a) * Math.cos(e) * v[2], ty + Math.sin(e) * v[2], ch.vis.z + Math.cos(a) * Math.cos(e) * v[2]); c2.lookAt(ch.vis.x, ty, ch.vis.z);
    sun.position.set(ch.vis.x - 40, 60, ch.vis.z + 30); sun.target.position.set(ch.vis.x, 0, ch.vis.z); r.render(scene, c2);
  }
  r.setScissorTest(false);
};
