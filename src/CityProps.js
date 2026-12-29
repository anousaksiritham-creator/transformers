import * as THREE from 'three';
import { Forge } from './core/Forge.js';
import { Palette, createMachineMaterial, bakeAO } from './core/Surface.js';
import { rng } from './core/math.js';

/* Material slots of the shared prop palette */
const TINT = 0, CONC = 1, DARK = 2, STEEL = 3, RUBBER = 4, GLASS = 5, LAMP = 6, RED = 7, AMBER = 8, GREEN = 9, CYAN = 10, LEAF = 11, LEAF2 = 12, TRUNK = 13, HAZ = 14, WHITE = 15, ORANGE = 16, WOOD = 17;

export const PROP_SLOT = { LAMP, RED, AMBER, GREEN, CYAN, ORANGE };

export function propPalette() {
  return new Palette([
    { c: 0xffffff, metal: 0.35, rough: 0.42, wear: 0.7, detail: 0.35 },
    { c: 0x8d8b85, rough: 0.9, wear: 0.3, detail: 0.2 },
    { c: 0x24282d, metal: 0.6, rough: 0.5, wear: 0.6, detail: 0.4 },
    { c: 0x9aa1a8, metal: 0.9, rough: 0.38, wear: 0.5, detail: 0.3 },
    { c: 0x141416, rough: 0.92, wear: 0, detail: 0 },
    { c: 0x0c1216, metal: 0.8, rough: 0.08, wear: 0, detail: 0 },
    { c: 0xd8d2c4, e: 0xffd9a8, ei: 0, rough: 0.4, wear: 0, detail: 0 },
    { c: 0x3a0806, e: 0xff2410, ei: 2.5, rough: 0.4, wear: 0, detail: 0 },
    { c: 0x3a2204, e: 0xff9410, ei: 1.5, rough: 0.4, wear: 0, detail: 0 },
    { c: 0x04260e, e: 0x18ff70, ei: 1.5, rough: 0.4, wear: 0, detail: 0 },
    { c: 0x04202a, e: 0x14c8ff, ei: 3, rough: 0.4, wear: 0, detail: 0 },
    { c: 0x57802f, rough: 0.95, wear: 0, detail: 0 },
    { c: 0x7da03c, rough: 0.95, wear: 0, detail: 0 },
    { c: 0x3b2c20, rough: 1, wear: 0, detail: 0 },
    { c: 0xc47a10, metal: 0.2, rough: 0.55, wear: 0.9, detail: 0.3 },
    { c: 0xb9bcbd, metal: 0.1, rough: 0.55, wear: 0.6, detail: 0.3 },
    { c: 0x3a1404, e: 0xff5a10, ei: 2.5, rough: 0.4, wear: 0, detail: 0 },
    { c: 0x5a4028, rough: 0.85, wear: 0.2, detail: 0.2 },
  ]);
}

