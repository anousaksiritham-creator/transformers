import * as THREE from 'three';
import { hook, shared } from './core/Surface.js';

/** Uniforms the game drives at run time. */
export const cityU = {
  uBlob: { value: Array.from({ length: 10 }, () => new THREE.Vector4(0, 0, 0, 0)) }, // contact shadows: x, z, radius, strength
  uArena: { value: new THREE.Vector4(1, 0.35, 0.08, 0.6) },                           // boss arena line colour + intensity
  uPulse: { value: new THREE.Vector4(0, 0, -1, 0) },                                  // ground shockwave: x, z, radius, strength
};

const COMMON = `
  uniform float uNight; 
  float h1( vec2 p ){ vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
  // Street lamps stand every 31.25 m on both kerbs of every road
  float lampPool( vec3 P ){
    vec2 k = clamp( floor( P.xz / 125.0 + 0.5 ), -5.0, 5.0 ); vec2 d = P.xz - k * 125.0;
    vec2 m = mod( P.xz, 31.25 ) - 15.625; vec2 a = vec2( abs( d.x ) - 9.4, m.y ), b = vec2( abs( d.y ) - 9.4, m.x );
    float s = 0.0;
    if ( abs( P.z ) < 740.0 ) s += exp( - dot( a, a ) / 62.0 );
    if ( abs( P.x ) < 740.0 ) s += exp( - dot( b, b ) / 62.0 );
    return s;
  }
  vec3 lampTint( vec3 P ){ return P.x < -375.0 ? vec3( 1.0, 0.62, 0.30 ) : P.z > 375.0 ? vec3( 0.45, 0.82, 1.0 ) : P.x > 375.0 ? vec3( 1.0, 0.70, 0.42 ) : vec3( 1.0, 0.84, 0.64 ); }
`;

