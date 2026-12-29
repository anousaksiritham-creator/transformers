import * as THREE from 'three';
import { Forge } from './core/Forge.js';
import { Palette, createMachineMaterial, bakeAO } from './core/Surface.js';

/* Warden faction: scorched iron, bone armour, brass fittings, magenta-red optics. */
export const EM = { HULL: 0, PLATE: 1, ACC: 2, BRASS: 3, STEEL: 4, RUBBER: 5, EYE: 6, VENT: 7, CORE: 8, GUN: 9, BONE: 10, SHELL: 11 };
const { HULL, PLATE, ACC, BRASS, STEEL, RUBBER, EYE, VENT, CORE, GUN, BONE } = EM;

export function enemyPalette() {
  return new Palette([
    { c: 0x2c2f33, metal: 0.75, rough: 0.46, wear: 0.9, detail: 0.9 }, { c: 0x63676b, metal: 0.55, rough: 0.44, wear: 1, detail: 1 }, { c: 0x7c1b26, metal: 0.4, rough: 0.4, wear: 1, detail: 0.7 }, { c: 0xa07c42, metal: 0.95, rough: 0.34, wear: 0.4, detail: 0.3 },
    { c: 0x9ba0a5, metal: 1, rough: 0.26, wear: 0.3, detail: 0.2 }, { c: 0x121214, rough: 0.92, wear: 0, detail: 0 }, { c: 0x22040a, e: 0xff1c48, ei: 7, rough: 0.2, wear: 0, detail: 0 }, { c: 0x240a02, e: 0xff5a14, ei: 3, rough: 0.4, wear: 0, detail: 0 },
    { c: 0x2a1404, e: 0xffa626, ei: 6, rough: 0.3, wear: 0, detail: 0 }, { c: 0x17191c, metal: 0.85, rough: 0.34, wear: 0.7, detail: 0.4 }, { c: 0xc9bfa9, metal: 0.25, rough: 0.5, wear: 1, detail: 0.9 }, { c: 0x44484e, metal: 0.7, rough: 0.4, wear: 0.9, detail: 1 },
  ]);
}

const J = (f, r, w, p, m = STEEL) => { f.cyl(r, r, w, 14, { p, axis: 'x', m: HULL }); f.cyl(r * 0.62, r * 0.62, w + 0.08, 12, { p, axis: 'x', m }); };
const RAM = (f, a, b, r) => { const m = a.map((v, i) => v + (b[i] - v) * 0.55); f.tube([a, m], r, { m: HULL, seg: 8, n: 1 }); f.tube([m, b], r * 0.6, { m: STEEL, seg: 8, n: 1 }); };

/* ---------------- Scout Drone ---------------- */
const DRONE = [
  { n: 'body', p: null, at: [0, 0, 0], g(f) {
    f.lathe([[0, 0.62], [0.5, 0.56], [0.95, 0.26], [1.06, 0.02], [0.92, -0.24], [0.4, -0.46], [0, -0.5]], 12, { m: HULL });
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + Math.PI, c = Math.cos(a), s = Math.sin(a); f.side([[-0.62, 0.06], [-0.2, 0.52], [0.62, 0.42], [0.86, 0.1], [0.3, -0.06]], 0.34, { p: [s * 0.62, 0.12, c * 0.62], r: [0, a, 0], m: i ? BONE : ACC, b: 0.04 }); f.box(0.2, 0.18, 1.25, { p: [s * 1.45, 0.04, c * 1.45], r: [0, a, 0], m: STEEL, b: 0.04 }); }
    f.box(0.5, 0.12, 0.6, { p: [0, 0.62, -0.1], m: GUN, b: 0.03 }); f.cyl(0.02, 0.03, 0.9, 6, { p: [0.22, 1.0, -0.3], m: STEEL }); f.box(0.16, 0.05, 0.4, { p: [0, 0.7, -0.1], m: VENT, b: 0.01 });
  } },
  { n: 'eye', p: 'body', at: [0, 0.0, 0.86], g(f) { f.sphere(0.46, 16, { m: GUN }); f.ring(0.44, 0.30, 0.18, 18, { p: [0, 0, 0.32], r: [1.5708, 0, 0], m: BRASS }); f.sphere(0.27, 14, { p: [0, 0, 0.29], m: EYE }); f.box(0.7, 0.06, 0.1, { p: [0, 0.3, 0.32], m: HULL, b: 0.02 }); } },
  { n: 'gun', p: 'body', at: [0, -0.56, 0.25], g(f) { f.box(0.34, 0.24, 0.7, { m: HULL, b: 0.04 }); for (const s of [-1, 1]) { f.cyl(0.055, 0.07, 1.0, 10, { p: [s * 0.13, -0.02, 0.7], axis: 'z', m: GUN }); f.cyl(0.08, 0.08, 0.18, 10, { p: [s * 0.13, -0.02, 1.15], axis: 'z', m: STEEL }); } } },
  ...[0, 1, 2].flatMap((i) => { const a = i * 2.094 + Math.PI; return [
    { n: 'pod' + i, p: 'body', at: [Math.sin(a) * 2.1, 0.06, Math.cos(a) * 2.1], yaw: a, g(f) { f.ring(0.86, 0.72, 0.42, 20, { m: PLATE }); f.ring(0.9, 0.84, 0.12, 20, { p: [0, 0.18, 0], m: ACC }); for (let k = 0; k < 3; k++) f.box(1.5, 0.05, 0.07, { r: [0, k * 1.047, 0], p: [0, -0.13, 0], m: HULL, b: 0.01 }); f.cyl(0.18, 0.13, 0.34, 10, { m: HULL }); f.ring(0.74, 0.70, 0.08, 20, { p: [0, -0.2, 0], m: VENT }); } },
    { n: 'fan' + i, p: 'pod' + i, at: [0, 0.05, 0], g(f) { for (let k = 0; k < 5; k++) { const q = k * 1.2566; f.box(0.5, 0.025, 0.15, { p: [Math.cos(q) * 0.42, 0, -Math.sin(q) * 0.42], r: [0.42, q, 0], m: STEEL, b: 0 }); } } }]; }),
];

