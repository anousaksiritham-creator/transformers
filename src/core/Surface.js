import * as THREE from 'three';
import { rng } from './math.js';

/** Uniforms shared by reference between every material in the game. */
export const shared = {
  uTime: { value: 0 },
  uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.3).normalize() },
  uSunFog: { value: new THREE.Color(1, 0.8, 0.6) },
  uNight: { value: 0 },
  uFarShadow: { value: null },
  uFarShadowMat: { value: new THREE.Matrix4() },
  uFarOn: { value: 0 },
  uNearShadow: { value: new THREE.Vector4(0, 0, 0, 60) }, // centre xyz + radius
  uNoise: { value: null },
  uDetail: { value: null },
  uCloud: { value: 0 },
};

let patched = false;
/** Global shader chunk changes: rigid single-bone skinning, atmospheric fog, far shadow map. */
export function patchChunks() {
  if (patched) return;
  patched = true;
  const C = THREE.ShaderChunk;
  C.skinbase_vertex = `#ifdef USE_SKINNING
    mat4 boneMatX = getBoneMatrix( skinIndex.x );
  #endif`;
  C.skinning_vertex = `#ifdef USE_SKINNING
    transformed = ( bindMatrixInverse * ( boneMatX * ( bindMatrix * vec4( transformed, 1.0 ) ) ) ).xyz;
  #endif`;
  C.skinnormal_vertex = `#ifdef USE_SKINNING
    objectNormal = ( bindMatrixInverse * ( boneMatX * ( bindMatrix * vec4( objectNormal, 0.0 ) ) ) ).xyz;
    #ifdef USE_TANGENT
      objectTangent = ( bindMatrixInverse * ( boneMatX * ( bindMatrix * vec4( objectTangent, 0.0 ) ) ) ).xyz;
    #endif
  #endif`;

  C.fog_pars_vertex = `varying vec3 vWPos;
  #ifdef USE_FOG
    varying float vFogDepth;
  #endif`;
  C.fog_vertex = `vWPos = cameraPosition + transpose( mat3( viewMatrix ) ) * mvPosition.xyz;
  #ifdef USE_FOG
    vFogDepth = length( mvPosition.xyz );
  #endif`;
  C.fog_pars_fragment = `varying vec3 vWPos;
  #ifdef USE_FOG
    uniform vec3 fogColor;
    varying float vFogDepth;
    uniform float fogDensity;
    uniform vec3 uSunDir;
    uniform vec3 uSunFog;
  #endif`;
  C.fog_fragment = `#ifdef USE_FOG
    {
      vec3 fd = ( vWPos - cameraPosition ) / max( vFogDepth, 0.001 );
      // Analytic height fog: denser close to the streets, thin above the roofs.
      float hk = 0.012;
      float dy = fd.y * vFogDepth;
      float hf = exp( - max( cameraPosition.y, 0.0 ) * hk ) * ( abs( dy ) > 0.01 ? ( 1.0 - exp( - dy * hk ) ) / ( dy * hk ) : 1.0 );
      float od = fogDensity * vFogDepth * clamp( hf, 0.0, 3.0 );
      float ff = 1.0 - exp( - od * sqrt( od ) );
      float sg = pow( max( dot( fd, uSunDir ), 0.0 ), 6.0 );
      gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor + uSunFog * sg, clamp( ff, 0.0, 0.985 ) );
    }
  #endif`;

  const mark = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
  const src = C.lights_fragment_begin;
  const at = src.indexOf('directionalLightShadow = directionalLightShadows[ i ];');
  const cut = src.indexOf(mark, at);
  C.lights_fragment_begin = src.slice(0, cut) + `
    #if defined( USE_FAR_SHADOW ) && ( UNROLLED_LOOP_INDEX == 0 )
      directLight.color *= farSunShadow( vWPos );
    #endif
    ` + src.slice(cut);
  C.lights_pars_begin = C.lights_pars_begin + `
  #ifdef USE_FAR_SHADOW
    uniform sampler2D uFarShadow;
    uniform sampler2D uNoise;
    uniform mat4 uFarShadowMat;
    uniform float uFarOn;
    uniform float uCloud;
    uniform float uTime;
    uniform vec4 uNearShadow;
    float farSunShadow( vec3 w ) {
      float s = 1.0;
      if ( uFarOn > 0.5 ) {
        vec3 c = ( uFarShadowMat * vec4( w, 1.0 ) ).xyz;
        if ( all( greaterThan( c.xy, vec2( 0.0 ) ) ) && all( lessThan( c.xy, vec2( 1.0 ) ) ) ) {
          vec2 ts = vec2( textureSize( uFarShadow, 0 ) );
          vec2 uvp = c.xy * ts - 0.5;
          ivec2 ip = ivec2( floor( uvp ) );
          vec2 fr = fract( uvp );
          float z = c.z - 0.0016;
          vec4 d = vec4( texelFetch( uFarShadow, ip, 0 ).r, texelFetch( uFarShadow, ip + ivec2( 1, 0 ), 0 ).r,
                         texelFetch( uFarShadow, ip + ivec2( 0, 1 ), 0 ).r, texelFetch( uFarShadow, ip + ivec2( 1, 1 ), 0 ).r );
          vec4 l = step( vec4( z ), d );
          float f = mix( mix( l.x, l.y, fr.x ), mix( l.z, l.w, fr.x ), fr.y );
          float nd = length( w.xz - uNearShadow.xz ) / uNearShadow.w;
          s = mix( 1.0, f, smoothstep( 0.72, 0.95, nd ) );
        }
      }
      float cl = texture2D( uNoise, w.xz * 0.00042 + vec2( uTime * 0.0011, uTime * 0.0006 ) ).r;
      return s * mix( 1.0, smoothstep( 0.30, 0.62, 1.0 - cl ), uCloud );
    }
  #endif`;
}

