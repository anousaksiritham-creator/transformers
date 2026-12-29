import * as THREE from 'three';
import { shared } from './core/Surface.js';
import { damp } from './core/math.js';

/* Particle kinds: 0 smoke/dust, 1 stretched spark, 2 fire, 3 glow, 4 flat ground ring, 5 debris chip, 6 camera-facing ring */
const CAP = 2600, STREAKS = 220, MARKS = 900;
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _m4 = new THREE.Matrix4();
const rnd = (a = 1) => (Math.random() * 2 - 1) * a;

export const COL = { cyan: [0.12, 0.8, 1], orange: [1, 0.42, 0.08], hot: [1, 0.72, 0.36], red: [1, 0.12, 0.06], white: [1, 1, 1], violet: [0.6, 0.3, 1], green: [0.2, 1, 0.55] };

export class EffectsManager {
  constructor(scene) {
    this.scene = scene; this.q = 1; this.time = shared.uTime; this._particles(); this._streaks(); this._tele(); this._marks(); this._lights(); this.shields = []; this.sn0 = this.tn0 = 0;
    this.trail = new Ribbon(scene, 26); this.boost = [new Ribbon(scene, 34), new Ribbon(scene, 34)]; this.pulse = { t: 1, d: 1 };
  }

  /* ---------------------------------------------------------------- */
  _particles() {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = (n, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(CAP * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.pA = A('aP', 4); this.pV = A('aV', 4); this.pS = A('aS', 4); this.pC = A('aC', 4); this.pF = A('aF', 4); // pos+birth, vel+life, size0 size1 rot kind, rgb alpha, drag gravity additive spin
    for (let i = 0; i < CAP; i++) this.pA.array[i * 4 + 3] = -99;
    g.instanceCount = CAP; this.head = 0; this.dirtyA = 0; this.count = 0;
    const m = new THREE.ShaderMaterial({
      uniforms: { uTime: shared.uTime, uNoise: shared.uNoise, amb: { value: new THREE.Color(1, 1, 1) } }, transparent: true, depthWrite: false, toneMapped: false,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 aP, aV, aS, aC, aF; uniform float uTime; varying vec2 vU; varying vec4 vC; varying vec4 vK;
        void main(){
          float age = uTime - aP.w, k = age / aV.w; vU = position.xy; vC = aC; vK = vec4( aS.w, k, aF.z, aS.z );
          if ( k < 0.0 || k >= 1.0 ) { gl_Position = vec4( 0.0, 0.0, -9.0, 1.0 ); return; }
          float dr = max( aF.x, 0.001 ), tr = ( 1.0 - exp( - dr * age ) ) / dr; vec3 p = aP.xyz + aV.xyz * tr; p.y -= 0.5 * aF.y * age * age; vec3 v = aV.xyz * exp( - dr * age ); v.y -= aF.y * age;
          int kd = int( aS.w + 0.5 ); if ( aF.y > 0.0 && p.y < 0.06 ) { p.y = 0.06; v.y = 0.0; }
          float s = mix( aS.x, aS.y, kd == 4 || kd == 6 ? 1.0 - pow( 1.0 - k, 2.4 ) : 1.0 - pow( 1.0 - k, 1.7 ) );
          if ( kd == 4 ) { vec3 w = p + vec3( position.x, 0.0, position.y ) * s; gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 ); return; }
          vec4 mv = viewMatrix * vec4( p, 1.0 );
          if ( kd == 1 ) { vec3 vv = ( viewMatrix * vec4( v, 0.0 ) ).xyz; float L = length( vv ); vec2 d = L > 0.01 ? normalize( vv.xy + vec2( 1e-4 ) ) : vec2( 0.0, 1.0 ); vec2 n = vec2( - d.y, d.x );
            float w = aS.x * ( 1.0 - k * 0.7 ); mv.xy += d * position.y * ( w + L * aS.y ) + n * position.x * w; }
          else { float r = aS.z + aF.w * age; float c = cos( r ), sn = sin( r ); vec2 q = kd == 5 ? position.xy * vec2( 1.0, 0.35 + 0.65 * abs( cos( age * aF.w * 1.7 ) ) ) : position.xy; mv.xy += vec2( q.x * c - q.y * sn, q.x * sn + q.y * c ) * s; }
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `uniform sampler2D uNoise; uniform vec3 amb; uniform float uTime; varying vec2 vU; varying vec4 vC; varying vec4 vK;
        void main(){
          int kd = int( vK.x + 0.5 ); float k = vK.y, r = length( vU ); float a = 0.0; vec3 c = vC.rgb; float add = vK.z;
          if ( kd == 0 ) { float n = texture2D( uNoise, vU * 0.17 + vec2( vK.w * 0.31, vK.w * 0.17 + k * 0.10 ) ).r, m = texture2D( uNoise, vU * 0.42 - vec2( vK.w, k * 0.2 ) ).g; float e = ( 1.0 - r ) * 1.5 + ( n - 0.5 ) * 1.7 + ( m - 0.5 ) * 0.5 - k * 0.55; a = smoothstep( 0.05, 0.85, e ) * smoothstep( 1.0, 0.75, r ) * smoothstep( 0.0, 0.08, k ) * ( 1.0 - k ); c *= amb * ( 0.72 + 0.42 * vU.y * 0.5 + 0.5 * n ); }
          else if ( kd == 1 ) { a = smoothstep( 1.0, 0.0, abs( vU.x ) ) * smoothstep( 1.0, 0.2, abs( vU.y ) ) * ( 1.0 - k * k ); }
          else if ( kd == 2 ) { float n = texture2D( uNoise, vU * 0.21 + vec2( vK.w, vK.w * 0.7 - k * 0.25 ) ).r, m = texture2D( uNoise, vU * 0.55 + vK.w ).g; float h = ( 1.0 - r * r ) * 1.35 + ( n - 0.5 ) * 2.0 + ( m - 0.5 ) * 0.7 - k * 1.25; a = smoothstep( 0.0, 0.5, h ) * smoothstep( 1.0, 0.7, r ); c = mix( vC.rgb * vec3( 0.55, 0.16, 0.05 ), mix( vC.rgb, vec3( 1.0, 0.86, 0.6 ), 0.55 ) * 1.6, smoothstep( 0.15, 1.1, h ) ); add = mix( add, 0.25, k ); }
          else if ( kd == 3 ) { a = pow( max( 1.0 - r, 0.0 ), 2.4 ) * ( 1.0 - k ) * ( 1.0 - k ); }
          else if ( kd == 4 || kd == 6 ) { float w = mix( 0.30, 0.05, k ); a = ( smoothstep( w, 0.0, abs( r - 0.92 + w * 0.5 ) ) + 0.12 * smoothstep( 1.0, 0.2, r ) ) * ( 1.0 - k ) * step( r, 1.0 ); }
          else { a = step( abs( vU.x ), 0.8 ) * step( abs( vU.y ), 0.8 ) * smoothstep( 1.0, 0.8, k ); c *= amb * ( 0.7 + 0.5 * vU.y ); }
          a *= min( vC.a, 1.0 ); if ( a < 0.004 ) discard; float I = max( vC.a, 1.0 ); gl_FragColor = vec4( c * I * a, a * ( 1.0 - add ) );
        }`,
    });
    this.pm = m; const M = this.points = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 30; M.name = 'particles'; this.scene.add(M);
  }

  /** Raw emitter. c = rgb, a = opacity or intensity when above 1. */
  p(kind, x, y, z, vx, vy, vz, life, s0, s1, c, a, { drag = 0, grav = 0, add = 0, spin = 0, rot = Math.random() * 6.28 } = {}) {
    const i = this.head; this.head = (i + 1) % CAP; const j = i * 4;
    const P = this.pA.array, V = this.pV.array, S = this.pS.array, C = this.pC.array, F = this.pF.array;
    P[j] = x; P[j + 1] = y; P[j + 2] = z; P[j + 3] = this.time.value; V[j] = vx; V[j + 1] = vy; V[j + 2] = vz; V[j + 3] = life; S[j] = s0; S[j + 1] = s1; S[j + 2] = rot; S[j + 3] = kind; C[j] = c[0]; C[j + 1] = c[1]; C[j + 2] = c[2]; C[j + 3] = a; F[j] = drag; F[j + 1] = grav; F[j + 2] = add; F[j + 3] = spin;
    this.dirtyA++;
  }

  /* ---- recipes ---- */
  n(k) { return Math.max(1, Math.round(k * this.q)); }
  sparks(x, y, z, nx, ny, nz, count, speed = 16, c = COL.hot, size = 0.05) { for (let i = this.n(count); i--;) this.p(1, x, y, z, nx * speed * 0.6 + rnd(speed * 0.7), ny * speed * 0.6 + rnd(speed * 0.6) + speed * 0.25, nz * speed * 0.6 + rnd(speed * 0.7), 0.25 + Math.random() * 0.5, size, 0.022, c, 5 + Math.random() * 5, { drag: 1.6, grav: 26, add: 1 }); }
  dust(x, y, z, count, size = 2, c = [0.52, 0.49, 0.44], a = 0.4, up = 1.6, spread = 3) { for (let i = this.n(count); i--;) this.p(0, x + rnd(size * 0.4), y + Math.random() * 0.4, z + rnd(size * 0.4), rnd(spread), Math.random() * up, rnd(spread), 0.8 + Math.random() * 0.9, size * 0.5, size * (1.4 + Math.random()), c, a, { drag: 1.8, spin: rnd(0.8) }); }
  smoke(x, y, z, size, life = 1.6, c = [0.16, 0.16, 0.17], a = 0.55, vy = 2.4) { this.p(0, x, y, z, rnd(0.8), vy, rnd(0.8), life, size * 0.5, size * 1.9, c, a, { drag: 0.7, spin: rnd(0.6) }); }
  glow(x, y, z, size, life, c, a = 3) { this.p(3, x, y, z, 0, 0, 0, life, size, size * 0.7, c, a, { add: 1 }); }
  ring(x, y, z, r, life, c, a = 3, flat = true) { this.p(flat ? 4 : 6, x, y, z, 0, 0, 0, life, r * 0.1, r, c, a, { add: 1 }); }
  debris(x, y, z, count, speed = 12, c = [0.18, 0.18, 0.19], size = 0.22) { for (let i = this.n(count); i--;) this.p(5, x, y, z, rnd(speed), speed * (0.3 + Math.random() * 0.8), rnd(speed), 0.9 + Math.random() * 0.8, size * (0.5 + Math.random()), size * (0.4 + Math.random() * 0.5), c, 1, { drag: 0.5, grav: 28, spin: rnd(12) }); }

  muzzle(x, y, z, dx, dy, dz, c = COL.cyan, s = 1) { this.p(3, x, y, z, 0, 0, 0, 0.07, 1.5 * s, 0.8 * s, c, 5, { add: 1 }); for (let i = 2; i--;) this.p(1, x, y, z, dx * 22 + rnd(6), dy * 22 + rnd(6), dz * 22 + rnd(6), 0.09, 0.07 * s, 0.03, c, 6, { add: 1 }); this.light(x, y, z, c, 60 * s, 0.09, 18); }
  hit(x, y, z, nx, ny, nz, c = COL.cyan, s = 1) { this.glow(x, y, z, 1.4 * s, 0.14, c, 4); this.sparks(x, y, z, nx, ny, nz, 5 * s, 13, c, 0.045); }
  explosion(x, y, z, s = 1, c = COL.orange) {
    this.glow(x, y, z, 7 * s, 0.2, COL.hot, 7); this.light(x, y + 1, z, c, 420 * s, 0.4, 28 * Math.sqrt(s) + 10);
    for (let i = this.n(8 + 4 * s); i--;) { const a = Math.random() * 6.28, e = Math.random(); this.p(2, x + Math.cos(a) * s * 0.7, y + rnd(0.6) * s, z + Math.sin(a) * s * 0.7, Math.cos(a) * 6 * s * e, (2 + Math.random() * 5) * s, Math.sin(a) * 6 * s * e, 0.45 + Math.random() * 0.45, 1.0 * s, 2.9 * s, c, 3.4, { drag: 2.6, add: 0.75, spin: rnd(1.4) }); }
    for (let i = this.n(5 + 2 * s); i--;) this.p(0, x + rnd(s), y + s * 0.6, z + rnd(s), rnd(2.4) * s, (2 + Math.random() * 3) * s, rnd(2.4) * s, 1.4 + Math.random() * 1.3, 1.4 * s, 4.6 * s, [0.1, 0.095, 0.09], 0.62, { drag: 1.1, spin: rnd(0.5) });
    this.sparks(x, y, z, 0, 0.6, 0, 16 * s, 24 * Math.sqrt(s), c, 0.07); this.debris(x, y, z, 7 * s, 13 * Math.sqrt(s), undefined, 0.26 * Math.sqrt(s)); this.ring(x, Math.max(0.12, y * 0.2), z, 9 * s, 0.4, c, 1.6); if (y < 5) this.scorch(x, z, 3.2 * s);
  }
  shock(x, y, z, r, c = COL.orange, life = 0.6) { this.ring(x, y + 0.15, z, r, life, c, 4); this.ring(x, y + 0.5, z, r * 0.8, life * 0.8, COL.hot, 2); const n = this.n(18); for (let i = n; i--;) { const a = (i / n) * 6.283, v = r / life * 0.55; this.p(0, x + Math.cos(a) * 2, y + 0.5, z + Math.sin(a) * 2, Math.cos(a) * v, 1 + Math.random() * 2.5, Math.sin(a) * v, 0.9 + Math.random() * 0.5, 1.2, 4.4, [0.46, 0.43, 0.39], 0.5, { drag: 2.4, spin: rnd(0.8) }); } }

  /* ---------------------------------------------------------------- */
  _streaks() { // bolts, tracers and beams: camera-facing quads between two points
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = (n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(STREAKS * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }; this.sA = A('aA'); this.sB = A('aB'); this.sC = A('aC'); this.sn = 0; g.instanceCount = 0;
    const m = new THREE.ShaderMaterial({ uniforms: { uTime: shared.uTime }, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aA, aB, aC; varying vec2 vU; varying vec4 vC; varying float vL; void main(){ vec3 a = ( viewMatrix * vec4( aA.xyz, 1.0 ) ).xyz, b = ( viewMatrix * vec4( aB.xyz, 1.0 ) ).xyz; vec3 d = b - a; vL = length( d ); d /= max( vL, 1e-4 ); vec3 p = mix( a - d * aA.w, b + d * aA.w, position.y ); vec3 n = cross( d, normalize( p ) ); float nl = length( n ); n = nl > 1e-3 ? n / nl : vec3( 1.0, 0.0, 0.0 ); p += n * position.x * aA.w; vU = position.xy; vC = vec4( aC.rgb, aB.w ); vL = aC.w; gl_Position = projectionMatrix * vec4( p, 1.0 ); }`,
      fragmentShader: `varying vec2 vU; varying vec4 vC; varying float vL; uniform float uTime; void main(){ float x = abs( vU.x ); float core = smoothstep( 0.34, 0.12, x ), halo = pow( max( 1.0 - x, 0.0 ), 2.2 ); float e = vL > 0.5 ? 0.85 + 0.15 * sin( vU.y * 60.0 - uTime * 70.0 ) : smoothstep( 0.0, 0.55, vU.y ) * smoothstep( 1.0, 0.93, vU.y ); gl_FragColor = vec4( ( mix( vC.rgb, vec3( 1.0 ), 0.72 ) * core * 1.6 + vC.rgb * halo ) * e * vC.a, 1.0 ); }` });
    this.streakMesh = new THREE.Mesh(g, m); this.streakMesh.frustumCulled = false; this.streakMesh.renderOrder = 31; this.streakMesh.name = 'streaks'; this.scene.add(this.streakMesh);
  }
  streak(ax, ay, az, bx, by, bz, w, c, k, beam = false) { const i = this.sn; if (i >= STREAKS) return; this.sn++; const j = i * 4; this.sA.array.set([ax, ay, az, w], j); this.sB.array.set([bx, by, bz, k], j); this.sC.array.set([c[0], c[1], c[2], beam ? 1 : 0], j); }

  /* ---------------------------------------------------------------- */
  _tele() { // attack warnings on the ground: circles that fill up and charge lanes
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, -1], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = (n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(24 * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }; this.tA = A('aA'); this.tB = A('aB'); this.tn = 0; g.instanceCount = 0;
    const m = new THREE.ShaderMaterial({ uniforms: { uTime: shared.uTime }, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8, side: THREE.DoubleSide,
      vertexShader: 'attribute vec4 aA, aB; varying vec2 vU; varying vec3 vK; void main(){ vU = position.xz; vK = vec3( aB.x, aB.y, aA.w ); vec2 q = vec2( position.x * ( aB.y > 0.5 ? aB.w : aA.w ), position.z * aA.w ); float c = cos( aB.z ), s = sin( aB.z ); vec3 w = aA.xyz + vec3( q.x * c + q.y * s, 0.14, - q.x * s + q.y * c ); gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 ); }',
      fragmentShader: `varying vec2 vU; varying vec3 vK; uniform float uTime; void main(){ float a; if ( vK.y > 0.5 ) { float e = smoothstep( 0.86, 1.0, abs( vU.x ) ); float ch = smoothstep( 0.35, 0.5, abs( fract( vU.y * 5.0 - abs( vU.x ) * 0.6 - uTime * 2.4 ) - 0.5 ) ); a = e * 1.6 + ch * 0.35 * step( vU.y * 0.5 + 0.5, vK.x * 1.1 ) + 0.10; } else { float r = length( vU ); if ( r > 1.0 ) discard; a = smoothstep( 1.0 - 0.5 / vK.z, 1.0 - 0.15 / vK.z, r ) * 1.7 + smoothstep( 0.03, 0.0, abs( r - vK.x ) ) * 1.2 + step( r, vK.x ) * 0.20 + 0.07; } gl_FragColor = vec4( vec3( 1.0, 0.10, 0.05 ) * a * 1.5, 1.0 ); }` });
    this.teleMesh = new THREE.Mesh(g, m); this.teleMesh.frustumCulled = false; this.teleMesh.renderOrder = 6; this.teleMesh.name = 'telegraph'; this.scene.add(this.teleMesh);
  }
  tele(x, y, z, r, k, lane = 0, yaw = 0, w = 1) { if (this.tn >= 24) return; const j = this.tn++ * 4; this.tA.array.set([x, y + 0.05, z, r], j); this.tB.array.set([k, lane, yaw, w], j); }

  /* ---------------------------------------------------------------- */
  _marks() { // tyre marks and scorches in one ring buffer
    const g = new THREE.BufferGeometry(), idx = []; this.mP = new THREE.BufferAttribute(new Float32Array(MARKS * 12), 3).setUsage(THREE.DynamicDrawUsage); this.mU = new THREE.BufferAttribute(new Float32Array(MARKS * 16), 4).setUsage(THREE.DynamicDrawUsage); for (let i = 0; i < MARKS; i++) idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); for (let i = 0; i < MARKS * 4; i++) this.mU.array[i * 4 + 2] = -99;
    g.setAttribute('position', this.mP); g.setAttribute('aU', this.mU); g.setIndex(idx); this.mh = 0; this.lastMark = [null, null, null, null, null, null];
    const m = new THREE.ShaderMaterial({ uniforms: { uTime: shared.uTime, uNoise: shared.uNoise }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, side: THREE.DoubleSide, toneMapped: false,
      vertexShader: 'attribute vec4 aU; varying vec4 vU; varying vec3 vW; void main(){ vU = aU; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }',
      fragmentShader: `varying vec4 vU; varying vec3 vW; uniform float uTime; uniform sampler2D uNoise; void main(){ float age = uTime - vU.z; float n = texture2D( uNoise, vW.xz * 0.4 ).g; float a; if ( vU.w < 1.5 ) a = smoothstep( 1.0, 0.7, abs( vU.x ) ) * ( 0.55 + 0.5 * n ) * vU.w * 0.55 * smoothstep( 26.0, 16.0, age ); else { float r = length( vU.xy ); a = smoothstep( 1.0, 0.2, r + ( n - 0.5 ) * 0.7 ) * 0.72 * smoothstep( 40.0, 28.0, age ); } if ( a < 0.01 ) discard; gl_FragColor = vec4( vec3( 0.012 ), a ); }` });
    this.markMesh = new THREE.Mesh(g, m); this.markMesh.frustumCulled = false; this.markMesh.renderOrder = 5; this.markMesh.name = 'marks'; this.scene.add(this.markMesh);
  }
  _quad(pts, uv, k) { const i = this.mh; this.mh = (i + 1) % MARKS; const P = this.mP.array, U = this.mU.array, t = this.time.value; for (let q = 0; q < 4; q++) { P[(i * 4 + q) * 3] = pts[q * 3]; P[(i * 4 + q) * 3 + 1] = pts[q * 3 + 1]; P[(i * 4 + q) * 3 + 2] = pts[q * 3 + 2]; const j = (i * 4 + q) * 4; U[j] = uv[q * 2]; U[j + 1] = uv[q * 2 + 1]; U[j + 2] = t; U[j + 3] = k; } this.mP.needsUpdate = this.mU.needsUpdate = true; }
  tyre(id, x, y, z, dx, dz, k, w = 0.24) { const L = this.lastMark[id], nx = -dz * w, nz = dx * w; if (k <= 0) { this.lastMark[id] = null; return; } const c = [x + nx, y + 0.03, z + nz, x - nx, y + 0.03, z - nz]; if (!L) { this.lastMark[id] = { c, x, z }; return; } const d = Math.hypot(x - L.x, z - L.z); if (d < 0.5) return; if (d < 5) this._quad([...L.c, c[3], c[4], c[5], c[0], c[1], c[2]], [1, 0, -1, 0, -1, 1, 1, 1], Math.min(1, k)); this.lastMark[id] = { c, x, z }; }
  scorch(x, z, r, y = 0.04) { this._quad([x - r, y, z - r, x + r, y, z - r, x + r, y, z + r, x - r, y, z + r], [-1, -1, 1, -1, 1, 1, -1, 1], 2); }

  /* ---------------------------------------------------------------- */
  _lights() { this.pool = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffffff, 0, 30, 2); l.position.set(0, -50, 0); this.scene.add(l); return { l, t: 0, d: 1, i: 0 }; }); this.head2 = new THREE.SpotLight(0xe8f4ff, 0, 95, 0.5, 0.65, 1.35); this.scene.add(this.head2, this.head2.target); this.useLights = true; }
  light(x, y, z, c, i, d, r) { if (!this.useLights) return; let b = this.pool[0]; for (const q of this.pool) if (q.i * q.t / q.d < b.i * b.t / b.d) b = q; if (b.t > 0 && b.i * b.t / b.d > i) return; b.l.position.set(x, y, z); b.l.color.setRGB(c[0], c[1], c[2]); b.l.distance = r; b.i = i; b.t = b.d = d; }

  makeShield(color = COL.cyan) {
    const m = new THREE.ShaderMaterial({ uniforms: { uTime: shared.uTime, col: { value: new THREE.Vector3(...color) }, k: { value: 0 }, hits: { value: Array.from({ length: 5 }, () => new THREE.Vector4(0, 1, 0, 9)) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
      vertexShader: 'varying vec3 vN, vV, vO; void main(){ vO = normalize( position ); vec4 mv = modelViewMatrix * vec4( position, 1.0 ); vN = normalize( normalMatrix * normal ); vV = normalize( - mv.xyz ); gl_Position = projectionMatrix * mv; }',
      fragmentShader: `varying vec3 vN, vV, vO; uniform float uTime, k; uniform vec3 col; uniform vec4 hits[ 5 ];
        float hex( vec2 p ){ p.x *= 1.1547; p.y += mod( floor( p.x ), 2.0 ) * 0.5; p = abs( fract( p ) - 0.5 ); return abs( max( p.x * 1.5 + p.y, p.y * 2.0 ) - 1.0 ); }
        void main(){ float f = pow( 1.0 - abs( dot( vN, vV ) ), 2.4 ); vec2 uv = vec2( atan( vO.z, vO.x ) * 4.2, asin( clamp( vO.y, -1.0, 1.0 ) ) * 5.6 ); float h = smoothstep( 0.10, 0.0, hex( uv * 1.35 ) ); float w = 0.5 + 0.5 * sin( vO.y * 9.0 - uTime * 3.6 ); float e = f * 1.15 + h * ( 0.05 + 0.30 * f + 0.10 * w );
          for ( int i = 0; i < 5; i ++ ) { float d = acos( clamp( dot( vO, hits[ i ].xyz ), -1.0, 1.0 ) ), t = hits[ i ].w; if ( t < 0.6 ) { float r = t * 2.6; e += ( smoothstep( 0.32, 0.0, abs( d - r ) ) * ( 0.4 + 1.6 * h ) + smoothstep( 0.5, 0.0, d ) * ( 1.0 - t * 1.7 ) ) * ( 1.0 - t / 0.6 ) * 1.6; } }
          e *= smoothstep( -1.0, -0.72, vO.y ) * 0.9 + 0.1; gl_FragColor = vec4( col * e * k, 1.0 ); }` });
    const s = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 5), m); s.visible = false; s.renderOrder = 32; s.frustumCulled = false; this.scene.add(s); const S = { mesh: s, u: m.uniforms, k: 0, target: 0, hi: 0 };
    S.hit = (x, y, z) => { const h = S.u.hits.value[S.hi]; S.hi = (S.hi + 1) % 5; _v.set(x, y, z).sub(s.position).divide(s.scale).normalize().applyQuaternion(_q.copy(s.quaternion).invert()); h.set(_v.x, _v.y, _v.z, 0); }; this.shields.push(S); return S;
  }

  clear() { for (let i = 0; i < CAP; i++) this.pA.array[i * 4 + 3] = -99; this.pA.needsUpdate = true; for (let i = 0; i < MARKS * 4; i++) this.mU.array[i * 4 + 2] = -99; this.mU.needsUpdate = true; for (const l of this.pool) { l.t = 0; l.l.intensity = 0; } this.trail.reset(); this.boost.forEach((b) => b.reset()); this.sn = this.tn = this.sn0 = this.tn0 = 0; this.lastMark.fill(null); }

  /** Streaks and warnings written by the fixed step stay visible until the next step replaces them. */
  stepBegin() { this.sn = this.tn = 0; }
  stepEnd() { this.sn0 = this.sn; this.tn0 = this.tn; }
  begin() { this.sn = this.sn0; this.tn = this.tn0; }
  update(dt, night) {
    if (this.dirtyA) { // upload only the ring segment written this frame
      const n = Math.min(CAP, this.dirtyA), end = this.head; for (const a of [this.pA, this.pV, this.pS, this.pC, this.pF]) { a.clearUpdateRanges(); if (end >= n) a.addUpdateRange((end - n) * 4, n * 4); else { a.addUpdateRange(0, end * 4); a.addUpdateRange((CAP - (n - end)) * 4, (n - end) * 4); } a.needsUpdate = true; } this.dirtyA = 0;
    }
    this.streakMesh.geometry.instanceCount = this.sn; this.streakMesh.visible = this.sn > 0; if (this.sn) for (const a of [this.sA, this.sB, this.sC]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.sn * 4); a.needsUpdate = true; }
    this.teleMesh.geometry.instanceCount = this.tn; this.teleMesh.visible = this.tn > 0; if (this.tn) this.tA.needsUpdate = this.tB.needsUpdate = true;
    for (const p of this.pool) { if (p.t > 0) { p.t = Math.max(0, p.t - dt); p.l.intensity = p.i * (p.t / p.d) ** 1.5; } else p.l.intensity = 0; }
    for (const s of this.shields) { s.k = damp(s.k, s.target, s.target > s.k ? 14 : 9, dt); s.mesh.visible = s.k > 0.01; s.u.k.value = s.k; for (const h of s.u.hits.value) h.w += dt; }
    const a = 1.05 - night * 0.86; this.pm.uniforms.amb.value.setRGB(a, a * 1.0, a * (1 + night * 0.12)); this.trail.update(dt); for (const b of this.boost) b.update(dt); void _w; void _m4;
  }
}
const _q = new THREE.Quaternion();

/** Two-edge light ribbon (blade arcs, boost trails). */
class Ribbon {
  constructor(scene, n) {
    this.n = n; this.pts = []; const g = new THREE.BufferGeometry(); this.pos = new THREE.BufferAttribute(new Float32Array(n * 6), 3).setUsage(THREE.DynamicDrawUsage); this.uv = new THREE.BufferAttribute(new Float32Array(n * 4), 2).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.pos); g.setAttribute('uv', this.uv); const idx = []; for (let i = 0; i < n - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 3, i * 2, i * 2 + 3, i * 2 + 2); g.setIndex(idx); g.setDrawRange(0, 0);
    this.u = { col: { value: new THREE.Vector3(0.12, 0.8, 1) }, k: { value: 2 }, soft: { value: 0 } };
    const m = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }', fragmentShader: 'varying vec2 vU; uniform vec3 col; uniform float k, soft; void main(){ float e = mix( pow( vU.y, 1.6 ), 1.0 - abs( vU.y * 2.0 - 1.0 ), soft ); float edge = mix( smoothstep( 0.9, 1.0, vU.y ), 0.0, soft ); gl_FragColor = vec4( ( col * e + vec3( 1.0 ) * edge * 0.7 ) * vU.x * vU.x * k, 1.0 ); }' });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 33; this.mesh.visible = false; scene.add(this.mesh); this.life = 0.2;
  }
  push(a, b) { this.pts.unshift([a.x, a.y, a.z, b.x, b.y, b.z, 0]); if (this.pts.length > this.n) this.pts.pop(); }
  reset() { this.pts.length = 0; this.mesh.visible = false; }
  update(dt) {
    const P = this.pts; for (const p of P) p[6] += dt; while (P.length && P[P.length - 1][6] > this.life) P.pop(); this.mesh.visible = P.length > 1; if (P.length < 2) return;
    for (let i = 0; i < P.length; i++) { const p = P[i], k = 1 - p[6] / this.life; this.pos.array.set([p[0], p[1], p[2], p[3], p[4], p[5]], i * 6); this.uv.array.set([k, 0, k, 1], i * 4); } this.mesh.geometry.setDrawRange(0, (P.length - 1) * 6); this.pos.needsUpdate = this.uv.needsUpdate = true;
  }
}