/* ---------------- Assault Walker: reverse-knee biped, 5.4 m ---------------- */
const WALKER = [
  { n: 'hip', p: null, at: [0, 2.9, 0], g(f) { f.box(1.3, 0.55, 0.9, { m: HULL, b: 0.08 }); f.cyl(0.42, 0.5, 0.5, 14, { p: [0, 0.42, 0], m: STEEL }); for (const s of [-1, 1]) J(f, 0.36, 0.42, [s * 0.82, -0.02, 0]); f.hexa([[-0.4, -0.55, 0.3], [0.4, -0.55, 0.3], [-0.5, 0.2, 0.42], [0.5, 0.2, 0.42], [-0.25, -0.45, 0.6], [0.25, -0.45, 0.6], [-0.4, 0.15, 0.62], [0.4, 0.15, 0.62]], { m: BONE, b: 0.03 }); } },
  { n: 'torso', p: 'hip', at: [0, 0.75, 0], g(f) {
    f.side([[-1.15, -0.05], [-1.3, 0.75], [-0.8, 1.35], [0.45, 1.3], [1.35, 0.72], [1.45, 0.3], [0.8, -0.2]], 1.5, { m: HULL, b: 0.1 });
    for (const s of [-1, 1]) { f.hexa([[0.42, 0.12, -0.6], [0.98, 0.16, -0.7], [0.4, 1.36, -0.5], [0.84, 1.24, -0.6], [0.36, 0.0, 1.3], [0.8, 0.18, 1.0], [0.34, 0.86, 1.28], [0.76, 0.82, 1.0]], { m: BONE, b: 0.05, s: [s, 1, 1] }); f.box(0.5, 0.44, 0.7, { p: [s * 0.52, 0.72, -1.2], m: GUN, b: 0.05 }); for (let i = 0; i < 3; i++) f.box(0.4, 0.06, 0.05, { p: [s * 0.52, 0.58 + i * 0.14, -1.56], m: VENT, b: 0.01 }); J(f, 0.3, 0.5, [s * 1.12, 0.72, 0.0], BRASS); f.box(0.07, 0.3, 0.8, { p: [s * 0.93, 0.5, 0.2], m: ACC, b: 0.02 }); }
    f.box(0.9, 0.1, 1.0, { p: [0, 1.36, -0.2], m: ACC, b: 0.03 }); f.cyl(0.03, 0.045, 1.1, 6, { p: [-0.5, 1.9, -0.6], m: STEEL });
  } },
  { n: 'head', p: 'torso', at: [0, 0.5, 1.3], g(f) { f.hexa([[-0.42, -0.26, -0.2], [0.42, -0.26, -0.2], [-0.46, 0.3, -0.2], [0.46, 0.3, -0.2], [-0.24, -0.2, 0.56], [0.24, -0.2, 0.56], [-0.3, 0.12, 0.6], [0.3, 0.12, 0.6]], { m: GUN, b: 0.04 }); f.box(0.5, 0.075, 0.1, { p: [0, 0.0, 0.58], m: EYE, b: 0.02 }); f.box(0.62, 0.1, 0.5, { p: [0, 0.26, 0.24], r: [0.2, 0, 0], m: BONE, b: 0.02 }); for (const s of [-1, 1]) f.sphere(0.07, 8, { p: [s * 0.3, -0.14, 0.44], m: EYE }); } },
  ...[1, -1].flatMap((s) => { const q = s > 0 ? 'L' : 'R'; return [
    { n: 'arm' + q, p: 'torso', at: [s * 1.45, 0.72, 0], side: s, g(f) { f.box(0.5, 0.62, 0.9, { p: [0.12, 0, 0], m: PLATE, b: 0.08 }); f.arch(0.72, 0.6, 0.6, 0.1, 3.0, 8, { p: [0.14, 0.0, 0], m: BONE, b: 0.03 }); f.box(0.4, 0.42, 1.7, { p: [0.14, -0.42, 0.7], m: HULL, b: 0.05 }); f.cyl(0.13, 0.15, 1.9, 12, { p: [0.14, -0.42, 1.9], axis: 'z', m: GUN }); f.cyl(0.2, 0.2, 0.42, 12, { p: [0.14, -0.42, 2.85], axis: 'z', m: STEEL }); f.ring(0.24, 0.17, 0.14, 14, { p: [0.14, -0.42, 2.2], r: [1.5708, 0, 0], m: BRASS }); f.cyl(0.32, 0.32, 0.5, 14, { p: [0.14, -0.66, 0.4], axis: 'x', m: BRASS }); f.box(0.05, 0.12, 0.9, { p: [0.36, -0.4, 0.7], m: VENT, b: 0.01 }); } },
    { n: 'thigh' + q, p: 'hip', at: [s * 1.02, 0, 0], side: s, g(f) { f.hexa([[-0.2, -1.5, -0.2], [0.2, -1.5, -0.2], [-0.26, 0.2, -0.36], [0.3, 0.2, -0.36], [-0.2, -1.5, 0.22], [0.2, -1.5, 0.22], [-0.26, 0.2, 0.36], [0.3, 0.2, 0.36]], { m: PLATE, b: 0.05 }); f.box(0.12, 1.0, 0.5, { p: [0.3, -0.62, 0], m: BONE, b: 0.03 }); J(f, 0.27, 0.56, [0, -1.55, 0], BRASS); RAM(f, [0, -0.2, 0.42], [0, -1.35, 0.3], 0.07); } },
    { n: 'shin' + q, p: 'thigh' + q, at: [0, -1.55, 0], side: s, g(f) { f.hexa([[-0.13, -1.55, -0.13], [0.13, -1.55, -0.13], [-0.2, 0.0, -0.24], [0.2, 0.0, -0.24], [-0.13, -1.55, 0.13], [0.13, -1.55, 0.13], [-0.2, 0.0, 0.2], [0.2, 0.0, 0.2]], { m: HULL, b: 0.04 }); f.side([[0.16, -0.1], [0.34, -0.5], [0.26, -1.3], [0.14, -1.35]], 0.34, { m: BONE, b: 0.03 }); RAM(f, [0, -0.25, -0.26], [0, -1.4, -0.2], 0.06); } },
    { n: 'foot' + q, p: 'shin' + q, at: [0, -1.55, 0], side: s, g(f) { J(f, 0.17, 0.4, [0, 0, 0]); f.hexa([[-0.3, -0.3, -0.6], [0.3, -0.3, -0.6], [-0.16, -0.05, -0.4], [0.16, -0.05, -0.4], [-0.42, -0.3, 0.55], [0.42, -0.3, 0.55], [-0.2, 0.0, 0.2], [0.2, 0.0, 0.2]], { m: PLATE, b: 0.03 }); for (const x of [-0.26, 0.26]) f.hexa([[x - 0.13, -0.3, 0.5], [x + 0.13, -0.3, 0.5], [x - 0.11, -0.08, 0.45], [x + 0.11, -0.08, 0.45], [x - 0.07, -0.3, 1.0], [x + 0.07, -0.3, 1.0], [x - 0.05, -0.22, 0.95], [x + 0.05, -0.22, 0.95]], { m: BRASS, b: 0.02 }); } }]; }),
];