/** Hook shared uniforms and optional extra edits into a built-in material. */
export function hook(material, key, edit) {
  material.defines = { ...(material.defines || {}), USE_FAR_SHADOW: '' };
  material.onBeforeCompile = (shader) => {
    for (const k in shared) shader.uniforms[k] = shared[k];
    if (edit) edit(shader);
  };
  material.customProgramCacheKey = () => key;
  return material;
}

/* ------------------------------------------------------------------ */
/* Procedural detail textures                                          */
/* ------------------------------------------------------------------ */

function tileNoise(size, freq, seed, octaves) {
  const out = new Float32Array(size * size);
  let amp = 1, sum = 0;
  for (let o = 0; o < octaves; o++) {
    const f = freq << o, r = rng(seed + o * 97);
    const g = new Float32Array(f * f); for (let i = 0; i < g.length; i++) g[i] = r();
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const u = (x / size) * f, v = (y / size) * f;
      const xi = Math.floor(u), yi = Math.floor(v);
      let fx = u - xi, fy = v - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      const a = g[(yi % f) * f + (xi % f)], b = g[(yi % f) * f + ((xi + 1) % f)];
      const c = g[((yi + 1) % f) * f + (xi % f)], d = g[((yi + 1) % f) * f + ((xi + 1) % f)];
      out[y * size + x] += amp * (a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy);
    }
    sum += amp; amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum;
  return out;
}