const G = {
  lamp(f) { // base, tapered mast, arm towards -X (over the road), LED head
    f.cyl(0.26, 0.34, 0.7, 10, { p: [0, 0.35, 0], m: DARK }); f.cyl(0.09, 0.17, 9.0, 8, { p: [0, 5, 0], m: DARK });
    f.tube([[0, 9.2, 0], [-0.4, 10.0, 0], [-1.6, 10.35, 0], [-3.0, 10.4, 0]], 0.075, { m: DARK, seg: 6 });
    f.box(1.5, 0.14, 0.42, { p: [-3.3, 10.4, 0], m: DARK, b: 0.04 }); f.box(1.25, 0.05, 0.3, { p: [-3.3, 10.31, 0], m: LAMP, b: 0.01 }); f.box(0.05, 1.6, 0.1, { p: [0.14, 3.2, 0], m: CYAN, b: 0.01 });
  },
  signal(f) {
    f.cyl(0.16, 0.2, 6.6, 8, { p: [0, 3.3, 0], m: DARK }); f.tube([[0, 6.4, 0], [-3, 6.8, 0], [-7.2, 6.9, 0]], 0.09, { m: DARK, seg: 6 });
    for (const x of [-4.2, -7.0]) { f.box(0.5, 1.45, 0.34, { p: [x, 6.4, 0], m: DARK, b: 0.05 }); [[RED, 0.45], [AMBER, 0], [GREEN, -0.45]].forEach(([m, y]) => { f.cyl(0.15, 0.15, 0.06, 12, { p: [x, 6.4 + y, 0.19], axis: 'z', m }); f.cyl(0.15, 0.15, 0.06, 12, { p: [x, 6.4 + y, -0.19], axis: 'z', m }); }); }
  },
  barrier(f) { f.plate([[-0.42, 0], [0.42, 0], [0.36, 0.25], [0.16, 0.45], [0.11, 1.05], [-0.11, 1.05], [-0.16, 0.45], [-0.36, 0.25]], 3.8, { b: 0.03, m: CONC }); f.box(0.24, 0.16, 3.0, { p: [0, 0.92, 0], m: HAZ, b: 0.01 }); },
  hydrant(f) { f.cyl(0.16, 0.2, 0.75, 10, { p: [0, 0.38, 0], m: RED }); f.sphere(0.17, 8, { p: [0, 0.78, 0], m: RED }); f.cyl(0.09, 0.09, 0.6, 8, { p: [0, 0.52, 0], axis: 'x', m: STEEL }); },
  bench(f) { for (const x of [-0.8, 0.8]) f.box(0.1, 0.45, 0.5, { p: [x, 0.22, 0], m: DARK, b: 0.02 }); for (let i = 0; i < 3; i++) f.box(2, 0.05, 0.13, { p: [0, 0.48, -0.17 + i * 0.17], m: WOOD, b: 0.012 }); f.box(2, 0.3, 0.05, { p: [0, 0.8, -0.27], r: [-0.15, 0, 0], m: WOOD, b: 0.012 }); },
  bin(f) { f.cyl(0.3, 0.26, 0.95, 12, { p: [0, 0.48, 0], m: DARK }); f.cyl(0.33, 0.33, 0.1, 12, { p: [0, 0.98, 0], m: STEEL }); f.box(0.02, 0.5, 0.2, { p: [0.3, 0.5, 0], m: CYAN, b: 0.005 }); },
  cone(f) { f.box(0.6, 0.06, 0.6, { p: [0, 0.03, 0], m: RUBBER, b: 0.01 }); f.cyl(0.05, 0.22, 0.8, 10, { p: [0, 0.45, 0], m: HAZ }); f.cyl(0.12, 0.15, 0.14, 10, { p: [0, 0.52, 0], m: WHITE }); },
  crate(f) { f.box(1.6, 1.5, 1.6, { p: [0, 0.76, 0], m: TINT, b: 0.06 }); for (const s of [-1, 1]) { f.box(1.66, 0.16, 0.16, { p: [0, 0.14 + 0.61 * (s + 1), 0.78], m: DARK, b: 0.02 }); f.box(1.66, 0.16, 0.16, { p: [0, 0.14 + 0.61 * (s + 1), -0.78], m: DARK, b: 0.02 }); } f.box(0.5, 0.06, 0.02, { p: [0, 0.8, 0.81], m: CYAN, b: 0.004 }); },
  barrel(f) { f.cyl(0.42, 0.42, 1.25, 14, { p: [0, 0.64, 0], m: HAZ }); for (const y of [0.24, 0.66, 1.06]) f.cyl(0.45, 0.45, 0.06, 14, { p: [0, y, 0], m: DARK }); f.cyl(0.43, 0.43, 0.14, 14, { p: [0, 0.86, 0], m: ORANGE }); },
  sedan(f) { // generic electric hatchback
    f.side([[2.2, 0.35], [2.28, 0.62], [1.95, 0.84], [0.95, 0.98], [-2.1, 1.02], [-2.25, 0.8], [-2.2, 0.35]], 1.82, { m: TINT, b: 0.09 });
    f.hexa([[-0.78, 0.96, -1.85], [0.78, 0.96, -1.85], [-0.62, 1.52, -1.2], [0.62, 1.52, -1.2], [-0.8, 0.94, 1.15], [0.8, 0.94, 1.15], [-0.62, 1.5, 0.15], [0.62, 1.5, 0.15]], { m: GLASS, b: 0.05 });
    f.box(1.16, 0.05, 1.3, { p: [0, 1.53, -0.52], m: TINT, b: 0.02 });
    for (const s of [-1, 1]) for (const z of [1.38, -1.38]) { f.cyl(0.36, 0.36, 0.24, 14, { p: [s * 0.84, 0.36, z], axis: 'x', m: RUBBER }); f.cyl(0.2, 0.2, 0.26, 8, { p: [s * 0.85, 0.36, z], axis: 'x', m: STEEL }); }
    f.box(1.5, 0.07, 0.06, { p: [0, 0.72, 2.17], m: LAMP, b: 0.01 }); f.box(1.55, 0.07, 0.06, { p: [0, 0.86, -2.2], m: RED, b: 0.01 });
  },
  van(f) {
    f.side([[2.55, 0.4], [2.62, 0.95], [2.1, 1.25], [1.55, 2.05], [-2.5, 2.12], [-2.6, 1.9], [-2.55, 0.4]], 1.96, { m: TINT, b: 0.09 });
    f.hexa([[-0.88, 1.24, 1.5], [0.88, 1.24, 1.5], [-0.84, 1.98, 1.46], [0.84, 1.98, 1.46], [-0.88, 1.24, 2.17], [0.88, 1.24, 2.17], [-0.82, 1.96, 1.64], [0.82, 1.96, 1.64]], { m: GLASS, b: 0.02 });
    for (const s of [-1, 1]) { f.box(0.04, 0.5, 0.8, { p: [s * 0.97, 1.55, 0.95], m: GLASS, b: 0.01 }); f.box(0.03, 0.1, 3.2, { p: [s * 0.985, 0.95, -0.7], m: DARK, b: 0.005 }); for (const z of [1.6, -1.55]) { f.cyl(0.4, 0.4, 0.26, 14, { p: [s * 0.88, 0.4, z], axis: 'x', m: RUBBER }); f.cyl(0.22, 0.22, 0.28, 8, { p: [s * 0.89, 0.4, z], axis: 'x', m: STEEL }); } }
    f.box(1.6, 0.08, 0.06, { p: [0, 0.84, 2.6], m: LAMP, b: 0.01 }); f.box(1.7, 0.08, 0.06, { p: [0, 1.05, -2.58], m: RED, b: 0.01 });
  },
  container(f) { // 12.2 m freight box with real corrugation
    f.box(2.3, 2.45, 12.0, { p: [0, 1.33, 0], m: TINT, b: 0.02 });
    for (const s of [-1, 1]) { for (let i = 0; i < 15; i++) f.box(0.07, 2.2, 0.36, { p: [s * 1.17, 1.33, -5.6 + i * 0.8], m: TINT, b: 0 }); for (const z of [-6.02, 6.02]) f.box(0.16, 2.6, 0.16, { p: [s * 1.16, 1.3, z], m: TINT, b: 0 }); f.box(0.14, 0.16, 12.1, { p: [s * 1.17, 2.55, 0], m: TINT, b: 0 }); f.box(0.14, 0.18, 12.1, { p: [s * 1.17, 0.12, 0], m: DARK, b: 0 }); for (const x of [0.35, 0.85]) f.box(0.05, 2.2, 0.05, { p: [s * x, 1.3, 6.05], m: STEEL, b: 0 }); }
  },
  tree(f) {
    f.cyl(0.13, 0.24, 2.9, 7, { p: [0, 1.45, 0], m: TRUNK }); const r = rng(5);
    f.tube([[0, 2.4, 0], [0.5, 3.3, 0.3], [0.9, 4.1, 0.5]], 0.08, { m: TRUNK, seg: 5 }); f.tube([[0, 2.2, 0], [-0.6, 3.2, -0.2], [-0.9, 3.9, -0.3]], 0.08, { m: TRUNK, seg: 5 });
    for (const [x, y, z, s] of [[0, 5.1, 0, 1.75], [1.2, 4.3, 0.6, 1.25], [-1.15, 4.2, -0.35, 1.3], [0.2, 4.1, -1.25, 1.15], [-0.35, 4.4, 1.2, 1.2], [0.5, 6.1, -0.3, 1.1]]) leaves(f, x, y, z, s, r, r() < 0.5 ? LEAF : LEAF2);
  },
  pine(f) { f.cyl(0.12, 0.25, 2, 7, { p: [0, 1, 0], m: TRUNK }); for (let i = 0; i < 5; i++) { const R = 1.75 - i * 0.31; f.lathe([[0.05, 1.35], [R, 0.06], [R * 0.86, 0], [0.05, 0.3]], 9, { p: [0, 1.2 + i * 1.12, 0], r: [0.05 * (i % 2), i * 0.7, 0.04], m: i % 2 ? LEAF : LEAF2 }); } },
  hedge(f) { const r = rng(9); f.box(1.1, 0.5, 4.6, { p: [0, 0.25, 0], m: CONC, b: 0.04 }); for (let i = 0; i < 5; i++) leaves(f, 0, 0.75, -1.8 + i * 0.9, 0.62, r, i % 2 ? LEAF : LEAF2); },
  acunit(f) { f.box(3.2, 1.7, 2.4, { p: [0, 1.0, 0], m: WHITE, b: 0.05 }); for (const x of [-0.8, 0.8]) { f.ring(0.62, 0.5, 0.2, 8, { p: [x, 1.92, 0], m: DARK }); for (let i = 0; i < 2; i++) f.box(1.0, 0.03, 0.12, { p: [x, 1.94, 0], r: [0, i * 1.57 + 0.4, 0], m: STEEL, b: 0 }); } for (let i = 0; i < 4; i++) f.box(2.9, 0.08, 0.05, { p: [0, 0.55 + i * 0.28, 1.22], m: DARK, b: 0 }); },
  mast(f) { f.cyl(0.12, 0.3, 14, 8, { p: [0, 7, 0], m: STEEL }); f.cyl(0.05, 0.1, 6, 6, { p: [0, 17, 0], m: STEEL }); for (let i = 0; i < 3; i++) { f.cyl(0.75, 0.75, 0.12, 14, { p: [0.5 - i * 0.3, 6 + i * 2.6, 0.5], r: [1.2, i * 1.9, 0], m: WHITE }); } f.sphere(0.24, 8, { p: [0, 20.1, 0], m: RED }); },
  tank(f) { f.lathe([[0, 12.4], [2.4, 12.2], [4.6, 11.2], [5, 10.4], [5, 0]], 20, { m: TINT }); for (const y of [2.6, 5.4, 8.2, 10.6]) f.ring(5.1, 4.9, 0.18, 20, { p: [0, y, 0], m: DARK }); f.tube([[5.0, 1, 0], [6.3, 1, 0], [6.3, 5, 0], [6.3, 11.4, 0], [4.2, 12, 0]], 0.24, { m: STEEL, seg: 8 }); for (let i = 0; i < 9; i++) f.box(0.05, 0.05, 0.7, { p: [-5.18, 0.8 + i * 1.15, 0], m: STEEL, b: 0 }); for (const z of [-0.36, 0.36]) f.box(0.06, 10.6, 0.06, { p: [-5.2, 5.4, z], m: STEEL, b: 0 }); f.ring(5.3, 5.2, 0.05, 20, { p: [0, 11.4, 0], m: HAZ }); },
  chimney(f) { f.lathe([[1.2, 46], [1.45, 46], [1.55, 44], [2.8, 0], [2.8, 0]], 20, { m: CONC }); for (const y of [30, 35, 40]) f.ring(2.2, 1.7, 1.6, 20, { p: [0, y, 0], m: y === 35 ? WHITE : RED }); f.ring(1.75, 1.45, 0.5, 20, { p: [0, 45.8, 0], m: DARK }); for (let i = 0; i < 4; i++) f.sphere(0.2, 6, { p: [Math.cos(i * 1.57) * 1.75, 45.4, Math.sin(i * 1.57) * 1.75], m: RED }); },
  piperack(f) { for (const z of [-8, 0, 8]) { for (const x of [-1.8, 1.8]) f.box(0.35, 8.6, 0.35, { p: [x, 4.3, z], m: HAZ, b: 0.03 }); for (const y of [8.6, 10.2]) f.box(4.6, 0.3, 0.3, { p: [0, y, z], m: HAZ, b: 0.03 }); for (const x of [-1.8, 1.8]) f.box(0.3, 1.8, 0.3, { p: [x, 9.4, z], m: HAZ, b: 0.03 }); } [[-1.3, 9.05, 0.32, STEEL], [-0.4, 9.0, 0.26, TINT], [0.45, 9.05, 0.32, STEEL], [1.35, 8.98, 0.22, TINT], [-0.9, 10.6, 0.26, TINT], [0.6, 10.68, 0.34, STEEL]].forEach(([x, y, r, m]) => f.cyl(r, r, 20, 10, { p: [x, y, 0], axis: 'z', m })); },
  crane(f) { // ship-to-shore gantry, boom along +X
    for (const z of [-9, 9]) for (const x of [-9, 9]) { f.box(1.5, 34, 1.5, { p: [x, 17, z], m: TINT, b: 0.12 }); f.box(3.6, 1.4, 2.2, { p: [x, 0.7, z], m: DARK, b: 0.1 }); for (const k of [-1, 1]) f.cyl(0.5, 0.5, 0.6, 12, { p: [x + k, 0.5, z], axis: 'z', m: STEEL }); }
    for (const z of [-9, 9]) { f.box(20, 1.6, 1.3, { p: [0, 12, z], m: TINT, b: 0.1 }); f.box(27, 0.8, 0.8, { p: [0, 22, z], r: [0, 0, 0.75], m: TINT, b: 0.06 }); } for (const x of [-9, 9]) f.box(1.2, 1.6, 18, { p: [x, 33, 0], m: TINT, b: 0.1 });
    for (const z of [-3, 3]) f.box(74, 2.2, 1.1, { p: [14, 35.2, z], m: TINT, b: 0.1 }); for (let i = 0; i < 13; i++) f.box(0.5, 0.5, 6, { p: [-21 + i * 5.8, 35.4, 0], m: TINT, b: 0.04 });
    f.box(1.4, 18, 1.4, { p: [9, 44, -3], r: [0.17, 0, 0], m: TINT, b: 0.1 }); f.box(1.4, 18, 1.4, { p: [9, 44, 3], r: [-0.17, 0, 0], m: TINT, b: 0.1 });
    for (const z of [-3, 3]) { f.tube([[9, 52.6, z * 0.5], [28, 44, z * 0.8], [49, 36.4, z]], 0.16, { m: DARK, seg: 6 }); f.tube([[9, 52.6, z * 0.5], [-4, 45, z * 0.8], [-20, 36.4, z]], 0.16, { m: DARK, seg: 6 }); }
    f.box(8, 5, 7, { p: [-16, 38.6, 0], m: WHITE, b: 0.15 }); f.box(3.4, 3, 3.4, { p: [26, 32.4, 0], m: GLASS, b: 0.12 }); f.box(4.4, 1, 4.4, { p: [26, 34.2, 0], m: DARK, b: 0.1 }); for (const z of [-1, 1]) f.cyl(0.05, 0.05, 15, 5, { p: [33, 26.6, z], m: DARK }); f.box(3, 0.6, 6.4, { p: [33, 19, 0], m: HAZ, b: 0.06 });
    for (const x of [-22, 50]) f.sphere(0.4, 8, { p: [x, 37, 0], m: RED });
  },
  coil(f) { // energy transformer
    f.lathe([[0, 1.4], [2.6, 1.4], [3.1, 1.0], [3.1, 0]], 8, { m: DARK }); f.cyl(1.0, 1.35, 7.4, 10, { p: [0, 4.9, 0], m: STEEL }); for (let i = 0; i < 5; i++) f.ring(1.75 - i * 0.05, 1.1, 0.5, 12, { p: [0, 2.1 + i * 1.25, 0], m: i % 2 ? DARK : TINT }); for (let i = 0; i < 4; i++) f.ring(1.45, 1.1, 0.22, 12, { p: [0, 2.72 + i * 1.25, 0], m: CYAN }); f.sphere(1.25, 10, { p: [0, 9.4, 0], m: STEEL }); f.ring(1.9, 1.6, 0.24, 14, { p: [0, 9.4, 0], m: CYAN });
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785; f.box(0.4, 3.6, 0.9, { p: [Math.cos(a) * 2.5, 2.4, Math.sin(a) * 2.5], r: [0, -a, 0.28], m: DARK, b: 0.05 }); }
  },
  pylon(f) { for (const s of [-1, 1]) { f.box(0.7, 27, 0.9, { p: [s * 2.1, 13, 0], r: [0, 0, s * 0.12], m: STEEL, b: 0.08 }); f.box(7.2 + s, 0.6, 0.7, { p: [0, 21 + s * 2.4, 0], m: STEEL, b: 0.06 }); } for (let i = 0; i < 4; i++) f.box(4.5 - i * 0.8, 0.3, 0.3, { p: [0, 4 + i * 4.6, 0], r: [0, 0, i % 2 ? 0.5 : -0.5], m: STEEL, b: 0.03 }); for (const x of [-3.3, 3.3]) f.cyl(0.24, 0.24, 1.6, 8, { p: [x, 22.4, 0], m: CYAN }); f.sphere(0.26, 8, { p: [0, 26.6, 0], m: RED }); },
  kiosk(f) { f.box(3.4, 2.7, 2.6, { p: [0, 1.35, 0], m: TINT, b: 0.08 }); f.box(3.0, 1.1, 0.1, { p: [0, 1.7, 1.3], m: LAMP, b: 0.02 }); f.box(4.2, 0.18, 3.6, { p: [0, 2.85, 0.35], r: [0.08, 0, 0], m: DARK, b: 0.04 }); f.box(3.2, 0.3, 0.12, { p: [0, 2.5, 1.36], m: ORANGE, b: 0.02 }); },
  monument(f) { // plaza landmark: three interlocking blades around a light core
    f.lathe([[0, 1.2], [6.2, 1.2], [6.8, 0.8], [6.8, 0]], 24, { m: CONC }); f.ring(7.6, 7.1, 0.12, 40, { p: [0, 0.1, 0], m: CYAN });
    for (let i = 0; i < 3; i++) { const a = i * 2.094; const c = Math.cos(a), s = Math.sin(a); f.tube([[c * 4.6, 1, s * 4.6], [c * 4.9 - s * 1.5, 7, s * 4.9 + c * 1.5], [c * 3.2 - s * 3.4, 14, s * 3.2 + c * 3.4], [c * 0.6 - s * 3.4, 20, s * 0.6 + c * 3.4], [-c * 1.4 - s * 1.2, 25, -s * 1.4 + c * 1.2]], 0.62, { m: STEEL, seg: 10, n: 26 }); } f.cyl(0.35, 0.35, 15, 12, { p: [0, 9, 0], m: CYAN }); f.sphere(1.5, 18, { p: [0, 17.6, 0], m: CYAN });
  },
  reactor(f) { // HELIOS core: defended in mission 3
    f.lathe([[0, 2.2], [8.4, 2.2], [9.4, 1.4], [9.4, 0]], 8, { m: DARK }); f.lathe([[2.6, 15], [3.4, 14.2], [3.0, 11], [3.0, 6], [4.6, 2.6], [5.4, 2]], 20, { m: TINT }); f.cyl(2.2, 2.2, 13, 20, { p: [0, 8.8, 0], m: CYAN });
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a); f.box(1.0, 12.5, 2.0, { p: [c * 4.6, 7.4, s * 4.6], r: [0, -a, 0.1], m: DARK, b: 0.12 }); f.box(0.12, 9, 0.5, { p: [c * 5.35, 7.4, s * 5.35], r: [0, -a, 0.1], m: ORANGE, b: 0.02 }); f.tube([[c * 5.2, 12, s * 5.2], [c * 7.4, 9, s * 7.4], [c * 8.2, 3, s * 8.2]], 0.3, { m: STEEL, seg: 7 }); }
    for (const y of [5, 8.6, 12.2]) f.ring(4.2, 3.2, 0.7, 24, { p: [0, y, 0], m: STEEL }); f.lathe([[0, 19], [1.4, 18.4], [2.4, 16.8], [2.8, 15]], 16, { m: STEEL }); f.cyl(0.12, 0.3, 7, 8, { p: [0, 22, 0], m: STEEL });
  },
  generator(f) { // mission 4 target
    f.lathe([[0, 1.0], [3.6, 1.0], [4.1, 0.6], [4.1, 0]], 8, { m: DARK }); f.cyl(1.7, 1.9, 5.4, 18, { p: [0, 3.6, 0], m: ORANGE }); for (let i = 0; i < 5; i++) f.ring(2.5, 1.95, 0.5, 18, { p: [0, 1.6 + i * 1.05, 0], m: i % 2 ? STEEL : DARK });
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785, c = Math.cos(a), s = Math.sin(a); f.box(0.9, 6.6, 1.2, { p: [c * 2.7, 3.7, s * 2.7], r: [0, -a, 0], m: DARK, b: 0.1 }); f.box(0.1, 4, 0.4, { p: [c * 3.2, 4, s * 3.2], r: [0, -a, 0], m: RED, b: 0.02 }); } f.lathe([[0, 9], [0.7, 8.7], [2.2, 7.2], [2.9, 6.4]], 12, { m: DARK }); f.cyl(0.4, 0.5, 1.2, 10, { p: [0, 9.3, 0], m: RED });
  },
  billboard(f) { for (const x of [-4.4, 4.4]) f.box(0.5, 9, 0.5, { p: [x, 4.5, -0.5], m: DARK, b: 0.04 }); f.box(12.6, 6.6, 0.7, { p: [0, 11.6, -0.55], m: DARK, b: 0.08 }); f.box(12.8, 0.24, 1.4, { p: [0, 8.2, 0], m: STEEL, b: 0.03 }); for (const x of [-4, 0, 4]) f.box(0.7, 0.2, 0.4, { p: [x, 8.5, 0.7], m: LAMP, b: 0.02 }); },
};

