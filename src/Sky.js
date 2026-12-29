import * as THREE from 'three';
import { shared } from './core/Surface.js';
import { damp, lerp } from './core/math.js';

/* Two complete lighting set-ups; everything in between is interpolated. */
const DAY = {
  dir: new THREE.Vector3(-0.52, 0.56, 0.42).normalize(), sun: new THREE.Color(1.0, 0.86, 0.68), sunI: 4.9, amb: 1.45,
  zen: new THREE.Color(0.105, 0.225, 0.47), hor: new THREE.Color(0.60, 0.66, 0.72), fog: new THREE.Color(0.50, 0.57, 0.64), glow: new THREE.Color(0.50, 0.30, 0.12),
  dens: 0.00115, cloud: 0.36, exposure: 0.98, cloudC: new THREE.Color(1.25, 1.16, 1.06), cloudS: new THREE.Color(0.42, 0.47, 0.56),
};
const NIGHT = {
  dir: new THREE.Vector3(0.45, 0.62, -0.38).normalize(), sun: new THREE.Color(0.55, 0.70, 1.0), sunI: 0.85, amb: 1.3,
  zen: new THREE.Color(0.006, 0.011, 0.026), hor: new THREE.Color(0.040, 0.052, 0.082), fog: new THREE.Color(0.030, 0.042, 0.068), glow: new THREE.Color(0.03, 0.045, 0.07),
  dens: 0.0014, cloud: 0.12, exposure: 1.18, cloudC: new THREE.Color(0.055, 0.062, 0.088), cloudS: new THREE.Color(0.016, 0.02, 0.034),
};