function dataTexture(data, size, { aniso = 8, srgb = false } = {}) {
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = aniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

/** RG = panel normal, B = seam mask, A = cavity/AO. Panel lines, fasteners, vents, access hatches. */
function makeDetailTexture(size = 512) {
  const H = new Float32Array(size * size).fill(1);
  const S = new Float32Array(size * size);
  const r = rng(4711);
  const px = (x, y) => (((y % size) + size) % size) * size + (((x % size) + size) % size);
  const groove = (x0, y0, x1, y1, w, depth, seam) => {
    for (let y = y0 - w; y <= y1 + w; y++) for (let x = x0 - w; x <= x1 + w; x++) {
      const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1);
      const d = Math.hypot(dx, dy);
      if (d > w) continue;
      const k = 1 - d / (w + 0.001);
      const i = px(x, y);
      H[i] = Math.min(H[i], 1 - depth * Math.min(1, k * 1.8));
      if (seam) S[i] = Math.max(S[i], Math.min(1, k * 1.8));
    }
  };
  const rect = (x0, y0, x1, y1, w, depth, seam) => {
    groove(x0, y0, x1, y0, w, depth, seam); groove(x0, y1, x1, y1, w, depth, seam);
    groove(x0, y0, x0, y1, w, depth, seam); groove(x1, y0, x1, y1, w, depth, seam);
  };
  const raise = (x0, y0, x1, y1, h) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) H[px(x, y)] += h; };
  const bolt = (cx, cy, rad) => {
    for (let y = -rad - 1; y <= rad + 1; y++) for (let x = -rad - 1; x <= rad + 1; x++) {
      const d = Math.hypot(x, y);
      const i = px(cx + x, cy + y);
      if (d <= rad) H[i] += 0.5 * Math.sqrt(Math.max(0, 1 - (d / rad) ** 2)) + 0.06;
      else if (d <= rad + 1.2) H[i] -= 0.25;
    }
  };
  const cells = [];
  (function split(x0, y0, x1, y1, depth) {
    const w = x1 - x0, h = y1 - y0;
    if (depth === 0 || (w < 120 && h < 120) || (depth < 4 && r() < 0.16)) { cells.push([x0, y0, x1, y1]); return; }
    if (w > h * (0.8 + r() * 0.5)) {
      const c = Math.round(x0 + w * (0.32 + r() * 0.36));
      groove(c, y0, c, y1, 2.4, 0.85, true);
      split(x0, y0, c, y1, depth - 1); split(c, y0, x1, y1, depth - 1);
    } else {
      const c = Math.round(y0 + h * (0.32 + r() * 0.36));
      groove(x0, c, x1, c, 2.4, 0.85, true);
      split(x0, y0, x1, c, depth - 1); split(x0, c, x1, y1, depth - 1);
    }
  })(0, 0, size, size, 6);
  for (const [x0, y0, x1, y1] of cells) {
    const w = x1 - x0, h = y1 - y0, k = r();
    if (w > 46 && h > 46) {
      const m = 11;
      if (k < 0.5) for (const [bx, by] of [[x0 + m, y0 + m], [x1 - m, y0 + m], [x0 + m, y1 - m], [x1 - m, y1 - m]]) bolt(bx, by, 3);
      if (k > 0.3 && k < 0.55) rect(x0 + 24, y0 + 24, x1 - 24, y1 - 24, 1.4, 0.45, false);
      if (k >= 0.55 && k < 0.7 && w > 70 && h > 50) {
        for (let i = 0; i < 5; i++) { const yy = Math.round(y0 + h * 0.3 + i * 7); groove(x0 + 22, yy, x1 - 22, yy, 1.8, 0.9, false); }
      }
      if (k >= 0.7 && k < 0.84) raise(x0 + 16, y0 + 16, x1 - 16, y1 - 16, 0.28);
      if (k >= 0.84) for (let x = x0 + 14; x < x1 - 10; x += 16) bolt(x, y0 + 10, 2);
    }
  }
  const D = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = (H[px(x + 1, y)] - H[px(x - 1, y)]) * 0.9, dy = (H[px(x, y + 1)] - H[px(x, y - 1)]) * 0.9;
    const l = Math.hypot(dx, dy, 1), i = (y * size + x) * 4;
    D[i] = 127.5 - (dx / l) * 127.5; D[i + 1] = 127.5 - (dy / l) * 127.5;
    D[i + 2] = S[y * size + x] * 255;
    D[i + 3] = Math.max(0, Math.min(1, H[y * size + x])) * 255;
  }
  return dataTexture(D, size);
}

function makeNoiseTexture(size = 256) {
  const a = tileNoise(size, 4, 11, 5), b = tileNoise(size, 16, 23, 4), c = tileNoise(size, 3, 37, 3);
  const r = rng(99);
  const scr = new Float32Array(size * size);
  for (let i = 0; i < 260; i++) {
    let x = r() * size, y = r() * size; const an = r() * 6.28, L = 8 + r() * 40, v = 0.35 + r() * 0.65;
    for (let k = 0; k < L; k++) { const q = (((y | 0) % size + size) % size) * size + (((x | 0) % size + size) % size); scr[q] = Math.max(scr[q], v); x += Math.cos(an); y += Math.sin(an); }
  }
  const D = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) { D[i * 4] = a[i] * 255; D[i * 4 + 1] = b[i] * 255; D[i * 4 + 2] = scr[i] * 255; D[i * 4 + 3] = c[i] * 255; }
  return dataTexture(D, size);
}

export function initSharedTextures() {
  if (!shared.uDetail.value) shared.uDetail.value = makeDetailTexture(512);
  if (!shared.uNoise.value) shared.uNoise.value = makeNoiseTexture(256);
}