/* ---------------- Heavy Crusher: tracked siege machine, 7 m ---------------- */
const CRUSHER = [
  { n: 'base', p: null, at: [0, 1.35, 0], g(f) { f.box(2.2, 0.9, 4.2, { m: HULL, b: 0.12 }); f.cyl(1.25, 1.4, 0.5, 20, { p: [0, 0.62, 0], m: STEEL }); f.hexa([[-1.0, -0.6, 2.0], [1.0, -0.6, 2.0], [-1.0, 0.42, 2.05], [1.0, 0.42, 2.05], [-0.7, -0.4, 2.7], [0.7, -0.4, 2.7], [-0.8, 0.2, 2.5], [0.8, 0.2, 2.5]], { m: ACC, b: 0.05 }); } },
  ...[1, -1].map((s) => ({ n: 'track' + (s > 0 ? 'L' : 'R'), p: 'base', at: [s * 1.85, -0.2, 0], side: s, g(f) {
    f.side([[2.7, 0.2], [2.4, 0.75], [-2.3, 0.75], [-2.7, 0.25], [-2.1, -1.0], [2.0, -1.0]], 1.1, { m: RUBBER, b: 0.08 }); f.side([[2.35, 0.3], [2.1, 0.55], [-2.0, 0.55], [-2.3, 0.25], [-1.85, -0.75], [1.8, -0.75]], 1.24, { m: PLATE, b: 0.05 });
    for (let i = 0; i < 5; i++) f.cyl(0.36, 0.36, 1.34, 12, { p: [0, -0.55, -1.6 + i * 0.8], axis: 'x', m: i % 2 ? STEEL : HULL }); for (let i = 0; i < 13; i++) { f.box(1.2, 0.12, 0.2, { p: [0, -1.03, -2.0 + i * 0.34], m: HULL, b: 0 }); f.box(1.2, 0.12, 0.2, { p: [0, 0.8, -2.2 + i * 0.37], m: HULL, b: 0 }); } f.side([[2.8, 0.55], [2.2, 1.08], [-2.2, 1.08], [-2.7, 0.7], [-2.2, 0.86], [2.2, 0.86]], 1.35, { m: BONE, b: 0.04 }); f.box(0.06, 0.12, 2.2, { p: [0.68, 0.96, 0], m: VENT, b: 0.01 });
  } })),
  { n: 'torso', p: 'base', at: [0, 0.95, 0], g(f) {
    f.side([[-1.6, 0], [-1.95, 1.4], [-1.2, 2.9], [0.6, 3.1], [1.6, 2.2], [1.75, 0.9], [1.1, 0]], 2.7, { m: HULL, b: 0.16 });
    f.hexa([[-1.5, 0.35, 1.3], [1.5, 0.35, 1.3], [-1.7, 2.5, 0.9], [1.7, 2.5, 0.9], [-1.1, 0.5, 2.15], [1.1, 0.5, 2.15], [-1.3, 2.2, 1.85], [1.3, 2.2, 1.85]], { m: BONE, b: 0.08 }); for (const x of [-0.72, 0.72]) f.box(0.36, 1.3, 0.2, { p: [x, 1.35, 2.08], r: [-0.18, 0, 0], m: ACC, b: 0.04 }); f.box(0.7, 0.16, 0.16, { p: [0, 0.95, 2.18], m: VENT, b: 0.02 });
    for (const s of [-1, 1]) { J(f, 0.72, 0.8, [s * 1.7, 2.15, 0.1], BRASS); f.hexa([[1.1, 2.55, -1.0], [2.6, 2.5, -0.9], [1.1, 3.35, -0.7], [2.2, 3.2, -0.6], [1.1, 2.6, 1.1], [2.6, 2.5, 1.0], [1.1, 3.2, 0.8], [2.2, 3.1, 0.7]], { m: PLATE, b: 0.08, s: [s, 1, 1] }); f.box(0.95, 0.1, 0.8, { p: [s * 1.75, 3.24, 0], m: ACC, b: 0.03 }); }
    // mortar rack and the exposed rear reactor
    for (const x of [-0.5, 0, 0.5]) { f.cyl(0.21, 0.23, 1.1, 12, { p: [x, 3.3, -0.35], r: [-0.35, 0, 0], m: GUN }); f.ring(0.26, 0.19, 0.12, 12, { p: [x, 3.8, -0.53], r: [-0.35, 0, 0], m: BRASS }); }
    f.cyl(0.95, 0.95, 0.5, 18, { p: [0, 1.5, -1.95], axis: 'z', m: STEEL }); f.ring(1.0, 0.72, 0.4, 18, { p: [0, 1.5, -2.2], r: [1.5708, 0, 0], m: HULL }); f.cyl(0.68, 0.68, 0.3, 18, { p: [0, 1.5, -2.2], axis: 'z', m: CORE }); for (let i = 0; i < 3; i++) f.box(1.5, 0.1, 0.12, { p: [0, 1.5, -2.42], r: [0, 0, i * 1.047], m: HULL, b: 0.02 });
  } },
  { n: 'head', p: 'torso', at: [0, 2.55, 1.35], g(f) { f.hexa([[-0.6, -0.4, -0.5], [0.6, -0.4, -0.5], [-0.55, 0.45, -0.5], [0.55, 0.45, -0.5], [-0.42, -0.42, 0.55], [0.42, -0.42, 0.55], [-0.34, 0.2, 0.5], [0.34, 0.2, 0.5]], { m: GUN, b: 0.06 }); f.box(0.62, 0.11, 0.12, { p: [0, -0.02, 0.56], m: EYE, b: 0.02 }); f.box(1.1, 0.16, 0.9, { p: [0, 0.42, 0.02], r: [0.24, 0, 0], m: BONE, b: 0.04 }); } },
  ...[1, -1].flatMap((s) => { const q = s > 0 ? 'L' : 'R'; return [
    { n: 'arm' + q, p: 'torso', at: [s * 2.35, 2.15, 0.1], side: s, g(f) { f.sphere(0.62, 16, { m: STEEL }); f.box(0.8, 1.9, 0.95, { p: [0.12, -1.0, 0], m: PLATE, b: 0.12 }); f.box(0.2, 1.3, 0.7, { p: [0.55, -0.95, 0], m: BONE, b: 0.05 }); J(f, 0.5, 0.95, [0.1, -2.0, 0], BRASS); } },
    { n: 'fore' + q, p: 'arm' + q, at: [s * 0.1, -2.0, 0], side: s, g(f) { f.box(0.75, 1.5, 0.85, { p: [0, -0.8, 0], m: HULL, b: 0.1 }); RAM(f, [0, -0.1, 0.6], [0, -1.4, 0.55], 0.12); f.hexa([[-0.75, -3.0, -0.8], [0.75, -3.0, -0.8], [-0.7, -1.45, -0.75], [0.7, -1.45, -0.75], [-0.75, -3.0, 0.8], [0.75, -3.0, 0.8], [-0.7, -1.45, 0.75], [0.7, -1.45, 0.75]], { m: PLATE, b: 0.16 }); f.box(1.2, 0.3, 1.25, { p: [0, -3.12, 0], m: BRASS, b: 0.06 }); for (const z of [-0.4, 0.4]) f.box(1.62, 0.18, 0.16, { p: [0, -2.2, z], m: VENT, b: 0.03 }); } }]; }),
];

