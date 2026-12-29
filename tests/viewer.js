import * as THREE from 'three';
import { patchChunks, initSharedTextures, shared } from '../src/core/Surface.js';
import { MechanicalRig } from '../src/MechanicalRig.js';
import { stance } from './pose.js';
patchChunks(); initSharedTextures();
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setSize(innerWidth, innerHeight); document.body.appendChild(r.domElement);
r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0; r.shadowMap.enabled = true;
const scene = new THREE.Scene();
// studio environment
const env = new THREE.Scene();
env.background = new THREE.Color(0x30363e);
const add = (c, k, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: 2 })); m.position.set(...p); m.lookAt(0, 0, 0); env.add(m); };
add(0xffffff, 7, 10, 5, [0, 12, 2]); add(0xffe0c0, 4, 5, 9, [-12, 4, 6]); add(0x90c8ff, 4, 5, 9, [12, 4, -4]); add(0x202020, 1, 40, 40, [0, -9, 0]);
scene.environment = new THREE.PMREMGenerator(r).fromScene(env, 0.02).texture;
scene.background = new THREE.Color(0x4a525c);
const sun = new THREE.DirectionalLight(0xfff0dd, 3.2); sun.position.set(-8, 14, 12); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); sun.shadow.normalBias = 0.03; scene.add(sun);
const g = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: 0x5a5f66, roughness: 0.8 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g);
const t0 = performance.now();
const rig = new MechanicalRig(); scene.add(rig.mesh);
console.log('rig', JSON.stringify(rig.geometry.userData.stats), 'bones', rig.bones.length, 'ms', (performance.now() - t0) | 0);
const cam = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 0.1, 200);
stance(rig, THREE); window.rig = rig; window.THREE = THREE;
window.shot = (tau, az, el, dist, ty, tz = 0, fov = 32) => {
  rig.pose(tau);
  cam.fov = fov; cam.updateProjectionMatrix();
  const a = az * Math.PI / 180, e = el * Math.PI / 180;
  cam.position.set(Math.sin(a) * Math.cos(e) * dist, ty + Math.sin(e) * dist, tz + Math.cos(a) * Math.cos(e) * dist); cam.lookAt(0, ty, tz);
  r.render(scene, cam);
  return r.info.render.triangles;
};
// contact sheet helper: list of views rendered in a grid
window.sheet = (views, cols) => {
  const W = innerWidth, H = innerHeight, rows = Math.ceil(views.length / cols), w = W / cols, h = H / rows;
  r.setScissorTest(true);
  views.forEach((v, i) => {
    const x = (i % cols) * w, y = H - (Math.floor(i / cols) + 1) * h;
    r.setViewport(x, y, w, h); r.setScissor(x, y, w, h);
    cam.aspect = w / h; window.shot(...v);
  });
  r.setScissorTest(false); r.setViewport(0, 0, W, H); cam.aspect = W / H;
};
window.ready = true;