/* ------------------------------------------------------------------ */
/* Palette driven machine material                                     */
/* ------------------------------------------------------------------ */

export const PAL = 20;

/**
 * Palette entry: { c: 0xhex, metal, rough, e: 0xhex, ei: emissive intensity, wear, detail, coat }
 */
export class Palette {
  constructor(entries) {
    this.color = Array.from({ length: PAL }, () => new THREE.Vector4(0.5, 0.5, 0.5, 0));
    this.emis = Array.from({ length: PAL }, () => new THREE.Vector4(0, 0, 0, 0.5));
    this.opt = Array.from({ length: PAL }, () => new THREE.Vector4(0.4, 1, 0, 0)); // wear, detail, coat, seam glow
    this.baseEmis = Array.from({ length: PAL }, () => new THREE.Color(0, 0, 0));
    this.intensity = new Float32Array(PAL);
    entries.forEach((e, i) => e && this.set(i, e));
  }
  set(i, e) {
    const c = new THREE.Color(e.c !== undefined ? e.c : 0x000000);
    this.color[i].set(c.r, c.g, c.b, e.metal || 0);
    if (e.e !== undefined) this.baseEmis[i].set(e.e);
    this.intensity[i] = e.ei !== undefined ? e.ei : (e.e !== undefined ? 1 : 0);
    this.emis[i].w = e.rough !== undefined ? e.rough : 0.5;
    this.opt[i].set(e.wear !== undefined ? e.wear : 0.4, e.detail !== undefined ? e.detail : 1, e.coat || 0, e.seam || 0);
    this.glow(i, this.intensity[i]);
  }
  setColor(i, hex) { const c = new THREE.Color(hex); this.color[i].x = c.r; this.color[i].y = c.g; this.color[i].z = c.b; }
  setEmissive(i, hex) { this.baseEmis[i].set(hex); this.glow(i, this.intensity[i]); }
  glow(i, k) { this.intensity[i] = k; const b = this.baseEmis[i], v = this.emis[i]; v.x = b.r * k; v.y = b.g * k; v.z = b.b * k; }
}

