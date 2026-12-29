// City viewer: free camera shots of the generated world.
import * as THREE from 'three';
import { patchChunks, initSharedTextures, shared } from '../src/core/Surface.js';
import { PhysicsSystem } from '../src/PhysicsSystem.js';
import { Renderer } from '../src/Renderer.js';
import { Sky } from '../src/Sky.js';
import { CityGenerator } from '../src/CityGenerator.js';
import { Character } from '../src/Character.js';
patchChunks(); initSharedTextures();
const R = new Renderer(document.getElementById('c')); const scene = new THREE.Scene(); const phys = new PhysicsSystem();
let t0 = performance.now(); const city = new CityGenerator(scene, phys); console.log('city ms', (performance.now() - t0) | 0, 'boxes', phys.boxes.length, 'fac', city.facades.count);
const sky = new Sky(scene, R); sky.casters = [city.facades, city.ground]; const ch = new Character(phys); scene.add(ch.rig.mesh); ch.reset(0, 40, 0, true); ch.render(1, 0.016);
city.props.update(0.016, 0, 0, 0); t0 = performance.now(); sky.bakeEnvironment([ch.rig.mesh], -20, 14, 20); console.log('env ms', (performance.now() - t0) | 0);
const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.3, 3200);
window.view = (px, py, pz, tx, ty, tz, night = false, fov = 60) => { sky.set(night, true); cam.fov = fov; cam.updateProjectionMatrix(); cam.position.set(px, py, pz); cam.lookAt(tx, ty, tz); cam.updateMatrixWorld(); shared.uTime.value = 12; const dx = tx - px, dz = tz - pz, l = Math.hypot(dx, dz) || 1; city.props.last.x = 1e9; city.props.update(0.016, px, pz, sky.k, dx / l, dz / l);  sky.update(0.016, { x: px + dx / l * 20, y: 0, z: pz + dz / l * 20 }, dx / l, dz / l); R.render(scene, cam); return { calls: R.calls, tris: R.tris }; };
// contact sheet of several views, composed on a 2D canvas
window.sheet = (list, cols, scale = 0.5) => { const W = innerWidth, H = innerHeight, c = document.createElement('canvas'); c.width = W; c.height = H; c.style.cssText = 'position:fixed;inset:0;z-index:9'; const g = c.getContext('2d'); const w = W / cols, h = w * H / W, out = []; list.forEach((v, i) => { out.push(view(...v)); g.drawImage(R.r.domElement, (i % cols) * w, Math.floor(i / cols) * h, w, h); }); document.body.appendChild(c); return out.map((o) => o.calls + '/' + Math.round(o.tris / 1000) + 'k').join(' '); };
Object.assign(window, { ch, city, phys, sky, R, scene, THREE, cam }); window.ready = true;