function leaves(f, x, y, z, s, r, m) { // faceted foliage clump
  const n = 7, k = 4;
  const prof = []; for (let i = 0; i <= k; i++) { const a = (i / k) * Math.PI; prof.push([Math.max(0.001, Math.sin(a) * s * (0.86 + r() * 0.24)), Math.cos(a) * s * 0.84]); }
  f.lathe(prof, n, { p: [x, y, z], r: [r() * 0.7, r() * 6, r() * 0.7], m });
}

/** name -> { radius, height, solid collider half sizes, hp, dist, mass } */
export const PROP_TYPES = {
  lamp: { r: 0.45, h: 10, hp: 14, dist: 260, mass: 0.35 }, signal: { r: 0.45, h: 6.8, hp: 14, dist: 230, mass: 0.35 }, barrier: { r: 1.5, h: 1, hp: 30, dist: 230, mass: 0.6 }, hydrant: { r: 0.4, h: 0.9, hp: 6, dist: 110, mass: 0.2 },
  bench: { r: 1, h: 1, hp: 6, dist: 130, mass: 0.2 }, bin: { r: 0.45, h: 1, hp: 4, dist: 110, mass: 0.1 }, cone: { r: 0.4, h: 0.8, hp: 1, dist: 120, mass: 0.02 }, crate: { r: 1.1, h: 1.6, hp: 12, dist: 220, mass: 0.3 }, barrel: { r: 0.6, h: 1.3, hp: 8, dist: 220, mass: 0.25, explosive: true },
  sedan: { r: 1.75, h: 1.5, hp: 34, dist: 270, mass: 0.75, car: true }, van: { r: 2.0, h: 2.1, hp: 44, dist: 270, mass: 0.9, car: true }, container: { solid: [1.25, 6.15], h: 2.65, dist: 620 }, tree: { r: 0.55, h: 6, hp: 16, dist: 300, mass: 0.4, wood: true }, pine: { r: 0.55, h: 6, hp: 16, dist: 300, mass: 0.4, wood: true },
  hedge: { r: 1.2, h: 1, hp: 8, dist: 170, mass: 0.2, wood: true }, acunit: { dist: 330 }, mast: { dist: 900 }, tank: { solid: [5, 5], h: 12, dist: 900 }, chimney: { solid: [2.8, 2.8], h: 46, dist: 1500 }, piperack: { dist: 480 }, crane: { dist: 1500 }, coil: { solid: [2.6, 2.6], h: 9.6, dist: 700 },
  pylon: { dist: 900 }, kiosk: { r: 2.1, h: 2.8, hp: 40, dist: 240, mass: 0.8 }, monument: { solid: [5.4, 5.4], h: 24, dist: 900 }, reactor: { solid: [7, 7], h: 16, dist: 900 }, generator: { dist: 600 }, billboard: { dist: 700 },
};