/* ------------------------------------------------------------------ */
/* Ground, lots, decks, concrete                                       */
/* ------------------------------------------------------------------ */
export function groundMaterial() {
  const M = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0 });
  return hook(M, 'city-ground', (sh) => {
    Object.assign(sh.uniforms, cityU);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 aInfo; varying vec4 vInfo; varying vec3 vNW;`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vInfo = aInfo; vNW = normal;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <lights_pars_begin>', `#include <lights_pars_begin>
      varying vec4 vInfo; varying vec3 vNW; uniform vec4 uBlob[ 10 ]; uniform vec4 uArena; uniform vec4 uPulse; ${COMMON}
      float gRough, gMetal; vec3 gEmit; float gBump;
      float ln( float x, float w ){ float f = max( fwidth( x ), 1e-4 ); return ( 1.0 - smoothstep( w - f * 0.5, w + f, abs( x ) ) ) * min( 1.0, w * 2.0 / f ); }
      // Paint coverage of a road surface: lat = metres from the centre line, al = metres along, di = metres to the junction
      vec2 paint( float lat, float al, float di ){
        float a = abs( lat ), w = 0.0, y = 0.0, open = step( 6.4, di );
        y += ( ln( a - 0.28, 0.075 ) ) * open;
        w += ln( a - 11.1, 0.08 ) * open;
        float ds = mod( al, 9.0 ); w += ln( a - 5.8, 0.075 ) * step( ds, 3.2 ) * open;
        if ( di > 1.2 && di < 4.6 && a < 11.4 ) w += step( 0.5, fract( lat / 1.3 ) ) * 0.9;
        w += ( di > 5.4 && di < 5.95 && a < 11.2 && a > 0.5 ) ? 0.85 : 0.0;
        return vec2( min( w, 1.0 ), min( y, 1.0 ) );
      }
      vec3 asphalt( vec2 p, float lat, out float ro ){
        float n = texture2D( uNoise, p * 0.021 ).r, m = texture2D( uNoise, p * 0.31 ).g, f = texture2D( uNoise, p * 1.9 ).g;
        vec3 c = vec3( 0.066, 0.069, 0.075 ) * ( 0.72 + 0.35 * n + 0.42 * ( f - 0.3 ) + 0.22 * m );
        float patchy = step( 0.86, h1( floor( p / vec2( 7.0, 11.0 ) ) ) ); c *= 1.0 - patchy * 0.24;
        float seam = texture2D( uNoise, p * 0.09 ).b; c *= 1.0 - 0.45 * smoothstep( 0.3, 0.9, seam );
        c *= 1.0 - 0.16 * exp( - pow( abs( abs( lat ) - 3.1 ) - 0.9, 2.0 ) * 3.0 );   // wheel tracks
        float wet = smoothstep( 0.60, 0.70, texture2D( uNoise, p * 0.013 + 0.37 ).a );
        ro = mix( 0.90 - 0.18 * n, 0.12, wet * ( 0.55 + 0.45 * uNight ) ); ro = mix( ro, ro * 0.62, uNight );
        c *= 1.0 - wet * 0.42; return c;
      }
      vec3 tiles( vec2 p, float s, vec3 c ){ vec2 q = p / s; vec2 g = abs( fract( q ) - 0.5 ); float f = max( fwidth( q.x ), fwidth( q.y ) );
        float j = smoothstep( 0.5 - 0.02 - f, 0.5 - 0.005, max( g.x, g.y ) ) * clamp( 0.25 / ( f * 6.0 + 0.1 ), 0.0, 1.0 );
        return c * ( 0.90 + 0.16 * h1( floor( q ) ) * clamp( 1.0 - f * 2.0, 0.0, 1.0 ) ) * ( 1.0 - 0.45 * j ); }
      vec3 techFloor( vec2 p, vec3 lineC ){
        vec3 c = tiles( p, 4.0, vec3( 0.115, 0.125, 0.14 ) ); c = tiles( p + 1.0, 1.0, c * 1.02 );
        vec2 q = p / 16.0; vec2 id = floor( q ); vec2 g = ( fract( q ) - 0.5 ) * 16.0; float r = h1( id );
        float l = r < 0.5 ? ln( g.x, 0.09 ) : ln( g.y, 0.09 ); l *= step( r, 0.86 );
        float fl = 0.35 + 0.65 * pow( 0.5 + 0.5 * sin( ( r < 0.5 ? p.y : p.x ) * 0.16 - uTime * 2.6 + r * 40.0 ), 8.0 );
        gEmit += lineC * l * fl * 1.7; return c; }`)
      .replace('#include <color_fragment>', `
        gRough = 0.9; gMetal = 0.0; gEmit = vec3( 0.0 ); gBump = 0.10;
        vec3 P = vWPos; int kind = int( vInfo.x + 0.5 ); int st = int( vInfo.y + 0.5 ); vec3 col = vec3( 0.3 );
        vec2 lk = clamp( floor( P.xz / 125.0 + 0.5 ), -5.0, 5.0 ); vec2 ld = P.xz - lk * 125.0; vec2 la = abs( ld );
        vec2 ac = P.xz - vec2( 0.0, 562.5 );
        bool arena = P.y < 0.5 && abs( ac.x ) < 238.0 && P.z > 387.0 && abs( P.z ) < 750.0;
        vec3 cy = vec3( 0.05, 0.75, 1.0 );
        if ( arena && kind < 2 ) {
          float r = length( ac ); float an = atan( ac.y, ac.x );
          col = techFloor( P.xz, uArena.rgb * uArena.a * 0.55 ); gRough = 0.42; gMetal = 0.55;
          float w = 0.0; w += ln( r - 146.0, 0.55 ) + ln( r - 142.5, 0.12 ) + ln( r - 96.0, 0.14 ) + ln( r - 48.0, 0.14 ) + ln( r - 20.0, 0.35 );
          float sec = abs( fract( an / 6.28318 * 8.0 ) - 0.5 ) * 6.28318 / 8.0 * r; w += ln( sec, 0.13 ) * step( 20.0, r ) * step( r, 146.0 );
          float run = 0.45 + 0.55 * pow( 0.5 + 0.5 * sin( r * 0.12 - uTime * 3.0 ), 4.0 );
          gEmit += uArena.rgb * uArena.a * w * run * 3.0; col *= r < 20.0 ? 0.6 : 1.0;
        } else if ( kind == 0 ) {
          bool rz = la.x < 12.0 && abs( P.z ) < 750.0, rx = la.y < 12.0 && abs( P.x ) < 750.0;
          col = asphalt( P.xz, rz ? ld.x : ld.y, gRough );
          vec2 pt = vec2( 0.0 );
          if ( rz && ! rx ) pt = paint( ld.x, P.z, la.y - 12.0 ); else if ( rx && ! rz ) pt = paint( ld.y, P.x, la.x - 12.0 );
          float wear = smoothstep( 0.30, 0.52, texture2D( uNoise, P.xz * 0.17 ).g * 0.6 + texture2D( uNoise, P.xz * 0.9 ).r * 0.4 );
          col = mix( col, vec3( 0.55, 0.55, 0.52 ), pt.x * wear * 0.9 ); col = mix( col, vec3( 0.58, 0.36, 0.05 ), pt.y * wear );
          float mh = length( mod( P.xz + vec2( 3.0, 21.0 ), vec2( 125.0, 62.5 ) ) - vec2( 6.0, 30.0 ) ); col = mix( col, vec3( 0.04 ), smoothstep( 0.55, 0.5, mh ) * 0.8 );
          float edge = min( la.x, la.y ); col *= ( rz || rx ) ? 1.0 - 0.35 * smoothstep( 10.9, 12.0, edge ) : 0.8;
        } else if ( kind == 1 ) {
          float e = min( la.x, la.y ) - 12.0;
          if ( vNW.y < 0.5 ) { col = vec3( 0.27, 0.27, 0.265 ); }
          else if ( e < 0.32 ) { col = tiles( P.xz, 2.0, vec3( 0.36, 0.36, 0.35 ) ); }
          else if ( e < 5.4 ) { col = tiles( P.xz, 1.25, vec3( 0.235, 0.235, 0.23 ) ); gRough = 0.78; }
          else if ( st == 0 ) { col = tiles( P.xz, 2.5, vec3( 0.30, 0.29, 0.275 ) ); col = tiles( P.xz + 0.6, 10.0, col ); gRough = 0.6; }
          else if ( st == 1 ) { col = asphalt( P.xz, 9.0, gRough ) * 1.25; vec2 b = vec2( mod( P.x, 3.2 ) - 1.6, mod( P.z, 18.0 ) - 9.0 ); col = mix( col, vec3( 0.5 ), ln( b.x, 0.05 ) * step( abs( b.y ), 2.6 ) * 0.6 ); }
          else if ( st == 2 ) { float n = texture2D( uNoise, P.xz * 0.05 ).r, m = texture2D( uNoise, P.xz * 0.8 ).g; col = mix( vec3( 0.045, 0.085, 0.022 ), vec3( 0.095, 0.115, 0.035 ), n ) * ( 0.55 + 0.9 * m ); gRough = 1.0; gBump = 0.35; }
          else if ( st == 3 ) { col = tiles( P.xz, 6.25, vec3( 0.205, 0.20, 0.19 ) ); col *= 1.0 - 0.45 * smoothstep( 0.45, 0.8, texture2D( uNoise, P.xz * 0.016 ).r ); gRough = 0.8; }
          else { col = techFloor( P.xz, cy ); gRough = 0.45; gMetal = 0.5; }
        } else if ( kind == 2 ) {
          if ( vNW.y > 0.5 ) { col = asphalt( vInfo.zw + 40.0, vInfo.z, gRough ) * 1.12; vec2 pt = paint( vInfo.z, vInfo.w, 99.0 ); col = mix( col, vec3( 0.55, 0.55, 0.52 ), pt.x * 0.85 ); col = mix( col, vec3( 0.58, 0.36, 0.05 ), pt.y * 0.9 );
            col *= 1.0 - 0.6 * ln( mod( vInfo.w, 25.0 ) - 12.5, 0.12 ); }
          else col = vec3( 0.26 );
        } else if ( kind == 3 ) {
          vec2 uv = abs( vNW.y ) > 0.5 ? P.xz : vec2( abs( vNW.x ) > 0.6 ? P.z : P.x, P.y );
          float n = texture2D( uNoise, uv * 0.06 ).r, m = texture2D( uNoise, vec2( uv.x * 0.32, uv.y * 0.03 ) ).g;
          if ( st == 1 ) { col = vec3( 0.075, 0.082, 0.092 ) * ( 0.8 + 0.4 * n ); gRough = 0.5; gMetal = 0.75; }
          else if ( st == 2 ) { float s = step( 0.5, fract( ( uv.x + uv.y ) / 1.6 ) ); col = mix( vec3( 0.03 ), vec3( 0.70, 0.36, 0.02 ), s ) * ( 0.7 + 0.4 * n ); gRough = 0.6; }
          else { col = vec3( 0.29, 0.285, 0.275 ) * ( 0.72 + 0.35 * n ) * ( 0.80 + 0.3 * m ); vec2 j = abs( fract( uv / vec2( 5.0, 2.5 ) ) - 0.5 ); col *= 1.0 - 0.3 * smoothstep( 0.485, 0.5, max( j.x, j.y ) ); }
          if ( st == 3 ) { // tunnel lining: tiled walls with running light strips
            if ( vNW.y < -0.5 ) { float s = ln( abs( P.z + 625.0 ) - 6.0, 0.22 ) * step( fract( P.x / 12.0 ), 0.72 ); gEmit += vec3( 1.0, 0.86, 0.66 ) * s * 5.0; col *= 0.5 + 0.9 * exp( - pow( abs( P.z + 625.0 ) - 6.0, 2.0 ) * 0.12 ); }
            else { col = tiles( uv, 0.8, vec3( 0.36, 0.37, 0.37 ) ); gRough = 0.35; gEmit += cy * ln( P.y - 1.1, 0.06 ) * 2.2 + col * vec3( 1.0, 0.85, 0.66 ) * 0.42; }
          }
        } else if ( kind == 4 ) { // energy conduit
          float n = texture2D( uNoise, vInfo.zw * 0.3 ).g; col = vec3( 0.10, 0.108, 0.12 ) * ( 0.7 + 0.6 * n ); gRough = 0.35; gMetal = 0.85;
          float s = ln( vInfo.z, 0.16 ); float fl = 0.25 + 0.75 * pow( 0.5 + 0.5 * sin( vInfo.w * 0.35 - uTime * 6.0 ), 10.0 );
          vec3 ec = st == 1 ? vec3( 1.0, 0.36, 0.05 ) : cy; gEmit += ec * s * fl * 6.0; col = mix( col, vec3( 0.02 ), s );
          col *= 1.0 - 0.5 * ln( mod( vInfo.w, 4.0 ) - 2.0, 0.07 );
        } else { float n = texture2D( uNoise, P.xz * 0.004 ).r; col = mix( vec3( 0.07, 0.075, 0.06 ), vec3( 0.13, 0.12, 0.10 ), n ); }
        // Contact shadows under machines
        if ( vNW.y > 0.3 ) { float o = 1.0; for ( int i = 0; i < 10; i ++ ) { vec4 b = uBlob[ i ]; if ( b.w > 0.0 ) { float q = length( P.xz - b.xy ) / b.z; o *= 1.0 - b.w * exp( - q * q * 1.7 ); } } col *= o; gRough = mix( 1.0, gRough, o ); }
        if ( uPulse.w > 0.0 ) { float q = length( P.xz - uPulse.xy ) - uPulse.z; gEmit += vec3( 1.0, 0.42, 0.1 ) * exp( - q * q * 0.5 ) * uPulse.w * ( 0.4 + texture2D( uNoise, P.xz * 0.12 ).g ); }
        if ( uNight > 0.01 ) gEmit += col * lampTint( P ) * lampPool( P ) * uNight * 3.4 * exp( - max( P.y, 0.0 ) * 0.16 );
        diffuseColor.rgb = col;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( gRough, 0.05, 1.0 );')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gMetal;')
      .replace('#include <normal_fragment_maps>', `{ float fd = 1.0 - smoothstep( 25.0, 110.0, vViewPosition.z );
        if ( fd > 0.0 && vNW.y > 0.4 ) { vec2 g = texture2D( uNoise, vWPos.xz * 0.77 ).rg + texture2D( uNoise, vWPos.xz * 2.3 ).gr * 0.6 - 0.8; normal = normalize( normal + mat3( viewMatrix ) * vec3( g.x, 0.0, g.y ) * gBump * fd * smoothstep( 0.1, 0.5, gRough ) ); } }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += gEmit;');
  });
}

/* ------------------------------------------------------------------ */
/* Facades: one unit box, thousands of buildings                       */
/* ------------------------------------------------------------------ */
export function facadeMaterial() {
  const M = new THREE.MeshStandardMaterial();
  return hook(M, 'city-facade', (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      attribute vec3 iSize; attribute vec4 iFac; attribute vec3 iCol;
      varying vec3 vL, vNL, vVL, vCol; flat varying vec3 vSz; flat varying vec4 vFac;`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vL = position * iSize; vNL = normal; vSz = iSize; vFac = iFac; vCol = iCol;
      { vec3 w = ( modelMatrix * instanceMatrix * vec4( position, 1.0 ) ).xyz - cameraPosition; vVL = vec3( dot( normalize( instanceMatrix[ 0 ].xyz ), w ), dot( normalize( instanceMatrix[ 1 ].xyz ), w ), dot( normalize( instanceMatrix[ 2 ].xyz ), w ) ); }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vL, vNL, vVL, vCol; flat varying vec3 vSz; flat varying vec4 vFac; ${COMMON}
      float gRough, gMetal; vec3 gEmit;
      vec3 hue( float h ){ return h < 0.2 ? vec3( 0.05, 0.75, 1.0 ) : h < 0.4 ? vec3( 1.0, 0.36, 0.05 ) : h < 0.6 ? vec3( 0.95, 0.12, 0.42 ) : h < 0.8 ? vec3( 0.25, 1.0, 0.62 ) : vec3( 0.62, 0.36, 1.0 ); }`)
      .replace('#include <color_fragment>', `
        gRough = 0.8; gMetal = 0.0; gEmit = vec3( 0.0 ); vec3 P = vWPos; int st = int( vFac.x + 0.5 ); float seed = vFac.y; vec3 col = vCol;
        float H = vSz.y, y = vL.y;
        if ( abs( vNL.y ) > 0.5 ) {
          float n = texture2D( uNoise, vL.xz * 0.05 + seed ).r, m = texture2D( uNoise, vL.xz * 0.7 ).g;
          col = st == 7 ? vCol * ( 0.8 + 0.3 * n ) : vec3( 0.13, 0.13, 0.128 ) * ( 0.6 + 0.6 * n + 0.3 * m ); gRough = 0.95;
          vec2 j = abs( fract( vL.xz / 6.0 ) - 0.5 ); col *= 1.0 - 0.25 * smoothstep( 0.48, 0.5, max( j.x, j.y ) );
        } else {
          bool sx = abs( vNL.x ) > 0.5; float W = sx ? vSz.z : vSz.x; vec2 uv = vec2( sx ? vL.z : vL.x, y ); vec3 vv = sx ? vVL.zyx : vVL.xyz; float sgn = sx ? vNL.x : vNL.z;
          vec2 t = vv.xy / max( - vv.z * sgn, 0.12 * length( vv ) );
          float n = texture2D( uNoise, uv * 0.035 + seed ).r, str = texture2D( uNoise, vec2( uv.x * 0.21 + seed, uv.y * 0.012 ) ).g, fn = texture2D( uNoise, uv * 0.6 ).g;
          col *= ( 0.80 + 0.28 * n ) * ( 0.84 + 0.26 * str ) * ( 0.93 + 0.14 * fn );
          if ( st == 7 ) { gRough = 0.55; gMetal = 0.35; }                               // plain trim
          else if ( st == 3 ) {                                                         // corrugated industrial cladding
            float r = fract( uv.x / 0.9 ); float fw = fwidth( uv.x / 0.9 ); col *= mix( 0.62 + 0.55 * smoothstep( 0.0, 0.25, r ) * smoothstep( 0.62, 0.5, r ), 0.86, clamp( fw * 2.0, 0.0, 1.0 ) );
            col *= 1.0 - 0.5 * smoothstep( 0.46, 0.75, texture2D( uNoise, vec2( uv.x * 0.09, uv.y * 0.018 ) + seed ).r ); gRough = 0.62; gMetal = 0.4;
            float b = y - H * 0.72; if ( H > 9.0 && abs( b ) < 1.1 ) { float c = fract( uv.x / 4.0 ); if ( c > 0.1 && c < 0.9 ) { float q = h1( vec2( floor( uv.x / 4.0 ), seed * 91.0 ) ); col = vec3( 0.03, 0.045, 0.05 ); gRough = 0.12; gMetal = 0.8; gEmit += vec3( 1.0, 0.66, 0.32 ) * step( 0.45, q ) * uNight * 1.5; } }
            float dr = fract( uv.x / 14.0 ); if ( y < 5.2 && dr > 0.3 && dr < 0.7 && W > 14.0 ) { col = vec3( 0.16, 0.17, 0.18 ) * ( 0.75 + 0.4 * step( 0.5, fract( y / 0.55 ) ) ); }
            if ( y < 1.3 ) col = mix( vec3( 0.02 ), vec3( 0.6, 0.32, 0.02 ), step( 0.5, fract( ( uv.x + y ) / 1.8 ) ) ) * 0.8;
          } else {
            vec2 cs = st == 0 ? vec2( 1.7, 3.8 ) : st == 1 ? vec2( 3.3, 3.7 ) : st == 2 ? vec2( 5.6, 3.6 ) : st == 4 ? vec2( 4.2, 3.3 ) : vec2( 2.4, 7.6 );
            vec2 hs = st == 0 ? vec2( 0.47, 0.44 ) : st == 1 ? vec2( 0.33, 0.30 ) : st == 2 ? vec2( 0.485, 0.27 ) : st == 4 ? vec2( 0.30, 0.33 ) : vec2( 0.44, 0.46 );
            float D = st == 0 ? 0.14 : st == 5 ? 0.30 : 0.42; float g0 = 0.0; bool shop = y < 5.0 && H > 8.0 && st != 5;
            if ( shop ) { cs = vec2( 6.2, 5.0 ); hs = vec2( 0.44, 0.39 ); D = 0.7; } else if ( H > 8.0 && st != 5 ) g0 = 5.0;
            cs.x = W / max( 1.0, floor( W / cs.x ) ); cs.y = shop ? 5.0 : ( H - g0 ) / max( 1.0, floor( ( H - g0 ) / cs.y ) );
            vec2 q = vec2( uv.x + W * 0.5, y - g0 ) / cs; vec2 id = floor( q ); vec2 f = ( fract( q ) - 0.5 ) * cs; vec2 hw = hs * cs;
            vec2 fw = fwidth( q ); float far = clamp( max( fw.x, fw.y ) * 2.2 - 0.35, 0.0, 1.0 );
            float r1 = h1( id + seed * 57.0 + floor( vNL.xz + 0.5 ) * 13.0 ), r2 = h1( id.yx + seed * 31.0 );
            float lit = step( shop ? 0.18 : st == 5 ? 0.72 : 0.60, r1 ); vec3 lc = mix( vec3( 1.0, 0.70, 0.40 ), vec3( 0.72, 0.86, 1.0 ), step( 0.62, r2 ) ); if ( shop ) lc = mix( lc, hue( r2 ), 0.55 );
            vec3 wall = col; gRough = st == 5 ? 0.4 : 0.78; gMetal = st == 5 ? 0.6 : st == 0 ? 0.35 : 0.05;
            vec3 glass = mix( vec3( 0.065, 0.10, 0.13 ), vCol * 0.32, 0.4 ); if ( st == 0 ) glass *= 0.8 + 0.5 * r2;
            vec2 a = abs( f ) - hw; float inside = step( max( a.x, a.y ), 0.0 );
            vec2 fg = f + t * D; vec2 ag = abs( fg ) - hw; float pane = inside * step( max( ag.x, ag.y ), 0.0 );
            vec3 nearC = wall; float nr = gRough, nm = gMetal; vec3 ne = vec3( 0.0 );
            nearC *= 1.0 - 0.35 * smoothstep( 0.5, 0.0, max( a.x, a.y ) ) * ( 1.0 - inside );
            if ( inside > 0.5 ) { nearC = wall * 0.42; if ( pane > 0.5 ) {
                nearC = glass; nr = 0.06 + 0.05 * r2; nm = 0.88;
                vec2 rm = fg + t * 3.2; float back = smoothstep( 0.0, 1.0, 0.5 + rm.y / cs.y * 0.6 );             // cheap room depth: ceiling lights read brighter
                float bl = step( fg.y / hw.y, 1.0 - 1.7 * h1( id * 1.7 + seed ) * step( 0.6, r2 ) );
                float mul = st == 0 || st == 5 || shop ? 1.0 : 1.0 - 0.7 * step( abs( fg.x ), 0.05 );
                float it = shop ? 1.7 : 0.35 + 0.95 * r2; ne = lc * lit * it * ( 0.35 + 0.65 * back ) * mix( 0.55, 1.0, bl ) * mul * ( 0.10 + 1.25 * uNight );
                nearC *= mul; } }
            else if ( st == 2 && ! shop ) nearC *= 0.92 + 0.14 * step( 0.0, f.y );
            float cov = hs.x * hs.y * 4.0; vec3 farE = mix( vec3( 1.0, 0.72, 0.44 ), vec3( 0.72, 0.86, 1.0 ), 0.4 ) * cov * 0.26 * ( 0.06 + uNight );
            col = mix( nearC, mix( wall, glass, cov ), far ); gRough = mix( nr, mix( nr, 0.35, cov ), far ); gMetal = mix( nm, mix( gMetal, 0.6, cov ), far ); gEmit = mix( ne, farE * ( 0.6 + 0.8 * h1( floor( q / 6.0 ) + seed ) ), far );
            if ( shop && f.y > hw.y && f.y < hw.y + 0.42 ) { col = vec3( 0.03 ); gEmit += hue( fract( seed * 7.3 + id.x * 0.37 ) ) * step( 0.35, r1 ) * ( 0.7 + 2.2 * uNight ) * ( 1.0 - far ); }
          }
          if ( vFac.w > 0.0 ) { // light seams: crown band and vertical corner strips
            vec3 hc = hue( vFac.z ); float e = W * 0.5 - abs( uv.x ); float f2 = max( fwidth( uv.x ), fwidth( uv.y ) );
            float s = smoothstep( 0.35 + f2, 0.18, abs( e - 0.7 ) ) + smoothstep( 0.5 + f2, 0.25, abs( H - y - 1.0 ) );
            if ( st == 5 ) s += smoothstep( 0.2 + f2, 0.08, abs( mod( y, 22.8 ) - 11.4 ) ) * 0.8;
            gEmit += hc * min( s, 1.0 ) * vFac.w * ( 0.5 + 2.2 * uNight );
          }
          if ( uNight > 0.01 ) gEmit += col * ( 1.0 - gMetal ) * lampTint( P ) * ( lampPool( P ) * 1.7 + 0.16 ) * uNight * exp( - max( P.y, 0.0 ) * 0.11 );
          col *= 0.62 + 0.38 * smoothstep( 0.0, 5.0, P.y );                               // street level occlusion
        }
        diffuseColor.rgb = col;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( gRough, 0.04, 1.0 );')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gMetal;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += gEmit;');
  });
}