export function createMachineMaterial(palette, { coat = false, detailScale = 0.62, key = 'machine' } = {}) {
  const M = coat ? new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: 0.12 }) : new THREE.MeshStandardMaterial();
  M.envMapIntensity = 1;
  const uniforms = {
    uPalC: { value: palette.color },
    uPalE: { value: palette.emis },
    uPalO: { value: palette.opt },
    uFlash: { value: new THREE.Vector4(1, 1, 1, 0) },
    uSeam: { value: new THREE.Vector4(0.1, 0.9, 1, 0) },
    uPose: { value: 0 },
    uDetailScale: { value: detailScale },
    uDirt: { value: 0.5 },
  };
  M.userData.uniforms = uniforms;
  M.userData.palette = palette;
  hook(M, key + (coat ? 'C' : ''), (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float aMid; attribute vec2 aAO;
        uniform float uPose;
        flat varying float vMid; varying float vAO; varying vec3 vLP; varying vec3 vLN;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vMid = aMid; vAO = mix( aAO.x, aAO.y, uPose ); vLP = position; vLN = normal;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        flat varying float vMid; varying float vAO; varying vec3 vLP; varying vec3 vLN;
        uniform vec4 uPalC[ ${PAL} ]; uniform vec4 uPalE[ ${PAL} ]; uniform vec4 uPalO[ ${PAL} ];
        uniform vec4 uFlash; uniform vec4 uSeam; uniform float uDetailScale; uniform float uDirt;
        uniform sampler2D uDetail;
        #ifndef USE_FAR_SHADOW
          uniform sampler2D uNoise;
        #endif
        vec3 perturb( vec3 eye, vec3 N, vec2 uv, vec2 m ) {
          vec3 q0 = dFdx( eye ), q1 = dFdy( eye );
          vec2 s0 = dFdx( uv ), s1 = dFdy( uv );
          vec3 q1p = cross( q1, N ), q0p = cross( N, q0 );
          vec3 T = q1p * s0.x + q0p * s1.x, B = q1p * s0.y + q0p * s1.y;
          float det = max( dot( T, T ), dot( B, B ) );
          float sc = det == 0.0 ? 0.0 : inversesqrt( det );
          return normalize( T * ( m.x * sc ) + B * ( m.y * sc ) + N );
        }`)
      .replace('#include <color_fragment>', `
        int mi = int( vMid + 0.5 );
        vec4 pc = uPalC[ mi ], pe = uPalE[ mi ], po = uPalO[ mi ];
        float edge = smoothstep( 0.035, 0.2, 1.0 - length( vNormal ) );
        vec3 an = abs( vLN );
        vec2 duv = ( an.x > an.y && an.x > an.z ) ? vLP.zy : ( an.y > an.z ? vLP.xz : vLP.xy );
        vec2 suv = duv * uDetailScale + vec2( vMid * 0.37, vMid * 0.19 );
        vec4 det = texture2D( uDetail, suv );
        vec4 nz = texture2D( uNoise, duv * 0.43 + vMid * 0.13 );
        vec4 nz2 = texture2D( uNoise, duv * 1.7 );
        float cav = mix( 1.0, det.a, po.y );
        // Paint chips on edges, scratches, grime in the cavities.
        float chip = clamp( edge * smoothstep( 0.42, 0.62, nz.g * 0.6 + nz2.r * 0.55 ) + nz2.b * smoothstep( 0.46, 0.6, nz.r ) * 0.7 * uDirt, 0.0, 1.0 ) * po.x;
        float scorch = smoothstep( 0.60, 0.78, texture2D( uNoise, duv * 0.19 + vMid * 0.31 ).a ) * uDirt * po.x;
        float grime = ( 1.0 - vAO ) * 0.55 + smoothstep( 0.5, 0.85, nz.r ) * 0.35;
        vec3 base = pc.rgb * ( 0.93 + 0.14 * nz.g );
        base = mix( base, base * vec3( 0.42, 0.38, 0.34 ), clamp( grime * uDirt * po.x * 1.6, 0.0, 0.8 ) );
        base *= mix( vec3( 1.0 ), vec3( 0.34, 0.31, 0.29 ), scorch * 0.75 );
        base = mix( base, vec3( 0.52, 0.51, 0.50 ), chip * ( 1.0 - pc.a * 0.4 ) );
        base *= mix( 0.35, 1.0, cav );
        diffuseColor.rgb = base;`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = clamp( pe.w + ( nz.g - 0.5 ) * 0.22 + grime * uDirt * 0.25 * po.x + ( 1.0 - cav ) * 0.3 - edge * 0.08, 0.04, 1.0 );`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor = clamp( mix( pc.a, 1.0, chip * 0.85 ), 0.0, 1.0 );`)
      .replace('#include <normal_fragment_maps>', `
        float dfade = 1.0 - smoothstep( 30.0, 90.0, vViewPosition.z );
        if ( dfade > 0.0 ) normal = perturb( - vViewPosition, normal, suv, ( det.rg * 2.0 - 1.0 ) * po.y * dfade * 0.9 );`)
      .replace('#include <emissivemap_fragment>', `
        totalEmissiveRadiance += pe.rgb;
        totalEmissiveRadiance += uSeam.rgb * ( uSeam.a * det.b * po.y * ( 1.0 - step( 0.99, dot( pe.rgb, vec3( 1.0 ) ) ) ) );
        totalEmissiveRadiance += uFlash.rgb * uFlash.a;`)
      .replace('#include <clearcoat_normal_fragment_begin>', `#ifdef USE_CLEARCOAT
        vec3 clearcoatNormal = nonPerturbedNormal;
        #endif`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          material.clearcoat = po.z * ( 1.0 - chip ) * cav;
          material.clearcoatRoughness = clamp( 0.10 + grime * 0.3, 0.05, 1.0 );
        #endif`)
      .replace('#include <aomap_fragment>', `
        float aoF = vAO * mix( 0.55, 1.0, cav );
        reflectedLight.indirectDiffuse *= aoF;
        reflectedLight.indirectSpecular *= mix( 0.25, 1.0, aoF );
        reflectedLight.directDiffuse *= mix( 0.65, 1.0, vAO );
        reflectedLight.directSpecular *= mix( 0.5, 1.0, vAO );
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= mix( 0.2, 1.0, aoF );
        #endif`);
  });
  return M;
}

/**
 * Voxel based ambient occlusion baked into aAO.
 * worldOf(boneIndex) returns the bone matrix for the pose; channel 0 = robot, 1 = vehicle.
 */