export function buildPropGeometry() {
  const out = {};
  for (const n of Object.keys(PROP_TYPES)) {
    const f = new Forge(); f.into(0); G[n](f);
    const g = f.build({ skinned: false });
    if (f.vertexCount < 9000) bakeAO(g, null, 0, { cell: n === 'crane' || n === 'chimney' || n === 'monument' ? 0.8 : n === 'tank' || n === 'piperack' || n === 'pylon' || n === 'reactor' || n === 'container' ? 0.4 : 0.2, radius: 5, min: 0.25 });
    g.userData.tris = f.triangleCount; out[n] = g;
  }
  return out;
}

export function propMaterial(palette) {
  const m = createMachineMaterial(palette, { key: 'prop', detailScale: 0.35 });
  const base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    base(sh, r);
    sh.vertexShader = sh.vertexShader.replace('attribute float aMid;', 'attribute float aMid; attribute vec3 iTint; varying vec3 vTint;').replace('vMid = aMid;', 'vMid = aMid; vTint = iTint;');
    sh.fragmentShader = sh.fragmentShader.replace('flat varying float vMid;', 'flat varying float vMid; varying vec3 vTint; uniform float uNight;')
      .replace('pe = uPalE[ mi ]', 'pe = uPalE[ mi ]').replace('float edge = smoothstep', 'if ( mi == 0 ) pc.rgb *= vTint;\n        float edge = smoothstep')
      .replace('totalEmissiveRadiance += pe.rgb;', 'totalEmissiveRadiance += pe.rgb + diffuseColor.rgb * vec3( 1.0, 0.8, 0.58 ) * uNight * 0.34 * exp( - max( vWPos.y, 0.0 ) * 0.12 );');
  };
  m.userData.uniforms.uDirt.value = 0.6;
  void THREE;
  return m;
}