/* ------------------------------------------------------------------ */
export function waterMaterial() {
  const M = new THREE.MeshStandardMaterial({ color: 0x0b1c22, roughness: 0.07, metalness: 0.25 });
  return hook(M, 'city-water', (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `{
      vec2 p = vWPos.xz; vec2 a = texture2D( uNoise, p * 0.021 + vec2( uTime * 0.012, uTime * 0.007 ) ).rg + texture2D( uNoise, p * 0.067 - vec2( uTime * 0.017, - uTime * 0.012 ) ).gr * 0.6 - 0.8;
      normal = normalize( normal + mat3( viewMatrix ) * vec3( a.x, 0.0, a.y ) * 0.42 ); }`);
  });
}

/** Emissive sign faces that sample one procedurally painted atlas. */
export function signMaterial(atlas) {
  const M = new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.35, metalness: 0.2 });
  return hook(M, 'city-sign', (sh) => {
    sh.uniforms.uAtlas = { value: atlas };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 iUv; attribute float iSeed; varying vec2 vSu; varying float vSeed; varying float vFace;`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vSu = iUv.xy + vec2( position.x + 0.5, position.y + 0.5 ) * iUv.zw; vSeed = iSeed; vFace = step( 0.5, normal.z );`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D uAtlas; uniform float uNight; varying vec2 vSu; varying float vSeed; varying float vFace;`)
      .replace('#include <emissivemap_fragment>', `{
        vec3 c = texture2D( uAtlas, vSu ).rgb; c = pow( c, vec3( 2.2 ) );
        float fl = vSeed > 0.86 ? step( 0.12, fract( sin( floor( uTime * 11.0 ) * 12.9 + vSeed * 99.0 ) * 43758.5 ) ) : 1.0;
        float scan = 0.88 + 0.12 * sin( vSu.y * 900.0 );
        totalEmissiveRadiance += c * vFace * fl * scan * ( 1.0 + 2.1 * uNight ); }`);
  });
}
void shared;