/* ---------------- Raider: wedge interceptor for the highway chase ---------------- */
const RAIDER = [
  { n: 'hull', p: null, at: [0, 0.72, 0], g(f) {
    f.side([[3.3, -0.25], [3.1, 0.02], [0.9, 0.72], [-0.6, 1.0], [-2.6, 0.82], [-3.1, 0.35], [-2.9, -0.3]], 1.5, { m: HULL, b: 0.1 });
    f.hexa([[-1.35, -0.3, 1.0], [1.35, -0.3, 1.0], [-1.0, 0.45, 1.0], [1.0, 0.45, 1.0], [-1.0, -0.32, 3.4], [1.0, -0.32, 3.4], [-0.7, -0.05, 3.2], [0.7, -0.05, 3.2]], { m: BONE, b: 0.06 }); f.hexa([[-0.56, 0.5, 0.0], [0.56, 0.5, 0.0], [-0.46, 1.08, -0.5], [0.46, 1.08, -0.5], [-0.5, 0.42, 1.55], [0.5, 0.42, 1.55], [-0.4, 0.98, 0.1], [0.4, 0.98, 0.1]], { m: GUN, b: 0.04 });
    for (const s of [-1, 1]) { f.hexa([[0.7, -0.3, -2.9], [1.5, -0.3, -2.7], [0.7, 0.7, -2.6], [1.3, 0.5, -2.5], [0.7, -0.3, 0.9], [1.5, -0.3, 0.7], [0.7, 0.5, 0.7], [1.3, 0.35, 0.6]], { m: PLATE, b: 0.06, s: [s, 1, 1] }); f.box(0.08, 0.14, 2.4, { p: [s * 1.42, 0.12, -0.9], m: ACC, b: 0.02 }); f.box(0.5, 0.07, 0.08, { p: [s * 0.62, -0.02, 3.3], m: EYE, b: 0.01 }); f.box(0.6, 0.1, 0.08, { p: [s * 0.6, 0.5, -2.98], m: VENT, b: 0.01 }); f.cyl(0.26, 0.3, 0.8, 12, { p: [s * 0.5, 0.05, -3.1], axis: 'z', m: STEEL }); f.cyl(0.2, 0.2, 0.1, 12, { p: [s * 0.5, 0.05, -3.5], axis: 'z', m: VENT }); } f.box(2.6, 0.1, 0.5, { p: [0, 1.25, -2.7], r: [0.16, 0, 0], m: ACC, b: 0.03 }); for (const s of [-1, 1]) f.box(0.08, 0.5, 0.4, { p: [s * 1.0, 1.0, -2.7], m: HULL, b: 0.02 });
  } },
  { n: 'turret', p: 'hull', at: [0, 1.12, -1.2], g(f) { f.cyl(0.5, 0.6, 0.24, 16, { m: STEEL }); f.box(0.7, 0.4, 0.9, { p: [0, 0.28, 0], m: GUN, b: 0.06 }); for (const s of [-1, 1]) f.cyl(0.07, 0.09, 1.5, 10, { p: [s * 0.2, 0.3, 0.95], axis: 'z', m: GUN }); f.box(0.4, 0.06, 0.06, { p: [0, 0.4, 0.46], m: EYE, b: 0.01 }); } },
  ...[[1, 1, 2.0], [-1, 1, 2.0], [1, 0, -1.9], [-1, 0, -1.9]].map(([s, fr, z], i) => ({ n: 'wheel' + i, p: 'hull', at: [s * 1.42, -0.14, z], side: s, g(f) { const r = fr ? 0.56 : 0.64; f.lathe([[r * 0.7, 0.26], [r * 0.96, 0.24], [r, 0.12], [r, -0.12], [r * 0.96, -0.24], [r * 0.7, -0.26]], 20, { r: [0, 0, 1.5708], m: RUBBER }); f.cyl(r * 0.72, r * 0.72, 0.4, 14, { axis: 'x', m: STEEL }); for (let k = 0; k < 5; k++) f.box(0.46, 0.12, r * 0.6, { p: [0, Math.sin(k * 1.257) * r * 0.36, Math.cos(k * 1.257) * r * 0.36], r: [-k * 1.257, 0, 0], m: HULL, b: 0.01 }); f.cyl(0.13, 0.13, 0.52, 8, { axis: 'x', m: ACC }); } })),
];