export class Sky {
  constructor(scene, renderer) {
    this.scene = scene; this.R = renderer; this.k = 0; this.target = 0;
    this.near = 62; this.shadowSize = 2048;
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -0.0002; this.sun.shadow.normalBias = 0.06; this.sun.shadow.radius = 1.6;
    this.setShadowRadius(62);
    scene.add(this.sun, this.sun.target);
    scene.fog = new THREE.FogExp2(0x8899aa, 0.001);

    this.u = {
      zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, fogC: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, glow: { value: new THREE.Color() },
      cC: { value: new THREE.Color() }, cS: { value: new THREE.Color() }, disc: { value: 1 },
      uSunDir: shared.uSunDir, uTime: shared.uTime, uNoise: shared.uNoise, uNight: shared.uNight,
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
      vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4( mat3( modelViewMatrix ) ) * vec4( position, 1.0 ); gl_Position = p.xyww; }`,
      fragmentShader: `varying vec3 vD; uniform vec3 zen, hor, fogC, sunC, glow, cC, cS; uniform vec3 uSunDir; uniform float uTime, uNight, disc; uniform sampler2D uNoise;
        float hash( vec3 p ){ p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
        void main(){
          vec3 d = normalize( vD ); float y = max( d.y, 0.0 );
          vec3 c = mix( hor, zen, 1.0 - exp( - y * 3.6 ) );
          float sd = max( dot( d, uSunDir ), 0.0 );
          c += glow * ( pow( sd, 6.0 ) * 0.9 + pow( sd, 48.0 ) * 1.4 );
          // stars
          if ( uNight > 0.02 ) { vec3 g = floor( d * 210.0 ); float h = hash( g ); vec3 f = fract( d * 210.0 ) - 0.5; float s = step( 0.9965, h ) * smoothstep( 0.24, 0.0, length( f ) );
            c += s * uNight * ( 0.35 + 0.65 * sin( uTime * 1.6 + h * 900.0 ) * 0.5 + 0.3 ) * vec3( 0.75, 0.85, 1.0 ) * smoothstep( 0.05, 0.3, d.y ); }
          float cov = 0.0;
          if ( d.y > 0.015 ) { // two drifting cloud decks on a curved plane
            vec2 p = d.xz / ( d.y + 0.11 ); vec2 w = vec2( uTime * 0.0021, uTime * 0.0012 );
            float a = texture2D( uNoise, p * 0.055 + w ).r * 0.62 + texture2D( uNoise, p * 0.17 + w * 2.1 ).r * 0.27 + texture2D( uNoise, p * 0.61 + w * 3.0 ).g * 0.11;
            float b = texture2D( uNoise, ( p + uSunDir.xz * 0.35 ) * 0.055 + w ).r * 0.62 + texture2D( uNoise, ( p + uSunDir.xz * 0.2 ) * 0.17 + w * 2.1 ).r * 0.27 + 0.055;
            cov = smoothstep( 0.50, 0.68, a ) * smoothstep( 0.015, 0.16, d.y );
            float li = clamp( ( a - b ) * 5.0 + 0.62, 0.0, 1.0 );
            vec3 cl = mix( cS, cC, li ) + sunC * pow( sd, 9.0 ) * 0.35 * ( 1.0 - cov * 0.6 );
            c = mix( c, cl, cov * 0.88 );
          }
          c += sunC * disc * ( smoothstep( 0.99965, 0.99985, sd ) * mix( 26.0, 5.0, uNight ) + pow( sd, 900.0 ) * mix( 1.6, 0.5, uNight ) ) * ( 1.0 - cov * 0.92 );
          // horizon haze equals the distance fog so the city melts into the sky
          float hz = exp( - max( d.y, 0.0 ) * 11.0 ); c = mix( c, fogC + glow * pow( sd, 6.0 ), hz * 0.92 );
          if ( d.y < 0.0 ) c = mix( c, fogC * 0.72, smoothstep( 0.0, -0.25, d.y ) );
          gl_FragColor = vec4( c, 1.0 );
        }`,
    });
    this.dome = new THREE.Mesh(new THREE.IcosahedronGeometry(1000, 4), mat);
    this.dome.frustumCulled = false; this.dome.renderOrder = 10; this.dome.matrixAutoUpdate = false;
    scene.add(this.dome);

    this.farCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 10, 3000);
    this.farRT = null; this.farMat = new THREE.MeshDepthMaterial();
    this.envs = [null, null];
    this.apply(0);
  }

  setShadowRadius(r) {
    this.near = r; const c = this.sun.shadow.camera; Object.assign(c, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 420 }); c.updateProjectionMatrix();
    shared.uNearShadow.value.w = r;
  }
  setShadowQuality(size, radius) {
    if (this.sun.shadow.mapSize.x !== size) { this.sun.shadow.mapSize.set(size, size); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; } }
    this.setShadowRadius(radius); this.sun.shadow.normalBias = 0.035 + (radius / size) * 0.9;
  }

  /** k: 0 day .. 1 night */
  apply(k) {
    this.k = k; const D = DAY, N = NIGHT, u = this.u;
    const half = k < 0.5 ? D : N;
    shared.uSunDir.value.copy(half.dir);
    const dip = Math.abs(k - 0.5) * 2;                         // sun fades out, moon fades in: no light swings across the city
    this.sun.color.copy(half.sun); this.sun.intensity = half.sunI * dip * dip;
    u.zen.value.lerpColors(D.zen, N.zen, k); u.hor.value.lerpColors(D.hor, N.hor, k); u.fogC.value.lerpColors(D.fog, N.fog, k); u.glow.value.lerpColors(D.glow, N.glow, k).multiplyScalar(dip);
    u.sunC.value.copy(half.sun).multiplyScalar(dip); u.cC.value.lerpColors(D.cloudC, N.cloudC, k); u.cS.value.lerpColors(D.cloudS, N.cloudS, k);
    this.scene.fog.color.copy(u.fogC.value); this.scene.fog.density = lerp(D.dens, N.dens, k);
    shared.uSunFog.value.copy(u.glow.value); shared.uNight.value = k; shared.uCloud.value = lerp(D.cloud, N.cloud, k);
    this.R.exposure = lerp(D.exposure, N.exposure, k);
    this.scene.environmentIntensity = lerp(D.amb, N.amb, k) * (0.35 + 0.65 * dip);
    const e = this.envs[k < 0.5 ? 0 : 1]; if (e) this.scene.environment = e.texture;
  }

  set(night, now = false) { this.target = night ? 1 : 0; if (now) { this.apply(this.target); this.bakeFar(); } }
  get isNight() { return this.target > 0.5; }

  /** Pre-filter the real city around a point as reflection environment, once per lighting mode. */
  bakeEnvironment(hide, x, y, z) {
    const r = this.R.r, back = this.k, vis = hide.map((o) => o.visible); hide.forEach((o) => { o.visible = false; });
    const pm = new THREE.PMREMGenerator(r);
    this.u.disc.value = 0.25; const cast = this.sun.castShadow; this.sun.castShadow = false;
    for (const k of [0, 1]) {
      this.apply(k); this.bakeFar();
      // First bounce uses the sky only, the second one sees the lit city
      const only = new THREE.Scene(); only.add(this.dome); const sky = pm.fromScene(only, 0.02, 0.5, 2600, { size: 128 }); this.scene.add(this.dome);
      this.scene.environment = sky.texture;
      const rt = pm.fromScene(this.scene, 0.01, 0.5, 2600, { size: 256, position: new THREE.Vector3(x, y, z) });
      sky.dispose();
      if (this.envs[k]) this.envs[k].dispose(); this.envs[k] = rt;
    }
    pm.dispose(); this.u.disc.value = 1; this.sun.castShadow = cast;
    hide.forEach((o, i) => { o.visible = vis[i]; });
    this.apply(back); this.bakeFar();
  }

  /** Static sun shadow of the whole city, rendered once per light direction. */
  bakeFar() {
    if (!this.casters) return;
    const size = this.farSize || 4096;
    if (!this.farRT || this.farRT.width !== size) {
      if (this.farRT) { this.farRT.depthTexture.dispose(); this.farRT.dispose(); }
      const dt = new THREE.DepthTexture(size, size, THREE.UnsignedIntType); dt.minFilter = dt.magFilter = THREE.NearestFilter;
      this.farRT = new THREE.WebGLRenderTarget(size, size, { depthTexture: dt, depthBuffer: true });
      shared.uFarShadow.value = dt;
    }
    const c = this.farCam, d = shared.uSunDir.value, R = 1060;
    c.left = -R; c.right = R; c.top = R * 0.86; c.bottom = -R * 0.86; c.near = 100; c.far = 2700; c.position.copy(d).multiplyScalar(1400); c.up.set(0, 1, 0); c.lookAt(0, 0, 0); c.updateProjectionMatrix(); c.updateMatrixWorld();
    const r = this.R.r, on = shared.uFarOn.value; shared.uFarOn.value = 0;
    const s = this._fs || (this._fs = new THREE.Scene()); const par = this.casters.map((o) => o.parent);
    this.casters.forEach((o) => s.add(o));
    const cul = this.casters.map((o) => o.frustumCulled); this.casters.forEach((o) => { o.frustumCulled = false; });
    const auto = r.shadowMap.needsUpdate, ac = r.autoClear; r.autoClear = true; r.shadowMap.needsUpdate = false;
    s.overrideMaterial = this.farMat; r.setRenderTarget(this.farRT); r.clear(); r.render(s, c); r.setRenderTarget(null); s.overrideMaterial = null;
    r.shadowMap.needsUpdate = auto; r.autoClear = ac;
    this.casters.forEach((o, i) => { o.frustumCulled = cul[i]; if (par[i]) par[i].add(o); });
    const m = shared.uFarShadowMat.value; m.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    shared.uFarOn.value = on || 1; this.farDir = this.k < 0.5 ? 0 : 1;
  }

  update(dt, focus, dirX, dirZ) {
    if (this.k !== this.target) {
      let k = damp(this.k, this.target, 1.6, dt); if (Math.abs(k - this.target) < 0.004) k = this.target;
      this.apply(k);
      if (this.farDir !== (k < 0.5 ? 0 : 1)) this.bakeFar();
    }
    // Near shadow follows the player, pushed towards the view and snapped to whole texels
    const r = this.near, s = this.sun, d = shared.uSunDir.value;
    const cx = focus.x + dirX * r * 0.45, cz = focus.z + dirZ * r * 0.45, cy = focus.y;
    const t = (r * 2) / s.shadow.mapSize.x, lc = s.shadow.camera;
    _x.set(d.z, 0, -d.x).normalize(); _y.crossVectors(d, _x).normalize();
    const px = Math.round((cx * _x.x + cy * _x.y + cz * _x.z) / t) * t, py = Math.round((cx * _y.x + cy * _y.y + cz * _y.z) / t) * t, pz = cx * d.x + cy * d.y + cz * d.z;
    s.target.position.set(0, 0, 0).addScaledVector(_x, px).addScaledVector(_y, py).addScaledVector(d, pz);
    s.position.copy(s.target.position).addScaledVector(d, 230); s.target.updateMatrixWorld(); s.updateMatrixWorld(); void lc;
    shared.uNearShadow.value.set(s.target.position.x, s.target.position.y, s.target.position.z, r);
  }
}
const _x = new THREE.Vector3(), _y = new THREE.Vector3();
