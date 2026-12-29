// Enemy model viewer.
import * as THREE from 'three';
import { patchChunks, initSharedTextures } from '../src/core/Surface.js';
import { Machine, WARDEN } from '../src/EnemyModels.js';
patchChunks(); initSharedTextures();
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(innerWidth, innerHeight); document.body.appendChild(r.domElement); r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true;
const scene = new THREE.Scene(), env = new THREE.Scene(); env.background = new THREE.Color(0x59636e);
const add = (c, k, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: 2 })); m.position.set(...p); m.lookAt(0, 0, 0); env.add(m); };
add(0xffffff, 7, 10, 5, [0, 12, 2]); add(0xffe0c0, 4, 5, 9, [-12, 4, 6]); add(0x90c8ff, 4, 5, 9, [12, 4, -4]); add(0x202020, 1, 40, 40, [0, -9, 0]);
scene.environment = new THREE.PMREMGenerator(r).fromScene(env, 0.02).texture; scene.background = new THREE.Color(0x5b6570);
const sun = new THREE.DirectionalLight(0xfff0dd, 3.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); scene.add(sun, sun.target);
const g = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: 0x5a5f66, roughness: 0.8 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g);
const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 500); const M = {}; const V = (x, y, z) => new THREE.Vector3(x, y, z), Q = new THREE.Quaternion();
for (const t of ['drone', 'walker', 'crusher', 'raider', 'omega', 'pylon']) { const t0 = performance.now(); M[t] = new Machine(t); scene.add(M[t].mesh); console.log(t, M[t].geometry.userData.tris, (performance.now() - t0) | 0, 'ms'); }
M.drone.root.makeTranslation(0, 3, 0);
for (const [s, q] of [[1, 'L'], [-1, 'R']]) M.walker.leg('thigh' + q, 'shin' + q, 'foot' + q, V(s * 1.15, -2.6, s * 0.7), 1.55, 1.55, V(0, 0, -1), Q);
for (const [s, q] of [[1, 'L'], [-1, 'R']]) { M.crusher.b('arm' + q).q.setFromEuler(new THREE.Euler(-0.35, 0, s * 0.16)); M.crusher.b('fore' + q).q.setFromEuler(new THREE.Euler(-0.75, 0, 0)); M.omega.b('arm' + q).q.setFromEuler(new THREE.Euler(-0.3, 0, s * 0.25)); M.omega.b('fore' + q).q.setFromEuler(new THREE.Euler(-0.9, 0, 0)); }
for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; M.omega.leg('thigh' + i, 'shin' + i, 'foot' + i, V(Math.sin(a) * 12.5, 1 - WARDEN.hipY, Math.cos(a) * 12.5), WARDEN.legA, WARDEN.legB, V(Math.sin(a), 1.6, Math.cos(a)), Q); }
const S = { drone: [3, 14, 6], walker: [3, 18, 7], crusher: [3.6, 24, 9], raider: [1, 16, 7], omega: [12.5, 74, 32], pylon: [5, 30, 11] };
window.sheet = (list, cols) => { const W = innerWidth, H = innerHeight, rows = Math.ceil(list.length / cols), w = W / cols, h = H / rows; r.setScissorTest(true); list.forEach(([t, az, el = 10], i) => { for (const k in M) M[k].mesh.visible = k === t; M[t].update(0.016); const [ty, d, R] = S[t]; Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 160 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = R * 0.004; sun.position.set(-30, 60 + ty, 44); sun.target.position.set(0, ty * 0.8, 0); sun.target.updateMatrixWorld(); const x = (i % cols) * w, y = H - (Math.floor(i / cols) + 1) * h; r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); const a = az * Math.PI / 180, e = el * Math.PI / 180; cam.position.set(Math.sin(a) * Math.cos(e) * d, ty + Math.sin(e) * d, Math.cos(a) * Math.cos(e) * d); cam.lookAt(0, ty, 0); r.render(scene, cam); }); r.setScissorTest(false); };
window.M = M; window.ready = true;