export function bakeAO(geometry, bones, channel, { cell = 0.16, radius = 7, min = 0.12 } = {}) {
  const P = geometry.attributes.position.array, N = geometry.attributes.normal.array;
  const SI = geometry.attributes.skinIndex ? geometry.attributes.skinIndex.array : null;
  const idx = geometry.index.array, AO = geometry.attributes.aAO.array;
  const n = P.length / 3;
  const W = new Float32Array(n * 3), WN = new Float32Array(n * 3);
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) {
    const e = SI ? bones[SI[i * 4]].elements : null;
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], a = N[i * 3], b = N[i * 3 + 1], c = N[i * 3 + 2];
    if (e) {
      W[i * 3] = e[0] * x + e[4] * y + e[8] * z + e[12]; W[i * 3 + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; W[i * 3 + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      WN[i * 3] = e[0] * a + e[4] * b + e[8] * c; WN[i * 3 + 1] = e[1] * a + e[5] * b + e[9] * c; WN[i * 3 + 2] = e[2] * a + e[6] * b + e[10] * c;
    } else { W.set([x, y, z], i * 3); WN.set([a, b, c], i * 3); }
    for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], W[i * 3 + k]); hi[k] = Math.max(hi[k], W[i * 3 + k]); }
  }
  const nx = Math.ceil((hi[0] - lo[0]) / cell) + 3, ny = Math.ceil((hi[1] - lo[1]) / cell) + 3, nz = Math.ceil((hi[2] - lo[2]) / cell) + 3;
  const vox = new Uint8Array(nx * ny * nz);
  const mark = (x, y, z) => { vox[(Math.floor((y - lo[1]) / cell) + 1) * nx * nz + (Math.floor((z - lo[2]) / cell) + 1) * nx + Math.floor((x - lo[0]) / cell) + 1] = 1; };
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
    const L = Math.max(Math.hypot(W[a] - W[b], W[a + 1] - W[b + 1], W[a + 2] - W[b + 2]), Math.hypot(W[a] - W[c], W[a + 1] - W[c + 1], W[a + 2] - W[c + 2]), Math.hypot(W[b] - W[c], W[b + 1] - W[c + 1], W[b + 2] - W[c + 2]));
    const s = Math.min(24, Math.max(1, Math.ceil(L / (cell * 0.8))));
    for (let i = 0; i <= s; i++) for (let j = 0; j <= s - i; j++) {
      const u = i / s, v = j / s, w = 1 - u - v;
      mark(W[a] * w + W[b] * u + W[c] * v, W[a + 1] * w + W[b + 1] * u + W[c + 1] * v, W[a + 2] * w + W[b + 2] * u + W[c + 2] * v);
    }
  }
  const dirs = [];
  for (let i = 0; i < 26; i++) { const y = 1 - (2 * (i + 0.5)) / 26, r = Math.sqrt(1 - y * y), a = i * 2.39996; dirs.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
  for (let i = 0; i < n; i++) {
    const X = W[i * 3], Y = W[i * 3 + 1], Z = W[i * 3 + 2], a = WN[i * 3], b = WN[i * 3 + 1], c = WN[i * 3 + 2];
    let occ = 0, tot = 0;
    for (const d of dirs) {
      const w = d[0] * a + d[1] * b + d[2] * c;
      if (w < 0.15) continue;
      tot += w;
      for (let s = 1; s <= radius; s++) {
        const q = s * cell * 1.02 + cell * 0.75;
        const vx = Math.floor((X + a * cell * 0.9 + d[0] * q - lo[0]) / cell) + 1, vy = Math.floor((Y + b * cell * 0.9 + d[1] * q - lo[1]) / cell) + 1, vz = Math.floor((Z + c * cell * 0.9 + d[2] * q - lo[2]) / cell) + 1;
        if (vx < 0 || vy < 0 || vz < 0 || vx >= nx || vy >= ny || vz >= nz) break;
        if (vox[vy * nx * nz + vz * nx + vx]) { occ += w * (1 - (s - 1) / (radius + 1)); break; }
      }
    }
    const ao = Math.max(min, 1 - (tot ? occ / tot : 0) * 1.12);
    AO[i * 2 + channel] = Math.round(ao * 255);
  }
  geometry.attributes.aAO.needsUpdate = true;
}
