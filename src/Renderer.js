import * as THREE from 'three';
import { shared } from './core/Surface.js';
import { clamp } from './core/math.js';

const FS_VERT = `varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`;

function pass(frag, uniforms) {
  return new THREE.ShaderMaterial({ vertexShader: FS_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
}

/**
 * HDR pipeline: multisampled scene target -> soft threshold bloom chain -> one composite pass
 * (exposure, ACES, grading, sharpening, vignette, dither). Resolution scaling renders into a
 * sub-rectangle of a fixed target, so changing it never reallocates GPU memory.
 */
export class Renderer {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    r.toneMapping = THREE.NoToneMapping;
    r.outputColorSpace = THREE.LinearSRGBColorSpace; // the composite pass encodes sRGB itself
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false;
    r.info.autoReset = false;
    this.gl = r.getContext();
    this.scale = 1; this.dprCap = 1.5; this.samples = 4; this.bloomOn = true; this.levels = 5;
    this.exposure = 1; this.hurt = 0; this.overdrive = 0; this.fade = 0; this.speed = 0;
    this.quad = new THREE.Mesh(new THREE.BufferGeometry(), null);
    this.quad.geometry.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.quad.frustumCulled = false;
    this.fsScene = new THREE.Scene(); this.fsScene.add(this.quad); this.fsCam = new THREE.Camera();

    this.mPre = pass(`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform vec2 uvs; uniform float thr;
      vec3 s( vec2 o ){ vec3 c = texture2D( tex, min( vUv * uvs + o * px, uvs - px ) ).rgb; return min( c, vec3( 24.0 ) ); }
      void main(){
        vec3 a = s( vec2( -1.0, -1.0 ) ), b = s( vec2( 1.0, -1.0 ) ), c = s( vec2( -1.0, 1.0 ) ), d = s( vec2( 1.0, 1.0 ) );
        // Karis weights stop single hot pixels from flickering
        vec4 w = 1.0 / ( 1.0 + vec4( max( a.r, max( a.g, a.b ) ), max( b.r, max( b.g, b.b ) ), max( c.r, max( c.g, c.b ) ), max( d.r, max( d.g, d.b ) ) ) );
        vec3 k = ( a * w.x + b * w.y + c * w.z + d * w.w ) / ( w.x + w.y + w.z + w.w );
        float l = max( k.r, max( k.g, k.b ) ); float q = clamp( l - thr + 0.6, 0.0, 1.2 ); q = q * q / 2.4;
        gl_FragColor = vec4( k * max( q, l - thr ) / max( l, 1e-4 ), 1.0 );
      }`, { tex: { value: null }, px: { value: new THREE.Vector2() }, uvs: { value: new THREE.Vector2(1, 1) }, thr: { value: 1.6 } });
    this.mDown = pass(`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px;
      void main(){ vec3 c = texture2D( tex, vUv ).rgb * 4.0;
        c += texture2D( tex, vUv + px * vec2( -1.0, -1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 1.0, -1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( -1.0, 1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 1.0, 1.0 ) ).rgb;
        gl_FragColor = vec4( c / 8.0, 1.0 ); }`, { tex: { value: null }, px: { value: new THREE.Vector2() } });
    this.mUp = pass(`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float k;
      void main(){ vec3 c = vec3( 0.0 );
        c += texture2D( tex, vUv + px * vec2( -2.0, 0.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 2.0, 0.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 0.0, 2.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 0.0, -2.0 ) ).rgb;
        c += 2.0 * ( texture2D( tex, vUv + px * vec2( -1.0, 1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 1.0, 1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( -1.0, -1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 1.0, -1.0 ) ).rgb );
        gl_FragColor = vec4( c / 12.0 * k, 1.0 ); }`, { tex: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } });
    this.mUp.blending = THREE.AdditiveBlending; this.mUp.transparent = true;

    this.mFinal = pass(`varying vec2 vUv; uniform sampler2D tex; uniform sampler2D bloom; uniform vec2 uvs; uniform vec2 px;
      uniform float exposure; uniform float bloomK; uniform float sharp; uniform float hurt; uniform float od; uniform float fade; uniform float night; uniform float t; uniform float speed;
      vec3 aces( vec3 v ){ // fitted ACES (RRT + ODT)
        v = mat3( 0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777 ) * v;
        vec3 a = v * ( v + 0.0245786 ) - 0.000090537; vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
        return clamp( mat3( 1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602 ) * ( a / b ), 0.0, 1.0 ); }
      vec3 S( vec2 uv ){ return texture2D( tex, clamp( uv, px, uvs - px ) ).rgb; }
      void main(){
        vec2 uv = vUv * uvs; vec2 q = vUv - 0.5; float r2 = dot( q, q );
        vec3 c = S( uv );
        if ( speed > 0.01 ) { // light radial streak only at the frame border
          float k = speed * smoothstep( 0.12, 0.45, r2 ) * 0.03;
          c = ( c + S( uv - q * k * uvs ) + S( uv - q * k * 2.0 * uvs ) + S( uv - q * k * 3.0 * uvs ) ) * 0.25;
        }
        if ( sharp > 0.0 ) {
          vec3 n = S( uv + vec2( 0.0, px.y ) ), s = S( uv - vec2( 0.0, px.y ) ), e = S( uv + vec2( px.x, 0.0 ) ), w = S( uv - vec2( px.x, 0.0 ) );
          vec3 lo = min( c, min( min( n, s ), min( e, w ) ) ), hi = max( c, max( max( n, s ), max( e, w ) ) );
          c = clamp( c + ( c - ( n + s + e + w ) * 0.25 ) * sharp, lo, hi );
        }
        c += texture2D( bloom, vUv ).rgb * bloomK;
        c = aces( c * exposure * 1.55 );
        // Subtle grade: cool shadows, warm highlights
        float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
        c *= mix( mix( vec3( 0.95, 0.99, 1.06 ), vec3( 1.03, 1.0, 0.955 ), smoothstep( 0.05, 0.75, l ) ), vec3( 0.94, 0.99, 1.07 ), night * 0.6 );
        c = mix( vec3( l ), c, 1.07 );
        c = mix( c, c * c * ( 3.0 - 2.0 * c ), 0.16 );
        c *= 1.0 - smoothstep( 0.18, 0.62, r2 ) * 0.34;
        c = mix( c, c * vec3( 1.0, 0.25, 0.18 ) + vec3( 0.16, 0.0, 0.0 ), hurt * smoothstep( 0.08, 0.42, r2 ) );
        c += vec3( 0.16, 0.065, 0.0 ) * od * smoothstep( 0.12, 0.45, r2 );
        c *= 1.0 - fade;
        c = mix( c * 12.92, 1.055 * pow( max( c, vec3( 1e-5 ) ), vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) );
        c += ( fract( sin( dot( gl_FragCoord.xy + t, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) / 255.0;
        gl_FragColor = vec4( c, 1.0 );
      }`, { tex: { value: null }, bloom: { value: null }, uvs: { value: new THREE.Vector2(1, 1) }, px: { value: new THREE.Vector2() }, exposure: { value: 1 }, bloomK: { value: 0.6 }, sharp: { value: 0.18 }, hurt: { value: 0 }, od: { value: 0 }, fade: { value: 0 }, night: shared.uNight, t: { value: 0 }, speed: { value: 0 } });

    this.resize();
  }

  configure({ dprCap, samples, bloom }) {
    this.dprCap = dprCap; this.samples = samples; this.bloomOn = bloom;
    this.resize();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, this.dprCap);
    const w = Math.max(320, window.innerWidth), h = Math.max(180, window.innerHeight);
    this.r.setPixelRatio(1); this.r.setSize(Math.round(w * dpr), Math.round(h * dpr), false);
    this.W = Math.round(w * dpr); this.H = Math.round(h * dpr); this.aspect = w / h;
    if (this.rt) { this.rt.dispose(); for (const t of this.chain) t.dispose(); }
    this.rt = new THREE.WebGLRenderTarget(this.W, this.H, { type: THREE.HalfFloatType, samples: this.samples, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true, generateMipmaps: false });
    this.chain = [];
    let bw = this.W >> 1, bh = this.H >> 1;
    for (let i = 0; i < this.levels; i++) {
      this.chain.push(new THREE.WebGLRenderTarget(Math.max(2, bw), Math.max(2, bh), { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }));
      bw >>= 1; bh >>= 1;
    }
  }

  _fs(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.fsScene, this.fsCam); }

  render(scene, cam) {
    const r = this.r, s = clamp(this.scale, 0.4, 1);
    const w = Math.max(16, Math.round(this.W * s)), h = Math.max(16, Math.round(this.H * s));
    if (Math.abs(cam.aspect - this.aspect) > 1e-4) { cam.aspect = this.aspect; cam.updateProjectionMatrix(); }
    r.info.reset();
    r.shadowMap.needsUpdate = true;
    this.rt.viewport.set(0, 0, w, h); this.rt.scissor.set(0, 0, w, h); this.rt.scissorTest = s < 1;
    r.setRenderTarget(this.rt); r.autoClear = true; r.render(scene, cam);
    this.calls = r.info.render.calls; this.tris = r.info.render.triangles;
    r.autoClear = false;
    const ux = w / this.W, uy = h / this.H;
    if (this.bloomOn) {
      this.mPre.uniforms.tex.value = this.rt.texture; this.mPre.uniforms.px.value.set(1 / this.W, 1 / this.H); this.mPre.uniforms.uvs.value.set(ux, uy);
      this._fs(this.mPre, this.chain[0]);
      for (let i = 1; i < this.levels; i++) { const a = this.chain[i - 1]; this.mDown.uniforms.tex.value = a.texture; this.mDown.uniforms.px.value.set(1 / a.width, 1 / a.height); this._fs(this.mDown, this.chain[i]); }
      for (let i = this.levels - 1; i > 0; i--) { const a = this.chain[i]; this.mUp.uniforms.tex.value = a.texture; this.mUp.uniforms.px.value.set(0.5 / a.width, 0.5 / a.height); this.mUp.uniforms.k.value = i > 2 ? 0.75 : 0.9; this._fs(this.mUp, this.chain[i - 1]); }
    }
    const u = this.mFinal.uniforms;
    u.tex.value = this.rt.texture; u.bloom.value = this.chain[0].texture; u.uvs.value.set(ux, uy); u.px.value.set(1 / this.W, 1 / this.H);
    u.exposure.value = this.exposure; u.bloomK.value = this.bloomOn ? 0.34 : 0; u.sharp.value = 0.16 + (1 - s) * 0.7;
    u.hurt.value = this.hurt; u.od.value = this.overdrive; u.fade.value = this.fade; u.t.value = (performance.now() * 0.06) % 997; u.speed.value = this.speed;
    this._fs(this.mFinal, null);
  }
}