/* ---------------- OMEGA WARDEN: 25 m four-legged siege titan ---------------- */
export const WARDEN = { plates: ['plate0', 'plate1', 'plate2', 'plate3', 'plate4', 'plate5'], legA: 9.2, legB: 10.4, hipY: 13.2 };
const OMEGA = [
  { n: 'hip', p: null, at: [0, 13.2, 0], g(f) {
    f.lathe([[0, 1.7], [3.4, 1.6], [4.6, 0.6], [4.5, -0.8], [3.0, -1.7], [0, -1.9]], 8, { m: HULL }); f.cyl(2.8, 3.1, 1.0, 24, { p: [0, 1.9, 0], m: STEEL }); f.gear(3.5, 0.5, 26, { p: [0, 1.75, 0], r: [0, 0, 1.5708], m: BRASS });
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, s = Math.sin(a), c = Math.cos(a); f.box(2.6, 1.7, 3.2, { p: [s * 4.2, 0, c * 4.2], r: [0, a, 0], m: PLATE, b: 0.2 }); f.hexa([[-1.1, 0.7, -1], [1.1, 0.7, -1], [-0.9, 1.3, -1], [0.9, 1.3, -1], [-1.4, 0.4, 1.9], [1.4, 0.4, 1.9], [-1.0, 1.05, 1.7], [1.0, 1.05, 1.7]], { p: [s * 4.3, 0.2, c * 4.3], r: [0, a, 0], m: BONE, b: 0.1 }); f.cyl(0.4, 0.4, 0.3, 14, { p: [Math.sin(a + 0.785) * 4.5, -0.1, Math.cos(a + 0.785) * 4.5], r: [1.5708, 0, -(a + 0.785)], m: VENT }); }
  } },
  { n: 'torso', p: 'hip', at: [0, 2.2, 0], g(f) {
    f.lathe([[0, 9.4], [2.3, 9.3], [4.3, 7.8], [4.9, 5.2], [4.0, 2.4], [2.9, 0.6], [2.6, 0]], 10, { m: HULL }); for (let i = 0; i < 5; i++) f.ring(3.25 + i * 0.12, 2.6, 0.26, 20, { p: [0, 0.7 + i * 0.5, 0], m: i % 2 ? STEEL : GUN });
    // chest reactor (weak point 0) behind a cage
    f.ring(1.9, 1.45, 1.3, 20, { p: [0, 5.1, 4.1], r: [1.5708, 0, 0], m: BRASS }); f.sphere(1.42, 20, { p: [0, 5.1, 4.2], m: CORE }); for (let i = 0; i < 4; i++) f.box(0.22, 3.5, 0.24, { p: [0, 5.1, 5.0], r: [0, 0, i * 0.785], m: GUN, b: 0.03 });
    for (const s of [-1, 1]) { J(f, 1.6, 2.2, [s * 5.3, 6.5, 0], BRASS); f.box(2.6, 1.0, 3.6, { p: [s * 3.2, 9.2, -0.4], r: [0, 0, -s * 0.24], m: GUN, b: 0.14 }); f.cyl(0.95, 0.95, 1.2, 18, { p: [s * 2.2, 5.6, -4.1], axis: 'z', m: STEEL }); f.cyl(0.78, 0.78, 0.4, 18, { p: [s * 2.2, 5.6, -4.75], axis: 'z', m: CORE }); f.tube([[s * 1.4, 8.8, -2.4], [s * 2.6, 10.6, -3.6], [s * 2.2, 13.4, -4.2]], 0.34, { m: GUN, seg: 10 }); f.box(0.5, 0.3, 2.2, { p: [s * 1.5, 9.5, 1.5], m: VENT, b: 0.04 }); f.tube([[s * 1.9, 1.0, 2.4], [s * 2.9, 2.4, 3.1], [s * 2.2, 4.0, 3.9]], 0.26, { m: RUBBER, seg: 8 }); }
    f.cyl(0.8, 1.0, 1.1, 16, { p: [0, 9.6, 0.6], m: STEEL }); f.cyl(0.9, 0.9, 0.5, 18, { p: [0, 8.6, -3.0], r: [1.9, 0, 0], m: CORE }); f.ring(1.25, 0.9, 0.6, 18, { p: [0, 8.6, -3.0], r: [1.9, 0, 0], m: HULL });
  } },
  { n: 'head', p: 'torso', at: [0, 10.4, 1.0], g(f) {
    f.hexa([[-1.5, -0.7, -1.7], [1.5, -0.7, -1.7], [-1.2, 1.3, -1.9], [1.2, 1.3, -1.9], [-1.1, -0.9, 1.6], [1.1, -0.9, 1.6], [-1.0, 0.9, 1.1], [1.0, 0.9, 1.1]], { m: GUN, b: 0.12 }); f.box(1.9, 0.26, 0.4, { p: [0, 0.12, 1.42], m: EYE, b: 0.05 }); f.box(0.3, 0.9, 0.3, { p: [0, -0.3, 1.62], m: EYE, b: 0.05 });
    f.hexa([[-1.4, 0.7, -1.4], [1.4, 0.7, -1.4], [-0.5, 2.0, -2.5], [0.5, 2.0, -2.5], [-1.2, 0.45, 1.75], [1.2, 0.45, 1.75], [-0.4, 1.35, 0.4], [0.4, 1.35, 0.4]], { m: BONE, b: 0.1 }); for (const s of [-1, 1]) f.hexa([[0.95, -1.1, -0.4], [1.75, -0.8, -1.2], [1.1, 0.8, -0.8], [1.8, 1.0, -1.6], [0.85, -1.4, 1.5], [1.25, -1.2, 1.3], [1.05, 0.3, 1.4], [1.4, 0.4, 1.0]], { m: BONE, b: 0.06, s: [s, 1, 1] });
  } },
  ...[1, -1].flatMap((s) => { const q = s > 0 ? 'L' : 'R'; return [
    { n: 'arm' + q, p: 'torso', at: [s * 6.6, 6.5, 0], side: s, g(f) { f.sphere(1.5, 18, { m: STEEL }); f.box(2.0, 4.6, 2.2, { p: [0.3, -2.5, 0], m: PLATE, b: 0.24 }); f.box(0.5, 3.2, 1.6, { p: [1.4, -2.4, 0], m: BONE, b: 0.1 }); J(f, 1.15, 2.3, [0.2, -5.0, 0], BRASS); RAM(f, [0.2, -0.8, 1.5], [0.2, -4.6, 1.2], 0.26); } },
    { n: 'fore' + q, p: 'arm' + q, at: [s * 0.2, -5.0, 0], side: s, g(f) { f.lathe([[0.9, 0.4], [1.4, -0.6], [1.7, -3.2], [1.35, -4.8], [1.0, -5.0]], 10, { m: HULL }); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; f.box(0.7, 3.4, 0.5, { p: [Math.sin(a) * 1.55, -2.4, Math.cos(a) * 1.55], r: [0, a, 0], m: i ? PLATE : BONE, b: 0.1 }); } f.ring(1.5, 0.95, 1.2, 18, { p: [0, -5.3, 0], m: GUN }); f.cyl(0.9, 0.9, 0.3, 18, { p: [0, -5.6, 0], m: VENT }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785; f.hexa([[-0.3, -7.4, -0.2], [0.3, -7.4, -0.2], [-0.5, -5.2, -0.35], [0.5, -5.2, -0.35], [-0.2, -7.4, 0.1], [0.2, -7.4, 0.1], [-0.4, -5.2, 0.35], [0.4, -5.2, 0.35]], { p: [Math.sin(a) * 1.35, 0, Math.cos(a) * 1.35], r: [0, a, 0], m: BRASS, b: 0.05 }); } } }]; }),
  { n: 'rackL', p: 'torso', at: [3.3, 10.2, -1.6], side: 1, g: rack }, { n: 'rackR', p: 'torso', at: [-3.3, 10.2, -1.6], side: -1, g: rack },
  // Armour that breaks away in phase 2
  { n: 'plate0', p: 'torso', at: [1.9, 5.4, 4.3], yaw: 0.36, side: 1, g: breast }, { n: 'plate1', p: 'torso', at: [-1.9, 5.4, 4.3], yaw: -0.36, side: -1, g: breast },
  { n: 'plate2', p: 'torso', at: [5.6, 8.1, 0], side: 1, g: pauldron }, { n: 'plate3', p: 'torso', at: [-5.6, 8.1, 0], side: -1, g: pauldron },
  { n: 'plate4', p: 'torso', at: [2.2, 5.6, -4.6], yaw: Math.PI, side: 1, g: backplate }, { n: 'plate5', p: 'torso', at: [-2.2, 5.6, -4.6], yaw: Math.PI, side: -1, g: backplate },
  ...[0, 1, 2, 3].flatMap((i) => { const a = Math.PI / 4 + i * Math.PI / 2; return [
    { n: 'thigh' + i, p: 'hip', at: [Math.sin(a) * 5.6, -0.2, Math.cos(a) * 5.6], g(f) { f.sphere(1.35, 16, { m: STEEL }); f.hexa([[-0.75, -8.8, -0.8], [0.75, -8.8, -0.8], [-1.1, 0.4, -1.2], [1.1, 0.4, -1.2], [-0.75, -8.8, 0.8], [0.75, -8.8, 0.8], [-1.1, 0.4, 1.1], [1.1, 0.4, 1.1]], { m: PLATE, b: 0.16 }); f.side([[1.0, -0.6], [1.7, -2.2], [1.4, -7.0], [0.8, -8.2]], 1.7, { m: BONE, b: 0.12 }); J(f, 1.15, 2.1, [0, -9.2, 0], BRASS); RAM(f, [0, -1, -1.5], [0, -8.4, -1.1], 0.26); } },
    { n: 'shin' + i, p: 'thigh' + i, at: [0, -9.2, 0], g(f) { f.hexa([[-0.55, -9.4, -0.55], [0.55, -9.4, -0.55], [-0.95, 0.2, -0.95], [0.95, 0.2, -0.95], [-0.55, -9.4, 0.5], [0.55, -9.4, 0.5], [-0.95, 0.2, 0.9], [0.95, 0.2, 0.9]], { m: HULL, b: 0.14 }); f.side([[0.8, 0.9], [1.9, -0.6], [1.5, -5.6], [0.5, -8.6]], 1.5, { m: BONE, b: 0.12 }); f.box(0.4, 4.2, 0.2, { p: [0, -3.0, 1.72], r: [-0.08, 0, 0], m: ACC, b: 0.04 }); for (let k = 0; k < 4; k++) f.box(1.5, 0.2, 0.2, { p: [0, -3 - k * 0.8, -0.9], m: VENT, b: 0.03 }); RAM(f, [0, -0.8, -1.2], [0, -8.6, -0.7], 0.22); } },
    { n: 'foot' + i, p: 'shin' + i, at: [0, -9.4, 0], g(f) { J(f, 0.75, 1.5, [0, 0, 0]); f.lathe([[0.6, 0.2], [1.2, -0.2], [2.1, -0.75], [2.2, -1.0], [0, -1.0]], 10, { m: PLATE }); for (let k = 0; k < 4; k++) { const b = k * Math.PI / 2 + 0.785; f.hexa([[-0.5, -1.0, 1.4], [0.5, -1.0, 1.4], [-0.4, -0.35, 1.3], [0.4, -0.35, 1.3], [-0.28, -1.0, 3.0], [0.28, -1.0, 3.0], [-0.18, -0.8, 2.8], [0.18, -0.8, 2.8]], { r: [0, b, 0], m: BRASS, b: 0.05 }); } } }]; }),
];
function rack(f) { f.box(2.6, 1.9, 3.2, { m: PLATE, b: 0.16 }); f.box(2.8, 0.3, 3.4, { p: [0, 1.0, 0], m: BONE, b: 0.08 }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { f.cyl(0.32, 0.32, 0.4, 12, { p: [-0.8 + i * 0.8, -0.4 + j * 0.85, 1.5], axis: 'z', m: GUN }); f.cyl(0.22, 0.05, 0.4, 10, { p: [-0.8 + i * 0.8, -0.4 + j * 0.85, 1.62], axis: 'z', m: ACC }); } }
function breast(f) { f.hexa([[-1.9, -3.0, -0.4], [1.5, -2.2, -0.9], [-1.9, 2.6, -0.4], [2.0, 2.4, -1.2], [-1.75, -2.7, 0.7], [1.1, -2.0, 0.2], [-1.75, 2.1, 0.8], [1.5, 2.0, -0.1]], { m: BONE, b: 0.16 }); f.box(0.35, 3.4, 0.22, { p: [-0.9, 0, 0.78], m: ACC, b: 0.05 }); for (let i = 0; i < 4; i++) f.box(1.1, 0.14, 0.2, { p: [0.35, -1.2 + i * 0.5, 0.52], m: GUN, b: 0.02 }); for (const y of [-2, 1.7]) f.bolt(0.2, { p: [-1.45, y, 0.76], m: BRASS }); }
function pauldron(f) { f.hexa([[-1.8, -0.8, -2.6], [2.6, -1.9, -2.2], [-1.6, 1.3, -1.9], [1.7, 0.6, -1.7], [-1.8, -0.8, 2.6], [2.6, -1.9, 2.2], [-1.6, 1.3, 1.9], [1.7, 0.6, 1.7]], { m: BONE, b: 0.2 }); f.hexa([[0.6, 0.9, -0.5], [1.4, 0.6, -0.5], [1.5, 2.9, -0.2], [1.8, 2.8, -0.2], [0.6, 0.9, 0.5], [1.4, 0.6, 0.5], [1.5, 2.9, 0.2], [1.8, 2.8, 0.2]], { m: ACC, b: 0.06 }); f.box(0.2, 0.3, 3.0, { p: [2.35, -1.25, 0], r: [0, 0, 0.4], m: VENT, b: 0.03 }); }
function backplate(f) { f.hexa([[-1.7, -2.4, -0.4], [1.7, -2.4, -0.4], [-1.5, 2.3, -0.4], [1.5, 2.3, -0.4], [-1.3, -2.0, 0.5], [1.3, -2.0, 0.5], [-1.1, 1.9, 0.6], [1.1, 1.9, 0.6]], { m: BONE, b: 0.16 }); for (let i = 0; i < 5; i++) f.box(1.9, 0.16, 0.24, { p: [0, -1.3 + i * 0.65, 0.58], m: GUN, b: 0.03 }); }

/* ---------------- shield pylon used in boss phase 1 ---------------- */
const PYLON = [{ n: 'base', p: null, at: [0, 0, 0], g(f) { f.lathe([[0, 1.0], [2.6, 1.0], [3.1, 0.5], [3.1, 0]], 8, { m: HULL }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; f.hexa([[-0.4, 0.8, 1.2], [0.4, 0.8, 1.2], [-0.3, 7.5, 0.9], [0.3, 7.5, 0.9], [-0.5, 0.8, 2.5], [0.5, 0.8, 2.5], [-0.25, 7.6, 1.4], [0.25, 7.6, 1.4]], { r: [0, a, 0], m: i % 2 ? BONE : PLATE, b: 0.06 }); } f.cyl(0.55, 0.75, 7, 14, { p: [0, 4.4, 0], m: VENT }); for (let i = 0; i < 4; i++) f.ring(1.15, 0.75, 0.3, 16, { p: [0, 2 + i * 1.4, 0], m: STEEL }); } }, { n: 'orb', p: 'base', at: [0, 9.2, 0], g(f) { f.sphere(1.0, 18, { m: CORE }); f.ring(1.8, 1.45, 0.35, 24, { m: BRASS }); f.ring(1.8, 1.45, 0.3, 24, { r: [1.5708, 0, 0], m: STEEL }); } }];

const DEFS = { drone: DRONE, walker: WALKER, crusher: CRUSHER, raider: RAIDER, omega: OMEGA, pylon: PYLON }; const GEO = {};
const _q = new THREE.Quaternion(), _one = new THREE.Vector3(1, 1, 1), _y = new THREE.Vector3(0, 1, 0), _v = new THREE.Vector3(), _id = new THREE.Matrix4();

/** Articulated machine: rigid bones, one skinned mesh, own palette for hit flashes and glow. */
export class Machine {
  constructor(type) {
    const D = DEFS[type]; this.type = type; this.index = {}; this.bones = D.map((d, i) => { this.index[d.n] = i; const q0 = new THREE.Quaternion().setFromAxisAngle(_y, d.yaw || 0); return { name: d.n, i, parent: d.p === null ? -1 : this.index[d.p], pos: new THREE.Vector3(...d.at), p0: new THREE.Vector3(...d.at), q: new THREE.Quaternion(), q0, s: 1, m: new THREE.Matrix4(), l: new THREE.Matrix4() }; });
    this.palette = enemyPalette(); this.material = createMachineMaterial(this.palette, { key: 'enemy', detailScale: type === 'omega' ? 0.24 : 0.5 }); this.u = this.material.userData.uniforms; this.u.uDirt.value = 0.8;
    if (!GEO[type]) { const f = new Forge(); D.forEach((d, i) => { f.into(i, d.side < 0 ? -1 : 1); d.g(f); }); const g = f.build(); this._fk(_id); bakeAO(g, this.bones.map((b) => b.m), 0, { cell: type === 'omega' ? 0.42 : type === 'pylon' ? 0.3 : 0.15, radius: 6, min: 0.15 }); g.userData.tris = f.triangleCount; GEO[type] = g; }
    this.geometry = GEO[type]; this.three = this.bones.map(() => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; return b; }); this.skeleton = new THREE.Skeleton(this.three, this.three.map(() => _id)); this.mesh = new THREE.SkinnedMesh(this.geometry, this.material); this.mesh.bind(this.skeleton, new THREE.Matrix4()); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.matrixAutoUpdate = false; this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), { drone: 4, walker: 7, crusher: 10, raider: 5, omega: 34, pylon: 12 }[type]); this.mesh.boundingBox = new THREE.Box3(); this.mesh.name = 'enemy-' + type;
    this.root = new THREE.Matrix4(); this.flash = 0;
  }
  b(n) { return this.bones[this.index[n]]; }
  _fk(root) { for (const b of this.bones) { _q.copy(b.q0).multiply(b.q); b.l.compose(b.pos, _q, b.s === 1 ? _one : _v.setScalar(Math.max(b.s, 1e-4))); if (b.parent >= 0) b.m.multiplyMatrices(this.bones[b.parent].m, b.l); else b.m.multiplyMatrices(root, b.l); } }
  update(dt) { this._fk(this.root); for (let i = 0; i < this.bones.length; i++) this.three[i].matrixWorld.copy(this.bones[i].m); const c = this.mesh.boundingSphere.center.setFromMatrixPosition(this.root); if (this.type === 'omega') c.y += 14; else if (this.type !== 'drone') c.y += 3; this.flash *= Math.exp(-14 * dt); this.u.uFlash.value.set(1, 0.72, 0.6, this.flash); }
  point(n, x, y, z, out) { return out.set(x, y, z).applyMatrix4(this.b(n).m); }

  /** Two-bone IK in the parent frame of the thigh. target: ankle position, pole: bend direction. */
  leg(thigh, shin, foot, target, A, B, pole, footQ) {
    const T = this.b(thigh), S = this.b(shin); _d.subVectors(target, T.pos); let L = _d.length(); const max = (A + B) * 0.998; if (L > max) L = max; if (L < Math.abs(A - B) + 0.05) L = Math.abs(A - B) + 0.05; _d.normalize(); _b.copy(pole).addScaledVector(_d, -pole.dot(_d)).normalize(); const ca = (A * A + L * L - B * B) / (2 * A * L), sa = Math.sqrt(Math.max(0, 1 - ca * ca)); _k.copy(_d).multiplyScalar(A * ca).addScaledVector(_b, A * sa); // knee relative to hip
    basis(_k, _b, _q1); T.q.copy(T.q0).invert().multiply(_q1); _e.copy(_d).multiplyScalar(L).sub(_k); basis(_e, _b, _q2); S.q.copy(_q1).invert().multiply(_q2); if (foot) this.b(foot).q.copy(_q2).invert().multiply(footQ);
  }
}
const _d = new THREE.Vector3(), _b = new THREE.Vector3(), _k = new THREE.Vector3(), _e = new THREE.Vector3(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _bx = new THREE.Vector3(), _by = new THREE.Vector3(), _bz = new THREE.Vector3(), _bm = new THREE.Matrix4();
/** Rotation whose -Y axis points along dir and whose +Z leans towards bend. */
function basis(dir, bend, q) { _by.copy(dir).normalize().negate(); _bx.crossVectors(_by, bend).normalize(); if (_bx.lengthSq() < 0.5) _bx.set(1, 0, 0); _bz.crossVectors(_bx, _by); q.setFromRotationMatrix(_bm.makeBasis(_bx, _by, _bz)); }
