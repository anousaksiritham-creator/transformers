(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ar=`attached`,Eo=1e3,il=1001,_u=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,ne=33776,j=33777,re=33778,ie=33779,ae=35840,M=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,N=2303,ft=2400,pt=2401,mt=2402,P=3200,ht=`srgb`,gt=`srgb-linear`,F=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3;function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,I(...e))}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function sn(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new z,pn=new dn,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mn=new B,hn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_n=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?F:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:F,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=St(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new z,er=class e extends tn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=il,i=il,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=on(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Eo:e.x-=Math.floor(e.x);break;case il:e.x=e.x<0?0:1;break;case _u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Eo:e.y-=Math.floor(e.y);break;case il:e.y=e.y<0?0:1;break;case _u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=il,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=il,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},V=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*ee+s*te+c*ie,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*ee+d*te+f*ie,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*ee+h*te+g*ie,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*ee+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new z,sr=new V,cr=new z(0,0,0),lr=new z(1,1,1),ur=new z,dr=new z,fr=new z,pr=new V,mr=new dn,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new z,yr=new dn,br=new V,xr=new z,Sr=new z,Cr=new z,wr=new dn,Tr=new z(1,0,0),Er=new z(0,1,0),ei=new z(0,0,1),ti={type:`added`},ni={type:`removed`},ri={type:`childadded`,child:null},ii={type:`childremoved`,child:null},ai=!0,oi=!0,si=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new hr,r=new dn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new B}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=ai,this.matrixWorldAutoUpdate=oi,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(ei,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?L(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi=e}};si.DEFAULT_UP=new z(0,1,0);var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_n.workingColorSpace){return this.r=e,this.g=t,this.b=n,_n.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_n.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return _n.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=di[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return _n.workingToColorSpace(hi.copy(this),e),Math.round(sn(hi.r*255,0,255))*65536+Math.round(sn(hi.g*255,0,255))*256+Math.round(sn(hi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_n.workingColorSpace){return _n.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=ht){_n.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi),fi.s===0&&(fi.h=pi.h),pi.s===0&&(pi.h=fi.h);let n=cn(fi.h,pi.h,t),r=cn(fi.s,pi.s,t),i=cn(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new H;H.NAMES=di;var gi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new H(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},_i=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new z,yi=new z,bi=new z,xi=new z,Si=new z,Ci=new z,wi=new z,Ti=new z,Ei=new z,ea=new z,ta=new tr,na=new tr,ra=new tr,ia=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vi.subVectors(r,t),yi.subVectors(n,t),bi.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(yi),s=vi.dot(bi),c=yi.dot(yi),l=yi.dot(bi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xi.x),s.addScaledVector(a,xi.y),s.addScaledVector(o,xi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ta.setScalar(0),na.setScalar(0),ra.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,i.x),a.addScaledVector(na,i.y),a.addScaledVector(ra,i.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),yi.subVectors(e,t),vi.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),vi.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Si.subVectors(r,n),Ci.subVectors(i,n),Ti.subVectors(e,n);let s=Si.dot(Ti),c=Ci.dot(Ti);if(s<=0&&c<=0)return t.copy(n);Ei.subVectors(e,r);let l=Si.dot(Ei),u=Ci.dot(Ei);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Si,a);ea.subVectors(e,i);let f=Si.dot(ea),p=Ci.dot(ea);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ci,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Si,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sa):sa.fromBufferAttribute(r,t),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),ga.subVectors(this.max,ha),la.subVectors(e.a,ha),ua.subVectors(e.b,ha),da.subVectors(e.c,ha),!ba(ya,la,ua,da,ga)))return!1;fa.subVectors(ua,la),pa.subVectors(da,ua),ma.subVectors(la,da);let t=[0,-fa.z,fa.y,0,-pa.z,pa.y,0,-ma.z,ma.y,fa.z,0,-fa.x,pa.z,0,-pa.x,ma.z,0,-ma.x,-fa.y,fa.x,0,-pa.y,pa.x,0,-ma.y,ma.x,0];return ba(t,la,ua,da,ga)?(_a.crossVectors(fa,pa),t=[_a.x,_a.y,_a.z],ba(t,la,ua,da,ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new z,new z,new z,new z,new z,new z,new z,new z],sa=new z,ca=new aa,la=new z,ua=new z,da=new z,fa=new z,pa=new z,ma=new z,ha=new z,ga=new z,_a=new z,va=new z,ya=[1,0,0,0,1,0,0,0,1];function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){va.fromArray(e,a);let o=i.x*Math.abs(va.x)+i.y*Math.abs(va.y)+i.z*Math.abs(va.z),s=t.dot(va),c=n.dot(va),l=r.dot(va);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new z,Sa=new R,Ca=0,wa=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},eo=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new aa,no=new z,ro=new z,io=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new V,so=new si,co=new z,lo=new aa,uo=new aa,fo=new z,po=new z,mo=new z,ho=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,lo.min),mo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(lo.min,uo.min),mo.addVectors(lo.max,uo.max),lo.expandByPoint(po),lo.expandByPoint(mo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=new z,_o=new z,vo=new B,yo=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=go.subVectors(n,t).cross(_o.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(go),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vo.getNormalMatrix(e),r=this.coplanarPoint(go).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bo=0,xo=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},So=new z,Co=new z,wo=new z,To=new z,t=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,So)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=So.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(So.copy(this.origin).addScaledVector(this.direction,t),So.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Co.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(Co);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=To.dot(this.direction),s=-To.dot(wo),c=To.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Co).addScaledVector(wo,d),f}intersectSphere(e,t){if(e.radius<0)return null;So.subVectors(e.center,this.origin);let n=So.dot(this.direction),r=So.dot(So)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,So)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=ee-j*k,se=O-re*k,ce=A-j*ne,le=te-re*ne,ue=ce*se-le*oe,de=ae*le-M*ce,fe=oe*M-se*ae;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ie*(ue*D+de*k+fe*ne);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},es=class extends xo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ts=new V,ns=new t,rs=new io,is=new z,as=new z,os=new z,ss=new z,cs=new z,ls=new z,us=new z,ds=new R,fs=new R,ps=new R,ms=new tr,hs=new tr,gs=new z,_s=new z,vs=class extends si{constructor(e=new ho,t=new es){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){hs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ms.fromBufferAttribute(a[e],t),o?hs.addScaledVector(ms,r):hs.addScaledVector(ms.sub(n),r))}n.add(hs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere),rs.applyMatrix4(i),ns.copy(e.ray).recast(e.near),rs.containsPoint(ns.origin)===!1&&(ns.intersectSphere(rs,is)===null||ns.origin.distanceToSquared(is)>(e.far-e.near)**2)||(ts.copy(i).invert(),ns.copy(e.ray).applyMatrix4(ts),(n.boundingBox===null||ns.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ys(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ys(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ys(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ys(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ys(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,as),e.getVertexAttribute(`position`,c,os),e.getVertexAttribute(`position`,l,ss);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_s.copy(s),_s.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_s);return c<n.near||c>n.far?null:{distance:c,point:_s.clone(),object:e}}(e,t,n,r,as,os,ss,gs);if(u){let t=new z;ia.getBarycoord(gs,as,os,ss,t),i&&(e.getVertexAttribute(`uv`,s,ds),e.getVertexAttribute(`uv`,c,fs),e.getVertexAttribute(`uv`,l,ps),u.uv=new R().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ds),e.getVertexAttribute(`uv1`,c,fs),e.getVertexAttribute(`uv1`,l,ps),u.uv1=new R().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z)),o&&(e.getVertexAttribute(`normal`,s,cs),e.getVertexAttribute(`normal`,c,ls),e.getVertexAttribute(`normal`,l,us),u.normal=new z().addScaledVector(cs,t.x).addScaledVector(ls,t.y).addScaledVector(us,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};ia.getNormal(as,os,ss,n.normal),u.face=n,u.barycoord=t}return u}var bs=new tr,xs=new tr,Ss=new tr,Cs=new tr,ws=new tr,Ts=new z,Es=new io,ec=new V,tc=new t,nc=class extends vs{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ar,this.bindMatrix=new V,this.bindMatrixInverse=new V,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new aa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ts),this.boundingBox.expandByPoint(Ts)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new io),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ts),this.boundingSphere.expandByPoint(Ts)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(r),e.ray.intersectsSphere(Es)!==!1&&(ec.copy(r).invert(),tc.copy(e.ray).applyMatrix4(ec),this.boundingBox===null||tc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,tc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ws.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ws),n.x=ws.x,n.y=ws.y,n.z=ws.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xs.fromBufferAttribute(r.attributes.skinIndex,e),Ss.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(bs.copy(t),t.set(0,0,0,0)):(bs.set(t.x,t.y,t.z,1),t.set(0,0,0)),bs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ss.getComponent(e);if(r!==0){let i=xs.getComponent(e);Cs.copy(bs).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Cs,r)}}return t.isVector4&&(t.w=bs.w),t.applyMatrix4(this.bindMatrixInverse)}},rc=class extends si{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ic=class extends er{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ac=new V,oc=new V,sc=class e{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new V)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new V;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:oc;ac.multiplyMatrices(i,t[r]),ac.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ic(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new rc),this.bones.push(i),this.boneInverses.push(new V().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},cc=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lc=new V,uc=new V,dc=[],fc=new aa,pc=new V,mc=new vs,hc=new io,gc=class extends vs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lc),fc.copy(e.boundingBox).applyMatrix4(lc),this.boundingBox.union(fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lc),hc.copy(e.boundingSphere).applyMatrix4(lc),this.boundingSphere.union(hc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mc.geometry=this.geometry,mc.material=this.material,mc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(n),e.ray.intersectsSphere(hc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,lc),uc.multiplyMatrices(n,lc),mc.matrixWorld=uc,mc.raycast(e,dc);for(let e=0,n=dc.length;e<n;e++){let n=dc[e];n.instanceId=i,n.object=this,t.push(n)}dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ic(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_c=new io,vc=new R(.5,.5),yc=new z,bc=class{constructor(e=new yo,t=new yo,n=new yo,r=new yo,i=new yo,a=new yo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_c.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_c.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_c)}intersectsSprite(e){return _c.center.set(0,0,0),_c.radius=.7071067811865476+vc.distanceTo(e.center),_c.applyMatrix4(e.matrixWorld),this.intersectsSphere(_c)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yc.x=r.normal.x>0?e.max.x:e.min.x,yc.y=r.normal.y>0?e.max.y:e.min.y,yc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xc=new V,Sc=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bc),n[e].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cc=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wc=class extends er{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tc=class extends er{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ec=class extends Tc{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},el=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tl=class e extends ho{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nl=class e extends ho{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new eo(i,3)),this.setAttribute(`normal`,new eo(i.slice(),3)),this.setAttribute(`uv`,new eo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},rl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new R:new z);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(sn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(sn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var al=new z,ol=new z,sl=new n,cl=new n,ll=new n,ul=class extends rl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ol.subVectors(n[0],n[1]).add(n[0]),s=ol);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(al.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=al),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),sl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),cl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ll.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(sl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),cl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ll.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(sl.calc(o),cl.calc(o),ll.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=fl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=fl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Cl(o))}i.sort(yl);for(let e=0;e<i.length;e++)n=bl(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ml(a,o,n,s,c,l,0),o}function fl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=su(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=su(i/r|0,e[i],e[i+1],a);return a&&tu(a,a.next)&&(cu(a),a=a.next),a}function pl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(tu(n,n.next)||eu(n.prev,n,n.next)===0)){if(cu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ml(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Sl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?gl(e,r,i,a):hl(e))t.push(c.i,e.i,l.i),cu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=_l(pl(e),t),ml(e,t,n,r,i,a,2)):o===2&&vl(e,t,n,r,i,a):ml(pl(e),t,n,r,i,a,1);break}}}function hl(e){let t=e.prev,n=e.next;if(eu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Tl(r,o,i,s,a,c,p.x,p.y)&&eu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gl(e,t,n,r){let i=e.prev,a=e.next;if(eu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=Sl(f,p,t,n,r),_=Sl(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Tl(o,l,s,u,c,d,v.x,v.y)&&eu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Tl(o,l,s,u,c,d,y.x,y.y)&&eu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Tl(o,l,s,u,c,d,v.x,v.y)&&eu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Tl(o,l,s,u,c,d,y.x,y.y)&&eu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _l(e,t){let n=e;do{let r=n.prev,i=n.next.next;!tu(r,i)&&nu(r,n,n.next,i)&&au(r,i)&&au(i,r)&&(t.push(r.i,n.i,i.i),cu(n),cu(n.next),n=e=i),n=n.next}while(n!==e);return pl(n)}function vl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&El(o,e)){let s=ou(o,e);o=pl(o,o.next),s=pl(s,s.next),ml(o,t,n,r,i,a,0),ml(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function yl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function bl(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(tu(e,n))return n;do{if(tu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&wl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);au(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&xl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ou(n,e);return pl(r,r.next),pl(n,n.next)}function xl(e,t){return eu(e.prev,e,t.prev)<0&&eu(t.next,e,e.next)<0}function Sl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Cl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function wl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Tl(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&wl(e,t,n,r,i,a,o,s)}function El(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&nu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(au(e,t)&&au(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(eu(e.prev,e,t.prev)||eu(e,t.prev,t))||tu(e,t)&&eu(e.prev,e,e.next)>0&&eu(t.prev,t,t.next)>0)}function eu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function tu(e,t){return e.x===t.x&&e.y===t.y}function nu(e,t,n,r){let i=iu(eu(e,t,n)),a=iu(eu(e,t,r)),o=iu(eu(n,r,e)),s=iu(eu(n,r,t));return!!(i!==a&&o!==s||i===0&&ru(e,n,t)||a===0&&ru(e,r,t)||o===0&&ru(n,e,r)||s===0&&ru(n,t,r))}function ru(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function iu(e){return e>0?1:e<0?-1:0}function au(e,t){return eu(e.prev,e,e.next)<0?eu(e,t,e.next)>=0&&eu(e,e.prev,t)>=0:eu(e,t,e.prev)<0||eu(e,e.next,t)<0}function ou(e,t){let n=lu(e.i,e.x,e.y),r=lu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function su(e,t,n,r){let i=lu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function cu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function lu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var uu=class{static triangulate(e,t,n=2){return dl(e,t,n)}},du=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];fu(e),pu(n,e);let a=e.length;t.forEach(fu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,pu(n,t[e]);let o=uu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function fu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function pu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var mu=class e extends nl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hu=class e extends ho{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function gu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vu(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=gu(e[n]);for(let e in r)t[e]=r[e]}return t}function vu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}var bu={clone:gu,merge:r},xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cu=class extends xo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new V().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wu=class extends Cu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tu=class extends xo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eu=class extends Tu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ed=class extends xo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=P,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},td=class extends xo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var id=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ad=class extends id{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ft,endingEnd:ft}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},od=class extends id{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sd=class extends id{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cd=class extends id{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dd(n,t,g,y,r);i[p]=ld(x,o,_,b,m)}return i}};function ld(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ud(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ld(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ud(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nd(t,this.TimeBufferType),this.values=nd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nd(e.times,Array),values:nd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rd(e.settings)&&(n.settings={inTangents:nd(e.settings.inTangents,Array),outTangents:nd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case N:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return N}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rd(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rd(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function md(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fd.prototype.ValueTypeName=``,fd.prototype.TimeBufferType=Float32Array,fd.prototype.ValueBufferType=Float32Array,fd.prototype.DefaultInterpolation=ut;var hd=class extends fd{constructor(e,t,n){super(e,t,n)}};hd.prototype.ValueTypeName=`bool`,hd.prototype.ValueBufferType=Array,hd.prototype.DefaultInterpolation=lt,hd.prototype.InterpolantFactoryMethodLinear=void 0,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}};gd.prototype.ValueTypeName=`color`;var _d=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}};_d.prototype.ValueTypeName=`number`;var vd=class extends id{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},yd=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}};yd.prototype.ValueTypeName=`quaternion`,yd.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends fd{constructor(e,t,n){super(e,t,n)}};bd.prototype.ValueTypeName=`string`,bd.prototype.ValueBufferType=Array,bd.prototype.DefaultInterpolation=lt,bd.prototype.InterpolantFactoryMethodLinear=void 0,bd.prototype.InterpolantFactoryMethodSmooth=void 0;var xd=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}};xd.prototype.ValueTypeName=`vector`;var Sd=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cd=class extends Sd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wd=new V,Td=new z,Ed=new z,ef=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tf=new z,nf=new dn,rf=new z,af=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tf,nf,rf),rf.x===1&&rf.y===1&&rf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tf,nf,rf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tf,nf,rf),rf.x===1&&rf.y===1&&rf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tf,nf,rf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},of=new z,sf=new R,cf=new R,lf=class extends af{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){of.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(of.x,of.y).multiplyScalar(-e/of.z),of.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(of.x,of.y).multiplyScalar(-e/of.z)}getViewSize(e,t){return this.getViewBounds(e,sf,cf),t.subVectors(cf,sf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uf=class extends ef{constructor(){super(new lf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=an*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},df=class extends Sd{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new uf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ff=class extends ef{constructor(){super(new lf(90,1,.5,500)),this.isPointLightShadow=!0}},pf=class extends Sd{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ff}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mf=class extends af{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hf=class extends ef{constructor(){super(new mf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gf=class extends Sd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new hf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_f=class extends ho{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},vf=-90,yf=1,bf=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lf(vf,yf,e,t);r.layers=this.layers,this.add(r);let i=new lf(vf,yf,e,t);i.layers=this.layers,this.add(i);let a=new lf(vf,yf,e,t);a.layers=this.layers,this.add(a);let o=new lf(vf,yf,e,t);o.layers=this.layers,this.add(o);let s=new lf(vf,yf,e,t);s.layers=this.layers,this.add(s);let c=new lf(vf,yf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xf=class extends lf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cf=`[^\\[\\]\\.:\\/]`,wf=`((?:WC+[\\/:])*)`.replace(`WC`,Cf),Tf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cf),Ef=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cf),ep=RegExp(`^`+wf+`([^\\[\\]:\\/]+)?`+Tf+Ef+`$`),tp=[`material`,`materials`,`bones`,`map`],np=[`__proto__`,`constructor`,`prototype`],rp=class{constructor(e,t,n){let r=n||ip.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ip=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sf,``)}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(np.includes(r)||np.includes(n.objectIndex)||np.includes(i)||np.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ap(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case ne:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case M:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ip.Composite=rp,ip.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ip.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ip.prototype.GetterByBindingType=[ip.prototype._getValue_direct,ip.prototype._getValue_array,ip.prototype._getValue_arrayElement,ip.prototype._getValue_toArray],ip.prototype.SetterByBindingTypeAndVersioning=[[ip.prototype._setValue_direct,ip.prototype._setValue_direct_setNeedsUpdate,ip.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_array,ip.prototype._setValue_array_setNeedsUpdate,ip.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_arrayElement,ip.prototype._setValue_arrayElement_setNeedsUpdate,ip.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_fromArray,ip.prototype._setValue_fromArray_setNeedsUpdate,ip.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function op(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function sp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var cp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},lp=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new tl(5,5,5),i=new Cu({name:`CubemapFromEquirect`,uniforms:gu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new bf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},up=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bf(1,10,null),this._boxMesh=new vs(new tl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dp(e,t,n){return new lp(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:gt,depthBuffer:n})}function fp(e,t,n){return new Cu({name:e,uniforms:t,vertexShader:cp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pp(e){return fp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mp(e){return fp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hp=256,gp=256,_p=512,vp=class{constructor(e){this._cubeMapGenerator=new up(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),hp),o=Math.min(2*a,gp),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dp(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),gp),_p);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},yp={basic:{uniforms:r([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:cp.meshbasic_vert,fragmentShader:cp.meshbasic_frag},lambert:{uniforms:r([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:cp.meshlambert_vert,fragmentShader:cp.meshlambert_frag},phong:{uniforms:r([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:cp.meshphong_vert,fragmentShader:cp.meshphong_frag},standard:{uniforms:r([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:cp.meshphysical_vert,fragmentShader:cp.meshphysical_frag},toon:{uniforms:r([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new H(0)}}]),vertexShader:cp.meshtoon_vert,fragmentShader:cp.meshtoon_frag},matcap:{uniforms:r([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:cp.meshmatcap_vert,fragmentShader:cp.meshmatcap_frag},points:{uniforms:r([U.points,U.fog]),vertexShader:cp.points_vert,fragmentShader:cp.points_frag},dashed:{uniforms:r([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:cp.linedashed_vert,fragmentShader:cp.linedashed_frag},depth:{uniforms:r([U.common,U.displacementmap]),vertexShader:cp.depth_vert,fragmentShader:cp.depth_frag},normal:{uniforms:r([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:cp.meshnormal_vert,fragmentShader:cp.meshnormal_frag},sprite:{uniforms:r([U.sprite,U.fog]),vertexShader:cp.sprite_vert,fragmentShader:cp.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:cp.background_vert,fragmentShader:cp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:cp.backgroundCube_vert,fragmentShader:cp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:cp.cube_vert,fragmentShader:cp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:cp.equirect_vert,fragmentShader:cp.equirect_frag},distance:{uniforms:r([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:cp.distance_vert,fragmentShader:cp.distance_frag},shadow:{uniforms:r([U.lights,U.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:cp.shadow_vert,fragmentShader:cp.shadow_frag}};yp.physical={uniforms:r([yp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:cp.meshphysical_vert,fragmentShader:cp.meshphysical_frag};var bp={r:0,b:0,g:0},xp=new V,Sp=new B;Sp.set(-1,0,0,0,1,0,0,0,1);function Cp(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new vp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(bp,yu(e)),n.buffers.color.setClear(bp.r,bp.g,bp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new vs(new tl(1,1,1),new Cu({name:`BackgroundCubeMaterial`,uniforms:gu(yp.backgroundCube.uniforms),vertexShader:yp.backgroundCube.vertexShader,fragmentShader:yp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sp),l.material.toneMapped=_n.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vs(new hu(2,2),new Cu({name:`BackgroundMaterial`,uniforms:gu(yp.background.uniforms),vertexShader:yp.background.vertexShader,fragmentShader:yp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_n.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function wp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Tp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ep(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function em(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yo,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tm=256,nm=3,rm=20,im=256,am=16,om=3,sm=new z,cm=new H,lm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new up(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cm));let h=new bf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tm,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dp(e,!1,!1),n=Math.log2(e)-nm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${im}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=fp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/am);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-om)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(im*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function um(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new lm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new lm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new lp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function dm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function pm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function mm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function hm(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ir(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function gm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _m={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vm(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ho;u.setAttribute(`position`,new eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new eo([0,2,0,0,2,0],2));let d=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new vs(u,d),p=new mf(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new rr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Tc(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_n.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_m[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ym=new er,bm=new Tc(1,1),xm=new Ec(1),Sm=new ir,Cm=new e,wm=new Cc,Tm=[],Em=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function rh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Tm[i];if(a===void 0&&(a=new Float32Array(i),Tm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ih(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ah(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function oh(e,t){let n=Em[t];n===void 0&&(n=new Int32Array(t),Em[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ih(n,t))return;e.uniform2fv(this.addr,t),ah(n,t)}}function lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ih(n,t))return;e.uniform3fv(this.addr,t),ah(n,t)}}function uh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ih(n,t))return;e.uniform4fv(this.addr,t),ah(n,t)}}function dh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ih(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ah(n,t)}else{if(ih(n,r))return;nh.set(r),e.uniformMatrix2fv(this.addr,!1,nh),ah(n,r)}}function fh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ih(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ah(n,t)}else{if(ih(n,r))return;th.set(r),e.uniformMatrix3fv(this.addr,!1,th),ah(n,r)}}function ph(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ih(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ah(n,t)}else{if(ih(n,r))return;eh.set(r),e.uniformMatrix4fv(this.addr,!1,eh),ah(n,r)}}function mh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ih(n,t))return;e.uniform2iv(this.addr,t),ah(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ih(n,t))return;e.uniform3iv(this.addr,t),ah(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ih(n,t))return;e.uniform4iv(this.addr,t),ah(n,t)}}function vh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ih(n,t))return;e.uniform2uiv(this.addr,t),ah(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ih(n,t))return;e.uniform3uiv(this.addr,t),ah(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ih(n,t))return;e.uniform4uiv(this.addr,t),ah(n,t)}}function Sh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Sh(bm):ym,n.setTexture2D(t||a,i)}function wh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Cm,i)}function Th(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Sh(xm):wm,n.setTextureCube(t||a,i)}function Eh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Sm,i)}function eg(e,t){e.uniform1fv(this.addr,t)}function tg(e,t){let n=rh(t,this.size,2);e.uniform2fv(this.addr,n)}function ng(e,t){let n=rh(t,this.size,3);e.uniform3fv(this.addr,n)}function rg(e,t){let n=rh(t,this.size,4);e.uniform4fv(this.addr,n)}function ig(e,t){let n=rh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ag(e,t){let n=rh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function og(e,t){let n=rh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function sg(e,t){e.uniform1iv(this.addr,t)}function cg(e,t){e.uniform2iv(this.addr,t)}function lg(e,t){e.uniform3iv(this.addr,t)}function ug(e,t){e.uniform4iv(this.addr,t)}function dg(e,t){e.uniform1uiv(this.addr,t)}function fg(e,t){e.uniform2uiv(this.addr,t)}function pg(e,t){e.uniform3uiv(this.addr,t)}function mg(e,t){e.uniform4uiv(this.addr,t)}function hg(e,t,n){let r=this.cache,i=t.length,a=oh(n,i),o;ih(r,a)||(e.uniform1iv(this.addr,a),ah(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Sh(bm):ym;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function gg(e,t,n){let r=this.cache,i=t.length,a=oh(n,i);ih(r,a)||(e.uniform1iv(this.addr,a),ah(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Cm,a[e])}function _g(e,t,n){let r=this.cache,i=t.length,a=oh(n,i),o;ih(r,a)||(e.uniform1iv(this.addr,a),ah(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Sh(xm):wm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function vg(e,t,n){let r=this.cache,i=t.length,a=oh(n,i);ih(r,a)||(e.uniform1iv(this.addr,a),ah(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Sm,a[e])}var yg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return sh;case 35664:return ch;case 35665:return lh;case 35666:return uh;case 35674:return dh;case 35675:return fh;case 35676:return ph;case 5124:case 35670:return mh;case 35667:case 35671:return hh;case 35668:case 35672:return gh;case 35669:case 35673:return _h;case 5125:return vh;case 36294:return yh;case 36295:return bh;case 36296:return xh;case 35678:case 36198:case 36298:case 36306:case 35682:return Ch;case 35679:case 36299:case 36307:return wh;case 35680:case 36300:case 36308:case 36293:return Th;case 36289:case 36303:case 36311:case 36292:return Eh}}(t.type)}},bg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return rg;case 35674:return ig;case 35675:return ag;case 35676:return og;case 5124:case 35670:return sg;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}(t.type)}},xg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Sg=/(\w+)(\])?(\[|\.)?/g;function Cg(e,t){e.seq.push(t),e.map[t.id]=t}function wg(e,t,n){let r=e.name,i=r.length;for(Sg.lastIndex=0;;){let a=Sg.exec(r),o=Sg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Cg(n,l===void 0?new yg(s,e,t):new bg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xg(s),Cg(n,e)),n=e}}}var Tg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);wg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Eg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var e_=37297,t_=0,n_=new B;function r_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var i_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},a_=new z;function o_(e){return e!==``}function s_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function c_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function u_(e){return e.replace(l_,d_)}function d_(e,t){let n=cp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return u_(n)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p_(e){return e.replace(f_,m_)}function m_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function h_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var g_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},__={302:`ENVMAP_MODE_REFRACTION`},v_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function y_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return g_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:__[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:v_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(o_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o_).join(`
`)).length>0&&(g+=`
`)):(h=[h_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(o_).join(`
`),g=[h_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:cp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=i_[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,cp.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(n_,_n.workingColorSpace,e);let t=`mat3( ${n_.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case F:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(a_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${a_.x.toFixed(4)}, ${a_.y.toFixed(4)}, ${a_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(o_).join(`
`)),o=u_(o),o=s_(o,n),o=c_(o,n),s=u_(s),s=s_(s,n),s=c_(s,n),o=p_(o),s=p_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Eg(i,i.VERTEX_SHADER,v),x=Eg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=r_(i,b,`vertex`),n=r_(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Tg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,e_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=t_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var b_=0,x_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new S_(e),t.set(e,n)),n}},S_=class{constructor(e){this.id=b_++,this.code=e,this.usedTimes=0}};function C_(e,t,n,r,i,a){let o=new gr,s=new x_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=yp[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,N=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,P={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?mt.length-1:null,envMapSize:M?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:N,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return P.vertexUv1s=c.has(1),P.vertexUv2s=c.has(2),P.vertexUv3s=c.has(3),c.clear(),P},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=yp[t];n=bu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new y_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function w_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function T_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||T_),r.length>1&&r.sort(t||E_),i.length>1&&i.sort(t||E_)}}}function t1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new e1,e.set(t,[i])):n>=r.length?(i=new e1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function n1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new H};break;case`SpotLight`:n={position:new z,direction:new z,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var r1=0;function i1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function a1(e){let t=new n1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(i1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=r1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function o1(e){let t=new a1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function s1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new o1(e),t.set(n,[a])):r>=i.length?(a=new o1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],d1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],f1=new V,p1=new z,m1=new z;function h1(e,t,n){let r=new bc,a=new R,o=new R,c=new tr,l=new ed,u=new td,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Cu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:c1,fragmentShader:l1}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new ho;y.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new rr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Tc(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new lp(a.x),p.map.depthTexture=new Ec(a.x,h)):(p.map=new rr(a.x,a.y),p.map.depthTexture=new Tc(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),p1.setFromMatrixPosition(d.matrixWorld),e.position.copy(p1),m1.copy(e.position),m1.add(u1[t]),e.up.copy(d1[t]),e.lookAt(m1),e.updateMatrixWorld(),n.makeTranslation(-p1.x,-p1.y,-p1.z),f1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(f1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function g1(e,t){let n=new function(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new tr().fromArray(re),M=new tr().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _1(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new R,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):St(`canvas`)}function w(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?F:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function j(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,j),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[Eo]:e.REPEAT,[il]:e.CLAMP_TO_EDGE,[_u]:e.MIRRORED_REPEAT},ue={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,le[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Ce(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=ap(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ap(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(u.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=oe;return e>=u.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,re),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}b.clear(),_.clear()}}function v1(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,x1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new el(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cu({vertexShader:y1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vs(new hu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S1=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new x1,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new R,O=null,k=null,A=new lf;A.viewport=new tr;let te=new lf;te.viewport=new tr;let ne=[A,te],j=new xf,re=null,ie=null;function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new rr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Tc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=A.near=t,j.far=te.far=A.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,A.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(A.projectionMatrix),j.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new op;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new lf,o.layers.enable(n),o.viewport=new tr,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new el,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},C1=new V,w1=new B;w1.set(-1,0,0,0,1,0,0,0,1);function T1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(w1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function E1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t0=null,n0=class{constructor(e={}){let{canvas:t=function(){let e=St(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},ne=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=ht;let de=0,fe=0,pe=null,me=-1,he=null,ge=new tr,_e=new tr,ve=null,ye=new H(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new tr(0,0,xe,Se),et=new tr(0,0,xe,Se),tt=!1,nt=new bc,rt=new Sc,it=!1,at=!1,ot=new V,st=new z,ct=new tr,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let N=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,P,gt,F,_t,vt,yt,bt,Ct,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,R;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,B,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),L(`WebGLRenderer: `+e.message),e}function dn(){pt=new dm(N),pt.init(),ln=new v1(N,pt),mt=new Ep(N,pt,e,ln),P=new g1(N,pt),mt.reversedDepthBuffer&&g&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),gt=new mm(N),F=new w_,_t=new _1(N,pt,P,F,mt,ln,gt),vt=new um(M),yt=new sp(N),un=new wp(N,yt),bt=new fm(N,yt,gt,un),Ct=new gm(N,bt,yt,un,gt),on=new hm(N,mt,_t),nn=new em(F),Tt=new C_(M,vt,pt,mt,un,nn),Et=new T1(M,F),en=new t1,tn=new s1(pt),an=new Cp(M,vt,P,Ct,S,c),rn=new h1(M,Ct,mt),R=new E1(N,gt,mt,P),sn=new Tp(N,pt,gt),cn=new pm(N,pt,gt),gt.programs=Tt.programs,M.capabilities=mt,M.extensions=pt,M.properties=F,M.renderLists=en,M.shadowMap=rn,M.state=P,M.info=gt}C!==1009&&(ae=new vm(C,t.width,t.height,o,r,i));let fn=new S1(M,N);function pn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),oe=!0}function B(){wt(`WebGLRenderer: Context Restored.`),oe=!1;let e=gt.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;dn(),gt.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function mn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),F.remove(e)}(t)}function gn(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=fn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){fn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){P.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ae!==null&&ae.dispose(),an.dispose(),en.dispose(),tn.dispose(),_t.dispose(),F.dispose(),vt.dispose(),Ct.dispose(),bt.dispose(),un.dispose(),R.dispose(),Tt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),xn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),_t.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:_n.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=vt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(g=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=F.get(r),x=j.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;nn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nn.numPlanes||b.numIntersection!==nn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===er(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):nr(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,_t),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,_t),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,_t),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,_t)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,_t))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,_t),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,_t),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,_t));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&on.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(t0===null&&(t0=new ic(e0,16,16,k,_),t0.name=`DFG_LUT`,t0.minFilter=s,t0.magFilter=s,t0.wrapS=il,t0.wrapT=il,t0.generateMipmaps=!1,t0.needsUpdate=!0),t0)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Et.refreshFogUniforms(A,a),Et.refreshMaterialUniforms(A,r,Ce,Se,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}Tg.upload(N,ir(b),A,_t)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Tg.upload(N,ir(b),A,_t),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];R.update(n,w),R.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;un.setup(i,r,c,n,l);let g,v=sn;if(l!==null&&(g=yt.get(l),(v=cn).setIndex(g)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=tn.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(it=nn.init(this.clippingPlanes,at))===!0&&nn.setGlobalState(this.clippingPlanes,t),se!==null&&rn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),j=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new op;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=Ct.update(e),a=e.material;a.visible&&ne.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ne.push(e,i,c,n,ct.z,s,t)}}else a.visible&&ne.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&nn.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&an.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&nn.setGlobalState(M.clippingPlanes,r),Tn(e,n,r),_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,d),M.setClearColor(ye,be),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=lt);let r=F.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=Tt.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Tg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?xn.stop():xn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=tn.get(e,ie.length),j.init(t),j.state.textureUnits=_t.getTextureUnits(),ie.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,xt,t.reversedDepth),at=this.localClippingEnabled,it=nn.init(this.clippingPlanes,at),ne=en.get(e,re.length),ne.init(),re.push(ne),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,M.sortObjects)}Sn(e,t,0,M.sortObjects),ne.finish(),se!==null&&se.updateLights(j.state.lightsArray),M.sortObjects===!0&&ne.sort(we,Te),(ut=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&an.addToRenderList(ne,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&nn.beginShadows();let i=j.state.shadowsArray;if(rn.render(i,e,t),it===!0&&nn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=ne.opaque,r=ne.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);ut&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(ne,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),ut&&an.render(e),Cn(ne,e,t)}pe!==null&&fe===0&&(_t.updateMultisampleRenderTarget(pe),_t.updateRenderTargetMipmap(pe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),un.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],_t.setTextureUnits(j.state.textureUnits),it===!0&&nn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),ne=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)_t.setupRenderTarget(e);else if(o.__hasExternalTextures)_t.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);_t.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&_t.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;_t.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(_t.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(_t.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(_t.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&_t.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?_t.setTextureCube(e,0):e.isData3DTexture?_t.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_t.setTexture2DArray(e,0):_t.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}},r0=Math.PI*2,W=(e,t,n)=>e<t?t:e>n?n:e,i0=e=>e<0?0:e>1?1:e,G=(e,t,n)=>e+(t-e)*n,a0=e=>(e=i0(e))*e*(3-2*e),o0=e=>(e=i0(e))*e*e*(e*(e*6-15)+10),s0=(e,t,n)=>a0((n-e)/(t-e)),K=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),c0=(e,t)=>{let n=(t-e)%r0;return n>Math.PI&&(n-=r0),n<-Math.PI&&(n+=r0),n},l0=(e,t,n,r)=>e+c0(e,t)*(1-Math.exp(-n*r)),u0=(e,t,n)=>e<t?Math.min(e+n,t):Math.max(e-n,t);function d0(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+(t-e)*n(),n.int=(e,t)=>Math.floor(e+(t-e+1)*n()),n.pick=e=>e[Math.floor(n()*e.length)],n.chance=e=>n()<e,n}var f0=class{constructor(e=120,t=14){this.k=e,this.c=t,this.x=0,this.v=0,this.target=0}kick(e){this.v+=e}step(e){let t=e>.012?Math.ceil(e/.008):1,n=e/t;for(let e=0;e<t;e++)this.v+=((this.target-this.x)*this.k-this.v*this.c)*n,this.x+=this.v*n;return this.x}reset(){this.x=this.v=this.target=0}},p0={linear:e=>e,inOut:a0,inOutStrong:o0,out:e=>1-(1-i0(e))**3,in:e=>(e=i0(e))*e*e,latch:e=>{e=i0(e);let t=e-1;return t*t*(2.15*t+1.15)+1}},q={uTime:{value:0},uSunDir:{value:new z(.4,.7,.3).normalize()},uSunFog:{value:new H(1,.8,.6)},uNight:{value:0},uFarShadow:{value:null},uFarShadowMat:{value:new V},uFarOn:{value:0},uNearShadow:{value:new tr(0,0,0,60)},uNoise:{value:null},uDetail:{value:null},uCloud:{value:0}},m0=!1;function h0(e,t,n){return e.defines={...e.defines||{},USE_FAR_SHADOW:``},e.onBeforeCompile=e=>{for(let t in q)e.uniforms[t]=q[t];n&&n(e)},e.customProgramCacheKey=()=>t,e}function g0(e,t,n,r){let i=new Float32Array(e*e),a=1,o=0;for(let s=0;s<r;s++){let r=t<<s,c=d0(n+s*97),l=new Float32Array(r*r);for(let e=0;e<l.length;e++)l[e]=c();for(let t=0;t<e;t++)for(let n=0;n<e;n++){let o=n/e*r,s=t/e*r,c=Math.floor(o),u=Math.floor(s),d=o-c,f=s-u;d=d*d*(3-2*d),f=f*f*(3-2*f);let p=l[u%r*r+c%r],m=l[u%r*r+(c+1)%r],h=l[(u+1)%r*r+c%r],g=l[(u+1)%r*r+(c+1)%r];i[t*e+n]+=a*(p+(m-p)*d+(h-p)*f+(p-m-h+g)*d*f)}o+=a,a*=.5}for(let e=0;e<i.length;e++)i[e]/=o;return i}function _0(e,t,{aniso:n=8,srgb:r=!1}={}){let i=new ic(e,t,t,T,u);return i.wrapS=i.wrapT=Eo,i.magFilter=s,i.minFilter=l,i.generateMipmaps=!0,i.anisotropy=n,r&&(i.colorSpace=ht),i.needsUpdate=!0,i}function v0(e=512){let t=new Float32Array(e*e).fill(1),n=new Float32Array(e*e),r=d0(4711),i=(t,n)=>(n%e+e)%e*e+(t%e+e)%e,a=(e,r,a,o,s,c,l)=>{for(let u=r-s;u<=o+s;u++)for(let d=e-s;d<=a+s;d++){let f=Math.max(e-d,0,d-a),p=Math.max(r-u,0,u-o),m=Math.hypot(f,p);if(m>s)continue;let h=1-m/(s+.001),g=i(d,u);t[g]=Math.min(t[g],1-c*Math.min(1,h*1.8)),l&&(n[g]=Math.max(n[g],Math.min(1,h*1.8)))}},o=(e,t,n,r,i,o,s)=>{a(e,t,n,t,i,o,s),a(e,r,n,r,i,o,s),a(e,t,e,r,i,o,s),a(n,t,n,r,i,o,s)},s=(e,n,r,a,o)=>{for(let s=n;s<=a;s++)for(let n=e;n<=r;n++)t[i(n,s)]+=o},c=(e,n,r)=>{for(let a=-r-1;a<=r+1;a++)for(let o=-r-1;o<=r+1;o++){let s=Math.hypot(o,a),c=i(e+o,n+a);s<=r?t[c]+=.5*Math.sqrt(Math.max(0,1-(s/r)**2))+.06:s<=r+1.2&&(t[c]-=.25)}},l=[];(function e(t,n,i,o,s){let c=i-t,u=o-n;if(s===0||c<120&&u<120||s<4&&r()<.16)l.push([t,n,i,o]);else if(c>u*(.8+r()*.5)){let l=Math.round(t+c*(.32+r()*.36));a(l,n,l,o,2.4,.85,!0),e(t,n,l,o,s-1),e(l,n,i,o,s-1)}else{let c=Math.round(n+u*(.32+r()*.36));a(t,c,i,c,2.4,.85,!0),e(t,n,i,c,s-1),e(t,c,i,o,s-1)}})(0,0,e,e,6);for(let[e,t,n,i]of l){let l=n-e,u=i-t,d=r();if(l>46&&u>46){if(d<.5)for(let[r,a]of[[e+11,t+11],[n-11,t+11],[e+11,i-11],[n-11,i-11]])c(r,a,3);if(d>.3&&d<.55&&o(e+24,t+24,n-24,i-24,1.4,.45,!1),d>=.55&&d<.7&&l>70&&u>50)for(let r=0;r<5;r++){let i=Math.round(t+u*.3+r*7);a(e+22,i,n-22,i,1.8,.9,!1)}if(d>=.7&&d<.84&&s(e+16,t+16,n-16,i-16,.28),d>=.84)for(let r=e+14;r<n-10;r+=16)c(r,t+10,2)}}let u=new Uint8Array(e*e*4);for(let r=0;r<e;r++)for(let a=0;a<e;a++){let o=(t[i(a+1,r)]-t[i(a-1,r)])*.9,s=(t[i(a,r+1)]-t[i(a,r-1)])*.9,c=Math.hypot(o,s,1),l=(r*e+a)*4;u[l]=127.5-o/c*127.5,u[l+1]=127.5-s/c*127.5,u[l+2]=n[r*e+a]*255,u[l+3]=Math.max(0,Math.min(1,t[r*e+a]))*255}return _0(u,e)}function y0(e=256){let t=g0(e,4,11,5),n=g0(e,16,23,4),r=g0(e,3,37,3),i=d0(99),a=new Float32Array(e*e);for(let t=0;t<260;t++){let t=i()*e,n=i()*e,r=i()*6.28,o=8+i()*40,s=.35+i()*.65;for(let i=0;i<o;i++){let i=((n|0)%e+e)%e*e+((t|0)%e+e)%e;a[i]=Math.max(a[i],s),t+=Math.cos(r),n+=Math.sin(r)}}let o=new Uint8Array(e*e*4);for(let i=0;i<e*e;i++)o[i*4]=t[i]*255,o[i*4+1]=n[i]*255,o[i*4+2]=a[i]*255,o[i*4+3]=r[i]*255;return _0(o,e)}var b0=class{constructor(e){this.color=Array.from({length:20},()=>new tr(.5,.5,.5,0)),this.emis=Array.from({length:20},()=>new tr(0,0,0,.5)),this.opt=Array.from({length:20},()=>new tr(.4,1,0,0)),this.baseEmis=Array.from({length:20},()=>new H(0,0,0)),this.intensity=new Float32Array(20),e.forEach((e,t)=>e&&this.set(t,e))}set(e,t){let n=new H(t.c===void 0?0:t.c);this.color[e].set(n.r,n.g,n.b,t.metal||0),t.e!==void 0&&this.baseEmis[e].set(t.e),this.intensity[e]=t.ei===void 0?t.e===void 0?0:1:t.ei,this.emis[e].w=t.rough===void 0?.5:t.rough,this.opt[e].set(t.wear===void 0?.4:t.wear,t.detail===void 0?1:t.detail,t.coat||0,t.seam||0),this.glow(e,this.intensity[e])}setColor(e,t){let n=new H(t);this.color[e].x=n.r,this.color[e].y=n.g,this.color[e].z=n.b}setEmissive(e,t){this.baseEmis[e].set(t),this.glow(e,this.intensity[e])}glow(e,t){this.intensity[e]=t;let n=this.baseEmis[e],r=this.emis[e];r.x=n.r*t,r.y=n.g*t,r.z=n.b*t}};function x0(e,{coat:t=!1,detailScale:n=.62,key:r=`machine`}={}){let i=t?new Eu({clearcoat:1,clearcoatRoughness:.12}):new Tu;i.envMapIntensity=1;let a={uPalC:{value:e.color},uPalE:{value:e.emis},uPalO:{value:e.opt},uFlash:{value:new tr(1,1,1,0)},uSeam:{value:new tr(.1,.9,1,0)},uPose:{value:0},uDetailScale:{value:n},uDirt:{value:.5}};return i.userData.uniforms=a,i.userData.palette=e,h0(i,r+(t?`C`:``),e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aMid; attribute vec2 aAO;
        uniform float uPose;
        flat varying float vMid; varying float vAO; varying vec3 vLP; varying vec3 vLN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vMid = aMid; vAO = mix( aAO.x, aAO.y, uPose ); vLP = position; vLN = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        flat varying float vMid; varying float vAO; varying vec3 vLP; varying vec3 vLN;
        uniform vec4 uPalC[ 20 ]; uniform vec4 uPalE[ 20 ]; uniform vec4 uPalO[ 20 ];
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
        }`).replace(`#include <color_fragment>`,`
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
        diffuseColor.rgb = base;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp( pe.w + ( nz.g - 0.5 ) * 0.22 + grime * uDirt * 0.25 * po.x + ( 1.0 - cav ) * 0.3 - edge * 0.08, 0.04, 1.0 );`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = clamp( mix( pc.a, 1.0, chip * 0.85 ), 0.0, 1.0 );`).replace(`#include <normal_fragment_maps>`,`
        float dfade = 1.0 - smoothstep( 30.0, 90.0, vViewPosition.z );
        if ( dfade > 0.0 ) normal = perturb( - vViewPosition, normal, suv, ( det.rg * 2.0 - 1.0 ) * po.y * dfade * 0.9 );`).replace(`#include <emissivemap_fragment>`,`
        totalEmissiveRadiance += pe.rgb;
        totalEmissiveRadiance += uSeam.rgb * ( uSeam.a * det.b * po.y * ( 1.0 - step( 0.99, dot( pe.rgb, vec3( 1.0 ) ) ) ) );
        totalEmissiveRadiance += uFlash.rgb * uFlash.a;`).replace(`#include <clearcoat_normal_fragment_begin>`,`#ifdef USE_CLEARCOAT
        vec3 clearcoatNormal = nonPerturbedNormal;
        #endif`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          material.clearcoat = po.z * ( 1.0 - chip ) * cav;
          material.clearcoatRoughness = clamp( 0.10 + grime * 0.3, 0.05, 1.0 );
        #endif`).replace(`#include <aomap_fragment>`,`
        float aoF = vAO * mix( 0.55, 1.0, cav );
        reflectedLight.indirectDiffuse *= aoF;
        reflectedLight.indirectSpecular *= mix( 0.25, 1.0, aoF );
        reflectedLight.directDiffuse *= mix( 0.65, 1.0, vAO );
        reflectedLight.directSpecular *= mix( 0.5, 1.0, vAO );
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= mix( 0.2, 1.0, aoF );
        #endif`)}),i}function S0(e,t,n,{cell:r=.16,radius:i=7,min:a=.12}={}){let o=e.attributes.position.array,s=e.attributes.normal.array,c=e.attributes.skinIndex?e.attributes.skinIndex.array:null,l=e.index.array,u=e.attributes.aAO.array,d=o.length/3,f=new Float32Array(d*3),p=new Float32Array(d*3),m=[1e9,1e9,1e9],h=[-1e9,-1e9,-1e9];for(let e=0;e<d;e++){let n=c?t[c[e*4]].elements:null,r=o[e*3],i=o[e*3+1],a=o[e*3+2],l=s[e*3],u=s[e*3+1],d=s[e*3+2];n?(f[e*3]=n[0]*r+n[4]*i+n[8]*a+n[12],f[e*3+1]=n[1]*r+n[5]*i+n[9]*a+n[13],f[e*3+2]=n[2]*r+n[6]*i+n[10]*a+n[14],p[e*3]=n[0]*l+n[4]*u+n[8]*d,p[e*3+1]=n[1]*l+n[5]*u+n[9]*d,p[e*3+2]=n[2]*l+n[6]*u+n[10]*d):(f.set([r,i,a],e*3),p.set([l,u,d],e*3));for(let t=0;t<3;t++)m[t]=Math.min(m[t],f[e*3+t]),h[t]=Math.max(h[t],f[e*3+t])}let g=Math.ceil((h[0]-m[0])/r)+3,_=Math.ceil((h[1]-m[1])/r)+3,v=Math.ceil((h[2]-m[2])/r)+3,y=new Uint8Array(g*_*v),b=(e,t,n)=>{y[(Math.floor((t-m[1])/r)+1)*g*v+(Math.floor((n-m[2])/r)+1)*g+Math.floor((e-m[0])/r)+1]=1};for(let e=0;e<l.length;e+=3){let t=l[e]*3,n=l[e+1]*3,i=l[e+2]*3,a=Math.max(Math.hypot(f[t]-f[n],f[t+1]-f[n+1],f[t+2]-f[n+2]),Math.hypot(f[t]-f[i],f[t+1]-f[i+1],f[t+2]-f[i+2]),Math.hypot(f[n]-f[i],f[n+1]-f[i+1],f[n+2]-f[i+2])),o=Math.min(24,Math.max(1,Math.ceil(a/(r*.8))));for(let e=0;e<=o;e++)for(let r=0;r<=o-e;r++){let a=e/o,s=r/o,c=1-a-s;b(f[t]*c+f[n]*a+f[i]*s,f[t+1]*c+f[n+1]*a+f[i+1]*s,f[t+2]*c+f[n+2]*a+f[i+2]*s)}}let x=[];for(let e=0;e<26;e++){let t=1-2*(e+.5)/26,n=Math.sqrt(1-t*t),r=e*2.39996;x.push([Math.cos(r)*n,t,Math.sin(r)*n])}for(let e=0;e<d;e++){let t=f[e*3],o=f[e*3+1],s=f[e*3+2],c=p[e*3],l=p[e*3+1],d=p[e*3+2],h=0,b=0;for(let e of x){let n=e[0]*c+e[1]*l+e[2]*d;if(!(n<.15)){b+=n;for(let a=1;a<=i;a++){let u=a*r*1.02+r*.75,f=Math.floor((t+c*r*.9+e[0]*u-m[0])/r)+1,p=Math.floor((o+l*r*.9+e[1]*u-m[1])/r)+1,b=Math.floor((s+d*r*.9+e[2]*u-m[2])/r)+1;if(f<0||p<0||b<0||f>=g||p>=_||b>=v)break;if(y[p*g*v+b*g+f]){h+=n*(1-(a-1)/(i+1));break}}}}let S=Math.max(a,1-(b?h/b:0)*1.12);u[e*2+n]=Math.round(S*255)}e.attributes.aAO.needsUpdate=!0}var C0=`varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`;function w0(e,t){return new Cu({vertexShader:C0,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}var T0=class{constructor(e){let t=this.r=new n0({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});t.toneMapping=0,t.outputColorSpace=gt,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1,this.gl=t.getContext(),this.scale=1,this.dprCap=1.5,this.samples=4,this.bloomOn=!0,this.levels=5,this.exposure=1,this.hurt=0,this.overdrive=0,this.fade=0,this.speed=0,this.quad=new vs(new ho,null),this.quad.geometry.setAttribute(`position`,new eo([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad.frustumCulled=!1,this.fsScene=new _i,this.fsScene.add(this.quad),this.fsCam=new af,this.mPre=w0(`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform vec2 uvs; uniform float thr;
      vec3 s( vec2 o ){ vec3 c = texture2D( tex, min( vUv * uvs + o * px, uvs - px ) ).rgb; return min( c, vec3( 24.0 ) ); }
      void main(){
        vec3 a = s( vec2( -1.0, -1.0 ) ), b = s( vec2( 1.0, -1.0 ) ), c = s( vec2( -1.0, 1.0 ) ), d = s( vec2( 1.0, 1.0 ) );
        // Karis weights stop single hot pixels from flickering
        vec4 w = 1.0 / ( 1.0 + vec4( max( a.r, max( a.g, a.b ) ), max( b.r, max( b.g, b.b ) ), max( c.r, max( c.g, c.b ) ), max( d.r, max( d.g, d.b ) ) ) );
        vec3 k = ( a * w.x + b * w.y + c * w.z + d * w.w ) / ( w.x + w.y + w.z + w.w );
        float l = max( k.r, max( k.g, k.b ) ); float q = clamp( l - thr + 0.6, 0.0, 1.2 ); q = q * q / 2.4;
        gl_FragColor = vec4( k * max( q, l - thr ) / max( l, 1e-4 ), 1.0 );
      }`,{tex:{value:null},px:{value:new R},uvs:{value:new R(1,1)},thr:{value:1.6}}),this.mDown=w0(`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px;
      void main(){ vec3 c = texture2D( tex, vUv ).rgb * 4.0;
        c += texture2D( tex, vUv + px * vec2( -1.0, -1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 1.0, -1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( -1.0, 1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 1.0, 1.0 ) ).rgb;
        gl_FragColor = vec4( c / 8.0, 1.0 ); }`,{tex:{value:null},px:{value:new R}}),this.mUp=w0(`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float k;
      void main(){ vec3 c = vec3( 0.0 );
        c += texture2D( tex, vUv + px * vec2( -2.0, 0.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 2.0, 0.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 0.0, 2.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 0.0, -2.0 ) ).rgb;
        c += 2.0 * ( texture2D( tex, vUv + px * vec2( -1.0, 1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 1.0, 1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( -1.0, -1.0 ) ).rgb + texture2D( tex, vUv + px * vec2( 1.0, -1.0 ) ).rgb );
        gl_FragColor = vec4( c / 12.0 * k, 1.0 ); }`,{tex:{value:null},px:{value:new R},k:{value:1}}),this.mUp.blending=2,this.mUp.transparent=!0,this.mFinal=w0(`varying vec2 vUv; uniform sampler2D tex; uniform sampler2D bloom; uniform vec2 uvs; uniform vec2 px;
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
      }`,{tex:{value:null},bloom:{value:null},uvs:{value:new R(1,1)},px:{value:new R},exposure:{value:1},bloomK:{value:.6},sharp:{value:.18},hurt:{value:0},od:{value:0},fade:{value:0},night:q.uNight,t:{value:0},speed:{value:0}}),this.resize()}configure({dprCap:e,samples:t,bloom:n}){this.dprCap=e,this.samples=t,this.bloomOn=n,this.resize()}resize(){let e=Math.min(window.devicePixelRatio||1,this.dprCap),t=Math.max(320,window.innerWidth),n=Math.max(180,window.innerHeight);if(this.r.setPixelRatio(1),this.r.setSize(Math.round(t*e),Math.round(n*e),!1),this.W=Math.round(t*e),this.H=Math.round(n*e),this.aspect=t/n,this.rt){this.rt.dispose();for(let e of this.chain)e.dispose()}this.rt=new rr(this.W,this.H,{type:_,samples:this.samples,minFilter:s,magFilter:s,depthBuffer:!0,generateMipmaps:!1}),this.chain=[];let r=this.W>>1,i=this.H>>1;for(let e=0;e<this.levels;e++)this.chain.push(new rr(Math.max(2,r),Math.max(2,i),{type:_,depthBuffer:!1,minFilter:s,magFilter:s,generateMipmaps:!1})),r>>=1,i>>=1}_fs(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.fsScene,this.fsCam)}render(e,t){let n=this.r,r=W(this.scale,.4,1),i=Math.max(16,Math.round(this.W*r)),a=Math.max(16,Math.round(this.H*r));Math.abs(t.aspect-this.aspect)>1e-4&&(t.aspect=this.aspect,t.updateProjectionMatrix()),n.info.reset(),n.shadowMap.needsUpdate=!0,this.rt.viewport.set(0,0,i,a),this.rt.scissor.set(0,0,i,a),this.rt.scissorTest=r<1,n.setRenderTarget(this.rt),n.autoClear=!0,n.render(e,t),this.calls=n.info.render.calls,this.tris=n.info.render.triangles,n.autoClear=!1;let o=i/this.W,s=a/this.H;if(this.bloomOn){this.mPre.uniforms.tex.value=this.rt.texture,this.mPre.uniforms.px.value.set(1/this.W,1/this.H),this.mPre.uniforms.uvs.value.set(o,s),this._fs(this.mPre,this.chain[0]);for(let e=1;e<this.levels;e++){let t=this.chain[e-1];this.mDown.uniforms.tex.value=t.texture,this.mDown.uniforms.px.value.set(1/t.width,1/t.height),this._fs(this.mDown,this.chain[e])}for(let e=this.levels-1;e>0;e--){let t=this.chain[e];this.mUp.uniforms.tex.value=t.texture,this.mUp.uniforms.px.value.set(.5/t.width,.5/t.height),this.mUp.uniforms.k.value=e>2?.75:.9,this._fs(this.mUp,this.chain[e-1])}}let c=this.mFinal.uniforms;c.tex.value=this.rt.texture,c.bloom.value=this.chain[0].texture,c.uvs.value.set(o,s),c.px.value.set(1/this.W,1/this.H),c.exposure.value=this.exposure,c.bloomK.value=this.bloomOn?.34:0,c.sharp.value=.16+(1-r)*.7,c.hurt.value=this.hurt,c.od.value=this.overdrive,c.fade.value=this.fade,c.t.value=performance.now()*.06%997,c.speed.value=this.speed,this._fs(this.mFinal,null)}},E0={dir:new z(-.52,.56,.42).normalize(),sun:new H(1,.86,.68),sunI:4.9,amb:1.45,zen:new H(.105,.225,.47),hor:new H(.6,.66,.72),fog:new H(.5,.57,.64),glow:new H(.5,.3,.12),dens:.00115,cloud:.36,exposure:.98,cloudC:new H(1.25,1.16,1.06),cloudS:new H(.42,.47,.56)},ev={dir:new z(.45,.62,-.38).normalize(),sun:new H(.55,.7,1),sunI:.85,amb:1.3,zen:new H(.006,.011,.026),hor:new H(.04,.052,.082),fog:new H(.03,.042,.068),glow:new H(.03,.045,.07),dens:.0014,cloud:.12,exposure:1.18,cloudC:new H(.055,.062,.088),cloudS:new H(.016,.02,.034)},tv=class{constructor(e,t){this.scene=e,this.R=t,this.k=0,this.target=0,this.near=62,this.shadowSize=2048,this.sun=new gf(0xffffff,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-2e-4,this.sun.shadow.normalBias=.06,this.sun.shadow.radius=1.6,this.setShadowRadius(62),e.add(this.sun,this.sun.target),e.fog=new gi(8952234,.001),this.u={zen:{value:new H},hor:{value:new H},fogC:{value:new H},sunC:{value:new H},glow:{value:new H},cC:{value:new H},cS:{value:new H},disc:{value:1},uSunDir:q.uSunDir,uTime:q.uTime,uNoise:q.uNoise,uNight:q.uNight};let n=new Cu({uniforms:this.u,side:1,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4( mat3( modelViewMatrix ) ) * vec4( position, 1.0 ); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform vec3 zen, hor, fogC, sunC, glow, cC, cS; uniform vec3 uSunDir; uniform float uTime, uNight, disc; uniform sampler2D uNoise;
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
        }`});this.dome=new vs(new mu(1e3,4),n),this.dome.frustumCulled=!1,this.dome.renderOrder=10,this.dome.matrixAutoUpdate=!1,e.add(this.dome),this.farCam=new mf(-1,1,1,-1,10,3e3),this.farRT=null,this.farMat=new ed,this.envs=[null,null],this.apply(0)}setShadowRadius(e){this.near=e;let t=this.sun.shadow.camera;Object.assign(t,{left:-e,right:e,top:e,bottom:-e,near:1,far:420}),t.updateProjectionMatrix(),q.uNearShadow.value.w=e}setShadowQuality(e,t){this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.setShadowRadius(t),this.sun.shadow.normalBias=.035+t/e*.9}apply(e){this.k=e;let t=E0,n=ev,r=this.u,i=e<.5?t:n;q.uSunDir.value.copy(i.dir);let a=Math.abs(e-.5)*2;this.sun.color.copy(i.sun),this.sun.intensity=i.sunI*a*a,r.zen.value.lerpColors(t.zen,n.zen,e),r.hor.value.lerpColors(t.hor,n.hor,e),r.fogC.value.lerpColors(t.fog,n.fog,e),r.glow.value.lerpColors(t.glow,n.glow,e).multiplyScalar(a),r.sunC.value.copy(i.sun).multiplyScalar(a),r.cC.value.lerpColors(t.cloudC,n.cloudC,e),r.cS.value.lerpColors(t.cloudS,n.cloudS,e),this.scene.fog.color.copy(r.fogC.value),this.scene.fog.density=G(t.dens,n.dens,e),q.uSunFog.value.copy(r.glow.value),q.uNight.value=e,q.uCloud.value=G(t.cloud,n.cloud,e),this.R.exposure=G(t.exposure,n.exposure,e),this.scene.environmentIntensity=G(t.amb,n.amb,e)*(.35+.65*a);let o=this.envs[e<.5?0:1];o&&(this.scene.environment=o.texture)}set(e,t=!1){this.target=+!!e,t&&(this.apply(this.target),this.bakeFar())}get isNight(){return this.target>.5}bakeEnvironment(e,t,n,r){let i=this.R.r,a=this.k,o=e.map(e=>e.visible);e.forEach(e=>{e.visible=!1});let s=new lm(i);this.u.disc.value=.25;let c=this.sun.castShadow;this.sun.castShadow=!1;for(let e of[0,1]){this.apply(e),this.bakeFar();let i=new _i;i.add(this.dome);let a=s.fromScene(i,.02,.5,2600,{size:128});this.scene.add(this.dome),this.scene.environment=a.texture;let o=s.fromScene(this.scene,.01,.5,2600,{size:256,position:new z(t,n,r)});a.dispose(),this.envs[e]&&this.envs[e].dispose(),this.envs[e]=o}s.dispose(),this.u.disc.value=1,this.sun.castShadow=c,e.forEach((e,t)=>{e.visible=o[t]}),this.apply(a),this.bakeFar()}bakeFar(){if(!this.casters)return;let e=this.farSize||4096;if(!this.farRT||this.farRT.width!==e){this.farRT&&(this.farRT.depthTexture.dispose(),this.farRT.dispose());let t=new Tc(e,e,h);t.minFilter=t.magFilter=i,this.farRT=new rr(e,e,{depthTexture:t,depthBuffer:!0}),q.uFarShadow.value=t}let t=this.farCam,n=q.uSunDir.value;t.left=-1060,t.right=1060,t.top=911.6,t.bottom=-911.6,t.near=100,t.far=2700,t.position.copy(n).multiplyScalar(1400),t.up.set(0,1,0),t.lookAt(0,0,0),t.updateProjectionMatrix(),t.updateMatrixWorld();let r=this.R.r,a=q.uFarOn.value;q.uFarOn.value=0;let o=this._fs||=new _i,s=this.casters.map(e=>e.parent);this.casters.forEach(e=>o.add(e));let c=this.casters.map(e=>e.frustumCulled);this.casters.forEach(e=>{e.frustumCulled=!1});let l=r.shadowMap.needsUpdate,u=r.autoClear;r.autoClear=!0,r.shadowMap.needsUpdate=!1,o.overrideMaterial=this.farMat,r.setRenderTarget(this.farRT),r.clear(),r.render(o,t),r.setRenderTarget(null),o.overrideMaterial=null,r.shadowMap.needsUpdate=l,r.autoClear=u,this.casters.forEach((e,t)=>{e.frustumCulled=c[t],s[t]&&s[t].add(e)}),q.uFarShadowMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),q.uFarOn.value=a||1,this.farDir=this.k<.5?0:1}update(e,t,n,r){if(this.k!==this.target){let t=K(this.k,this.target,1.6,e);Math.abs(t-this.target)<.004&&(t=this.target),this.apply(t),this.farDir!==(t<.5?0:1)&&this.bakeFar()}let i=this.near,a=this.sun,o=q.uSunDir.value,s=t.x+n*i*.45,c=t.z+r*i*.45,l=t.y,u=i*2/a.shadow.mapSize.x;a.shadow.camera,nv.set(o.z,0,-o.x).normalize(),rv.crossVectors(o,nv).normalize();let d=Math.round((s*nv.x+l*nv.y+c*nv.z)/u)*u,f=Math.round((s*rv.x+l*rv.y+c*rv.z)/u)*u,p=s*o.x+l*o.y+c*o.z;a.target.position.set(0,0,0).addScaledVector(nv,d).addScaledVector(rv,f).addScaledVector(o,p),a.position.copy(a.target.position).addScaledVector(o,230),a.target.updateMatrixWorld(),a.updateMatrixWorld(),q.uNearShadow.value.set(a.target.position.x,a.target.position.y,a.target.position.z,i)}},nv=new z,rv=new z,iv=25,av=900,ov=Math.ceil(av*2/iv),sv=class{constructor(){this.boxes=[],this.grid=Array.from({length:5184},()=>[]),this.stamp=0,this.seen=new Uint32Array,this.hit={d:0,nx:0,ny:0,nz:0,box:null},this.water=[]}clear(){this.boxes.length=0;for(let e of this.grid)e.length=0;this.water.length=0}add(e){let t=e.yaw||0,n={x:e.x,z:e.z,hx:e.hx,hz:e.hz,c:Math.cos(t),s:Math.sin(t),y0:e.y0===void 0?-1:e.y0,ya:e.ya===void 0?e.y1:e.ya,yb:e.yb===void 0?e.y1:e.yb,tag:e.tag||``,off:!1,id:this.boxes.length,floor:e.floor||!1};n.top=Math.max(n.ya,n.yb),this.boxes.push(n);let r=Math.abs(n.c)*n.hx+Math.abs(n.s)*n.hz,i=Math.abs(n.s)*n.hx+Math.abs(n.c)*n.hz;n.ex=r,n.ez=i;let a=this._c(n.x-r),o=this._c(n.x+r),s=this._c(n.z-i),c=this._c(n.z+i);for(let e=s;e<=c;e++)for(let t=a;t<=o;t++)this.grid[e*ov+t].push(n);return n}_c(e){return W(Math.floor((e+av)/iv),0,71)}cell(e,t){return this.grid[this._c(t)*ov+this._c(e)]}_top(e,t,n){let r=t-e.x,i=n-e.z,a=r*e.c-i*e.s,o=r*e.s+i*e.c;return a<-e.hx||a>e.hx||o<-e.hz||o>e.hz?-1/0:e.ya+(e.yb-e.ya)*((o+e.hz)/(2*e.hz))}isWater(e,t){for(let n of this.water)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1)return!0;return!1}ground(e,t,n,r=.9){let i=this.isWater(e,t)?-14:0;n+r<0&&i===0&&(i=0);let a=this.cell(e,t),o=n+r;for(let n=0;n<a.length;n++){let r=a[n];if(r.off||r.top<=i)continue;let s=this._top(r,e,t);s>i&&s<=o&&(i=s)}return i}ceiling(e,t,n){let r=1/0,i=this.cell(e,t);for(let a=0;a<i.length;a++){let o=i[a];o.off||o.y0<=n||o.y0>=r||this._top(o,e,t)>-1/0&&(r=o.y0)}return r}resolve(e,t,n,r,i=.9){let a=0;this.nx=0,this.nz=0,this.pushBox=null;for(let o=0;o<3;o++){let o=!1,s=this._c(e.x-t),c=this._c(e.x+t),l=this._c(e.z-t),u=this._c(e.z+t);for(let d=l;d<=u;d++)for(let l=s;l<=c;l++){let s=this.grid[d*ov+l];for(let c=0;c<s.length;c++){let l=s[c];if(l.off||l.floor||l.top<=n+i||l.y0>=r)continue;let u=e.x-l.x,d=e.z-l.z;if(u>l.ex+t||u<-l.ex-t||d>l.ez+t||d<-l.ez-t)continue;let f=u*l.c-d*l.s,p=u*l.s+d*l.c,m=W(f,-l.hx,l.hx),h=W(p,-l.hz,l.hz);if(l.ya!==l.yb&&l.ya+(l.yb-l.ya)*((h+l.hz)/(2*l.hz))<=n+i)continue;let g=f-m,_=p-h,v=Math.hypot(g,_),y;if(v>1e-5){if(v>=t)continue;y=t-v,g/=v,_/=v}else{let e=l.hx-Math.abs(f),n=l.hz-Math.abs(p);e<n?(g=f>=0?1:-1,_=0,y=e+t):(g=0,_=p>=0?1:-1,y=n+t)}let b=g*l.c+_*l.s,x=-g*l.s+_*l.c;e.x+=b*y,e.z+=x*y,this.nx=b,this.nz=x,this.pushBox=l,a+=y,o=!0}}if(!o)break}return a}blocked(e,t,n,r,i,a=.9){let o=this._c(e-n),s=this._c(e+n),c=this._c(t-n),l=this._c(t+n);for(let u=c;u<=l;u++)for(let c=o;c<=s;c++){let o=this.grid[u*ov+c];for(let s=0;s<o.length;s++){let c=o[s];if(c.off||c.floor||c.top<=r+a||c.y0>=i)continue;let l=e-c.x,u=t-c.z,d=l*c.c-u*c.s,f=l*c.s+u*c.c,p=d-W(d,-c.hx,c.hx),m=f-W(f,-c.hz,c.hz);if(!(c.ya!==c.yb&&c.ya+(c.yb-c.ya)*((W(f,-c.hz,c.hz)+c.hz)/(2*c.hz))<=r+a)&&p*p+m*m<n*n)return c}}return null}raycast(e,t,n,r,i,a,o,s=0){let c=this.hit,l=o,u=null,d=0,f=0,p=0;if(i<-1e-6){let o=(s-t)/i;o>0&&o<l&&!this.isWater(e+r*o,n+a*o)&&(l=o,f=1,u=cv)}let m=this._c(e),h=this._c(n),g=r>0?1:-1,_=a>0?1:-1,v=Math.abs(r)>1e-9?iv/Math.abs(r):1/0,y=Math.abs(a)>1e-9?iv/Math.abs(a):1/0,b=Math.abs(r)>1e-9?((m+ +(r>0))*iv-av-e)/r:1/0,x=Math.abs(a)>1e-9?((h+ +(a>0))*iv-av-n)/a:1/0;this.seen.length<this.boxes.length&&(this.seen=new Uint32Array(this.boxes.length+256));let S=++this.stamp;for(let o=0;o<200;o++){let o=this.grid[h*ov+m];for(let c=0;c<o.length;c++){let m=o[c];if(m.off||this.seen[m.id]===S)continue;this.seen[m.id]=S;let h=e-m.x,g=n-m.z,_=h*m.c-g*m.s,v=h*m.s+g*m.c,y=r*m.c-a*m.s,b=r*m.s+a*m.c,x=0,C=l,w=0,T=0,E=m.hx+s,D=m.hz+s;if(Math.abs(y)<1e-9){if(_<-E||_>E)continue}else{let e=(-E-_)/y,t=(E-_)/y,n=-1;if(e>t){let r=e;e=t,t=r,n=1}if(e>x&&(x=e,w=1,T=n),t<C&&(C=t),x>C)continue}if(Math.abs(b)<1e-9){if(v<-D||v>D)continue}else{let e=(-D-v)/b,t=(D-v)/b,n=-1;if(e>t){let r=e;e=t,t=r,n=1}if(e>x&&(x=e,w=2,T=n),t<C&&(C=t),x>C)continue}let ee=m.y0-s;if(i>1e-9){let e=(ee-t)/i;e>x&&(x=e,w=3)}else if(i<-1e-9){let e=(ee-t)/i;e<C&&(C=e)}else if(t<ee)continue;if(x>C)continue;let O=(m.yb-m.ya)/(2*m.hz),k=t-((m.ya+m.yb)/2+s)-O*v,A=i-O*b;if(Math.abs(A)<1e-9){if(k>0)continue}else{let e=-k/A;A<0?e>x&&(x=e,w=4):e<C&&(C=e)}(x>C||x>=l||x<=0)&&(x!==0||w!==0||x>=C)||(l=x,u=m,w===1?(d=T*m.c,p=-T*m.s,f=0):w===2?(d=T*m.s,p=T*m.c,f=0):(w===3?(d=0,f=-1):(d=0,f=1),p=0))}if(Math.min(b,x)>=l||(b<x?(m+=g,b+=v):(h+=_,x+=y),m<0||h<0||m>=ov||h>=ov))break}return u?(c.d=l,c.nx=d,c.ny=f,c.nz=p,c.box=u,c):null}clear3(e,t,n,r,i,a){let o=r-e,s=i-t,c=a-n,l=Math.hypot(o,s,c)||1,u=this.raycast(e,t,n,o/l,s/l,c/l,l);return!u||u.d>=l-.5}},cv={tag:`ground`},lv={uBlob:{value:Array.from({length:10},()=>new tr(0,0,0,0))},uArena:{value:new tr(1,.35,.08,.6)},uPulse:{value:new tr(0,0,-1,0)}},uv=`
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
`,dv=new z,fv=new z,pv=new V,mv=new dn,hv=new hr,gv=new z,_v=new z,vv=new z,yv=new z,bv=new z,xv={x:new V().makeRotationZ(-Math.PI/2),z:new V().makeRotationX(Math.PI/2),side:new V().makeRotationY(Math.PI/2),deck:new V().makeRotationX(-Math.PI/2)},Sv=class e{constructor(){this.pos=[],this.nor=[],this.mid=[],this.bone=[],this.idx=[],this.boneIndex=0,this.material=0,this.base=new V,this.baseFlip=!1,this.cur=new V,this.curN=new B,this.flip=!1}into(e,t=1,n=1){return this.boneIndex=e,this.base.makeScale(t*n,n,n),this.baseFlip=t<0,this}_begin(e){let t=e.p||[0,0,0],n=e.r||[0,0,0],r=e.s||1;hv.set(n[0],n[1],n[2],e.order||`YXZ`),mv.setFromEuler(hv),typeof r==`number`?gv.set(r,r,r):gv.set(r[0],r[1],r[2]),pv.compose(_v.set(t[0],t[1],t[2]),mv,gv),this.cur.multiplyMatrices(this.base,pv),e.pre&&this.cur.multiply(e.pre),this.curN.getNormalMatrix(this.cur),this.flip=this.cur.determinant()<0,this.mat=e.m===void 0?this.material:e.m}vert(e,t,n,r,i,a){return dv.set(e,t,n).applyMatrix4(this.cur),fv.set(r,i,a).applyMatrix3(this.curN).normalize(),this.pos.push(dv.x,dv.y,dv.z),this.nor.push(fv.x,fv.y,fv.z),this.mid.push(this.mat),this.bone.push(this.boneIndex),this.pos.length/3-1}tri(e,t,n){this.flip?this.idx.push(e,n,t):this.idx.push(e,t,n)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}hexa(e,t={}){this._begin(t);let n=t.b===void 0?.03:t.b,r=t=>e[t],i=[[1,3,7,5],[0,4,6,2],[2,6,7,3],[0,1,5,4],[4,5,7,6],[0,2,3,1]],a=[],o=(e,t,n,i)=>{let a=r(e),o=r(t);i.set(o[0]-a[0],o[1]-a[1],o[2]-a[2]);let s=i.length()||1;return i.multiplyScalar(Math.min(n,s*.45)/s),i};for(let e=0;e<6;e++){let t=i[e],s=r(t[0]),c=r(t[1]),l=r(t[2]),u=r(t[3]);vv.set(l[0]-s[0],l[1]-s[1],l[2]-s[2]),yv.set(u[0]-c[0],u[1]-c[1],u[2]-c[2]);let d=new z().crossVectors(vv,yv).normalize();a[e]={};for(let i=0;i<4;i++){let s=t[i],c=t[(i+1)%4],l=t[(i+3)%4];o(s,c,n,vv),o(s,l,n,yv);let u=r(s);a[e][s]=this.vert(u[0]+vv.x+yv.x,u[1]+vv.y+yv.y,u[2]+vv.z+yv.z,d.x,d.y,d.z)}this.quad(a[e][t[0]],a[e][t[1]],a[e][t[2]],a[e][t[3]])}if(n<=0)return this;for(let e=0;e<6;e++){let t=i[e];for(let n=0;n<4;n++){let r=t[n],o=t[(n+1)%4];for(let t=e+1;t<6;t++){let n=i[t];for(let i=0;i<4;i++)n[i]===o&&n[(i+1)%4]===r&&this.quad(a[e][o],a[e][r],a[t][r],a[t][o])}}}for(let e=0;e<8;e++){let t=e&1?0:1,n=e&2?2:3,r=e&4?4:5;(e&1?1:-1)*(e&2?1:-1)*(e&4?1:-1)>0?this.tri(a[t][e],a[n][e],a[r][e]):this.tri(a[t][e],a[r][e],a[n][e])}return this}box(e,t,n,r={}){let i=r.t||[1,1],a=r.sh||[0,0],o=r.f||[1,1],s=r.fs||[0,0],c=[];for(let r=0;r<8;r++){let l=(r&1?.5:-.5)*e,u=(r&2?.5:-.5)*t,d=(r&4?.5:-.5)*n;r&4&&(l=l*o[0]+s[0],u=u*o[1]+s[1]),r&2&&(l=l*i[0]+a[0],d=d*i[1]+a[1]),c.push([l,u,d])}return this.hexa(c,r)}static inset(e,t){if(!t)return e;let n=e.length,r=[];for(let i=0;i<n;i++){let a=e[(i+n-1)%n],o=e[i],s=e[(i+1)%n],c=o[0]-a[0],l=o[1]-a[1],u=s[0]-o[0],d=s[1]-o[1],f=Math.hypot(c,l)||1,p=Math.hypot(u,d)||1;c/=f,l/=f,u/=p,d/=p;let m=-l,h=c,g=-d,_=u,v=1+m*g+h*_,y=t/Math.max(v,.35);r.push([o[0]+(m+g)*y,o[1]+(h+_)*y])}return r}static ccw(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r[0]*i[1]-i[0]*r[1]}return t<0?e.slice().reverse():e}plate(t,n,r={}){this._begin(r),t=e.ccw(t);let i=r.b===void 0?.02:r.b,a=n/2,o=[];return r.bch?o.push([r.bch[0],-a],[0,-a+r.bch[1]]):o.push([0,-a]),r.ch?o.push([0,a-r.ch[1]],[r.ch[0],a]):o.push([0,a]),this._extrude(t,o,i,r.noBack),this}_extrude(t,n,r,i){let a=t.length,o=[];for(let e=0;e<n.length-1;e++){let[t,i]=n[e],[a,s]=n[e+1],c=Math.hypot(a-t,s-i)||1,l=Math.min(r,c*.45)/c;o.push({a:[t+(a-t)*l,i+(s-i)*l],b:[a-(a-t)*l,s-(s-i)*l],di:(a-t)/c,dz:(s-i)/c})}let s=new Map,c=n=>{let r=n.toFixed(5);return s.has(r)||s.set(r,e.inset(t,n)),s.get(r)},l=n[0],u=n[n.length-1],d=[];for(let[e,t,n,a]of[[0,l[0]+r,l[1],-1],[1,u[0]+r,u[1],1]]){let r=c(t),o=r.map(e=>this.vert(e[0],e[1],n,0,0,a));if(d[e]=o,e===0&&i)continue;let s=du.triangulateShape(r.map(e=>new R(e[0],e[1])),[]);for(let e of s)a>0?this.tri(o[e[0]],o[e[1]],o[e[2]]):this.tri(o[e[0]],o[e[2]],o[e[1]])}for(let e=0;e<a;e++){let n=(e+1)%a,r=t[n][0]-t[e][0],i=t[n][1]-t[e][1],s=Math.hypot(r,i)||1,l=i/s,u=-r/s,f=[d[0][e],d[0][n]];for(let t of o){let r=l*t.dz,i=u*t.dz,a=t.di,o=c(t.a[0]),s=c(t.b[0]),d=this.vert(o[e][0],o[e][1],t.a[1],r,i,a),p=this.vert(o[n][0],o[n][1],t.a[1],r,i,a),m=this.vert(s[e][0],s[e][1],t.b[1],r,i,a),h=this.vert(s[n][0],s[n][1],t.b[1],r,i,a);this.quad(f[0],f[1],p,d),this.quad(d,p,h,m),f=[m,h]}this.quad(f[0],f[1],d[1][n],d[1][e])}}lathe(e,t=16,n={}){this._begin(n);let r=n.b===void 0?.015:n.b,i=n.a0||0,a=n.a1===void 0?Math.PI*2:n.a1,o=[];for(let t=0;t<e.length-1;t++){let[n,i]=e[t],[a,s]=e[t+1],c=Math.hypot(a-n,s-i);if(c<1e-6)continue;let l=(s-i)/c,u=-(a-n)/c,d=t===0?0:Math.min(r,c*.45)/c,f=t===e.length-2?0:Math.min(r,c*.45)/c;o.push([n+(a-n)*d,i+(s-i)*d,l,u]),o.push([a-(a-n)*f,s-(s-i)*f,l,u])}let s=this.pos.length/3;for(let[e,n,r,s]of o)for(let o=0;o<=t;o++){let c=i+(a-i)*(o/t),l=Math.sin(c),u=Math.cos(c);this.vert(l*e,n,u*e,l*r,s,u*r)}for(let e=0;e<o.length-1;e++)for(let n=0;n<t;n++){let r=s+e*(t+1)+n,i=r+1,a=r+t+1,c=a+1;o[e][0]>1e-5&&this.tri(r,i,c),o[e+1][0]>1e-5&&this.tri(r,c,a)}return this}cyl(e,t,n,r=14,i={}){let a={...i,pre:xv[i.axis]};return this.lathe([[0,-n/2],[e,-n/2],[t,n/2],[0,n/2]],r,a)}ring(e,t,n,r=18,i={}){let a={...i,pre:xv[i.axis]};return this.lathe([[t,-n/2],[e,-n/2],[e,n/2],[t,n/2],[t,-n/2]],r,a)}sphere(e,t=14,n={}){let r=[],i=Math.max(5,Math.round(t/2));for(let t=0;t<=i;t++){let n=-Math.PI/2+Math.PI*t/i;r.push([Math.cos(n)*e,Math.sin(n)*e])}r[0][0]=0,r[i][0]=0,this._begin(n);let a=this.pos.length/3;for(let[n,i]of r)for(let r=0;r<=t;r++){let a=r/t*Math.PI*2;this.vert(Math.sin(a)*n,i,Math.cos(a)*n,Math.sin(a)*n/e,i/e,Math.cos(a)*n/e)}for(let e=0;e<i;e++)for(let n=0;n<t;n++){let r=a+e*(t+1)+n,o=r+1,s=r+t+1,c=s+1;e>0&&this.tri(r,o,c),e<i-1&&this.tri(r,c,s)}return this}tube(e,t,n={}){this._begin(n);let r=n.seg||6,i=new ul(e.map(e=>new z(e[0],e[1],e[2]))),a=n.n||Math.max(4,e.length*3),o=i.computeFrenetFrames(a,!1),s=this.pos.length/3;for(let e=0;e<=a;e++){i.getPointAt(e/a,bv);let n=o.normals[e],s=o.binormals[e];for(let e=0;e<=r;e++){let i=e/r*Math.PI*2,a=Math.sin(i),o=Math.cos(i),c=n.x*o+s.x*a,l=n.y*o+s.y*a,u=n.z*o+s.z*a;this.vert(bv.x+c*t,bv.y+l*t,bv.z+u*t,c,l,u)}}for(let e=0;e<a;e++)for(let t=0;t<r;t++){let n=s+e*(r+1)+t,i=n+1,a=n+r+1,o=a+1;this.quad(n,i,o,a)}return this}gear(e,t,n,r={}){let i=[];for(let t=0;t<n;t++)for(let[r,a]of[[-.3,.86],[-.18,1],[.18,1],[.3,.86]]){let o=(t+r)/n*Math.PI*2;i.push([Math.cos(o)*e*a,Math.sin(o)*e*a])}return this.side(i,t,{b:.008,...r})}bolt(e,t={}){let n={b:e*.2,...t};n.r=t.r||[0,0,0];let r=[];for(let t=0;t<6;t++)r.push([Math.cos(t*Math.PI/3)*e,Math.sin(t*Math.PI/3)*e]);return n.noBack=!0,this.plate(r,e*.8,n)}arch(e,t,n,r,i,a,o={}){let s=[];for(let t=0;t<=a;t++){let n=r+(i-r)*t/a;s.push([Math.cos(n)*e,Math.sin(n)*e])}for(let e=a;e>=0;e--){let n=r+(i-r)*e/a;s.push([Math.cos(n)*t,Math.sin(n)*t])}return this.side(s,n,o)}side(e,t,n={}){return this.plate(e.map(e=>[-e[0],e[1]]),t,{...n,pre:xv.side})}deck(e,t,n={}){return this.plate(e.map(e=>[e[0],-e[1]]),t,{...n,pre:xv.deck})}get vertexCount(){return this.pos.length/3}get triangleCount(){return this.idx.length/3}build({skinned:e=!0}={}){let t=new ho;if(t.setAttribute(`position`,new eo(this.pos,3)),t.setAttribute(`normal`,new eo(this.nor,3)),t.setAttribute(`aMid`,new eo(this.mid,1)),t.setAttribute(`aAO`,new wa(new Uint8Array(this.pos.length/3*2).fill(255),2,!0)),e){let e=new Uint16Array(this.pos.length/3*4);for(let t=0;t<this.bone.length;t++)e[t*4]=this.bone[t];t.setAttribute(`skinIndex`,new wa(e,4))}let n=this.pos.length/3;return t.setIndex(new wa(n>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),1)),t}},Cv=0,wv=1,Tv=2,Ev=3,ey=4,ty=5,ny=6,ry=7,iy=8,ay=9,oy=10,sy=11,cy=12,ly=13,uy=14,dy=15,fy=16,py=17,my={LAMP:ny,RED:ry,AMBER:iy,GREEN:ay,CYAN:oy,ORANGE:fy},hy={lamp(e){e.cyl(.26,.34,.7,10,{p:[0,.35,0],m:Tv}),e.cyl(.09,.17,9,8,{p:[0,5,0],m:Tv}),e.tube([[0,9.2,0],[-.4,10,0],[-1.6,10.35,0],[-3,10.4,0]],.075,{m:Tv,seg:6}),e.box(1.5,.14,.42,{p:[-3.3,10.4,0],m:Tv,b:.04}),e.box(1.25,.05,.3,{p:[-3.3,10.31,0],m:ny,b:.01}),e.box(.05,1.6,.1,{p:[.14,3.2,0],m:oy,b:.01})},signal(e){e.cyl(.16,.2,6.6,8,{p:[0,3.3,0],m:Tv}),e.tube([[0,6.4,0],[-3,6.8,0],[-7.2,6.9,0]],.09,{m:Tv,seg:6});for(let t of[-4.2,-7])e.box(.5,1.45,.34,{p:[t,6.4,0],m:Tv,b:.05}),[[ry,.45],[iy,0],[ay,-.45]].forEach(([n,r])=>{e.cyl(.15,.15,.06,12,{p:[t,6.4+r,.19],axis:`z`,m:n}),e.cyl(.15,.15,.06,12,{p:[t,6.4+r,-.19],axis:`z`,m:n})})},barrier(e){e.plate([[-.42,0],[.42,0],[.36,.25],[.16,.45],[.11,1.05],[-.11,1.05],[-.16,.45],[-.36,.25]],3.8,{b:.03,m:wv}),e.box(.24,.16,3,{p:[0,.92,0],m:uy,b:.01})},hydrant(e){e.cyl(.16,.2,.75,10,{p:[0,.38,0],m:ry}),e.sphere(.17,8,{p:[0,.78,0],m:ry}),e.cyl(.09,.09,.6,8,{p:[0,.52,0],axis:`x`,m:Ev})},bench(e){for(let t of[-.8,.8])e.box(.1,.45,.5,{p:[t,.22,0],m:Tv,b:.02});for(let t=0;t<3;t++)e.box(2,.05,.13,{p:[0,.48,-.17+t*.17],m:py,b:.012});e.box(2,.3,.05,{p:[0,.8,-.27],r:[-.15,0,0],m:py,b:.012})},bin(e){e.cyl(.3,.26,.95,12,{p:[0,.48,0],m:Tv}),e.cyl(.33,.33,.1,12,{p:[0,.98,0],m:Ev}),e.box(.02,.5,.2,{p:[.3,.5,0],m:oy,b:.005})},cone(e){e.box(.6,.06,.6,{p:[0,.03,0],m:ey,b:.01}),e.cyl(.05,.22,.8,10,{p:[0,.45,0],m:uy}),e.cyl(.12,.15,.14,10,{p:[0,.52,0],m:dy})},crate(e){e.box(1.6,1.5,1.6,{p:[0,.76,0],m:Cv,b:.06});for(let t of[-1,1])e.box(1.66,.16,.16,{p:[0,.14+.61*(t+1),.78],m:Tv,b:.02}),e.box(1.66,.16,.16,{p:[0,.14+.61*(t+1),-.78],m:Tv,b:.02});e.box(.5,.06,.02,{p:[0,.8,.81],m:oy,b:.004})},barrel(e){e.cyl(.42,.42,1.25,14,{p:[0,.64,0],m:uy});for(let t of[.24,.66,1.06])e.cyl(.45,.45,.06,14,{p:[0,t,0],m:Tv});e.cyl(.43,.43,.14,14,{p:[0,.86,0],m:fy})},sedan(e){e.side([[2.2,.35],[2.28,.62],[1.95,.84],[.95,.98],[-2.1,1.02],[-2.25,.8],[-2.2,.35]],1.82,{m:Cv,b:.09}),e.hexa([[-.78,.96,-1.85],[.78,.96,-1.85],[-.62,1.52,-1.2],[.62,1.52,-1.2],[-.8,.94,1.15],[.8,.94,1.15],[-.62,1.5,.15],[.62,1.5,.15]],{m:ty,b:.05}),e.box(1.16,.05,1.3,{p:[0,1.53,-.52],m:Cv,b:.02});for(let t of[-1,1])for(let n of[1.38,-1.38])e.cyl(.36,.36,.24,14,{p:[t*.84,.36,n],axis:`x`,m:ey}),e.cyl(.2,.2,.26,8,{p:[t*.85,.36,n],axis:`x`,m:Ev});e.box(1.5,.07,.06,{p:[0,.72,2.17],m:ny,b:.01}),e.box(1.55,.07,.06,{p:[0,.86,-2.2],m:ry,b:.01})},van(e){e.side([[2.55,.4],[2.62,.95],[2.1,1.25],[1.55,2.05],[-2.5,2.12],[-2.6,1.9],[-2.55,.4]],1.96,{m:Cv,b:.09}),e.hexa([[-.88,1.24,1.5],[.88,1.24,1.5],[-.84,1.98,1.46],[.84,1.98,1.46],[-.88,1.24,2.17],[.88,1.24,2.17],[-.82,1.96,1.64],[.82,1.96,1.64]],{m:ty,b:.02});for(let t of[-1,1]){e.box(.04,.5,.8,{p:[t*.97,1.55,.95],m:ty,b:.01}),e.box(.03,.1,3.2,{p:[t*.985,.95,-.7],m:Tv,b:.005});for(let n of[1.6,-1.55])e.cyl(.4,.4,.26,14,{p:[t*.88,.4,n],axis:`x`,m:ey}),e.cyl(.22,.22,.28,8,{p:[t*.89,.4,n],axis:`x`,m:Ev})}e.box(1.6,.08,.06,{p:[0,.84,2.6],m:ny,b:.01}),e.box(1.7,.08,.06,{p:[0,1.05,-2.58],m:ry,b:.01})},container(e){e.box(2.3,2.45,12,{p:[0,1.33,0],m:Cv,b:.02});for(let t of[-1,1]){for(let n=0;n<15;n++)e.box(.07,2.2,.36,{p:[t*1.17,1.33,-5.6+n*.8],m:Cv,b:0});for(let n of[-6.02,6.02])e.box(.16,2.6,.16,{p:[t*1.16,1.3,n],m:Cv,b:0});e.box(.14,.16,12.1,{p:[t*1.17,2.55,0],m:Cv,b:0}),e.box(.14,.18,12.1,{p:[t*1.17,.12,0],m:Tv,b:0});for(let n of[.35,.85])e.box(.05,2.2,.05,{p:[t*n,1.3,6.05],m:Ev,b:0})}},tree(e){e.cyl(.13,.24,2.9,7,{p:[0,1.45,0],m:ly});let t=d0(5);e.tube([[0,2.4,0],[.5,3.3,.3],[.9,4.1,.5]],.08,{m:ly,seg:5}),e.tube([[0,2.2,0],[-.6,3.2,-.2],[-.9,3.9,-.3]],.08,{m:ly,seg:5});for(let[n,r,i,a]of[[0,5.1,0,1.75],[1.2,4.3,.6,1.25],[-1.15,4.2,-.35,1.3],[.2,4.1,-1.25,1.15],[-.35,4.4,1.2,1.2],[.5,6.1,-.3,1.1]])gy(e,n,r,i,a,t,t()<.5?sy:cy)},pine(e){e.cyl(.12,.25,2,7,{p:[0,1,0],m:ly});for(let t=0;t<5;t++){let n=1.75-t*.31;e.lathe([[.05,1.35],[n,.06],[n*.86,0],[.05,.3]],9,{p:[0,1.2+t*1.12,0],r:[t%2*.05,t*.7,.04],m:t%2?sy:cy})}},hedge(e){let t=d0(9);e.box(1.1,.5,4.6,{p:[0,.25,0],m:wv,b:.04});for(let n=0;n<5;n++)gy(e,0,.75,-1.8+n*.9,.62,t,n%2?sy:cy)},acunit(e){e.box(3.2,1.7,2.4,{p:[0,1,0],m:dy,b:.05});for(let t of[-.8,.8]){e.ring(.62,.5,.2,8,{p:[t,1.92,0],m:Tv});for(let n=0;n<2;n++)e.box(1,.03,.12,{p:[t,1.94,0],r:[0,n*1.57+.4,0],m:Ev,b:0})}for(let t=0;t<4;t++)e.box(2.9,.08,.05,{p:[0,.55+t*.28,1.22],m:Tv,b:0})},mast(e){e.cyl(.12,.3,14,8,{p:[0,7,0],m:Ev}),e.cyl(.05,.1,6,6,{p:[0,17,0],m:Ev});for(let t=0;t<3;t++)e.cyl(.75,.75,.12,14,{p:[.5-t*.3,6+t*2.6,.5],r:[1.2,t*1.9,0],m:dy});e.sphere(.24,8,{p:[0,20.1,0],m:ry})},tank(e){e.lathe([[0,12.4],[2.4,12.2],[4.6,11.2],[5,10.4],[5,0]],20,{m:Cv});for(let t of[2.6,5.4,8.2,10.6])e.ring(5.1,4.9,.18,20,{p:[0,t,0],m:Tv});e.tube([[5,1,0],[6.3,1,0],[6.3,5,0],[6.3,11.4,0],[4.2,12,0]],.24,{m:Ev,seg:8});for(let t=0;t<9;t++)e.box(.05,.05,.7,{p:[-5.18,.8+t*1.15,0],m:Ev,b:0});for(let t of[-.36,.36])e.box(.06,10.6,.06,{p:[-5.2,5.4,t],m:Ev,b:0});e.ring(5.3,5.2,.05,20,{p:[0,11.4,0],m:uy})},chimney(e){e.lathe([[1.2,46],[1.45,46],[1.55,44],[2.8,0],[2.8,0]],20,{m:wv});for(let t of[30,35,40])e.ring(2.2,1.7,1.6,20,{p:[0,t,0],m:t===35?dy:ry});e.ring(1.75,1.45,.5,20,{p:[0,45.8,0],m:Tv});for(let t=0;t<4;t++)e.sphere(.2,6,{p:[Math.cos(t*1.57)*1.75,45.4,Math.sin(t*1.57)*1.75],m:ry})},piperack(e){for(let t of[-8,0,8]){for(let n of[-1.8,1.8])e.box(.35,8.6,.35,{p:[n,4.3,t],m:uy,b:.03});for(let n of[8.6,10.2])e.box(4.6,.3,.3,{p:[0,n,t],m:uy,b:.03});for(let n of[-1.8,1.8])e.box(.3,1.8,.3,{p:[n,9.4,t],m:uy,b:.03})}[[-1.3,9.05,.32,Ev],[-.4,9,.26,Cv],[.45,9.05,.32,Ev],[1.35,8.98,.22,Cv],[-.9,10.6,.26,Cv],[.6,10.68,.34,Ev]].forEach(([t,n,r,i])=>e.cyl(r,r,20,10,{p:[t,n,0],axis:`z`,m:i}))},crane(e){for(let t of[-9,9])for(let n of[-9,9]){e.box(1.5,34,1.5,{p:[n,17,t],m:Cv,b:.12}),e.box(3.6,1.4,2.2,{p:[n,.7,t],m:Tv,b:.1});for(let r of[-1,1])e.cyl(.5,.5,.6,12,{p:[n+r,.5,t],axis:`z`,m:Ev})}for(let t of[-9,9])e.box(20,1.6,1.3,{p:[0,12,t],m:Cv,b:.1}),e.box(27,.8,.8,{p:[0,22,t],r:[0,0,.75],m:Cv,b:.06});for(let t of[-9,9])e.box(1.2,1.6,18,{p:[t,33,0],m:Cv,b:.1});for(let t of[-3,3])e.box(74,2.2,1.1,{p:[14,35.2,t],m:Cv,b:.1});for(let t=0;t<13;t++)e.box(.5,.5,6,{p:[-21+t*5.8,35.4,0],m:Cv,b:.04});e.box(1.4,18,1.4,{p:[9,44,-3],r:[.17,0,0],m:Cv,b:.1}),e.box(1.4,18,1.4,{p:[9,44,3],r:[-.17,0,0],m:Cv,b:.1});for(let t of[-3,3])e.tube([[9,52.6,t*.5],[28,44,t*.8],[49,36.4,t]],.16,{m:Tv,seg:6}),e.tube([[9,52.6,t*.5],[-4,45,t*.8],[-20,36.4,t]],.16,{m:Tv,seg:6});e.box(8,5,7,{p:[-16,38.6,0],m:dy,b:.15}),e.box(3.4,3,3.4,{p:[26,32.4,0],m:ty,b:.12}),e.box(4.4,1,4.4,{p:[26,34.2,0],m:Tv,b:.1});for(let t of[-1,1])e.cyl(.05,.05,15,5,{p:[33,26.6,t],m:Tv});e.box(3,.6,6.4,{p:[33,19,0],m:uy,b:.06});for(let t of[-22,50])e.sphere(.4,8,{p:[t,37,0],m:ry})},coil(e){e.lathe([[0,1.4],[2.6,1.4],[3.1,1],[3.1,0]],8,{m:Tv}),e.cyl(1,1.35,7.4,10,{p:[0,4.9,0],m:Ev});for(let t=0;t<5;t++)e.ring(1.75-t*.05,1.1,.5,12,{p:[0,2.1+t*1.25,0],m:t%2?Tv:Cv});for(let t=0;t<4;t++)e.ring(1.45,1.1,.22,12,{p:[0,2.72+t*1.25,0],m:oy});e.sphere(1.25,10,{p:[0,9.4,0],m:Ev}),e.ring(1.9,1.6,.24,14,{p:[0,9.4,0],m:oy});for(let t=0;t<4;t++){let n=t*Math.PI/2+.785;e.box(.4,3.6,.9,{p:[Math.cos(n)*2.5,2.4,Math.sin(n)*2.5],r:[0,-n,.28],m:Tv,b:.05})}},pylon(e){for(let t of[-1,1])e.box(.7,27,.9,{p:[t*2.1,13,0],r:[0,0,t*.12],m:Ev,b:.08}),e.box(7.2+t,.6,.7,{p:[0,21+t*2.4,0],m:Ev,b:.06});for(let t=0;t<4;t++)e.box(4.5-t*.8,.3,.3,{p:[0,4+t*4.6,0],r:[0,0,t%2?.5:-.5],m:Ev,b:.03});for(let t of[-3.3,3.3])e.cyl(.24,.24,1.6,8,{p:[t,22.4,0],m:oy});e.sphere(.26,8,{p:[0,26.6,0],m:ry})},kiosk(e){e.box(3.4,2.7,2.6,{p:[0,1.35,0],m:Cv,b:.08}),e.box(3,1.1,.1,{p:[0,1.7,1.3],m:ny,b:.02}),e.box(4.2,.18,3.6,{p:[0,2.85,.35],r:[.08,0,0],m:Tv,b:.04}),e.box(3.2,.3,.12,{p:[0,2.5,1.36],m:fy,b:.02})},monument(e){e.lathe([[0,1.2],[6.2,1.2],[6.8,.8],[6.8,0]],24,{m:wv}),e.ring(7.6,7.1,.12,40,{p:[0,.1,0],m:oy});for(let t=0;t<3;t++){let n=t*2.094,r=Math.cos(n),i=Math.sin(n);e.tube([[r*4.6,1,i*4.6],[r*4.9-i*1.5,7,i*4.9+r*1.5],[r*3.2-i*3.4,14,i*3.2+r*3.4],[r*.6-i*3.4,20,i*.6+r*3.4],[-r*1.4-i*1.2,25,-i*1.4+r*1.2]],.62,{m:Ev,seg:10,n:26})}e.cyl(.35,.35,15,12,{p:[0,9,0],m:oy}),e.sphere(1.5,18,{p:[0,17.6,0],m:oy})},reactor(e){e.lathe([[0,2.2],[8.4,2.2],[9.4,1.4],[9.4,0]],8,{m:Tv}),e.lathe([[2.6,15],[3.4,14.2],[3,11],[3,6],[4.6,2.6],[5.4,2]],20,{m:Cv}),e.cyl(2.2,2.2,13,20,{p:[0,8.8,0],m:oy});for(let t=0;t<6;t++){let n=t*Math.PI/3,r=Math.cos(n),i=Math.sin(n);e.box(1,12.5,2,{p:[r*4.6,7.4,i*4.6],r:[0,-n,.1],m:Tv,b:.12}),e.box(.12,9,.5,{p:[r*5.35,7.4,i*5.35],r:[0,-n,.1],m:fy,b:.02}),e.tube([[r*5.2,12,i*5.2],[r*7.4,9,i*7.4],[r*8.2,3,i*8.2]],.3,{m:Ev,seg:7})}for(let t of[5,8.6,12.2])e.ring(4.2,3.2,.7,24,{p:[0,t,0],m:Ev});e.lathe([[0,19],[1.4,18.4],[2.4,16.8],[2.8,15]],16,{m:Ev}),e.cyl(.12,.3,7,8,{p:[0,22,0],m:Ev})},generator(e){e.lathe([[0,1],[3.6,1],[4.1,.6],[4.1,0]],8,{m:Tv}),e.cyl(1.7,1.9,5.4,18,{p:[0,3.6,0],m:fy});for(let t=0;t<5;t++)e.ring(2.5,1.95,.5,18,{p:[0,1.6+t*1.05,0],m:t%2?Ev:Tv});for(let t=0;t<4;t++){let n=t*Math.PI/2+.785,r=Math.cos(n),i=Math.sin(n);e.box(.9,6.6,1.2,{p:[r*2.7,3.7,i*2.7],r:[0,-n,0],m:Tv,b:.1}),e.box(.1,4,.4,{p:[r*3.2,4,i*3.2],r:[0,-n,0],m:ry,b:.02})}e.lathe([[0,9],[.7,8.7],[2.2,7.2],[2.9,6.4]],12,{m:Tv}),e.cyl(.4,.5,1.2,10,{p:[0,9.3,0],m:ry})},billboard(e){for(let t of[-4.4,4.4])e.box(.5,9,.5,{p:[t,4.5,-.5],m:Tv,b:.04});e.box(12.6,6.6,.7,{p:[0,11.6,-.55],m:Tv,b:.08}),e.box(12.8,.24,1.4,{p:[0,8.2,0],m:Ev,b:.03});for(let t of[-4,0,4])e.box(.7,.2,.4,{p:[t,8.5,.7],m:ny,b:.02})}};function gy(e,t,n,r,i,a,o){let s=[];for(let e=0;e<=4;e++){let t=e/4*Math.PI;s.push([Math.max(.001,Math.sin(t)*i*(.86+a()*.24)),Math.cos(t)*i*.84])}e.lathe(s,7,{p:[t,n,r],r:[a()*.7,a()*6,a()*.7],m:o})}var _y={lamp:{r:.45,h:10,hp:14,dist:260,mass:.35},signal:{r:.45,h:6.8,hp:14,dist:230,mass:.35},barrier:{r:1.5,h:1,hp:30,dist:230,mass:.6},hydrant:{r:.4,h:.9,hp:6,dist:110,mass:.2},bench:{r:1,h:1,hp:6,dist:130,mass:.2},bin:{r:.45,h:1,hp:4,dist:110,mass:.1},cone:{r:.4,h:.8,hp:1,dist:120,mass:.02},crate:{r:1.1,h:1.6,hp:12,dist:220,mass:.3},barrel:{r:.6,h:1.3,hp:8,dist:220,mass:.25,explosive:!0},sedan:{r:1.75,h:1.5,hp:34,dist:270,mass:.75,car:!0},van:{r:2,h:2.1,hp:44,dist:270,mass:.9,car:!0},container:{solid:[1.25,6.15],h:2.65,dist:620},tree:{r:.55,h:6,hp:16,dist:300,mass:.4,wood:!0},pine:{r:.55,h:6,hp:16,dist:300,mass:.4,wood:!0},hedge:{r:1.2,h:1,hp:8,dist:170,mass:.2,wood:!0},acunit:{dist:330},mast:{dist:900},tank:{solid:[5,5],h:12,dist:900},chimney:{solid:[2.8,2.8],h:46,dist:1500},piperack:{dist:480},crane:{dist:1500},coil:{solid:[2.6,2.6],h:9.6,dist:700},pylon:{dist:900},kiosk:{r:2.1,h:2.8,hp:40,dist:240,mass:.8},monument:{solid:[5.4,5.4],h:24,dist:900},reactor:{solid:[7,7],h:16,dist:900},generator:{dist:600},billboard:{dist:700}},vy=e=>-687.5+125*e,yy={x:0,z:562.5,r:146},by={downtown:`DOWNTOWN`,industrial:`KILN INDUSTRIAL`,highway:`SKYLINE HIGHWAY`,harbor:`EAST HARBOR`,energy:`ENERGY CORE`},xy=50.5;function Sy(e,t){return t<-375?`highway`:t>375?`energy`:e<-375?`industrial`:e>375?`harbor`:`downtown`}var Cy=class{constructor(){this.p=[],this.n=[],this.a=[],this.i=[]}v(e,t,n,r,i,a,o,s,c,l){return this.p.push(e,t,n),this.n.push(r,i,a),this.a.push(o,s,c,l),this.p.length/3-1}quad(e,t,n,r,i){let a=e.map((e,a)=>this.v(e[0],e[1],e[2],t[0],t[1],t[2],n,r,i?i[a][0]:0,i?i[a][1]:0));this.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}flat(e,t,n,r,i,a,o){this.quad([[e,i,t],[e,i,r],[n,i,r],[n,i,t]],[0,1,0],a,o)}box({x:e,z:t,hx:n,hz:r,yaw:i=0,y0:a=0,y1:o,ya:s=o,yb:c=o,y0b:l=a},u=3,d=0,f=!1){let p=Math.cos(i),m=Math.sin(i),h=(n,r)=>[e+n*p+r*m,t-n*m+r*p],[g,_]=h(-n,-r),[v,y]=h(n,-r),[b,x]=h(n,r),[S,C]=h(-n,r),w=Math.hypot(2*r,c-s),T=2*r/w,E=-(c-s)/w;this.quad([[g,s,_],[S,c,C],[b,c,x],[v,s,y]],[E*m,T,E*p],u,d,[[-n,0],[-n,2*r],[n,2*r],[n,0]]),this.quad([[v,a,y],[v,s,y],[b,c,x],[b,l,x]],[p,0,-m],u,d,[[9,0],[9,0],[9,2*r],[9,2*r]]),this.quad([[S,l,C],[S,c,C],[g,s,_],[g,a,_]],[-p,0,m],u,d,[[9,0],[9,0],[9,2*r],[9,2*r]]),this.quad([[b,l,x],[b,c,x],[S,c,C],[S,l,C]],[m,0,p],u,d,[[9,0],[9,0],[9,0],[9,0]]),this.quad([[g,a,_],[g,s,_],[v,s,y],[v,a,y]],[-m,0,-p],u,d,[[9,0],[9,0],[9,0],[9,0]]),f&&this.quad([[g,a,_],[v,a,y],[b,l,x],[S,l,C]],[0,-1,0],u,d)}build(){let e=new ho;return e.setAttribute(`position`,new eo(this.p,3)),e.setAttribute(`normal`,new eo(this.n,3)),e.setAttribute(`aInfo`,new eo(this.a,4)),e.setIndex(this.i),e}},wy=class{constructor(e){this.palette=new b0([{c:0xffffff,metal:.35,rough:.42,wear:.7,detail:.35},{c:9276293,rough:.9,wear:.3,detail:.2},{c:2369581,metal:.6,rough:.5,wear:.6,detail:.4},{c:0x9aa1a8,metal:.9,rough:.38,wear:.5,detail:.3},{c:1315862,rough:.92,wear:0,detail:0},{c:791062,metal:.8,rough:.08,wear:0,detail:0},{c:0xd8d2c4,e:0xffd9a8,ei:0,rough:.4,wear:0,detail:0},{c:3803142,e:0xff2410,ei:2.5,rough:.4,wear:0,detail:0},{c:3809796,e:0xff9410,ei:1.5,rough:.4,wear:0,detail:0},{c:271886,e:1638256,ei:1.5,rough:.4,wear:0,detail:0},{c:270378,e:1362175,ei:3,rough:.4,wear:0,detail:0},{c:5734447,rough:.95,wear:0,detail:0},{c:8233020,rough:.95,wear:0,detail:0},{c:3877920,rough:1,wear:0,detail:0},{c:0xc47a10,metal:.2,rough:.55,wear:.9,detail:.3},{c:0xb9bcbd,metal:.1,rough:.55,wear:.6,detail:.3},{c:3806212,e:0xff5a10,ei:2.5,rough:.4,wear:0,detail:0},{c:5914664,rough:.85,wear:.2,detail:.2}]),this.mat=function(e){let t=x0(e,{key:`prop`,detailScale:.35}),n=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{n(e,t),e.vertexShader=e.vertexShader.replace(`attribute float aMid;`,`attribute float aMid; attribute vec3 iTint; varying vec3 vTint;`).replace(`vMid = aMid;`,`vMid = aMid; vTint = iTint;`),e.fragmentShader=e.fragmentShader.replace(`flat varying float vMid;`,`flat varying float vMid; varying vec3 vTint; uniform float uNight;`).replace(`pe = uPalE[ mi ]`,`pe = uPalE[ mi ]`).replace(`float edge = smoothstep`,`if ( mi == 0 ) pc.rgb *= vTint;
        float edge = smoothstep`).replace(`totalEmissiveRadiance += pe.rgb;`,`totalEmissiveRadiance += pe.rgb + diffuseColor.rgb * vec3( 1.0, 0.8, 0.58 ) * uNight * 0.34 * exp( - max( vWPos.y, 0.0 ) * 0.12 );`)},t.userData.uniforms.uDirt.value=.6,t}(this.palette),this.geo=function(){let e={};for(let t of Object.keys(_y)){let n=new Sv;n.into(0),hy[t](n);let r=n.build({skinned:!1});n.vertexCount<9e3&&S0(r,null,0,{cell:t===`crane`||t===`chimney`||t===`monument`?.8:t===`tank`||t===`piperack`||t===`pylon`||t===`reactor`||t===`container`?.4:.2,radius:5,min:.25}),r.userData.tris=n.triangleCount,e[t]=r}return e}(),this.types={},this.cells=new Map,this.flying=[],this.distK=1,this.last=new z(1e9,0,0),this.broken=[];for(let t in _y){let n=_y[t],r={lamp:260,sedan:150,van:60,container:420,tree:340,hedge:120,cone:90,crate:120,barrel:80,barrier:120,acunit:260}[t]||90,i=this.geo[t];i.setAttribute(`iTint`,new cc(new Float32Array((r+12)*3).fill(1),3).setUsage(bt));let a=new gc(i,this.mat,r+12);a.instanceMatrix.setUsage(bt),a.count=0,a.castShadow=n.dist>150,a.receiveShadow=!0,a.frustumCulled=!1,a.name=`prop-`+t,a.onBeforeShadow=()=>{a.userData.c=a.count,a.count=a.userData.near||0},a.onAfterShadow=()=>{a.count=a.userData.c},e.add(a),this.types[t]={T:n,m:a,cap:r,list:[],fixed:0}}}add(e,t,n,r,i=0,a=1,o=0xffffff){let s=this.types[e],c=new H(o),l={n:e,x:t,y:n,z:r,yaw:i,s:a,r:c.r,g:c.g,b:c.b,on:!0,hp:s.T.hp||0,T:s.T};if(s.list.push(l),s.T.hp){let e=this._k(t,r),n=this.cells.get(e);n||this.cells.set(e,n=[]),n.push(l)}return l}_k(e,t){return Math.floor((e+900)/16)<<8|Math.floor((t+900)/16)}reset(){for(let e of this.broken)e.on=!0,e.hp=e.T.hp;this.broken.length=0,this.flying.length=0,this.last.x=1e9}query(e,t,n,r,i){let a=Math.floor((e-r-2+900)/16),o=Math.floor((e+r+2+900)/16),s=Math.floor((n-r-2+900)/16),c=Math.floor((n+r+2+900)/16);for(let l=a;l<=o;l++)for(let a=s;a<=c;a++){let o=this.cells.get(l<<8|a);if(o)for(let a of o){if(!a.on||t>a.y+a.T.h*a.s+.3||t<a.y-4)continue;let o=Math.hypot(a.x-e,a.z-n);o<r+a.T.r*a.s&&i(a,o)}}}smash(e,t,n,r){if(!e.on)return;e.on=!1,this.broken.push(e),this.dirty=!0,this.flying.length>22&&this.flying.shift();let i=Math.random()*6.28;this.flying.push({o:e,x:e.x,y:e.y+.1,z:e.z,vx:t,vy:n,vz:r,q:new dn().setFromAxisAngle(Ty,e.yaw),ax:new z(r+Math.cos(i)*3,Math.sin(i)*3,-t).normalize(),w:Math.min(9,1.5+Math.hypot(t,n,r)*.22),t:0,half:e.T.h*.3})}update(e,t,n,r,i=0,a=0){for(let t of this.flying)t.t+=e,t.vy-=24*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,Ey.setFromAxisAngle(t.ax,t.w*e),t.q.premultiply(Ey),t.y<t.half*.5&&t.vy<0&&(t.y=t.half*.5,t.vy*=-.32,t.vx*=.6,t.vz*=.6,t.w*=.55,Math.abs(t.vy)<1.5&&(t.vy=0,t.w=0));let o=this.flying.length;o&&this.flying[0].t>7&&this.flying.shift(),((t-this.last.x)**2+(n-this.last.z)**2>196||i*this.ldx+a*this.ldz<.965||this.dirty)&&(this.last.set(t,0,n),this.ldx=i,this.ldz=a,this.dirty=!1,this.fill(t,n,i,a)),o?this._fly(!0):this.flew&&this._fly(!1),this.flew=o>0;let s=this.palette;s.glow(my.LAMP,.15+r*7);let c=performance.now()*.001%12;s.glow(my.GREEN,c<6?4:.1),s.glow(my.AMBER,c>=6&&c<7.4?4:.1),s.glow(my.RED,c>=7.4?4:1.2)}fill(e,t,n,r){let i=n||r?this.cone??.3:-2,a=(this.shadowR||100)**2;for(let o in this.types){let s=this.types[o],c=s.m.instanceMatrix.array,l=s.m.geometry.attributes.iTint.array,u=(s.T.dist*this.distK)**2,d=0;for(let o=0;o<2;o++){for(let f of s.list){if(!f.on||d>=s.cap)continue;let p=f.x-e,m=f.z-t,h=p*p+m*m;if(o===0?h>a:h<=a||h>u||p*n+m*r<i*Math.sqrt(h))continue;let g=Math.cos(f.yaw)*f.s,_=Math.sin(f.yaw)*f.s,v=d*16;c[v]=g,c[v+1]=0,c[v+2]=-_,c[v+3]=0,c[v+4]=0,c[v+5]=f.s,c[v+6]=0,c[v+7]=0,c[v+8]=_,c[v+9]=0,c[v+10]=g,c[v+11]=0,c[v+12]=f.x,c[v+13]=f.y,c[v+14]=f.z,c[v+15]=1,l[d*3]=f.r,l[d*3+1]=f.g,l[d*3+2]=f.b,d++}o===0&&(s.m.userData.near=d)}s.fixed=d,s.m.count=d,s.m.visible=d>0,s.m.instanceMatrix.needsUpdate=!0,s.m.geometry.attributes.iTint.needsUpdate=!0}}_fly(e){for(let e in this.types)this.types[e].m.count=this.types[e].fixed;if(e)for(let e of this.flying){let t=this.types[e.o.n];if(t.m.count>=t.cap+12)continue;let n=t.m.count++;e2.set(e.x,e.y,e.z),t2.setScalar(e.o.s*(e.t>6?Math.max(.01,7-e.t):1)),n2.compose(e2,e.q,t2),t.m.setMatrixAt(n,n2);let r=t.m.geometry.attributes.iTint;r.setXYZ(n,e.o.r*.5,e.o.g*.5,e.o.b*.5),t.m.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0,t.m.visible=!0}else for(let e in this.types)this.types[e].m.visible=this.types[e].fixed>0}},Ty=new z(0,1,0),Ey=new dn,e2=new z,t2=new z,n2=new V,r2=[`NOVA CITY`,`HELIOS ENERGY`,`VANTA MOTORS`,`ORBITAL CARGO`,`KILN STEEL`,`AERO NOODLE`,`OPEN 24H`,`QUARTZ BANK`,`DRIFT CLUB`,`PULSE RADIO`,`EAST HARBOR`,`LUMEN HOTEL`,`GRID TRANSIT`,`MERIDIAN`,`CORE SECTOR`,`SKYLINE 09`],i2=class{constructor(e,t,n=20261){this.scene=e,this.phys=t,this.r=d0(n),this.S=new Cy,this.fac=[],this.signs=[],this.map=[],this.poi={},this.props=new wy(e),this.kickers=[],t.clear(),this._ground(),this._highway(),this._tunnel(),this._canal();for(let e=0;e<12;e++)for(let t=0;t<12;t++)this._block(t,e);this._energy(),this._street(),this._edge(),this._skyline(),this._finish(),this._nav()}vol(e,t,n,r,i,a,o,s,{yaw:c=0,glow:l=0,hue:u=this.r(),solid:d=!0,tag:f=`building`,cap:p=!0}={}){if(this.fac.push({x:e,y:i,z:t,w:n,h:a,d:r,yaw:c,st:o,col:s,glow:l,hue:u,seed:this.r()}),d&&this.phys.add({x:e,z:t,hx:n/2,hz:r/2,yaw:c,y0:i-+(i<1),y1:i+a,tag:f}),p&&n>6)for(let o of[-1,1])this._trim(e,t,c,0,o*(r/2-.25+.12),n+.24,.5,i+a-.35,1.3,4869456),this._trim(e,t,c,o*(n/2-.25+.12),0,.5,r-.8,i+a-.35,1.3,4869456)}_trim(e,t,n,r,i,a,o,s,c,l){let u=Math.cos(n),d=Math.sin(n);this.fac.push({x:e+r*u+i*d,y:s,z:t-r*d+i*u,w:a,h:c,d:o,yaw:n,st:7,col:l,glow:0,hue:0,seed:.3})}solid(e,t,n,r){return this.S.box(e,t,n,!0),this.phys.add({...e,y0:Math.min(e.y0??0,e.y0b??1e9),tag:r})}prop(e,t,n,r=0,i=null,a=1,o){let s=_y[e];i===null&&(i=this.phys.ground(t,n,.5,.5));let c=this.props.add(e,t,i,n,r,a,o);return s.solid&&this.phys.add({x:t,z:n,hx:s.solid[0]*a,hz:s.solid[1]*a,yaw:r,y0:i-.5,y1:i+s.h*a,tag:e}),c}sign(e,t,n,r,i,a,o){this.signs.push({i:e,x:t,y:n,z:r,yaw:i,w:a,h:o,seed:this.r()})}roofStuff(e,t,n,r,i,a){let o=this.r,s=Math.min(4,Math.floor(n*r/260));for(let a=0;a<s;a++)this.props.add(`acunit`,e+o.range(-.36,.36)*n,i,t+o.range(-.36,.36)*r,o.pick([0,Math.PI/2]),o.range(.8,1.35));n>16&&r>16&&this.vol(e+o.range(-.15,.15)*n,t+o.range(-.15,.15)*r,n*.3,r*.28,i,o.range(3,5.5),7,5988454,{cap:!1}),a&&o.chance(.55)&&this.props.add(`mast`,e,i,t,o()*6,o.range(.9,1.7))}_ground(){let e=this.S,t=vy(10)-xy,n=vy(10)+xy;for(let[r,i]of[[-760,-375],[-375,0],[0,375],[375,t],[n,760]])for(let t=-760;t<760;t+=190)e.flat(r,t,i,Math.min(760,t+190),0,0,0);e.flat(t,-760,n,-363,0,0,0),e.flat(t,363,n,760,0,0,0);for(let[t,n,r,i]of[[-2600,-2600,2600,-760],[-2600,760,2600,2600],[-2600,-760,-760,760],[760,-760,2600,760]])e.flat(t,n,r,i,-.4,6,0)}_strip(e,t,n,r={}){let i=this.S,a=e.length,o=[],s=[],c=0;for(let t=0;t<a;t++){let n=e[Math.max(0,t-1)],r=e[Math.min(a-1,t+1)],i=r[0]-n[0],l=r[2]-n[2],u=Math.hypot(i,l);i/=u,l/=u,s.push([i,l]),t&&(c+=Math.hypot(e[t][0]-e[t-1][0],e[t][2]-e[t-1][2])),o.push(c)}let l=(t,n,r)=>[e[t][0]+s[t][1]*n,r,e[t][2]-s[t][0]*n];for(let c=0;c<a-1;c++){let a=e[c][1],u=e[c+1][1],d=n(c),f=n(c+1),p=o[c+1]-o[c]||1,m=(u-a)/p,h=1/Math.hypot(1,m),g=[-s[c][0]*m*h,h,-s[c][1]*m*h];i.quad([l(c,t,a),l(c,-t,a),l(c+1,-t,u),l(c+1,t,u)].reverse().map(e=>e),g,2,0,[[t,o[c+1]],[-t,o[c+1]],[-t,o[c]],[t,o[c]]]),i.quad([l(c,t,d),l(c+1,t,f),l(c+1,-t,f),l(c,-t,d)].reverse(),[0,-1,0],3,1);for(let e of[1,-1]){let n=t*e,p=[s[c][1]*e,0,-s[c][0]*e],m=(t,n)=>i.quad(e>0?t:t.slice().reverse(),n,3,0);m([l(c,n,d),l(c+1,n,f),l(c+1,n,u+1.1),l(c,n,a+1.1)],p);let h=n-e*.5;m([l(c,h,a+1.1),l(c+1,h,u+1.1),l(c+1,h,u),l(c,h,a)],[-p[0],0,-p[2]]),m([l(c,n,a+1.1),l(c+1,n,u+1.1),l(c+1,h,u+1.1),l(c,h,a+1.1)],[0,1,0]),i.quad([l(c,h-e*.02,a+.85),l(c+1,h-e*.02,u+.85),l(c+1,h-e*.02,u+.7),l(c,h-e*.02,a+.7)].slice()[e>0?`slice`:`reverse`](),[-p[0],0,-p[2]],4,r.hue||0,[[0,o[c]],[0,o[c+1]],[.4,o[c+1]],[.4,o[c]]])}let _=Math.atan2(e[c+1][0]-e[c][0],e[c+1][2]-e[c][2]),v=(e[c][0]+e[c+1][0])/2,y=(e[c][2]+e[c+1][2])/2,b=Math.min(d,f),x=r.over??.5;this.phys.add({x:v,z:y,hx:t,hz:p/2+x,yaw:_,y0:b,ya:a-m*x,yb:u+m*x,tag:`deck`});for(let e of[1,-1]){let n=e*(t-.25),r=Math.cos(_),i=Math.sin(_);this.phys.add({x:v+n*r,z:y-n*i,hx:.3,hz:p/2+x,yaw:_,y0:b,ya:a+1.1-m*x,yb:u+1.1+m*x,tag:`rail`})}}}_highway(){let e=[],t=(t,n,r)=>e.push([t,n,r]);t(-500,0,-262),t(-500,10.4,-352),t(-500,16,-400);for(let e=1;e<=7;e++){let n=e/8*Math.PI/2;t(-400-Math.cos(n)*100,16,-400-Math.sin(n)*100)}for(let e=-400;e<=400;e+=100)t(e,16,-500);for(let e=1;e<=7;e++){let n=e/8*Math.PI/2;t(400+Math.sin(n)*100,16,-400-Math.cos(n)*100)}t(500,16,-400),t(500,10.4,-352),t(500,0,-262);let n=e.findIndex(e=>e[0]===0&&e[2]===-500),r=e.slice(0,n),i=e.slice(n+1);r.push([-13,16,-500]),i.unshift([13,16,-500]);let a=e=>t=>e[t][1]<1?-1:e[t][1]<11?e[t][1]-1.4:14.5;this._strip(r,11,a(r)),this._strip(i,11,a(i)),this.S.box({x:0,z:-500,hx:13,hz:11,y0:14.5,y1:16},2,0,!0),this.phys.add({x:0,z:-500,hx:13.4,hz:11,y0:14.5,y1:16,tag:`deck`}),this.solid({x:0,z:-510.75,hx:13.2,hz:.25,y0:14.5,y1:17.1},3,0,`rail`),this._strip([[0,16,-489.2],[0,15.4,-482],[0,.6,-396],[0,0,-389]],7,e=>[14.5,13.9,-1,-1][e],{hue:1,over:.4});for(let e of[-1,1])this.solid({x:e*10.2,z:-489.25,hx:3,hz:.25,y0:14.5,y1:17.1},3,0,`rail`);for(let e=-360;e<=360;e+=40)Math.abs(e)<20||Math.abs((e+625)%125)<13||Math.abs((e+625)%125-125)<13||(this.solid({x:e,z:-500,hx:1.1,hz:2.6,y0:0,y1:14.6},3,0,`pillar`),this.S.box({x:e,z:-500,hx:1.4,hz:9.5,y0:13,y1:14.55},3,0,!0),this.S.box({x:e,z:-500,hx:1.25,hz:2.75,y0:0,y1:1.3},3,2));for(let e of[-1,1])for(let t of[.3,.7,1.15]){let n=e*(400+Math.sin(t)*100),r=-400-Math.cos(t)*100;this.solid({x:n,z:r,hx:1.6,hz:1.6,yaw:t,y0:0,y1:14.6},3,0,`pillar`)}this.poi.loop=[];for(let t of e)this.poi.loop.push([t[0],t[2]]);for(let e of[[500,-238],[478,-250],[250,-250],[0,-250],[-250,-250],[-478,-250],[-500,-238]])this.poi.loop.push(e);this.map.push({t:`deck`,pts:e.map(e=>[e[0],e[2]]),w:22},{t:`deck`,pts:[[0,-500],[0,-389]],w:14})}_tunnel(){let e={x:0,z:-625,hx:238.5,hz:13.6};this.S.box({...e,y0:6.3,y1:8.6},3,3,!0),this.phys.add({...e,y0:6.3,y1:8.6,tag:`tunnel`});for(let e of[-1,1])for(let t=4;t<8;t++)this.solid({x:vy(t),z:-625+e*12.6,hx:xy,hz:.7,y0:0,y1:6.3999999999999995},3,3,`tunnel`);for(let e of[-1,1])this.S.box({x:e*239.2,z:-625,hx:.7,hz:14,y0:6.1,y1:9.8},3,2,!0),this.sign(14,e*240.05,8.1,-625,e*Math.PI/2,9,2.1);for(let e=-220;e<230;e+=18)Math.abs((e+625)%125-62)<60&&this.prop(`hedge`,e,-625+this.r.range(-6,6),Math.PI/2,8.6);this.map.push({t:`tunnel`,x:0,z:-625,hx:238,hz:13})}_canal(){let e=vy(10),t=e-xy,n=e+xy;this.phys.water.push({x0:t,x1:n,z0:-363,z1:363}),this.canal={x0:t,x1:n};let r=new hu(xy*2,726,1,1).rotateX(-Math.PI/2);this.water=new vs(r,h0(new Tu({color:728098,roughness:.07,metalness:.25}),`city-water`,e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`{
      vec2 p = vWPos.xz; vec2 a = texture2D( uNoise, p * 0.021 + vec2( uTime * 0.012, uTime * 0.007 ) ).rg + texture2D( uNoise, p * 0.067 - vec2( uTime * 0.017, - uTime * 0.012 ) ).gr * 0.6 - 0.8;
      normal = normalize( normal + mat3( viewMatrix ) * vec3( a.x, 0.0, a.y ) * 0.42 ); }`)})),this.water.position.set(e,-2.3,0),this.water.receiveShadow=!0,this.scene.add(this.water);for(let[e,r]of[[t,1],[n,-1]])this.S.quad(r>0?[[e,-14,-363],[e,0,-363],[e,0,363],[e,-14,363]].reverse():[[e,-14,-363],[e,0,-363],[e,0,363],[e,-14,363]],[r,0,0],3,0);for(let e of[-1,1])this.S.quad(e<0?[[t,-14,-363],[n,-14,-363],[n,0,-363],[t,0,-363]]:[[t,0,363],[n,0,363],[n,-14,363],[t,-14,363]],[0,0,-e],3,0);for(let r of[-250,-125,125,250]){let i={x:e,z:r,hx:51,hz:12,y0:-1.6,y1:.02};this.S.box(i,3,1,!0),this.S.quad([[t,.03,r-12],[t,.03,r+12],[n,.03,r+12],[n,.03,r-12]],[0,1,0],2,0,[[-12,0],[12,0],[12,101],[-12,101]]),this.phys.add({...i,tag:`deck`});for(let t of[-1,1])if(this.solid({x:e,z:r+t*11.6,hx:xy,hz:.35,y0:-1,y1:1.2},3,0,`rail`),Math.abs(r)===125)for(let n of[-30,30]){this.solid({x:e+n,z:r+t*12.8,hx:.9,hz:.9,y0:-13,y1:19},3,1,`pillar`);for(let i of[-1,1])this.S.box({x:e+n+i*12,z:r+t*12.8,hx:13.5,hz:.12,y0:0,y1:.3,ya:i>0?19:1,yb:i>0?19:1},3,1)}this.map.push({t:`bridge`,x:e,z:r,hx:xy,hz:12})}for(let t of[-1,1]){this.solid({x:e-t*36,z:0,hx:12,hz:15,yaw:t*Math.PI/2,y0:-1.6,ya:.02,yb:5.4},2,0,`ramp`),this.S.box({x:e-t*21.2,z:0,hx:12,hz:.25,yaw:t*Math.PI/2,y0:4.2,y1:5.42},3,2,!0);for(let n of[-1,1])this.solid({x:e-t*36,z:n*11.6,hx:.35,hz:15,yaw:t*Math.PI/2,y0:-1,ya:1.2,yb:6.6},3,0,`rail`)}this.map.push({t:`bridge`,x:e-36,z:0,hx:15,hz:12},{t:`bridge`,x:e+36,z:0,hx:15,hz:12});for(let t of[-1,1])for(let n=-350;n<352;n+=12){let r=Math.round(n/125)*125;Math.abs(n-r)<17||this.S.box({x:e+t*50.1,z:n,hx:.3,hz:.5,y0:0,y1:.9},3,2)}}_slab(e,t,n){let r=vy(e),i=vy(t);this.S.box({x:r,z:i,hx:xy,hz:xy,y0:-.2,y1:.2},1,n),this.phys.add({x:r,z:i,hx:xy,hz:xy,y0:-1,y1:.2,floor:!0,tag:`lot`}),this.map.push({t:`lot`,x:r,z:i,hx:xy,hz:xy,st:n})}_block(e,t){let n=vy(e),r=vy(t),i=this.r;if(e===10&&t>=3&&t<=8||e>=4&&e<=7&&t>=9)return;let a=Sy(n,r);a===`downtown`?this._downtown(e,t,n,r,i):a===`industrial`?this._industrial(e,t,n,r,i):a===`harbor`?this._harbor(e,t,n,r,i):a===`highway`?this._suburb(e,t,n,r,i):this._energyLot(e,t,n,r,i)}tower(e,t,n,r,i,a,o,s={}){let c=this.r,l=s.glow??(c.chance(.45)?c.range(.6,1.2):0),u=c(),d=s.y0??.2;if(i>44){let s=i*c.range(.5,.7),f=c.range(.72,.86);this.vol(e,t,n,r,d,s,a,o,{glow:l*.7,hue:u});let p=i-s;if(i>90?(this.vol(e,t,n*f,r*f,d+s,p*.65,a,o,{hue:u}),this.vol(e,t,n*f*.72,r*f*.72,d+s+p*.65,p*.35,a,o,{glow:l,hue:u}),this.roofStuff(e,t,n*f*.72,r*f*.72,d+i,!0)):(this.vol(e,t,n*f,r*f,d+s,p,a,o,{glow:l,hue:u}),this.roofStuff(e,t,n*f,r*f,d+i,!0)),c.chance(.5))for(let i of[-1,1])for(let a of[-1,1])this._trim(e,t,0,i*(n/2+.1),a*(r/2+.1),1.3,1.3,d,s+1.5,5593438)}else this.vol(e,t,n,r,d,i,a,o,{glow:l,hue:u}),this.roofStuff(e,t,n,r,d+i,i>26);if(c.chance(s.sign??.6)&&i>12){let a=c.int(0,3),o=a*Math.PI/2,s=(a%2?n:r)/2+.35,l=Math.min(16,(a%2?r:n)*.62);this.sign(c.int(0,15),e+Math.sin(o)*s,d+Math.min(i-3,c.range(7,13)),t+Math.cos(o)*s,o,l,l/4)}}_downtown(e,t,n,r,i){let a=26+118*Math.exp(-((Math.hypot(n,r)/235)**2)),o=[9411235,0xb7aea0,7305344,0xa39488,8227476,0xc2bdb2,5858156];if(e===5&&t===5){this._slab(e,t,0),this.prop(`monument`,n,r,0,.2),this.poi.plaza=[n,r];for(let e=0;e<12;e++){let t=e/12*6.283+.13;this.prop(`tree`,n+Math.cos(t)*39,r+Math.sin(t)*39,i()*6,null,i.range(.9,1.2))}for(let e=0;e<8;e++){let t=e/8*6.283;this.prop(`bench`,n+Math.cos(t)*15,r+Math.sin(t)*15,-t+Math.PI/2)}for(let[e,t]of[[-42,0],[42,0]])this.prop(`kiosk`,n+e,r+t,e>0?-1.57:1.57,null,1,i.pick([0xc05a1e,2912134]));return}if(i.chance(.14)){this._slab(e,t,2);for(let e=0;e<20;e++){let e=i.range(-43,43),t=i.range(-43,43);Math.abs(e)>7&&Math.abs(t)>7&&this.prop(i.chance(.75)?`tree`:`pine`,n+e,r+t,i()*6,null,i.range(.85,1.4))}for(let e of[-1,1])this.prop(`bench`,n+e*8,r,e*1.57);this.solid({x:n,z:r,hx:8,hz:13,y0:0,ya:.2,yb:3.6,yaw:i.pick([0,1.571,3.142])},3,2,`ramp`);return}this._slab(e,t,+!i.chance(.7));let s=i(),c=()=>i.pick([0,0,1,2,4,5]);if(s<.36){let e=a*i.range(.85,1.35);this.vol(n,r,78,74,.2,9.5,1,i.pick(o)),this.sign(i.int(0,15),n,7.6,r+37.35,0,14,3.5),this.sign(i.int(0,15),n,7.6,r-37.35,Math.PI,14,3.5),this.tower(n,r,i.range(38,50),i.range(36,48),e,c(),i.pick(o),{y0:9.7});for(let e=0;e<6;e++)this.props.add(`hedge`,n+i.pick([-33,33]),9.7,r+i.range(-28,28),0)}else if(s<.72)for(let e of[-1,1])for(let t of[-1,1])this.tower(n+e*24.5,r+t*24.5,i.range(28,34),i.range(28,34),a*i.range(.35,1),c(),i.pick(o));else if(s<.88){this.tower(n-26,r,28,86,a*i.range(.4,.8),c(),i.pick(o)),this.tower(n+24,r-27,34,30,a*i.range(.6,1.2),c(),i.pick(o));for(let e=0;e<6;e++)this.prop(`tree`,n+10+e%3*14,r+12+Math.floor(e/3)*20,i()*6);this.prop(`kiosk`,n+30,r+22,0,null,1,2912134)}else{this.tower(n,r-29,84,26,a*i.range(.4,.75),c(),i.pick(o)),this.tower(n,r+29,84,26,a*i.range(.4,.75),c(),i.pick(o));for(let e=-2;e<=2;e++)this.prop(`tree`,n+e*15,r,i()*6)}}_industrial(e,t,n,r,i){this._slab(e,t,3);let a=[8153688,6976376,9077364,5858923,8015672],o=(e,t,o,s,c)=>{this.vol(n+e,r+t,o,s,.2,c,3,i.pick(a)),this.roofStuff(n+e,r+t,o,s,.2+c,!1)},s=[[1,4],[2,6],[0,6]].findIndex(n=>n[0]===e&&n[1]===t);if(s>=0){for(let e of[-1,1]){for(let t of[-1,1])this.solid({x:n+e*44,z:r+t*28,hx:.8,hz:17,y0:.2,y1:6.2},3,0,`wall`);this.solid({x:n,z:r+e*45,hx:44,hz:.8,y0:.2,y1:6.2},3,0,`wall`)}(this.poi.gens||(this.poi.gens=[]))[s]=[n,r];for(let[e,t]of[[-30,-34],[30,34]])this.prop(`tank`,n+e,r+t,0,null,.8,i.pick(a));for(let[e,t]of[[24,-26],[-24,26],[26,-22],[-26,22]])this.prop(`container`,n+e,r+t,i.pick([0,1.57]),null,1,i.pick([8010270,4085091,7039562]));for(let e=0;e<7;e++)this.prop(i.chance(.5)?`barrel`:`crate`,n+i.range(-38,38),r+i.pick([-1,1])*i.range(16,38),i()*6,null,1,8088136);this.map.push({t:`bld`,x:n,z:r,hx:5,hz:5,h:8});return}if(e===1&&t===5){o(0,-18,84,44,22),o(-26,27,30,26,14),this.prop(`chimney`,n+34,r+20,0),this.prop(`chimney`,n+24,r+33,0,null,.86),this.sign(4,n,17,r+4.4,0,22,5.5),this.poi.factory=[n,r];for(let e=0;e<4;e++)this.prop(`barrel`,n+2+e*1.4,r+14,0);return}let c=i();if(c<.34){o(-20,0,42,82,i.range(10,16)),this.prop(`piperack`,n+14,r-20,0,null,1,0xb05a22),this.prop(`piperack`,n+14,r+4,0,null,1,0xb05a22);for(let e=0;e<3;e++)this.prop(`tank`,n+34,r-32+e*15,i()*6,null,.62,i.pick(a))}else if(c<.6){o(0,-26,84,32,i.range(9,14)),o(-28,26,28,30,i.range(8,18)),this.prop(`chimney`,n+6,r+26,0,null,i.range(.7,1.05));for(let e of[22,36])this.prop(`container`,n+e,r+26,0,null,1,i.pick([8010270,4085091]))}else if(c<.82){for(let[e,t]of[[-28,-28],[0,-28],[28,-28],[-28,0],[0,0]])this.prop(`tank`,n+e,r+t,i()*6,null,1.15,i.pick([0xa8a59c,9146256,0xb08a5a]));o(24,26,34,26,8),this.prop(`piperack`,n-22,r+30,1.57,null,1,5078668)}else{o(-24,-24,34,34,12),o(24,24,34,34,15);for(let e=0;e<10;e++)this.prop(i.chance(.5)?`crate`:`barrel`,n+i.range(8,42),r-i.range(8,42),i()*6,null,1,8088136)}}_harbor(e,t,n,r,i){this._slab(e,t,3);let a=[0xa8432a,3104115,8028038,4156234,0xb77a2c,5982840,9187119];if(e===9||e===11){let t=e===9?1:-1,o=t>0?0:Math.PI,s=n+t*30;this.props.add(`crane`,s,.2,r,o,1,i.pick([0xb5521c,2910848,0xc09a2a]));for(let e of[-9,9])for(let t of[-9,9])this.phys.add({x:s+e,z:r+t,hx:1.8,hz:1.1,y0:0,y1:33,tag:`crane`});this._stacks(n-t*22,r,3,6,i,a)}else i.chance(.55)?this._stacks(n,r,6,6,i,a):(this.vol(n,r-22,82,38,.2,i.range(9,13),3,i.pick([5599356,8812906])),this.roofStuff(n,r-22,82,38,11,!1),this._stacks(n,r+26,5,2,i,a))}_stacks(e,t,n,r,i,a){for(let o=0;o<n;o++)for(let s=0;s<r/2;s++){let c=i.int(0,4),l=e+(o-(n-1)/2)*14+(o%2?-4.2:0),u=t+(s-(r/2-1)/2)*27;for(let e=0;e<c;e++){let t=i.pick(a);this.props.add(`container`,l,.2+e*2.68,u,i.chance(.5)?0:Math.PI,1,t)}c&&(this.phys.add({x:l,z:u,hx:1.25,hz:6.15,y0:0,y1:.2+c*2.68,tag:`container`}),this.map.push({t:`bld`,x:l,z:u,hx:1.6,hz:6,h:5}))}for(let n=0;n<3;n++)this.prop(`crate`,e+i.range(-18,18),t+13.5,i()*6,null,1,8088136)}_suburb(e,t,n,r,i){let a=[0xb7a58f,0x98a3a4,0xa88672,8688010,0xc3b9a4],o=(t===0||t===1)&&e>=4&&e<=7;if(o||i.chance(.2)){this._slab(e,t,2);for(let e=0;e<24;e++){let e=i.range(-44,44),t=i.range(-40,40);this.prop(i.chance(.5)?`pine`:`tree`,n+e,r+t,i()*6,null,i.range(.9,1.7))}o||this.solid({x:n,z:r,hx:7,hz:14,y0:0,ya:.2,yb:4.2,yaw:i.pick([0,1.571])},3,2,`ramp`);return}this._slab(e,t,i.chance(.5)?1:2);let s=i.int(2,4);for(let e=0;e<s;e++){let t=(e%2?1:-1)*25,o=(e>1?1:-1)*25;this.tower(n+t,r+o,i.range(20,34),i.range(18,32),i.range(8,24),i.pick([1,2,4,4]),i.pick(a),{sign:.8})}for(let e=0;e<5;e++)this.prop(i.chance(.7)?`sedan`:`van`,n+i.range(-7,7),r-38+e*16,i.pick([1.57,-1.57]),null,1,i.pick(a2));i.chance(.6)&&this.prop(`billboard`,n+i.pick([-1,1])*2,r+42,i.pick([0,Math.PI]))&&this._bill()}_bill(){let e=this.props.types.billboard.list.at(-1),t=Math.cos(e.yaw),n=Math.sin(e.yaw);this.sign(16+this.r.int(0,7),e.x+n*-.16,e.y+11.6,e.z+t*-.16,e.yaw,12.1,6.1),this.phys.add({x:e.x,z:e.z,hx:4.9,hz:.6,yaw:e.yaw,y0:0,y1:1,off:!0,tag:`sign`});for(let r of[-4.4,4.4])this.phys.add({x:e.x+r*t-.5*n,z:e.z-r*n-.5*t,hx:.4,hz:.4,yaw:e.yaw,y0:0,y1:9,tag:`sign`})}_energyLot(e,t,n,r,i){if(this._slab(e,t,4),e===2&&t===9){this.poi.station=[n,r],this.props.add(`reactor`,n,.2,r,0,1,0xc7ccd0),this.stationBox=this.phys.add({x:n,z:r,hx:6.6,hz:6.6,y0:0,y1:17,tag:`station`}),this.map.push({t:`bld`,x:n,z:r,hx:7,hz:7,h:16});for(let[e,t]of[[-36,-36],[36,-36],[-36,36],[36,36]])this.prop(`coil`,n+e,r+t,0,null,.85,0x9aa4ad);for(let[e,t,i]of[[-24,0,1.57],[24,0,1.57],[0,-24,0],[0,24,0]])for(let a of[-1,1])this.prop(`barrier`,n+e+(i?0:a*3.4),r+t+(i?a*3.4:0),i?0:1.57);return}let a=i();if(a<.45){this.tower(n,r,i.range(34,46),i.range(34,46),i.range(24,62),5,3949644,{glow:1.3});for(let[e,t]of[[-37,-37],[37,37],[-37,37],[37,-37]])this.prop(`coil`,n+e,r+t,0,null,.8,9147806)}else if(a<.8){for(let e of[-26,0,26])for(let t of[-26,26])this.prop(`coil`,n+e,r+t,0,null,1.1,i.pick([9147806,0xb0652c]));this.vol(n,r,70,14,.2,9,5,3949644,{glow:1.1,hue:.1})}else this.vol(n-20,r,40,76,.2,16,5,4673367,{glow:1,hue:.3}),this.prop(`tank`,n+26,r-22,0,null,1.2,0xb9bec2),this.prop(`tank`,n+26,r+22,0,null,1.2,0xb9bec2);for(let t of[-1,1])this.S.box({x:n+t*46.5,z:r,hx:.55,hz:44,y0:.2,y1:1.25},4,e%2),this.phys.add({x:n+t*46.5,z:r,hx:.55,hz:44,y0:0,y1:1.25,tag:`conduit`})}_energy(){let{x:e,z:t}=yy;this.poi.arena=[e,t],this.poi.pylons=[0,1,2,3].map(n=>{let r=Math.PI/4+n*Math.PI/2;return[e+Math.cos(r)*104,t+Math.sin(r)*104]});for(let n=0;n<16;n++){let r=(n+.5)/16*6.283,i=e+Math.cos(r)*158,a=t+Math.sin(r)*158;a>740||this.vol(i,a,9,5,0,13+n%3*5,5,3752266,{yaw:Math.PI/2-r,glow:1.6,hue:.3,cap:!1})}for(let n of[-1,1])for(let r of[-1,1]){let i=e+n*205,a=t+r*140;this.vol(i,a,40,44,0,46,5,3817801,{glow:1.8,hue:r>0?.3:.1}),this.props.add(`mast`,i,46,a,0,1.5),this.props.add(`pylon`,i-n*34,0,a,1.57,1.2)}for(let n of[-1,1])for(let r=0;r<3;r++)this.S.box({x:e+n*192,z:t-60+r*60,hx:.8,hz:26,y0:0,y1:1.4},4,1),this.phys.add({x:e+n*192,z:t-60+r*60,hx:.8,hz:26,y0:0,y1:1.4,tag:`conduit`})}_street(){let e=this.r,t=(e,t)=>!this.phys.isWater(e,t)&&!this.phys.blocked(e,t,1.2,.2,6,.3)&&!(Math.abs(e)<236&&t>388)&&this.phys.ceiling(e,t,1)>12;for(let n=-5;n<=5;n++)for(let r of[-1,1])for(let i=-23;i<=23;i++){let a=n*125+r*12.75,o=(i+.5)*31.25;if(Math.abs(o)>738)continue;if(t(a,o)&&this.prop(`lamp`,a,o,r>0?0:Math.PI),t(o,a)&&this.prop(`lamp`,o,a,r>0?-Math.PI/2:Math.PI/2),e.chance(.3)){let n=o+e.range(-7,7),i=a-r*2.6,s=Math.abs((n%125+125)%125);s>24&&s<101&&t(i,n)&&Math.abs(n)<700&&this.prop(e.chance(.72)?`sedan`:`van`,i,n,r>0?Math.PI:0,null,1,e.pick(a2))}if(e.chance(.26)){let n=o+e.range(-7,7),i=a-r*2.6,s=Math.abs((n%125+125)%125);s>24&&s<101&&t(n,i)&&Math.abs(n)<700&&this.prop(e.chance(.72)?`sedan`:`van`,n,i,r>0?Math.PI/2:-Math.PI/2,null,1,e.pick(a2))}let s=a+r*2.2,c=o+15.6;for(let[n,i]of[[s,c],[c,s]]){if(!t(n,i)||Math.abs(c-Math.round(c/125)*125)<17||Math.abs(c)>735)continue;let a=Sy(n,i),o=e();a===`downtown`||a===`highway`?o<.62?this.prop(`tree`,n,i,e()*6,null,e.range(.85,1.2)):o<.72?this.prop(`bench`,n,i,n===s?r>0?1.57:-1.57:0):o<.82?this.prop(`bin`,n,i):o<.9&&this.prop(`hydrant`,n,i):o<.2?this.prop(`barrel`,n,i):o<.36?this.prop(`crate`,n,i,e()*6,null,1,8088136):o<.44&&this.prop(`barrier`,n,i,n===s?0:1.57)}}for(let e=-4;e<=4;e++)for(let n=-4;n<=2;n++){let r=e*125,i=n*125;i<-376||(t(r+13,i+13)&&this.prop(`signal`,r+13,i+13,0),t(r-13,i-13)&&this.prop(`signal`,r-13,i-13,Math.PI))}for(let[e,t,n]of[[125,190,0],[-250,60,Math.PI],[-60,250,Math.PI/2],[-500,190,0],[380,-125,0],[250,-310,0]]){this.solid({x:e,z:t,hx:4.2,hz:9,yaw:n,y0:0,ya:.02,yb:3.1},3,2,`ramp`),this.kickers.push([e,t,n]);let r=Math.cos(n),i=Math.sin(n);for(let n of[-1,1])this.prop(`cone`,e+n*5.4*r-i*10,t-n*5.4*i-r*10)}}_edge(){for(let e of[-1,1]){this.solid({x:0,z:e*751.5,hx:753,hz:1.5,y0:-1,y1:9},3,0,`edge`),this.solid({x:e*751.5,z:0,hx:1.5,hz:750,y0:-1,y1:9},3,0,`edge`),this.S.box({x:0,z:e*750.02,hx:750,hz:.12,y0:.2,y1:1.6},3,2),this.S.box({x:e*750.02,z:0,hx:.12,hz:750,y0:.2,y1:1.6},3,2),this.S.box({x:0,z:e*749.8,hx:750,hz:.1,y0:7.2,y1:7.7},4,0),this.S.box({x:e*749.8,z:0,hx:.1,hz:750,y0:7.2,y1:7.7},4,0);for(let t of[-1,1])this.phys.add({x:t>0?0:e*755,z:t>0?e*755:0,hx:t>0?750:3,hz:t>0?3:750,y0:-1,y1:300,tag:`edge`})}}_skyline(){let e=this.r;for(let t=0;t<230;t++){let t=e()*6.283,n=e.range(880,1750),r=Math.cos(t)*n,i=Math.sin(t)*n;if(Math.max(Math.abs(r),Math.abs(i))<800)continue;let a=e.range(30,130)+(e.chance(.16)?e.range(80,190):0),o=e.range(26,62);this.vol(r,i,o,e.range(26,62),-.5,a,e.pick([0,1,2,5]),e.pick([8358548,0x9b948a,6713208]),{solid:!1,cap:!1,yaw:e()*3,glow:+!!e.chance(.3)}),e.chance(.4)&&this.vol(r,i,o*.6,o*.6,a-.5,a*.3,0,8358548,{solid:!1,cap:!1})}}_finish(){let e=this.S.build();this.ground=new vs(e,h0(new Tu({roughness:.9,metalness:0}),`city-ground`,e=>{Object.assign(e.uniforms,lv),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 aInfo; varying vec4 vInfo; varying vec3 vNW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vInfo = aInfo; vNW = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <lights_pars_begin>`,`#include <lights_pars_begin>
      varying vec4 vInfo; varying vec3 vNW; uniform vec4 uBlob[ 10 ]; uniform vec4 uArena; uniform vec4 uPulse; ${uv}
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
        gEmit += lineC * l * fl * 1.7; return c; }`).replace(`#include <color_fragment>`,`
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
        diffuseColor.rgb = col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp( gRough, 0.05, 1.0 );`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = gMetal;`).replace(`#include <normal_fragment_maps>`,`{ float fd = 1.0 - smoothstep( 25.0, 110.0, vViewPosition.z );
        if ( fd > 0.0 && vNW.y > 0.4 ) { vec2 g = texture2D( uNoise, vWPos.xz * 0.77 ).rg + texture2D( uNoise, vWPos.xz * 2.3 ).gr * 0.6 - 0.8; normal = normalize( normal + mat3( viewMatrix ) * vec3( g.x, 0.0, g.y ) * gBump * fd * smoothstep( 0.1, 0.5, gRough ) ); } }`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += gEmit;`)})),this.ground.receiveShadow=!0,this.ground.castShadow=!0,this.ground.frustumCulled=!1,this.ground.name=`ground`,this.scene.add(this.ground),this.S=null;let t=this.fac.length,n=new tl(1,1,1).translate(0,.5,0),r=new Float32Array(t*3),i=new Float32Array(t*4),a=new Float32Array(t*3),o=this.facades=new gc(n,h0(new Tu,`city-facade`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec3 iSize; attribute vec4 iFac; attribute vec3 iCol;
      varying vec3 vL, vNL, vVL, vCol; flat varying vec3 vSz; flat varying vec4 vFac;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vL = position * iSize; vNL = normal; vSz = iSize; vFac = iFac; vCol = iCol;
      { vec3 w = ( modelMatrix * instanceMatrix * vec4( position, 1.0 ) ).xyz - cameraPosition; vVL = vec3( dot( normalize( instanceMatrix[ 0 ].xyz ), w ), dot( normalize( instanceMatrix[ 1 ].xyz ), w ), dot( normalize( instanceMatrix[ 2 ].xyz ), w ) ); }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vL, vNL, vVL, vCol; flat varying vec3 vSz; flat varying vec4 vFac; ${uv}
      float gRough, gMetal; vec3 gEmit;
      vec3 hue( float h ){ return h < 0.2 ? vec3( 0.05, 0.75, 1.0 ) : h < 0.4 ? vec3( 1.0, 0.36, 0.05 ) : h < 0.6 ? vec3( 0.95, 0.12, 0.42 ) : h < 0.8 ? vec3( 0.25, 1.0, 0.62 ) : vec3( 0.62, 0.36, 1.0 ); }`).replace(`#include <color_fragment>`,`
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
        diffuseColor.rgb = col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp( gRough, 0.04, 1.0 );`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = gMetal;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += gEmit;`)}),t),s=new H;this.fac.forEach((e,t)=>{Ey.setFromAxisAngle(Ty,e.yaw),n2.compose(e2.set(e.x,e.y,e.z),Ey,t2.set(e.w,e.h,e.d)),o.setMatrixAt(t,n2),r.set([e.w,e.h,e.d],t*3),i.set([e.st,e.seed,e.hue,e.glow],t*4),s.set(e.col),a.set([s.r,s.g,s.b],t*3),e.st!==7&&Math.max(Math.abs(e.x),Math.abs(e.z))<750&&e.y<12&&this.map.push({t:`bld`,x:e.x,z:e.z,hx:e.w/2,hz:e.d/2,yaw:e.yaw,h:e.h})}),n.setAttribute(`iSize`,new cc(r,3)),n.setAttribute(`iFac`,new cc(i,4)),n.setAttribute(`iCol`,new cc(a,3)),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.name=`facades`,this.scene.add(o),this.fac=null;let c=this.signs.length,u=new tl(1,1,1),d=new Float32Array(c*4),f=new Float32Array(c),p=this.signMesh=new gc(u,function(e){return h0(new Tu({color:329223,roughness:.35,metalness:.2}),`city-sign`,t=>{t.uniforms.uAtlas={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 iUv; attribute float iSeed; varying vec2 vSu; varying float vSeed; varying float vFace;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vSu = iUv.xy + vec2( position.x + 0.5, position.y + 0.5 ) * iUv.zw; vSeed = iSeed; vFace = step( 0.5, normal.z );`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform sampler2D uAtlas; uniform float uNight; varying vec2 vSu; varying float vSeed; varying float vFace;`).replace(`#include <emissivemap_fragment>`,`{
        vec3 c = texture2D( uAtlas, vSu ).rgb; c = pow( c, vec3( 2.2 ) );
        float fl = vSeed > 0.86 ? step( 0.12, fract( sin( floor( uTime * 11.0 ) * 12.9 + vSeed * 99.0 ) * 43758.5 ) ) : 1.0;
        float scan = 0.88 + 0.12 * sin( vSu.y * 900.0 );
        totalEmissiveRadiance += c * vFace * fl * scan * ( 1.0 + 2.1 * uNight ); }`)})}(function(){let e=document.createElement(`canvas`);e.width=2048,e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,2048,1024);let n=[`#22cfff`,`#ff7a1c`,`#ff3d86`,`#5dffb0`,`#a37bff`,`#ffd34d`],r=d0(77);for(let e=0;e<16;e++){let r=e%4*512,i=Math.floor(e/4)*128,a=n[e%6];t.save(),t.beginPath(),t.rect(r,i,512,128),t.clip(),t.fillStyle=e%3==1?a:`#07090c`,t.fillRect(r+4,i+4,504,120),t.strokeStyle=a,t.lineWidth=5,t.strokeRect(r+12,i+12,488,104),t.fillStyle=e%3==1?`#040506`:a,t.textAlign=`center`,t.textBaseline=`middle`;let o=74;for(t.font=`700 ${o}px Bahnschrift, "Segoe UI", sans-serif`;t.measureText(r2[e]).width>440;)o-=4,t.font=`700 ${o}px Bahnschrift, "Segoe UI", sans-serif`;t.fillText(r2[e],r+256,i+68),t.restore()}for(let e=0;e<8;e++){let i=e%4*512,a=512+Math.floor(e/4)*256,o=n[e%6],s=n[(e+2)%6];t.save(),t.beginPath(),t.rect(i,a,512,256),t.clip();let c=t.createLinearGradient(i,a,i+512,a+256);c.addColorStop(0,`#06090f`),c.addColorStop(1,e%2?`#1c0f08`:`#08131c`),t.fillStyle=c,t.fillRect(i,a,512,256),t.globalAlpha=.85;for(let e=0;e<9;e++){t.strokeStyle=e%3?o:s,t.lineWidth=2+r()*7,t.beginPath();let n=r()*512;t.moveTo(i+n,a+256),t.lineTo(i+n+130,a+90+r()*60),t.lineTo(i+n+420,a-10),t.stroke()}t.globalAlpha=1,t.fillStyle=`rgba(4,6,9,.72)`,t.fillRect(i,a+140,512,92),t.fillStyle=`#eef6ff`,t.font=`700 54px Bahnschrift, "Segoe UI", sans-serif`,t.textAlign=`left`,t.textBaseline=`middle`,t.fillText([`BUILT TO MOVE`,`POWER FOR ALL`,`DRIVE HEAVIER`,`SHIP BEYOND`,`FORGED HERE`,`STAY CHARGED`,`ABOVE THE GRID`,`HOLD THE LINE`][e],i+24,a+176,460),t.fillStyle=o,t.font=`600 24px Bahnschrift, "Segoe UI", sans-serif`,t.fillText(r2[(e*5+1)%16],i+26,a+214),t.fillRect(i+26,a+26,90,10),t.restore()}let i=new wc(e);return i.anisotropy=8,i.generateMipmaps=!0,i.minFilter=l,i.colorSpace=``,i}()),c);this.signs.forEach((e,t)=>{Ey.setFromAxisAngle(Ty,e.yaw),n2.compose(e2.set(e.x,e.y,e.z),Ey,t2.set(e.w,e.h,.45)),p.setMatrixAt(t,n2),d.set((e=>e<16?[e%4/4,1-(Math.floor(e/4)+1)/8,.25,1/8]:[(e-16)%4/4,.5-(Math.floor((e-16)/4)+1)/4,.25,.25])(e.i),t*4),f[t]=e.seed}),u.setAttribute(`iUv`,new cc(d,4)),u.setAttribute(`iSeed`,new cc(f,1)),p.frustumCulled=!1,p.name=`signs`,this.scene.add(p),this.signs=null}_nav(){let e=this.navCell=6.25,t=this.navN=240,n=this.nav=new Uint8Array(t*t);for(let r=0;r<t;r++)for(let i=0;i<t;i++){let a=-750+(i+.5)*e,o=-750+(r+.5)*e,s=this.phys.isWater(a,o)&&this.phys.ground(a,o,1,1)<-1;n[r*t+i]=s||this.phys.blocked(a,o,2.5,.2,6,1.3)?1:0}}navBlocked(e,t){let n=Math.floor((e+750)/this.navCell),r=Math.floor((t+750)/this.navCell);return n<0||r<0||n>=this.navN||r>=this.navN||this.nav[r*this.navN+n]===1}free(e,t,n=0,r=40,i=Math.random){for(let a=0;a<60;a++){let o=i()*6.283,s=n+(r-n)*Math.min(1,(a+6)/40)*i(),c=W(e+Math.cos(o)*s,-738,738),l=W(t+Math.sin(o)*s,-738,738);if(!this.navBlocked(c,l))return[c,l]}return[e,t]}},a2=[0xd8d8d4,2764081,9212568,9051930,2047846,0xc07a20,3955272,0xe6e2d6,5331040],o2={PEARL:0,ORANGE:1,GRAPHITE:2,ALU:3,DARK:4,RUBBER:5,CARBON:6,GLASS:7,CYAN:8,VISOR:9,REACTOR:10,HEAD:11,BRAKE:12,THRUST:13,PLASMA:14,AMBER:15,STEEL:16},{PEARL:J,ORANGE:Y,GRAPHITE:X,ALU:Z,DARK:s2,RUBBER:c2,CARBON:l2,GLASS:u2,CYAN:d2,VISOR:f2,REACTOR:p2,HEAD:m2,BRAKE:h2,THRUST:g2,PLASMA:_2,AMBER:v2,STEEL:y2}=o2,b2=Math.PI,x2={wheelR:.62,wheelW:.46,thigh:1.75,shin:1.85,foot:.5,upper:1.3,fore:1.5};function S2(e,t,n,r={}){e.cyl(t,t,n,18,{axis:`x`,m:X,b:.02,...r});let i=r.p||[0,0,0];for(let r of[-1,1])e.cyl(t*.78,t*.7,.05,18,{axis:`x`,p:[i[0]+r*(n/2+.02),i[1],i[2]],m:Z,b:.012}),e.cyl(t*.36,t*.3,.08,8,{axis:`x`,p:[i[0]+r*(n/2+.05),i[1],i[2]],m:Y,b:.012})}function C2(e,t,n,r,i,a=.05){let o=Math.abs(r-n),s=(n+r)/2,c=Math.max(n,r);e.cyl(a,a,o*.56,10,{p:[t,c-o*.28,i],m:X,b:.01}),e.cyl(a*1.25,a*1.25,.05,10,{p:[t,c-o*.56,i],m:Z,b:.008}),e.cyl(a*.55,a*.55,o*.5,8,{p:[t,s-o*.25,i],m:y2,b:.005})}function w2(e,t,n,r,i,a,o){for(let s=0;s<t;s++){let c=o.p||[0,0,0];e.box(n,r,i,{...o,p:[c[0],c[1]+(s-(t-1)/2)*a,c[2]],b:.008})}}function T2(e,t,n,r,i,a,o){let s=o.p;for(let c=0;c<t;c++)e.box(n,.02,r,{p:[s[0],s[1],s[2]+(c-(t-1)/2)*i],r:[a,0,0],m:o.m,b:.006})}function E2(e){let t=x2.wheelR,n=x2.wheelW/2;e.lathe([[.36,-n*.86],[.46,-n],[t-.09,-n],[t-.03,-n*.82],[t-.03,n*.82],[t-.09,n],[.46,n],[.36,n*.86]],28,{m:c2,r:[0,0,-b2/2],b:.02});for(let r=0;r<20;r++){let i=r/20*b2*2,a=i+b2/20;for(let r of[-1,1]){let o=r>0?i:a;e.hexa(e4(o,r,t,n),{m:c2,b:.008})}}e.lathe([[.3,-n*.5],[.4,-n*.9],[.4,n*.9],[.345,n*.92],[.33,n*.2],[.12,n*.1]],24,{m:s2,r:[0,0,-b2/2]}),e.ring(.405,.35,.05,28,{axis:`x`,p:[n*.93,0,0],m:Z,b:.01}),e.ring(.345,.325,.03,28,{axis:`x`,p:[n*.72,0,0],m:d2,b:.004});for(let t=0;t<6;t++){let r=t/6*b2*2,i=Math.cos(r),a=Math.sin(r);e.box(.07,.27,.1,{t:[.8,1.35],p:[n*.55,i*.21,a*.21],r:[r,0,0],m:Z,b:.014});let o=r+b2/6;e.bolt(.02,{p:[n*.98,Math.cos(o)*.378,Math.sin(o)*.378],r:[0,b2/2,0],m:y2})}e.cyl(.13,.1,.14,12,{axis:`x`,p:[n*.66,0,0],m:X,b:.015}),e.cyl(.07,.055,.08,6,{axis:`x`,p:[n*.9,0,0],m:Y,b:.01}),e.cyl(.27,.24,.18,16,{axis:`x`,p:[-n*.75,0,0],m:y2,b:.02})}function e4(e,t,n,r){let i=[];for(let a=0;a<8;a++){let o=a&1?1:0,s=a&2?1:0,c=a&4?1:0,l=t>0?o?+r:.015:o?-.015:+-r,u=e+Math.abs(l)/r*.1+(c?.115:-.115)*(1-s*.12),d=s?n:n-.07,f=Math.abs(l)>r*.9&&s?d-.028:d;i.push([l,Math.sin(u)*f*-1,Math.cos(u)*f])}return[i[0],i[1],i[2],i[3],i[4],i[5],i[6],i[7]].map((e,t)=>i[t^4])}var t4={};t4.pelvis=e=>{e.box(.92,.5,.62,{m:X,b:.05,t:[.86,.9]}),e.cyl(.36,.36,.2,22,{p:[0,.3,0],m:s2,b:.02}),e.ring(.41,.33,.07,26,{p:[0,.34,0],m:Z,b:.012}),e.cyl(.24,.24,1.36,16,{axis:`x`,p:[0,-.08,0],m:s2,b:.02}),e.plate([[-.34,.2],[.34,.2],[.3,-.12],[.12,-.52],[-.12,-.52],[-.3,-.12]],.14,{p:[0,.02,.38],r:[.12,0,0],ch:[.05,.05],m:J}),e.plate([[-.17,.12],[.17,.12],[.09,-.34],[-.09,-.34]],.1,{p:[0,.02,.475],r:[.12,0,0],ch:[.03,.03],m:Y}),e.box(.13,.03,.04,{p:[0,.03,.535],m:d2,b:.006});for(let t of[-1,1])e.plate([[0,.16],[.3,.13],[.34,-.1],[.12,-.22],[0,-.12]].map(e=>[e[0]*t,e[1]]),.12,{p:[t*.36,.06,.33],r:[.05,t*.45,0],ch:[.035,.035],m:X}),e.bolt(.03,{p:[t*.26,.15,.45],m:y2}),C2(e,t*.2,-.1,-.44,.24,.045);e.box(.7,.42,.22,{p:[0,.02,-.38],m:X,b:.035,f:[1,1]}),w2(e,5,.52,.025,.14,.065,{p:[0,.02,-.5],m:Z})},t4.deck=e=>{e.deck([[-.5,.02],[.5,.02],[.66,-.3],[.62,-.95],[.34,-1.26],[-.34,-1.26],[-.62,-.95],[-.66,-.3]],.13,{ch:[.055,.05],m:J}),e.deck([[-.3,-.12],[.3,-.12],[.26,-1],[-.26,-1]],.07,{p:[0,.09,0],ch:[.03,.025],m:X}),T2(e,8,.42,.075,.098,.5,{p:[0,.14,-.56],m:Z});for(let t of[-1,1])e.deck([[.36,-.14],[.56,-.3],[.52,-.9],[.34,-1.02]].map(e=>[e[0]*t,e[1]]),.06,{p:[0,.085,0],ch:[.02,.02],m:Y}),e.box(.05,.03,.34,{p:[t*.45,.125,-.6],m:d2,b:.006}),e.box(.08,.14,.9,{p:[t*.56,-.08,-.6],m:X,b:.02});e.cyl(.07,.07,.96,10,{axis:`x`,p:[0,-.02,0],m:y2})},t4.spine=e=>{e.cyl(.17,.17,1.3,14,{p:[0,.65,0],m:s2,b:.02});for(let t=0;t<6;t++){let n=.14+t*.2;e.cyl(.27,.23,.1,16,{p:[0,n,0],m:t%2?X:Z,b:.018}),e.box(.14,.11,.24,{p:[0,n,-.28],sh:[0,-.03],m:X,b:.02});for(let t of[-1,1])e.box(.13,.05,.12,{p:[t*.27,n,.04],m:s2,b:.012})}e.ring(.29,.255,.03,22,{p:[0,.64,0],m:d2,b:.005});for(let t of[-1,1])e.tube([[t*.14,.02,.2],[t*.3,.35,.24],[t*.26,.8,.26],[t*.12,1.2,.22]],.038,{m:c2}),e.tube([[t*.2,.05,-.12],[t*.36,.5,-.16],[t*.22,1.15,-.14]],.03,{m:Y});for(let t of[-1,1])C2(e,t*.36,1.1,.1,.12,.06),e.gear(.13,.06,10,{p:[t*.36,.1,.12],m:y2});for(let t=0;t<3;t++){let n=.3+t*.05;e.plate([[-n,.09],[n,.09],[n*.82,-.09],[-n*.82,-.09]],.09,{p:[0,.2+t*.24,.31+t*.03],ch:[.025,.03],m:t===1?X:J})}},t4.torso=e=>{e.hexa([[-.62,.12,-.5],[.62,.12,-.5],[-.72,.86,-.46],[.72,.86,-.46],[-.56,.12,.52],[.56,.12,.52],[-.58,.86,.3],[.58,.86,.3]],{m:X,b:.05}),e.box(.62,.66,.72,{p:[0,-.18,-.02],m:s2,b:.05,t:[1.15,1]}),e.cyl(.33,.36,.14,20,{p:[0,-.5,0],m:Z,b:.02}),e.ring(.36,.24,.16,22,{p:[0,.94,.02],m:X,b:.025}),e.ring(.39,.34,.05,22,{p:[0,1,.02],m:Z,b:.01});for(let t of[-1,1])e.hexa([[.3,.84,-.42],[.8,.8,-.42],[.3,1.1,-.36],[.66,.92,-.38],[.3,.84,.26],[.8,.8,.26],[.3,1,.18],[.66,.9,.2]].map(e=>[e[0],e[1],e[2]]),{m:J,b:.03,s:[t,1,1]}),e.box(.16,.05,.3,{p:[t*.44,1.05,-.06],r:[.05,0,t*-.38],m:Y,b:.012}),C2(e,t*.42,.14,-.5,.28,.05),C2(e,t*.42,.14,-.5,-.24,.05),e.tube([[t*.5,.2,.44],[t*.42,-.06,.46],[t*.26,-.3,.4],[t*.2,-.52,.28]],.035,{m:c2}),e.cyl(.1,.1,.4,12,{axis:`x`,p:[t*.52,.72,.42],m:Z,b:.015}),w2(e,6,.1,.028,.56,.075,{p:[t*.7,.46,-.06],m:Z}),e.ring(.3,.2,.16,20,{axis:`x`,p:[t*.74,.72,-.04],m:s2,b:.02});for(let t=0;t<4;t++)e.plate([[-.2+t*.02,.11],[.2-t*.02,.11],[.13,-.11],[-.13,-.11]],.12,{p:[0,.74-t*.24,-.54+t*.03],r:[.12,b2,0],ch:[.03,.04],m:t%2?X:Y});for(let t of[-1,1])e.box(.34,.62,.12,{p:[t*.42,.42,-.53],m:s2,b:.025}),w2(e,7,.28,.022,.08,.075,{p:[t*.42,.42,-.62],m:Z})},t4.reactor=e=>{let t=(e,t)=>[[-e,t*.45],[-e*.45,t],[e*.45,t],[e,t*.45],[e*.7,-t*.7],[0,-t],[-e*.7,-t*.7]];e.plate(t(.36,.44),.18,{p:[0,0,-.08],ch:[.05,.05],m:X}),e.plate(t(.29,.37),.1,{p:[0,0,.02],ch:[.03,.03],m:Z}),e.plate(t(.24,.32),.06,{p:[0,0,.055],ch:[.02,.02],m:s2}),e.plate(t(.2,.275),.08,{p:[0,0,.07],ch:[.07,.05],m:p2});for(let t=0;t<3;t++)for(let n of[-1,1]){let r=.24-t*.035;e.box(r,.045,.05,{p:[n*r*.46,.13-t*.135,.125],r:[0,0,n*.42],m:t===1?Y:J,b:.01})}e.plate([[-.2,.08],[.2,.08],[.12,-.42],[0,-.52],[-.12,-.42]],.16,{p:[0,-.38,-.02],r:[.14,0,0],ch:[.05,.05],m:J}),e.plate([[-.07,.02],[.07,.02],[.03,-.3],[-.03,-.3]],.06,{p:[0,-.42,.06],r:[.14,0,0],ch:[.015,.02],m:Y}),e.plate([[-.24,.12],[.24,.12],[.18,-.08],[-.18,-.08]],.14,{p:[0,.44,-.04],r:[-.3,0,0],ch:[.04,.04],m:J})},t4.hood=e=>{e.deck([[.03,0],[.7,0],[.94,.2],[.98,.62],[.86,1.45],[.03,1.45]],.13,{ch:[.05,.05],m:J}),e.deck([[.3,-.06],[.98,-.02],[1.06,.16],[.92,.26],[.34,.14]],.16,{p:[0,.08,0],ch:[.05,.05],m:J}),e.deck([[.62,0],[.92,.02],[.96,.12],[.64,.1]],.04,{p:[0,.175,0],ch:[.012,.012],m:Y}),e.deck([[.4,.16],[.74,.16],[.86,.34],[.86,.66],[.74,.84],[.42,.84]],.14,{p:[0,.09,0],ch:[.07,.07],m:J}),e.deck([[.5,.3],[.7,.3],[.77,.4],[.77,.6],[.7,.7],[.5,.7]],.06,{p:[0,.165,0],ch:[.02,.02],m:X}),T2(e,5,.19,.055,.07,.6,{p:[.62,.2,.5],m:Z}),e.deck([[.06,.1],[.26,.06],[.33,.24],[.27,1.05],[.17,1.38],[.06,1.38]],.09,{p:[0,.075,0],ch:[.035,.03],m:Y}),e.deck([[.1,1],[.21,1],[.16,1.28],[.1,1.28]],.03,{p:[0,.13,0],m:s2}),e.deck([[.36,.96],[.86,.92],[.78,1.36],[.32,1.36]],.07,{p:[0,.075,0],ch:[.03,.03],m:X}),e.box(.3,.02,.028,{p:[.58,.118,1.13],r:[0,.05,0],m:d2,b:.005});for(let[t,n]of[[.44,1.02],[.76,.99],[.42,1.3],[.72,1.3]])e.bolt(.022,{p:[t,.118,n],r:[-b2/2,0,0],m:y2});e.side([[.02,-.02],[.62,-.02],[1.44,-.04],[1.42,-.4],[.95,-.46],[.55,-.42],[.05,-.42]],.1,{p:[.92,0,0],r:[0,.075,0],ch:[.03,.03],m:J}),e.side([[.98,-.12],[1.34,-.13],[1.31,-.27],[1,-.3]],.05,{p:[.955,0,0],r:[0,.075,0],ch:[.02,.02],m:Y}),e.box(.08,.1,1.3,{p:[.16,-.1,.72],m:X,b:.015}),e.box(.08,.1,1.2,{p:[.72,-.1,.74],m:X,b:.015});for(let t=0;t<4;t++)e.box(.56,.06,.06,{p:[.44,-.1,.25+t*.33],r:[0,t%2?.35:-.35,0],m:s2,b:.012});e.cyl(.055,.055,1,10,{axis:`z`,p:[.44,-.17,.74],m:y2}),e.cyl(.075,.075,.62,12,{axis:`x`,p:[.38,-.02,0],m:Z,b:.012})},t4.nose=e=>{e.hexa([[.02,-.62,0],[.86,-.56,0],[.02,.05,0],[.88,.02,0],[.02,-.66,.58],[.68,-.6,.44],[.02,-.1,.56],[.7,-.12,.42]],{m:s2,b:.035}),e.hexa([[.02,-.06,0],[.9,-.08,0],[.02,.07,0],[.88,.05,0],[.02,-.2,.92],[.76,-.22,.66],[.02,-.09,.88],[.74,-.11,.62]],{m:J,b:.028}),e.hexa([[.05,.06,.03],[.24,.06,.03],[.05,.1,.03],[.21,.1,.03],[.05,-.1,.86],[.15,-.1,.83],[.05,-.055,.86],[.14,-.055,.83]],{m:Y,b:.012}),e.hexa([[.03,-.27,.5],[.72,-.27,.36],[.03,-.17,.5],[.72,-.18,.36],[.03,-.29,.83],[.73,-.29,.6],[.03,-.205,.86],[.73,-.215,.62]],{m:m2,b:.01});for(let t=0;t<3;t++){let n=-.4-t*.125,r=.8-t*.015;e.hexa([[.03,n-.03,.4],[.7-t*.03,n-.03,.3],[.03,n+.02,.4],[.7-t*.03,n+.02,.3],[.03,n-.05,r+.08],[.68-t*.03,n-.05,r-.09],[.03,n-.015,r+.06],[.68-t*.03,n-.015,r-.11]],{m:t===1?Y:X,b:.012})}e.hexa([[.02,-1.38,.1],[.62,-1.3,.1],[.02,-.72,.1],[.8,-.7,.1],[.02,-1.3,.82],[.56,-1.24,.66],[.02,-.74,1.06],[.76,-.72,.8]],{m:J,b:.04}),e.hexa([[.1,-1.2,.8],[.44,-1.16,.7],[.1,-.86,.94],[.54,-.84,.82],[.1,-1.21,.9],[.44,-1.17,.8],[.1,-.87,1.05],[.54,-.85,.92]],{m:X,b:.018});for(let t=0;t<3;t++)e.box(.3-t*.03,.03,.05,{p:[.3-t*.01,-.93-t*.09,.975-t*.045],r:[.2,.24,0],m:Z,b:.008});e.box(.1,.2,.16,{p:[.52,-1.1,.8],r:[.3,.28,0],m:Y,b:.02}),e.ring(.06,.032,.035,12,{axis:`x`,p:[.52,-1.24,.82],m:y2})},t4.roof=e=>{e.deck([[-.72,.68],[-.84,.4],[-.86,-.5],[-.7,-.68],[.7,-.68],[.86,-.5],[.84,.4],[.72,.68]],.15,{ch:[.08,.06],m:J}),e.deck([[-.32,.5],[.32,.5],[.42,.1],[.36,-.52],[-.36,-.52],[-.42,.1]],.09,{p:[0,.09,0],ch:[.05,.04],m:X}),T2(e,6,.5,.075,.095,.5,{p:[0,.145,-.2],m:Z}),e.deck([[-.09,.62],[.09,.62],[.07,.2],[-.07,.2]],.08,{p:[0,.12,0],ch:[.02,.03],m:Y});for(let t of[-1,1])e.deck([[.5,.48],[.68,.42],[.72,-.4],[.56,-.5]].map(e=>[e[0]*t,e[1]]),.06,{p:[0,.09,0],ch:[.02,.02],m:Y}),e.box(.24,.09,.16,{p:[t*.5,.11,.56],m:s2,b:.02}),e.box(.2,.05,.03,{p:[t*.5,.11,.645],m:m2,b:.006}),e.box(.05,.16,.5,{p:[t*.8,.1,-.3],sh:[t*.03,-.12],t:[1,.6],m:J,b:.015});e.box(1.3,.1,1.1,{p:[0,-.1,0],m:X,b:.03})},t4.windshield=e=>{e.deck([[-.74,0],[.74,0],[.88,1.42],[-.88,1.42]],.05,{p:[0,-.02,0],m:s2,b:.01});for(let t of[-1,1]){let n={s:[t,1,1]};e.deck([[.05,.2],[.6,.27],[.7,.6],[.74,1.12],[.05,1.24]],.05,{p:[0,.015,0],ch:[.02,.02],m:u2,...n}),e.deck([[0,0],[.74,0],[.77,.2],[.6,.27],[0,.17]],.1,{p:[0,.03,0],ch:[.035,.035],m:J,...n}),e.deck([[.66,.2],[.78,.16],[.9,1.42],[.76,1.42],[.75,.62]],.11,{p:[0,.025,0],ch:[.03,.035],m:J,...n}),e.deck([[0,1.28],[.76,1.15],[.8,1.42],[0,1.42]],.09,{p:[0,.025,0],ch:[.03,.03],m:X,...n}),e.box(.2,.02,.03,{p:[.4,.085,.115],r:[0,-.1,0],m:v2,b:.004,...n})}e.box(.1,.1,1.42,{p:[0,.03,.71],m:J,b:.02}),e.box(.04,.03,.8,{p:[0,.09,.62],m:Y,b:.008})},t4.sideWin=e=>{e.side([[.56,0],[-.62,0],[-.72,-1.02],[1.36,-1.02]],.09,{ch:[.03,.03],m:J}),e.side([[.44,-.18],[-.12,-.18],[-.2,-.62],[.86,-.62]],.05,{p:[.04,0,0],ch:[.015,.02],m:u2}),e.side([[-.28,-.14],[-.56,-.14],[-.62,-.86],[-.36,-.86]],.05,{p:[.05,0,0],ch:[.02,.02],m:s2});for(let t=0;t<6;t++)e.box(.05,.03,.2,{p:[.085,-.24-t*.1,-.44-t*.012],r:[0,0,.5],m:Z,b:.006});e.side([[-.2,-.74],[1,-.74],[1.12,-.86],[-.22,-.86]],.05,{p:[.05,0,0],ch:[.015,.02],m:Y})},t4.door=e=>{e.side([[-.78,.5],[.74,.5],[.84,.3],[.78,-.36],[.6,-.56],[-.66,-.56],[-.8,-.4]],.13,{ch:[.05,.05],m:J}),e.side([[-.62,.02],[.56,.02],[.64,-.12],[.56,-.4],[-.52,-.4],[-.64,-.26]],.08,{p:[.07,0,0],ch:[.035,.035],m:Y}),e.side([[-.4,-.1],[.28,-.1],[.22,-.28],[-.4,-.28]],.05,{p:[.115,0,0],ch:[.015,.02],m:s2});for(let t=0;t<5;t++)e.box(.05,.13,.03,{p:[.145,-.19,-.3+t*.11],r:[.4,0,0],m:Z,b:.006});e.box(.05,.03,.9,{p:[.075,.15,0],m:d2,b:.006}),e.box(.05,.05,.22,{p:[.09,.3,-.42],m:s2,b:.012}),e.box(.08,.4,1.3,{p:[-.1,-.05,0],m:X,b:.02});for(let[t,n]of[[-.68,.4],[.68,.4],[-.66,-.4],[.62,-.42]])e.bolt(.025,{p:[.07,n,t],r:[0,b2/2,0],m:y2})},t4.fender=e=>{e.arch(.88,.76,.6,-.12,b2+.1,11,{p:[.03,0,0],ch:[.03,.04],m:J}),e.arch(.93,.8,.1,.02,b2-.05,11,{p:[.33,0,0],ch:[.025,.03],m:Y}),e.arch(.8,.72,.5,-.05,b2+.05,9,{p:[0,0,0],m:s2}),e.box(.5,.12,.74,{p:[.04,.9,-.02],t:[.74,.7],m:J,b:.03}),e.box(.3,.07,.46,{p:[.04,.975,-.02],t:[.8,.8],m:X,b:.02}),e.box(.05,.03,.4,{p:[.04,1.01,-.02],m:d2,b:.006}),e.side([[-.6,.42],[-.34,.78],[.34,.78],[.6,.42],[.44,.3],[.22,.52],[-.22,.52],[-.44,.3]],.08,{p:[.36,.02,0],ch:[.03,.03],m:J});for(let t of[-.42,0,.42])e.bolt(.03,{p:[.41,t===0?.67:.45,t],r:[0,b2/2,0],m:y2});e.side([[-.7,.34],[-.86,.6],[-1.62,.78],[-1.5,.52],[-.94,.24]],.1,{p:[.2,0,0],ch:[.03,.035],m:Y}),e.side([[-.92,.42],[-.98,.52],[-1.42,.63],[-1.36,.53]],.05,{p:[.25,0,0],ch:[.01,.02],m:s2}),e.deck([[-.62,-.72],[-.2,-.78],[-.2,.86],[-.62,.98]],.16,{p:[0,.7,0],ch:[.04,.04],m:J}),e.deck([[-.54,-.5],[-.3,-.5],[-.3,.5],[-.54,.6]],.06,{p:[0,.79,0],ch:[.02,.02],m:s2}),T2(e,7,.2,.09,.13,.55,{p:[-.42,.83,.02],m:Z}),e.box(.1,.5,1.1,{p:[-.36,.42,.05],m:s2,b:.03})},t4.corner=e=>{e.hexa([[-.66,-.2,-.02],[.33,-.2,-.05],[-.66,.5,-.02],[.31,.42,-.05],[-.66,-.16,.56],[.2,-.12,.28],[-.66,.24,.52],[.16,.24,.26]],{m:J,b:.035}),e.hexa([[-.6,.46,.04],[-.1,.44,.02],[-.6,.53,.04],[-.12,.5,.02],[-.6,.27,.46],[-.12,.27,.36],[-.6,.33,.45],[-.14,.33,.35]],{m:X,b:.015}),e.hexa([[-.6,0,.46],[.2,0,.24],[-.6,.19,.46],[.18,.19,.24],[-.6,.01,.585],[.19,.01,.315],[-.6,.17,.56],[.17,.17,.305]],{m:s2,b:.012}),e.hexa([[-.56,.1,.5],[.13,.1,.28],[-.56,.145,.5],[.13,.145,.28],[-.56,.1,.59],[.14,.1,.345],[-.56,.145,.585],[.135,.145,.34]],{m:m2,b:.006});for(let t=0;t<3;t++)e.box(.11,.05,.04,{p:[-.48+t*.17,.045,.57-t*.058],r:[0,.33,0],m:m2,b:.008});e.hexa([[-.7,-.34,-.04],[.37,-.32,-.08],[-.7,-.12,-.04],[.37,-.12,-.08],[-.7,-.32,.7],[.24,-.26,.36],[-.7,-.1,.72],[.24,-.12,.38]],{m:Y,b:.03}),e.hexa([[-.6,-.26,.6],[.1,-.24,.36],[-.6,-.17,.6],[.1,-.17,.36],[-.6,-.26,.715],[.12,-.23,.445],[-.6,-.17,.725],[.12,-.17,.45]],{m:s2,b:.012}),e.box(.3,.05,.05,{p:[0,.43,.13],r:[0,.2,0],m:v2,b:.01}),e.cyl(.07,.07,.6,10,{axis:`x`,p:[0,0,-.02],m:y2})},t4.carrierF=e=>{e.box(.2,.26,.24,{p:[-.3,0,0],m:X,b:.03}),e.cyl(.08,.08,.4,12,{axis:`x`,p:[-.22,0,0],m:y2}),C2(e,-.36,.5,0,0,.06);for(let t=0;t<5;t++)e.ring(.1,.07,.03,12,{p:[-.36,.14+t*.07,0],m:Y,b:.008})},t4.carrierRear=e=>{e.box(.2,.3,.24,{p:[-.32,0,0],m:X,b:.03}),e.cyl(.08,.08,.4,12,{axis:`x`,p:[-.24,0,0],m:y2}),e.box(.12,.16,.5,{p:[-.32,.02,-.2],m:s2,b:.02}),function(e){let t=[],n=b2-.86,r=b2+.86;for(let e=0;e<=7;e++){let i=n+(r-n)*e/7;t.push([Math.cos(i)*.77,Math.sin(i)*.77])}for(let e=7;e>=0;e--){let i=n+(r-n)*e/7;t.push([Math.cos(i)*.69,Math.sin(i)*.69])}e.side(t,.5,{p:[0,0,0],ch:[.02,.03],m:J}),e.box(.3,.7,.07,{p:[0,0,-.785],m:Y,b:.02,t:[.8,1]}),e.box(.05,.4,.05,{p:[0,0,-.81],m:d2,b:.006}),e.box(.08,.3,.5,{p:[-.26,0,-.42],m:X,b:.02})}(e)},t4.neck=e=>{e.cyl(.13,.15,.62,14,{p:[0,.02,0],m:s2,b:.02});for(let t=0;t<4;t++)e.ring(.2-t*.008,.13,.045,18,{p:[0,-.12+t*.085,0],m:t%2?Z:X,b:.01});for(let t of[-1,1])C2(e,t*.17,.28,-.2,.1,.03)},t4.head=e=>{e.box(.62,.5,.66,{p:[0,.3,-.04],m:X,b:.05,t:[.82,.8]}),e.hexa([[-.4,.42,-.46],[.4,.42,-.46],[-.26,.72,-.38],[.26,.72,-.38],[-.38,.44,.36],[.38,.44,.36],[-.24,.66,.18],[.24,.66,.18]],{m:J,b:.035}),e.hexa([[-.36,.45,.28],[.36,.45,.28],[-.22,.6,.2],[.22,.6,.2],[-.16,.4,.52],[.16,.4,.52],[-.09,.5,.42],[.09,.5,.42]],{m:J,b:.02});for(let t=0;t<3;t++)e.box(.05,.035,.16,{p:[.17+t*.075,.545-t*.012,.31-t*.02],r:[.42,.1,-.12],m:Y,b:.008});e.side([[.44,.5],[.26,.74],[-.16,.92],[-.62,.86],[-.52,.64],[.1,.56]],.1,{p:[0,0,0],ch:[.025,.03],bch:[.025,.03],m:Y});let t=[];for(let e=0;e<=9;e++){let n=-1.28+2.56*e/9;t.push([Math.sin(n)*.44*.92,Math.cos(n)*.44+.01])}for(let e=9;e>=0;e--){let n=-1.28+2.56*e/9;t.push([Math.sin(n)*.44*.74,Math.cos(n)*.44*.78])}e.deck(t,.115,{p:[0,.345,-.02],m:f2,b:.015}),e.deck(t.map(e=>[e[0]*1.03,e[1]*1.02]),.035,{p:[0,.425,-.02],m:s2,b:.008}),e.deck(t.map(e=>[e[0]*1.03,e[1]*1.02]),.04,{p:[0,.265,-.02],m:s2,b:.008});for(let t of[-1,1]){e.hexa([[0,-.02,.12],[.3,.02,-.02],[0,.24,.16],[.4,.24,.02],[0,-.06,.5],[.1,-.02,.44],[0,.22,.47],[.24,.23,.33]],{m:J,b:.022,s:[t,1,1]});for(let n=0;n<3;n++)e.box(.16,.022,.03,{p:[t*(.235-n*.02),.17-n*.05,.3-n*.005],r:[0,t*.85,0],m:s2,b:.005});e.cyl(.17,.15,.1,18,{axis:`x`,p:[t*.4,.33,-.12],m:X,b:.02}),e.ring(.135,.095,.07,18,{axis:`x`,p:[t*.445,.33,-.12],m:Z,b:.01}),e.cyl(.07,.06,.08,6,{axis:`x`,p:[t*.455,.33,-.12],m:Y,b:.012}),e.box(.07,.3,.16,{p:[t*.36,.1,-.16],sh:[t*.03,.05],m:X,b:.02}),e.side([[-.02,.44],[-.3,.62],[-.62,.62],[-.44,.46],[-.3,.38]],.05,{p:[t*.4,0,0],ch:[.012,.015],bch:[.012,.015],m:Y})}e.plate([[-.05,.06],[.05,.06],[.03,-.1],[-.03,-.1]],.06,{p:[0,.1,.49],r:[.12,0,0],ch:[.015,.02],m:Y}),e.cyl(.018,.01,.46,6,{p:[.45,.66,-.26],r:[-.42,0,0],m:s2,b:.003}),e.box(.02,.03,.03,{p:[.45,.875,-.355],m:v2,b:.004})},t4.collar=e=>{e.hexa([[.02,0,-.3],[.2,-.02,-.34],[.12,.46,-.38],[.24,.42,-.4],[.08,0,.34],[.26,-.02,.24],[.16,.26,.3],[.28,.24,.22]],{m:J,b:.03}),e.hexa([[.19,.02,-.26],[.24,.02,-.26],[.23,.34,-.32],[.28,.33,-.32],[.24,.02,.18],[.29,.02,.16],[.26,.19,.18],[.31,.18,.16]],{m:Y,b:.014});for(let t=0;t<3;t++)e.box(.03,.1,.035,{p:[.3,.12,-.14+t*.08],r:[.5,0,0],m:Z,b:.006});C2(e,.1,.1,-.35,.02,.04)},t4.clav=e=>{e.cyl(.17,.17,.72,14,{axis:`x`,p:[.36,0,0],m:X,b:.02}),e.cyl(.12,.12,1,12,{axis:`x`,p:[.5,0,0],m:y2,b:.015});for(let t=0;t<3;t++)e.ring(.21,.15,.06,16,{axis:`x`,p:[.22+t*.17,0,0],m:t===1?Y:Z,b:.012});e.box(.34,.12,.3,{p:[.4,-.18,0],m:s2,b:.025})},t4.upper=e=>{e.sphere(.27,16,{m:y2}),e.ring(.33,.24,.24,18,{axis:`x`,p:[.02,0,0],m:X,b:.025}),e.box(.38,.9,.4,{p:[0,-.64,0],m:X,b:.05,t:[1.05,1.1]}),e.side([[-.26,-.18],[.26,-.18],[.31,-.42],[.24,-.98],[.1,-1.1],[-.16,-1.1],[-.28,-.9],[-.3,-.4]],.12,{p:[.23,0,0],ch:[.05,.05],m:J}),e.side([[-.14,-.34],[.14,-.34],[.12,-.62],[0,-.72],[-.12,-.62]],.06,{p:[.295,0,0],ch:[.025,.025],m:Y}),e.box(.04,.2,.035,{p:[.3,-.86,0],m:d2,b:.005}),e.plate([[-.15,.3],[.15,.3],[.12,-.3],[-.12,-.3]],.08,{p:[0,-.6,.23],ch:[.03,.03],m:X}),C2(e,-.12,-.24,-1.12,.26,.055),C2(e,.1,-.24,-1.12,-.26,.055),C2(e,-.12,-.24,-1.12,-.24,.045),e.tube([[-.16,-.12,.12],[-.25,-.5,.16],[-.24,-.9,.08],[-.16,-1.24,.02]],.032,{m:c2}),S2(e,.23,.42,{p:[0,-1.3,0]}),e.gear(.3,.05,16,{p:[.17,-1.3,0],m:y2}),e.gear(.15,.05,10,{p:[.17,-.98,.29],m:Z});for(let t of[-1,1])e.box(.07,.34,.26,{p:[t*.16,-1.14,0],m:Z,b:.02})},t4.fore=e=>{e.ring(.285,.24,.2,18,{axis:`x`,m:s2,b:.02}),e.hexa([[-.2,-1.4,-.2],[.2,-1.4,-.2],[-.25,-.18,-.28],[.25,-.18,-.28],[-.2,-1.4,.2],[.2,-1.4,.2],[-.25,-.18,.28],[.25,-.18,.28]],{m:X,b:.045}),e.side([[-.36,-.06],[.2,.02],[.4,-.2],[.42,-.62],[.3,-1.26],[.12,-1.38],[-.2,-1.36],[-.34,-1.1],[-.44,-.5]],.16,{p:[.27,0,0],ch:[.07,.07],m:J}),e.side([[-.2,-.2],[.16,-.16],[.26,-.34],[.24,-.62],[.06,-.86],[-.2,-.86],[-.3,-.5]],.09,{p:[.36,0,0],ch:[.04,.04],m:Y}),e.side([[-.1,-.3],[.08,-.28],[.12,-.56],[-.02,-.72],[-.14,-.6]],.05,{p:[.415,0,0],ch:[.015,.02],m:X}),e.box(.04,.3,.035,{p:[.355,-1.08,.04],m:d2,b:.005}),e.plate([[-.2,.36],[.2,.36],[.24,.1],[.16,-.5],[-.16,-.5],[-.24,.1]],.14,{p:[0,-.62,.3],r:[.06,0,0],ch:[.05,.06],m:J}),e.plate([[-.09,.2],[.09,.2],[.05,-.28],[-.05,-.28]],.07,{p:[0,-.62,.385],r:[.06,0,0],ch:[.02,.03],m:Y}),w2(e,9,.3,.03,.16,.085,{p:[0,-.62,-.32],m:Z}),e.box(.1,.86,.16,{p:[0,-.62,-.33],m:s2,b:.02}),C2(e,-.28,-.2,-1.24,.1,.055),C2(e,-.28,-.2,-1.24,-.1,.055),e.lathe([[.2,-1.44],[.27,-1.4],[.3,-1.26],[.26,-1.2]],10,{m:X,b:.015}),e.ring(.24,.19,.05,18,{p:[0,-1.45,0],m:Z,b:.01})},t4.hand=e=>{e.cyl(.1,.1,.2,12,{p:[0,0,0],m:y2}),e.box(.2,.34,.42,{p:[0,-.24,0],m:X,b:.035,t:[1,.82]}),e.side([[-.2,-.1],[.16,-.1],[.22,-.3],[.18,-.4],[-.18,-.4],[-.24,-.28]],.07,{p:[.115,0,0],ch:[.03,.03],m:J});for(let t=0;t<4;t++)e.cyl(.052,.052,.09,10,{axis:`z`,p:[.03,-.42,-.165+t*.11],m:Z,b:.008})},t4.finger1=e=>{e.box(.1,.23,.088,{p:[0,-.125,0],m:X,b:.016,t:[1.05,1]}),e.box(.04,.16,.074,{p:[.058,-.12,0],m:J,b:.012}),e.cyl(.046,.046,.08,10,{axis:`z`,p:[0,-.25,0],m:Z,b:.006})},t4.finger2=e=>{e.box(.086,.22,.078,{p:[0,-.11,0],r:[b2,0,0],m:X,b:.014,t:[.72,.8]}),e.box(.03,.12,.064,{p:[.045,-.09,0],m:Z,b:.01})},t4.thumb1=e=>{e.box(.1,.2,.1,{p:[0,-.09,0],m:X,b:.018}),e.cyl(.05,.05,.1,10,{axis:`z`,p:[0,-.2,0],m:Z,b:.006})},t4.thumb2=e=>{e.box(.085,.2,.085,{p:[0,-.1,0],r:[b2,0,0],m:X,b:.014,t:[.75,.75]})},t4.cannon=e=>{e.box(.26,.9,.3,{p:[0,-.35,0],m:X,b:.035,t:[.9,.9]}),e.box(.2,.5,.06,{p:[0,-.3,.17],m:Y,b:.018}),e.box(.05,.36,.03,{p:[0,-.3,.205],m:v2,b:.005});for(let t of[-1,1])e.box(.05,.7,.13,{p:[t*.1,-1.05,0],r:[b2,0,0],t:[1,.55],m:J,b:.015}),e.box(.02,.6,.03,{p:[t*.066,-1.02,0],m:d2,b:.004});e.cyl(.055,.045,.75,12,{p:[0,-1.02,0],m:y2});for(let t=0;t<3;t++)e.ring(.085,.05,.035,14,{p:[0,-.85-t*.16,0],m:d2,b:.006});e.ring(.095,.05,.08,14,{p:[0,-1.4,0],m:s2,b:.012})},t4.bladeBase=e=>{e.box(.16,.8,.26,{p:[0,-.3,0],m:X,b:.03}),e.box(.05,.5,.16,{p:[.09,-.3,0],m:Y,b:.015}),e.box(.1,.12,.34,{p:[0,-.72,0],m:Z,b:.02});for(let t of[-1,1])e.box(.06,.34,.05,{p:[0,-.88,t*.13],r:[t*.08,0,0],m:y2,b:.012})},t4.blade=e=>{e.hexa([[-.012,-2.5,.12],[.012,-2.5,.12],[-.035,0,-.13],[.035,0,-.13],[-.012,-2.62,.15],[.012,-2.62,.15],[-.03,0,.13],[.03,0,.13]],{m:_2,b:.008})},t4.thigh=e=>{e.sphere(.3,16,{m:y2}),e.ring(.35,.26,.3,20,{axis:`x`,m:X,b:.025}),e.hexa([[-.23,-1.55,-.24],[.23,-1.55,-.24],[-.28,-.22,-.3],[.28,-.22,-.3],[-.23,-1.55,.2],[.23,-1.55,.2],[-.28,-.22,.28],[.28,-.22,.28]],{m:X,b:.05}),e.plate([[-.26,.42],[.2,.46],[.34,.26],[.32,-.3],[.16,-.52],[-.16,-.52],[-.3,-.3],[-.34,.2]],.18,{p:[.02,-.68,.32],r:[.03,.06,0],ch:[.075,.08],m:J}),e.plate([[-.1,.26],[.1,.26],[.13,.08],[.05,-.34],[-.05,-.34],[-.13,.08]],.08,{p:[.02,-.66,.435],r:[.03,.06,0],ch:[.03,.04],m:Y}),e.plate([[-.2,.18],[.2,.18],[.24,0],[.14,-.18],[-.14,-.18],[-.24,0]],.12,{p:[0,-1.34,.27],r:[-.05,0,0],ch:[.04,.05],m:X}),e.side([[-.28,-.3],[.2,-.26],[.28,-.5],[.22,-1.2],[.08,-1.4],[-.18,-1.4],[-.3,-1.1]],.13,{p:[.31,0,0],ch:[.05,.05],m:J}),e.side([[-.16,-.5],[.12,-.48],[.1,-1],[-.14,-1]],.05,{p:[.375,0,0],ch:[.02,.02],m:s2});for(let t=0;t<6;t++)e.box(.05,.025,.22,{p:[.39,-.55-t*.08,-.015],r:[0,0,.5],m:Z,b:.005});C2(e,-.12,-.3,-1.5,-.36,.07),C2(e,.14,-.3,-1.5,-.36,.07),e.box(.4,.12,.16,{p:[0,-.34,-.33],m:Z,b:.02}),e.tube([[-.2,-.2,.1],[-.34,-.6,.12],[-.33,-1.1,.02],[-.22,-1.55,-.04]],.04,{m:c2}),e.tube([[-.2,-.24,-.08],[-.36,-.7,-.06],[-.3,-1.3,-.12]],.03,{m:Y}),S2(e,.29,.56,{p:[0,-1.75,0]});for(let t of[-1,1])e.gear(.37,.05,18,{p:[t*.235,-1.75,0],m:y2});for(let t of[-1,1])e.box(.08,.42,.34,{p:[t*.2,-1.52,-.02],m:Z,b:.025})},t4.knee=e=>{e.plate([[-.22,.3],[.22,.3],[.3,.08],[.2,-.26],[0,-.38],[-.2,-.26],[-.3,.08]],.16,{p:[0,.03,.4],r:[-.06,0,0],ch:[.07,.07],m:Y}),e.plate([[-.12,.16],[.12,.16],[.16,.02],[0,-.22],[-.16,.02]],.08,{p:[0,.05,.505],r:[-.06,0,0],ch:[.03,.04],m:J}),e.box(.16,.025,.03,{p:[0,.09,.55],m:d2,b:.005});for(let t of[-1,1])e.box(.07,.16,.42,{p:[t*.3,0,.18],m:X,b:.02})},t4.shin=e=>{e.ring(.33,.29,.24,20,{axis:`x`,m:s2,b:.02}),e.hexa([[-.24,-1.62,-.2],[.24,-1.62,-.2],[-.3,-.16,-.28],[.3,-.16,-.28],[-.24,-1.62,.22],[.24,-1.62,.22],[-.3,-.16,.26],[.3,-.16,.26]],{m:X,b:.05}),e.hexa([[-.38,-1.66,.04],[.38,-1.66,.04],[-.4,-.3,.06],[.4,-.3,.06],[-.2,-1.74,.5],[.2,-1.74,.5],[-.2,-.42,.52],[.2,-.42,.52]],{m:J,b:.045}),e.plate([[-.13,.5],[.13,.5],[.17,.2],[.08,-.56],[-.08,-.56],[-.17,.2]],.1,{p:[0,-1.02,.535],r:[.012,0,0],ch:[.04,.05],m:X});for(let t=0;t<5;t++)e.box(.17-t*.012,.03,.07,{p:[0,-.72-t*.1,.59],r:[.5,0,0],m:Z,b:.006});e.box(.05,.22,.03,{p:[0,-1.34,.59],m:d2,b:.005});for(let t of[-1,1])e.hexa([[.24,-1.56,.16],[.42,-1.56,.08],[.28,-.42,.18],[.44,-.42,.1],[.2,-1.6,.46],[.31,-1.58,.36],[.22,-.5,.47],[.33,-.5,.36]],{m:Y,b:.022,s:[t,1,1]});e.hexa([[-.36,-1.66,-.52],[.36,-1.66,-.52],[-.4,-.3,-.56],[.4,-.3,-.56],[-.3,-1.72,-.12],[.3,-1.72,-.12],[-.36,-.16,-.14],[.36,-.16,-.14]],{m:J,b:.05}),e.plate([[-.25,.56],[.25,.56],[.25,-.56],[-.25,-.56]],.07,{p:[0,-.98,-.555],r:[.03,b2,0],ch:[.025,.025],m:s2});for(let t=0;t<9;t++)e.box(.4,.04,.05,{p:[0,-.52-t*.115,-.6+t*.0035],m:y2,b:.01});for(let t of[-1,1]){e.box(.07,1.12,.09,{p:[t*.33,-.98,-.585],r:[.03,0,0],m:Y,b:.018}),e.side([[-.46,-.42],[-.2,-.36],[-.16,-1.5],[-.42,-1.5]],.06,{p:[t*.39,0,0],ch:[.02,.02],m:X,s:[t,1,1]});for(let n=0;n<6;n++)e.box(.03,.05,.18,{p:[t*.42,-.62-n*.13,-.3],r:[.5,0,0],m:Z,b:.008})}C2(e,-.33,-.3,-1.6,-.12,.05),S2(e,.2,.46,{p:[0,-1.85,0]});for(let t of[-1,1])e.box(.07,.4,.28,{p:[t*.18,-1.66,0],m:Z,b:.02})},t4.foot=e=>{e.hexa([[-.38,-.46,-.48],[.38,-.46,-.48],[-.24,-.06,-.28],[.24,-.06,-.28],[-.4,-.46,.42],[.4,-.46,.42],[-.27,-.06,.24],[.27,-.06,.24]],{m:X,b:.04});for(let t of[-1,1])e.side([[-.54,-.42],[-.4,-.06],[-.04,.12],[.26,-.06],[.5,-.32],[.5,-.46],[-.52,-.48]],.13,{p:[t*.4,0,0],ch:[.05,.05],m:J,s:[t,1,1]}),e.side([[-.34,-.32],[-.24,-.1],[0,-.02],[.22,-.2],[.26,-.34]],.06,{p:[t*.47,0,0],ch:[.025,.025],m:Y,s:[t,1,1]}),e.bolt(.04,{p:[t*.5,-.22,-.02],r:[0,t*b2/2,0],m:y2}),e.box(.24,.05,.08,{p:[t*.25,-.5,-.38],m:h2,b:.008}),e.box(.1,.05,.62,{p:[t*.4,-.49,.02],m:c2,b:.012});e.ring(.29,.215,.13,22,{p:[0,-.465,.04],m:Z,b:.015}),e.ring(.215,.14,.05,22,{p:[0,-.45,.04],m:s2,b:.01}),e.cyl(.145,.145,.03,18,{p:[0,-.455,.04],m:g2}),e.hexa([[-.26,-.2,.2],[.26,-.2,.2],[-.2,.2,.2],[.2,.2,.2],[-.24,-.26,.54],[.24,-.26,.54],[-.14,.12,.32],[.14,.12,.32]],{m:J,b:.03}),e.box(.1,.24,.04,{p:[0,-.04,.45],r:[-.55,0,0],m:Y,b:.012}),e.hexa([[-.3,-.5,-.74],[.3,-.5,-.74],[-.2,-.2,-.56],[.2,-.2,-.56],[-.36,-.5,-.38],[.36,-.5,-.38],[-.25,-.06,-.32],[.25,-.06,-.32]],{m:J,b:.035}),e.box(.2,.06,.16,{p:[0,-.3,-.68],r:[-.55,0,0],m:Y,b:.015}),e.cyl(.06,.06,.5,10,{axis:`x`,p:[0,-.26,.4],m:y2})},t4.toe=e=>{e.hexa([[-.38,-.22,0],[.38,-.22,0],[-.3,.12,0],[.3,.12,0],[-.34,-.22,.56],[.34,-.22,.56],[-.26,-.04,.46],[.26,-.04,.46]],{m:X,b:.03});for(let t of[-1,1])e.hexa([[.04,-.18,.02],[.42,-.18,.02],[.04,.17,.02],[.32,.14,.02],[.04,-.21,.88],[.3,-.21,.78],[.04,-.06,.82],[.24,-.07,.72]],{m:J,b:.035,s:[t,1,1]}),e.hexa([[.11,.11,.08],[.26,.1,.08],[.11,.18,.08],[.24,.17,.08],[.1,-.06,.78],[.21,-.07,.7],[.1,-.01,.74],[.19,-.02,.66]],{m:Y,b:.014,s:[t,1,1]}),e.box(.24,.05,.6,{p:[t*.2,-.225,.38],m:c2,b:.012});e.cyl(.08,.08,.72,12,{axis:`x`,m:Z,b:.012})},t4.skirt=e=>{e.side([[-.36,.08],[.3,.1],[.42,-.1],[.34,-.62],[.14,-.86],[-.16,-.86],[-.38,-.56],[-.44,-.1]],.12,{p:[.05,0,0],ch:[.05,.05],m:J}),e.side([[-.22,-.06],[.2,-.04],[.24,-.2],[.12,-.56],[-.12,-.56],[-.26,-.24]],.07,{p:[.125,0,0],ch:[.03,.03],m:Y}),e.box(.04,.03,.22,{p:[.165,-.18,0],m:d2,b:.005}),e.side([[-.1,-.62],[.1,-.62],[.06,-.78],[-.06,-.78]],.04,{p:[.12,0,0],m:s2}),e.cyl(.07,.07,.5,12,{axis:`z`,p:[-.02,.03,0],m:y2})},t4.booster=e=>{e.lathe([[.06,-.5],[.19,-.42],[.22,-.1],[.22,.24],[.15,.44],[0,.5]],18,{r:[b2/2,0,0],m:J}),e.lathe([[.19,.3],[.17,.4],[.23,.62],[.205,.62],[.13,.4],[0,.38]],18,{r:[-b2/2,0,0],m:y2}),e.cyl(.13,.13,.02,16,{axis:`z`,p:[0,0,-.41],m:g2}),e.ring(.245,.21,.08,18,{axis:`z`,p:[0,0,-.18],m:Y,b:.012}),e.ring(.235,.21,.05,18,{axis:`z`,p:[0,0,.12],m:Z,b:.01}),e.box(.12,.12,.7,{p:[0,-.2,.02],m:X,b:.02});for(let t=0;t<5;t++)e.box(.03,.1,.05,{p:[0,.22,-.02+t*.07],m:s2,b:.006})},t4.turretBase=e=>{e.cyl(.26,.23,.12,20,{p:[0,.03,0],m:X,b:.02}),e.ring(.29,.25,.05,24,{p:[0,0,0],m:Z,b:.01});for(let t of[-1,1])e.side([[-.16,0],[.16,0],[.09,.34],[-.09,.34]],.07,{p:[t*.2,.06,0],ch:[.02,.02],m:J,s:[t,1,1]})},t4.turretGun=e=>{e.box(.3,.24,.52,{p:[0,.02,-.04],f:[.8,.8],m:J,b:.035}),e.box(.16,.06,.4,{p:[0,.16,-.06],m:Y,b:.015}),e.box(.05,.02,.26,{p:[0,.195,-.06],m:d2,b:.004});for(let t of[-1,1])e.cyl(.045,.04,.9,12,{axis:`z`,p:[t*.075,.02,.62],m:y2}),e.ring(.065,.04,.12,12,{axis:`z`,p:[t*.075,.02,1.05],m:s2,b:.01}),e.ring(.058,.04,.03,12,{axis:`z`,p:[t*.075,.02,.6],m:d2,b:.005}),e.box(.06,.1,.42,{p:[t*.13,0,.36],m:X,b:.012})},t4.ramA=e=>{e.sphere(.075,10,{m:Z}),e.cyl(.062,.062,.62,12,{p:[0,.36,0],m:Y,b:.01}),e.ring(.078,.045,.06,12,{p:[0,.66,0],m:X,b:.01})},t4.ramB=e=>{e.sphere(.07,10,{m:Z}),e.cyl(.034,.034,.95,10,{p:[0,.48,0],m:y2})};var n4=t4,r4=.8,i4={x:new z(1,0,0),y:new z(0,1,0),z:new z(0,0,1)};function a4(...e){let t=new dn,n=new dn;for(let r=0;r<e.length;r+=2)n.setFromAxisAngle(i4[e[r]],e[r+1]*Math.PI/180),t.premultiply(n);return t}var o4=[{n:`pelvis`,par:null,g:`pelvis`,r:[[0,3.98,0]],v:[[0,1.15,-.45]],w:[.12,.46],e:`inOut`},{n:`deck`,par:`pelvis`,g:`deck`,r:[[0,.16,-.5],a4(`x`,-80)],v:[[0,.52,-.02]],w:[.06,.36],arc:[0,.35,-.2]},{n:`spine`,par:`pelvis`,g:`spine`,r:[[0,.3,0]],v:[[0,.28,0],a4(`x`,90)],w:[.18,.48],e:`inOutStrong`},{n:`torso`,par:`spine`,g:`torso`,r:[[0,1.35,0]],v:[[0,1.35,0],a4(`x`,-90)],w:[.18,.48],e:`inOutStrong`},{n:`reactor`,par:`torso`,g:`reactor`,r:[[0,.32,.74],a4(`x`,-4)],v:[[0,.24,.42]],w:[.44,.62],e:`latch`},{n:`roof`,par:`torso`,g:`roof`,r:[[0,.22,-.98],a4(`x`,-93)],v:[[0,1.52,-.66]],w:[.14,.46],e:`inOut`,arc:[0,.75,-.75]},{n:`windshield`,par:`roof`,g:`windshield`,r:[[0,-.2,.62],a4(`x`,178)],v:[[0,-.02,.69],a4(`x`,45)],w:[.06,.3],e:`inOut`},{n:`sideWin`,par:`roof`,g:`sideWin`,lr:1,r:[[.8,-.2,0],a4(`z`,-86)],v:[[.83,-.05,.02],a4(`z`,5)],w:[.05,.26],e:`inOut`},{n:`door`,par:`torso`,g:`door`,lr:1,r:[[.9,-.28,-.12],a4(`x`,-90,`y`,6,`z`,-14)],v:[[.93,.02,.02]],w:[.08,.4],e:`inOut`,arc:[.42,.05,-.1]},{n:`hood`,par:`torso`,g:`hood`,lr:1,r:[[.21,.82,.68],a4(`x`,103,`y`,13,`z`,0)],v:[[0,.52,.86],a4(`x`,6)],w:[.22,.52],e:`inOut`,arc:[.12,.15,.35]},{n:`nose`,par:`hood`,g:`nose`,lr:1,r:[[0,-.12,1.32],a4(`x`,84)],v:[[0,0,1.45]],w:[.16,.42],e:`inOut`},{n:`clav`,par:`torso`,g:`clav`,lr:1,r:[[.86,.74,-.02]],v:[[.5,.45,.05],a4(`z`,-84)],w:[.3,.54],e:`inOut`},{n:`fender`,par:`torso`,g:`fender`,lr:1,r:[[1.92,.74,-.02],a4(`x`,-10,`z`,-10)],v:[[1.28,-.81,1.74]],w:[.32,.6],e:`inOut`,arc:[.55,.35,.25]},{n:`corner`,par:`fender`,g:`corner`,lr:1,r:[[.06,.34,.86],a4(`x`,72)],v:[[0,.06,.95]],w:[.42,.64],e:`inOut`,arc:[0,.15,.25]},{n:`carrierF`,par:`torso`,g:`carrierF`,lr:1,r:[[1.16,.18,-1.12],a4(`y`,90,`x`,-8)],v:[[1.28,-.81,1.74]],w:[.26,.56],e:`inOut`,arc:[.85,.1,0]},{n:`wheelF`,par:`carrierF`,g:`wheel`,lr:1,r:[[0,0,0]],v:[[0,0,0]],w:[0,.1]},{n:`upper`,par:`torso`,g:`upper`,lr:1,r:[[1.92,.74,-.02]],v:[[1.34,-.2,.86],a4(`x`,90)],w:[.34,.62],e:`inOut`,arc:[.4,0,0]},{n:`fore`,par:`upper`,g:`fore`,lr:1,r:[[0,-x2.upper,0]],v:[[0,-1.18,0]],w:[.4,.65],e:`inOut`},{n:`hand`,par:`fore`,g:`hand`,lr:1,r:[[0,-x2.fore,0]],v:[[-.02,-.98,0]],w:[.5,.69],e:`latch`},{n:`collar`,par:`torso`,g:`collar`,lr:1,r:[[.34,.96,-.06],a4(`z`,-8)],v:[[.24,.3,-.2]],w:[.5,.68],e:`latch`},{n:`neck`,par:`torso`,g:`neck`,r:[[0,1.06,.04]],v:[[0,.3,-.25]],w:[.55,.72],e:`latch`},{n:`head`,par:`neck`,g:`head`,r:[[0,.3,.02]],v:[[0,.16,0],a4(`x`,12)],w:[.57,.75],e:`latch`},{n:`thigh`,par:`pelvis`,g:`thigh`,lr:1,r:[[.74,-.1,0]],v:[[.55,-.02,-.1],a4(`x`,90)],w:[.1,.4],e:`inOut`,arc:[.12,0,0]},{n:`shin`,par:`thigh`,g:`shin`,lr:1,r:[[0,-x2.thigh,0]],v:[[0,-x2.thigh,0]],w:[.12,.42],e:`inOut`},{n:`knee`,par:`shin`,g:`knee`,lr:1,r:[[0,.02,.02]],v:[[0,-.12,-.16]],w:[.28,.44],e:`latch`},{n:`foot`,par:`shin`,g:`foot`,lr:1,r:[[0,-x2.shin,0]],v:[[0,-1.78,0]],w:[.14,.38],e:`inOut`},{n:`toe`,par:`foot`,g:`toe`,lr:1,r:[[0,-.28,.44]],v:[[0,-.24,.5],a4(`x`,-88)],w:[.14,.34],e:`inOut`},{n:`carrierM`,par:`shin`,g:`carrierRear`,lr:1,r:[[.7,-.98,-.08],a4(`y`,5)],v:[[.76,-.16,.53]],w:[.08,.34],e:`inOut`,arc:[.34,0,0]},{n:`wheelM`,par:`carrierM`,g:`wheel`,lr:1,r:[[0,0,0]],v:[[0,0,0]],w:[0,.1]},{n:`carrierR`,par:`shin`,g:`carrierRear`,lr:1,r:[[.04,-.94,-1],a4(`y`,90)],v:[[.76,-1.56,.53]],w:[.08,.36],e:`inOut`,arc:[.75,0,-.2]},{n:`wheelR`,par:`carrierR`,g:`wheel`,lr:1,r:[[0,0,0]],v:[[0,0,0]],w:[0,.1]},{n:`skirt`,par:`pelvis`,g:`skirt`,lr:1,r:[[1.04,.16,0],a4(`z`,12)],v:[[.98,-.06,.02],a4(`x`,90)],w:[.06,.34],e:`inOut`,arc:[.2,.1,0]},{n:`booster`,par:`torso`,g:`booster`,lr:1,r:[[.36,-.42,-.72],a4(`x`,78,`z`,6)],v:[[.44,.4,-1.42]],w:[.28,.54],e:`inOut`,arc:[0,.2,-.45]},{n:`turret`,par:`torso`,g:`turretBase`,r:[[-.62,1.02,-.72],a4(`x`,-8)],v:[[0,.72,-1.42]],w:[.34,.62],e:`inOut`,arc:[0,.6,-.3]},{n:`turretGun`,par:`turret`,g:`turretGun`,r:[[0,.34,0]],v:[[0,.34,0]],w:[.34,.62]},{n:`cannon`,par:`foreR`,g:`cannon`,r:[[-.02,-.55,.46]],v:[[-.02,-.42,.2]],w:[.5,.7],e:`inOut`,mirrorGeo:!0},{n:`bladeBase`,par:`foreL`,g:`bladeBase`,r:[[.02,-.7,.44]],v:[[.02,-.62,.18]],w:[.5,.7],e:`inOut`},{n:`blade`,par:`bladeBase`,g:`blade`,r:[[0,-.86,0]],v:[[0,-.5,0]],w:[.5,.7]}],s4=[-.165,-.055,.055,.165],c4=[[`pelvis`,[.42,.18,.12],`thigh`,[.12,-.62,.34],!0],[`thigh`,[.1,-.7,-.42],`shin`,[.1,-.42,-.36],!0],[`shin`,[.24,-1.25,.2],`foot`,[.2,-.14,.3],!0],[`upper`,[0,-.55,.32],`fore`,[0,-.36,.36],!0],[`pelvis`,[.32,.18,.2],`torso`,[.36,-.34,.34],!0],[`torso`,[.55,.3,.42],`upper`,[-.1,-.42,.24],!0]],l4=new dn,u4=new dn,d4=new z,f4=new z,p4=new z(1,1,1),m4=new V,h4=new z(0,1,0),g4=new z,_4=new z(1,1,1),v4=e=>[-e[0],e[1],e[2]],y4=e=>new dn(e.x,-e.y,-e.z,e.w),b4=null,x4=class{constructor(){this.bones=[],this.index={},this._buildBones(),this.palette=function(){let e=[];return e[o2.PEARL]={c:0xd6d8d6,metal:.38,rough:.38,wear:1,detail:.85,coat:.85},e[o2.ORANGE]={c:0xe8700f,metal:.5,rough:.4,wear:1,detail:.6,coat:.9},e[o2.GRAPHITE]={c:2764339,metal:.86,rough:.42,wear:.7,detail:.9,coat:0},e[o2.ALU]={c:0xb9bdc2,metal:1,rough:.3,wear:.3,detail:.15,coat:0},e[o2.DARK]={c:1184791,metal:.8,rough:.5,wear:.45,detail:.6,coat:0},e[o2.RUBBER]={c:921103,metal:0,rough:.86,wear:0,detail:0,coat:0},e[o2.CARBON]={c:1513498,metal:.4,rough:.35,wear:.1,detail:.3,coat:.7},e[o2.GLASS]={c:329739,metal:.55,rough:.05,wear:0,detail:0,coat:1},e[o2.CYAN]={c:135188,metal:0,rough:.4,e:570600,ei:2.6,wear:0,detail:0},e[o2.VISOR]={c:135188,metal:0,rough:.15,e:1098992,ei:3,wear:0,detail:0},e[o2.REACTOR]={c:135188,metal:0,rough:.2,e:2280692,ei:3.2,wear:0,detail:0},e[o2.HEAD]={c:2236962,metal:0,rough:.2,e:0xdff4ff,ei:3.5,wear:0,detail:0},e[o2.BRAKE]={c:1704450,metal:0,rough:.3,e:0xff1c0a,ei:1.2,wear:0,detail:0},e[o2.THRUST]={c:329738,metal:0,rough:.5,e:4180223,ei:.4,wear:0,detail:0},e[o2.PLASMA]={c:4120,metal:0,rough:.5,e:6286079,ei:9,wear:0,detail:0},e[o2.AMBER]={c:1312768,metal:0,rough:.4,e:0xff8a1e,ei:2.5,wear:0,detail:0},e[o2.STEEL]={c:9080725,metal:1,rough:.22,wear:.2,detail:0,coat:0},new b0(e)}(),this.material=x0(this.palette,{coat:!0,key:`titan`}),this.uniforms=this.material.userData.uniforms,this.uniforms.uDirt.value=.85,b4||=this._buildGeometry(),this.geometry=b4,this.three=this.bones.map(()=>{let e=new rc;return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e});let e=new V;this.skeleton=new sc(this.three,this.three.map(()=>e)),this.mesh=new nc(this.geometry,this.material),this.mesh.bind(this.skeleton,e),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.boundingSphere=new io(new z,9),this.mesh.boundingBox=new aa,this.mesh.matrixAutoUpdate=!1,this.root=new V,this.tau=0,this.contactLift=0;for(let e of this.bones)e.aq=new dn,e.ap=new z,e.hasA=!1,e.uq=new dn,e.up=new z,e.hasU=!1,e.scaleY=1;this.pose(r4)}_add(e){let t={name:e.name,parent:e.parent===null?-1:this.index[e.parent],side:e.side||0,geo:e.geo,rp:new z(...e.rp),rq:e.rq||new dn,vp:new z(...e.vp),vq:e.vq||new dn,w:e.w||[0,.8],ease:p0[e.e||`inOut`],arc:e.arc?new z(...e.arc):null,f:1,local:new V,m:new V,i:this.bones.length,ram:null,mirrorGeo:e.mirrorGeo};if(t.parent===void 0)throw Error(`rig parent missing: `+e.name+` -> `+e.parent);return this.index[e.name]=t.i,this.bones.push(t),t}_buildBones(){let e=new Set(o4.filter(e=>e.lr).map(e=>e.n));for(let t of o4){let n=t.r[0],r=t.r[1]||new dn,i=t.v[0],a=t.v[1]||new dn;if(!t.lr)this._add({name:t.n,parent:t.par,geo:t.g,rp:n,rq:r,vp:i,vq:a,w:t.w,e:t.e,arc:t.arc,mirrorGeo:t.mirrorGeo});else for(let o of[1,-1]){let s=o>0?`L`:`R`,c=e.has(t.par)?t.par+s:t.par,l=o>0?0:.012;this._add({name:t.n+s,parent:c,side:o,geo:t.g,rp:o>0?n:v4(n),rq:o>0?r:y4(r),vp:o>0?i:v4(i),vq:o>0?a:y4(a),w:[Math.min(t.w[0]+l,.78),Math.min(t.w[1]+l,r4)],e:t.e,arc:t.arc?o>0?t.arc:v4(t.arc):null})}}for(let e of[1,-1]){let t=e>0?`L`:`R`;s4.forEach((n,r)=>{let i=[.56+r*.015,.7+r*.015],a=e>0?a4(`z`,-80):y4(a4(`z`,-80));this._add({name:`fa`+r+t,parent:`hand`+t,side:e,geo:`finger1`,rp:[.03*e,-.42,n],vp:[.03*e,-.42,n],vq:a,w:i}),this._add({name:`fb`+r+t,parent:`fa`+r+t,side:e,geo:`finger2`,rp:[0,-.25,0],vp:[0,-.25,0],vq:a,w:i})});let n=e>0?a4(`x`,-38,`y`,25):y4(a4(`x`,-38,`y`,25));this._add({name:`ta`+t,parent:`hand`+t,side:e,geo:`thumb1`,rp:[-.03*e,-.16,.22],rq:n,vp:[-.03*e,-.16,.2],w:[.58,.74]}),this._add({name:`tb`+t,parent:`ta`+t,side:e,geo:`thumb2`,rp:[0,-.2,0],vp:[0,-.2,0],w:[.58,.74]})}this.rams=[],c4.forEach(([e,t,n,r,i],a)=>{for(let o of i?[1,-1]:[1]){let i=o>0?`L`:`R`,s=this.index[e]===void 0?e+i:e,c=this.index[n]===void 0?n+i:n,l=this._add({name:`ramA${a}${i}`,parent:null,geo:`ramA`,rp:[0,0,0],vp:[0,0,0]}),u=this._add({name:`ramB${a}${i}`,parent:null,geo:`ramB`,rp:[0,0,0],vp:[0,0,0]});l.ram=u.ram=!0,this.rams.push({A:l,B:u,a:this.index[s],b:this.index[c],pa:new z(t[0]*o,t[1],t[2]),pb:new z(r[0]*o,r[1],r[2])})}})}_buildGeometry(){let e=new Sv;for(let t of this.bones)e.into(t.i,t.side<0||t.mirrorGeo?-1:1,t.geo===`head`?1.14:1),t.geo===`wheel`?E2(e):n4[t.geo](e);let t=e.build();this.stats={vertices:e.vertexCount,triangles:e.triangleCount},t.userData.stats=this.stats,this.root=new V;for(let e of this.bones)e.aq=new dn,e.ap=new z,e.uq=new dn,e.up=new z,e.scaleY=1;return this.contactLift=0,this._solve(r4),S0(t,this.bones.map(e=>e.m),0),this._solve(0),S0(t,this.bones.map(e=>e.m),1),t}bone(e){return this.bones[this.index[e]]}_solve(e){let t=this.bones;for(let n=0;n<t.length;n++){let r=t[n];if(r.ram)continue;let i=i0((e-r.w[0])/(r.w[1]-r.w[0])),a=e>=.8?1:e<=0?0:r.ease(i);r.f=a,a>=1&&i>=1?(l4.copy(r.rq).multiply(r.aq),d4.copy(r.rp).add(r.ap)):a<=0&&i<=0?(l4.copy(r.vq).multiply(r.uq),d4.copy(r.vp).add(r.up)):(l4.copy(r.vq).multiply(r.uq),u4.copy(r.rq).multiply(r.aq),l4.slerp(u4,a),d4.copy(r.vp).add(r.up),f4.copy(r.rp).add(r.ap),d4.x=G(d4.x,f4.x,a),d4.y=G(d4.y,f4.y,a),d4.z=G(d4.z,f4.z,a),r.arc&&d4.addScaledVector(r.arc,Math.sin(Math.PI*i0(a)))),_4.set(1,r.scaleY,1),r.local.compose(d4,l4,_4),r.parent>=0?r.m.multiplyMatrices(t[r.parent].m,r.local):r.m.copy(r.local)}for(let e of this.rams){d4.copy(e.pa).applyMatrix4(t[e.a].m),f4.copy(e.pb).applyMatrix4(t[e.b].m),g4.subVectors(f4,d4);let n=g4.length()||1;g4.multiplyScalar(1/n),l4.setFromUnitVectors(h4,g4),e.A.m.compose(d4,l4,p4),g4.negate(),l4.setFromUnitVectors(h4,g4),_4.set(1,n<1?Math.max(.3,(n-.06)/.96):n>1.5?(n-.5)/.95:1,1),e.B.m.compose(f4,l4,_4)}}lowest(){let e=1e9,t=(t,n,r,i)=>{let a=this.bones[this.index[t]].m.elements,o=a[1]*n+a[5]*r+a[9]*i+a[13];o<e&&(e=o)};for(let n of[`L`,`R`]){t(`foot`+n,0,-.5,.35),t(`foot`+n,0,-.5,-.7),t(`toe`+n,0,-.25,.8);for(let t of[`wheelF`,`wheelM`,`wheelR`]){let r=this.bones[this.index[t+n]].m.elements,i=r[1],a=r[13]-x2.wheelR*Math.sqrt(Math.max(0,1-i*i))-Math.abs(i)*x2.wheelW*.5;a<e&&(e=a)}}return e}pose(e,t=1){this.tau=e,this._solve(e);let n=0;if(e>0&&e<.8){let r=this.lowest(),i=Math.min(1,Math.min(e,r4-e)/.05);n=r<0?-r*i:-r*t*i}if(this.contactLift=n,m4.copy(this.root),n){let e=m4.elements;e[12]+=e[4]*n,e[13]+=e[5]*n,e[14]+=e[6]*n}for(let e=0;e<this.bones.length;e++)this.three[e].matrixWorld.multiplyMatrices(m4,this.bones[e].m);this.mesh.boundingSphere.center.setFromMatrixPosition(this.root),this.mesh.boundingSphere.center.y+=3,this.uniforms.uPose.value=1-i0((e-.15)/.45)}point(e,t,n,r,i){return i.set(t,n,r).applyMatrix4(this.three[this.index[e]].matrixWorld)}dir(e,t,n,r,i){return i.set(t,n,r).transformDirection(this.three[this.index[e]].matrixWorld)}resetLayers(){for(let e of this.bones)e.aq.identity(),e.ap.set(0,0,0),e.uq.identity(),e.up.set(0,0,0)}},S4={walk:6,run:14.5,sprint:24,jump:20.5,gravity:38,radius:1.35,height:7.9},C4=class{constructor(e){this.phys=e,this.reset()}reset(){this.sliding=0,this.airTime=0,this.land=0,this.landImpulse=0,this.jumps=0,this.coyote=0,this.jumpBuf=0,this.hover=0,this.turn=0,this.thrust=0,this.slam=0,this.accX=0,this.accZ=0}enter(e){this.sliding=+(Math.hypot(e.vel.x,e.vel.z)>S4.sprint*1.05),this.airTime=e.grounded?0:.1,this.jumps=0,this.land=0,this.slam=0,this.fallFrom=e.pos.y}step(e,t,n,r){let i=this.phys;this.landImpulse=0,this.jumped=0,this.hitForce=0;let a=e.vel.x,o=e.vel.z,s=Math.hypot(a,o),c=W(Math.hypot(t.moveX,t.moveY),0,1),l=t.camYaw,u=0,d=0;if(c>.05){let e=Math.sin(l),n=Math.cos(l);u=e*t.moveY-n*t.moveX,d=n*t.moveY+e*t.moveX;let r=Math.hypot(u,d)||1;u/=r,d/=r}let f=(t.sprint&&!t.aim?S4.sprint:t.aim?9.5:S4.run)*r.speed*r.move,p=c>.05?f*Math.max(.35,c):0;if(e.grounded){if(s>S4.sprint*r.speed*1.08){this.sliding=1;let e=(c>.05?17:30)*n,t=Math.max(0,s-e),r=a/s,i=o/s;if(c>.05){let e=1-Math.exp(-1.9*n);r+=(u-r)*e,i+=(d-i)*e;let t=Math.hypot(r,i)||1;r/=t,i/=t}a=r*t,o=i*t}else{this.sliding=K(this.sliding,0,9,n);let e=p>0?s<p?7.5:6:9.5;a=K(a,u*p,e,n),o=K(o,d*p,e,n)}}else if(c>.05){let e=Math.max(s,S4.run*r.speed);a+=u*26*n,o+=d*26*n;let t=Math.hypot(a,o);t>e&&(a*=e/t,o*=e/t),this.sliding=K(this.sliding,0,4,n)}this.accX=K(this.accX,(a-e.vel.x)/n,9,n),this.accZ=K(this.accZ,(o-e.vel.z)/n,9,n);let m=e.yaw;r.faceYaw===null?this.sliding>.5&&s>6?e.yaw=l0(e.yaw,Math.atan2(a,o),10,n):c>.05&&(e.yaw=l0(e.yaw,Math.atan2(u,d),e.grounded?9.5:4,n)):e.yaw=l0(e.yaw,r.faceYaw,16,n),this.turn=K(this.turn,c0(m,e.yaw)/n,12,n),this.coyote=e.grounded?.1:this.coyote-n,this.jumpBuf=t.jumpPressed?.12:this.jumpBuf-n;let h=e.vel.y;if(this.jumpBuf>0&&r.canAct&&(this.coyote>0?(h=S4.jump,this.jumpBuf=0,this.coyote=0,this.jumps=1,this.jumped=1,e.grounded=!1,this.airTime=.01,this.fallFrom=e.pos.y):this.jumps<2&&!this.slam&&(h=Math.max(h,0)+S4.jump*.82,this.jumpBuf=0,this.jumps=2,this.jumped=2,this.thrust=1,this.fallFrom=e.pos.y)),this.thrust=K(this.thrust,t.jumpHeld&&!e.grounded&&h<4&&this.jumps>=2?.7:0,6,n),this.slam===1&&(this.slamT+=n,h=K(h,6,14,n),a*=1-2.5*n,o*=1-2.5*n,this.slamT>.2&&(this.slam=2,h=-58)),!e.grounded){let e=this.slam===2?60:S4.gravity*(h>0&&t.jumpHeld?.86:h<0?1.12:1);h-=e*n*(1-this.thrust*.62),h=Math.max(h,-70),this.airTime+=n}let g=Math.hypot(a,o)*n,_=Math.max(1,Math.ceil(g/.7)),v=e.pos;for(let t=0;t<_;t++)if(v.x+=a*n/_,v.z+=o*n/_,i.resolve(v,S4.radius,v.y,v.y+r.height,e.grounded?1.15:.5)>0){let e=a*i.nx+o*i.nz;e<0&&(this.hitForce=Math.max(this.hitForce,-e),this.hitBox=i.pushBox,a-=i.nx*e,o-=i.nz*e)}if(this.sprinting=t.sprint&&s>12,h>0){let e=i.ceiling(v.x,v.z,v.y+2.5);v.y+r.height+h*n>e&&(h=Math.min(h,0))}let y=!e.grounded,b=i.ground(v.x,v.z,v.y,y?Math.max(.5,-h*n+.3):1.2);if(y)v.y+=h*n,v.y<=b&&h<=0&&(this.landImpulse=-h,v.y=b,h=0,e.grounded=!0,this.jumps=0,this.airTime=0,this.thrust=0);else if(b<v.y-.9)e.grounded=!1,this.airTime=.01,this.fallFrom=v.y,h=0;else{let e=b-v.y;v.y+=W(e,-14*n-Math.abs(e)*.3,14*n+Math.abs(e)*.3),h=0}return e.vel.x=a,e.vel.z=o,e.vel.y=h,s0(0,1,s)}startSlam(e){return e.grounded||this.slam?!1:(this.slam=1,this.slamT=0,!0)}},w4=`px.py.pz.prx.pry.prz.srx.sry.srz.trx.try.trz.hrx.hry.hrz.uLx.uLy.uLz.fLx.fLy.hLx.hLz.cL.uRx.uRy.uRz.fRx.fRy.hRx.hRz.cR`.split(`.`),T4={};w4.forEach((e,t)=>{T4[e]=t});var E4=new dn,e3=new dn,t3=new dn,n3=new dn,r3=new hr(0,0,0,`YXZ`),i3=new z,a3=new z,o3=new z,s3=new z,c3=new z,l3=new z,u3=new z,d3=new z,f3=new z,p3=new V,m3=1.75,h3=1.85,g3=new z(0,-.5,.5),_3=new z(0,-.5,-.66),v3={slash1:{len:.46,hit:[.13,.3],keys:[[0,{uLx:-.35,uLz:1.55,uLy:.3,fLx:-.75,sry:.75,srx:-.05,pry:.2,uRx:-.5,fRx:-1.2,py:-.25}],[.12,{uLx:-.6,uLz:1.7,uLy:.35,fLx:-.7,sry:.9,srx:0,pry:.28,uRx:-.6,fRx:-1.3,py:-.35}],[.27,{uLx:-1.55,uLz:-.45,uLy:-.2,fLx:-.12,sry:-.75,srx:.22,pry:-.3,uRx:.5,fRx:-.9,py:-.45}],[.46,{uLx:-1.25,uLz:-.6,uLy:-.3,fLx:-.35,sry:-.6,srx:.15,pry:-.2,uRx:.35,fRx:-.9,py:-.3}]]},slash2:{len:.44,hit:[.1,.28],keys:[[0,{uLx:-1.35,uLz:-.75,uLy:-.4,fLx:-.9,sry:-.8,srx:.12,pry:-.25,uRx:.3,fRx:-1,py:-.35}],[.1,{uLx:-1.4,uLz:-.85,uLy:-.4,fLx:-1,sry:-.95,srx:.12,pry:-.3,uRx:.3,fRx:-1,py:-.4}],[.25,{uLx:-1.25,uLz:1.35,uLy:.2,fLx:-.1,sry:.7,srx:.08,pry:.3,uRx:-.7,fRx:-1.1,py:-.45}],[.44,{uLx:-.9,uLz:1.3,uLy:.2,fLx:-.4,sry:.5,srx:.05,pry:.2,uRx:-.5,fRx:-1.1,py:-.25}]]},slash3:{len:.66,hit:[.22,.42],keys:[[0,{uLx:-2.2,uLz:.35,fLx:-.9,sry:.25,srx:-.2,uRx:-2,uRz:.3,fRx:-.9,py:0}],[.2,{uLx:-2.95,uLz:.2,fLx:-.8,sry:.3,srx:-.38,uRx:-2.7,uRz:.1,fRx:-.8,py:.02}],[.36,{uLx:-.85,uLz:0,fLx:-.08,sry:-.15,srx:.62,uRx:-.8,uRz:0,fRx:-.2,py:-.95}],[.66,{uLx:-.75,uLz:.1,fLx:-.25,sry:-.1,srx:.45,uRx:-.6,uRz:0,fRx:-.4,py:-.6}]]},shift:{len:.7,hit:[.05,.6],keys:[[0,{uLx:-.2,uLz:1.6,uLy:.3,fLx:-.3,sry:1,srx:.2,pry:.3,uRx:-.4,uRz:.6,fRx:-.6,py:-1.2}],[.16,{uLx:-.6,uLz:1.8,uLy:.35,fLx:-.3,sry:1.1,srx:.3,pry:.4,uRx:-.4,uRz:.7,fRx:-.6,py:-1.4}],[.4,{uLx:-1.5,uLz:-.7,uLy:-.2,fLx:-.05,sry:-1,srx:.35,pry:-.4,uRx:.6,uRz:.5,fRx:-.6,py:-1.4}],[.7,{uLx:-1.3,uLz:-.7,fLx:-.2,sry:-.8,srx:.25,pry:-.3,uRx:.4,uRz:.4,fRx:-.7,py:-.9}]]}},y3=v3,b3=class{constructor(e,t){this.rig=e,this.phys=t,this.c=new Float32Array(w4.length),this.out=new Float32Array(w4.length),this.first=!0,this.phase=0,this.speed=0,this.state=`idle`,this.time=0,this.feet=[0,1].map(e=>({i:e,side:e?-1:1,pos:new z,from:new z,yaw:0,fromYaw:0,swing:-1,pitch:0,lift:0,down:!0,cur:new z,curPitch:0})),this.crouch=new f0(150,15),this.recoil=new f0(420,26),this.hitP=new f0(110,11),this.hitR=new f0(110,11),this.w={move:0,run:0,air:0,slide:0,aim:0,melee:0,shield:0,death:0,victory:0,slam:0,heavy:0},this.leanF=0,this.leanS=0,this.aimYaw=0,this.aimPitch=0,this.armed=0,this.blade=0,this.vx=0,this.vz=0,this.bodyY=0,this.footfall=[];let n=t=>e.bone(t);this.b={pelvis:n(`pelvis`),spine:n(`spine`),torso:n(`torso`),neck:n(`neck`),head:n(`head`),hood:[n(`hoodL`),n(`hoodR`)],upper:[n(`upperL`),n(`upperR`)],fore:[n(`foreL`),n(`foreR`)],hand:[n(`handL`),n(`handR`)],fender:[n(`fenderL`),n(`fenderR`)],thigh:[n(`thighL`),n(`thighR`)],shin:[n(`shinL`),n(`shinR`)],foot:[n(`footL`),n(`footR`)],toe:[n(`toeL`),n(`toeR`)],knee:[n(`kneeL`),n(`kneeR`)],skirt:[n(`skirtL`),n(`skirtR`)],cannon:n(`cannon`),bladeBase:n(`bladeBase`),bladeP:n(`blade`),turret:n(`turret`),gun:n(`turretGun`),deck:n(`deck`),fa:[`L`,`R`].map(e=>[0,1,2,3].map(t=>n(`fa`+t+e))),fb:[`L`,`R`].map(e=>[0,1,2,3].map(t=>n(`fb`+t+e))),ta:[n(`taL`),n(`taR`)],tb:[n(`tbL`),n(`tbR`)],booster:[n(`boosterL`),n(`boosterR`)]},this.b.bladeP.scaleY=.001}plant(e){let t=Math.sin(e.vis.yaw),n=Math.cos(e.vis.yaw);for(let r of this.feet){let i=r.side*.8,a=r.side*.12;r.pos.set(e.vis.x+n*i+t*a,0,e.vis.z-t*i+n*a),r.pos.y=this.phys.ground(r.pos.x,r.pos.z,e.vis.y,1.2),r.yaw=e.vis.yaw,r.swing=-1,r.pitch=0,r.down=!0,r.cur.copy(r.pos)}this.phase=0}blend(e,t){if(t<=.001)return;let n=this.c;for(let r in e){let i=T4[r];n[i]+=(e[r]-n[i])*t}}add(e,t){this.c[T4[e]]+=t}sampleClip(e,t){let n=e.keys,r=n[0],i=n[n.length-1];for(let e=0;e<n.length-1;e++)if(t>=n[e][0]&&t<=n[e+1][0]){r=n[e],i=n[e+1];break}let a=i===r?1:a0((t-r[0])/(i[0]-r[0]||1)),o=this._clip||={};for(let e in o)delete o[e];for(let e in i[1])o[e]=G(r[1][e]===void 0?i[1][e]:r[1][e],i[1][e],a);return o}update(e,t){let n=this.c,r=this.w,i=e.robot,a=e.vis;this.time+=t,this.footfall.length=0;let o=Math.sin(a.yaw),s=Math.cos(a.yaw);this.vx=K(this.vx,e.body.vel.x,25,t),this.vz=K(this.vz,e.body.vel.z,25,t);let c=Math.hypot(this.vx,this.vz);this.speed=c;let l=this.vx*o+this.vz*s,u=this.vx*s-this.vz*o,d=e.body.grounded,f=e.dead,p=i.sliding>.45&&d?1:0;r.move=K(r.move,d&&!p?s0(.3,3.5,c):0,14,t),r.run=K(r.run,s0(7,15,c),9,t),r.air=K(r.air,+!d,d?18:12,t),r.slide=K(r.slide,p,12,t),r.aim=K(r.aim,e.aimW,16,t),r.shield=K(r.shield,+!!e.shieldOn,14,t),r.death=K(r.death,+!!f,2.6,t),r.victory=K(r.victory,+!!e.victory,6,t),r.slam=K(r.slam,+!!i.slam,20,t),r.heavy=K(r.heavy,0,3.2,t);let m=e.attack;if(r.melee=K(r.melee,+!!m,m?28:9,t),i.landImpulseVis>0){let e=i.landImpulseVis;this.crouch.kick(-W(e*.28,1,11)),e>34&&(r.heavy=1),i.landImpulseVis=0}this.crouch.step(t),this.recoil.step(t),this.hitP.step(t),this.hitR.step(t);let h=i.accX*o+i.accZ*s,g=i.accX*s-i.accZ*o;this.leanF=K(this.leanF,W(h*.0052,-.24,.26),8,t),this.leanS=K(this.leanS,W(g*.004+i.turn*c*.004,-.2,.2),8,t),this._feet(e,t,c,l,u,d,p);let _=this.time,v=Math.sin(_*1.5),y=Math.sin(_*.72);n.fill(0),this.blend({py:-.1+v*.014,px:y*.035,prz:y*.01,pry:.06,srx:.02+v*.012,sry:-.05+y*.03,trx:.015,hrx:.02-v*.012,hry:Math.sin(_*.31)*.22,uLx:.08,uLz:.24+v*.012,uLy:.12,fLx:-.5,hLx:0,cL:.75,uRx:.1,uRz:.26-v*.012,uRy:.12,fRx:-.62,cR:.75},1);let b=this.phase*r0,x=r.move,S=r.run;if(x>.001){let e=Math.cos(b),t=Math.cos(b*2-G(.5,1.5,S)),n=c>.5?W(l/c,-1,1):1;this.blend({py:G(-.2,-.46,S)-t*G(.055,.15,S),px:Math.sin(b)*G(.13,.05,S),prz:Math.sin(b)*G(.045,.06,S),pry:-e*G(.12,.2,S)*n,prx:.05*S,srx:G(.05,.24,S)*n,sry:e*G(.2,.42,S)*n,srz:-Math.sin(b)*G(.03,.05,S),trx:.03,hrx:-.12*S,hry:-e*.14*n,uLx:e*G(.42,.95,S)*n-.12*S,uLz:G(.2,.3,S),uLy:.1,fLx:G(-.45,-1.35,S)-Math.max(0,-e)*.3*S,cL:1,uRx:-e*G(.42,.95,S)*n-.12*S,uRz:G(.22,.3,S),uRy:.1,fRx:G(-.5,-1.35,S)-Math.max(0,e)*.3*S,cR:1},x)}if(this.blend({py:-1.35,pz:-.25,pry:.35,prx:-.1,srx:.22,sry:.25,srz:-.12,hrx:-.15,hry:-.4,uLx:.6,uLz:1,fLx:-.7,cL:1,uRx:-.75,uRz:.45,fRx:-.5,cR:.3},r.slide),r.air>.001){let t=s0(-8,10,e.body.vel.y);this.blend({py:0,srx:G(.12,-.02,t),hrx:G(.18,-.1,t),uLx:G(-.3,.35,t),uLz:G(1.05,.42,t),fLx:G(-.7,-.9,t),cL:.6,uRx:G(-.1,.35,t),uRz:G(1,.45,t),fRx:G(-.7,-.9,t),cR:.6},r.air)}if(r.slam>.001){let e=+(i.slam===2);this.slamK=K(this.slamK||0,e,22,t);let n=this.slamK;this.blend({srx:G(-.35,.6,n),uLx:G(-2.9,-1.1,n),uLz:.18,fLx:G(-.7,-.1,n),uRx:G(-2.9,-1.1,n),uRz:.18,fRx:G(-.7,-.1,n),cL:1.3,cR:1.3,hrx:.2},r.slam)}else this.slamK=0;if(this.blend({py:-1.5,srx:.62,trx:.1,uLx:-.75,uLz:.35,fLx:-.25,uRx:-.75,uRz:.35,fRx:-.25,cL:1.3,cR:1.3,hrx:-.25},a0(r.heavy)*+!!d),this.blend({uLx:-1.25,uLz:-.1,uLy:-.55,fLx:-1.25,cL:1.3,sry:-.18,srx:.1,py:-.35},r.shield*(1-r.melee)),m&&(this.lastAtk=this.sampleClip(v3[m.name],m.t)),r.melee>.001&&this.lastAtk&&(this.blend(this.lastAtk,r.melee),this.blend({cL:1.4,cR:1.2},r.melee)),this.blend({srx:-.14,sry:.1,hrx:-.18,uLx:-2.75,uLz:.28,fLx:-.2,uRx:.1,uRz:.45,fRx:-1.1,cL:1.4,cR:1.4,py:-.05},r.victory),r.death>.001){let e=a0(r.death),t=Math.sin(_*38)*.02*(1-e);this.blend({py:-2.35,pz:-.35,prx:.2,srx:.75+t,srz:.12,trx:.2,hrx:.55,hry:.2,uLx:-.35,uLz:.28,fLx:-.3,uRx:-.55,uRz:.2,fRx:-.35,cL:.4,cR:.4},e)}let C=1-r.death;this.add(`py`,W(this.crouch.x,-1.5,.25)*C),this.add(`srx`,(this.leanF+this.hitP.x+Math.max(0,-this.crouch.x)*.16-this.recoil.x*.05)*C),this.add(`srz`,(this.leanS+this.hitR.x)*C),this.add(`prz`,this.leanS*.4*C);let w=this.out,T=this.first?1:1-Math.exp(-30*t);this.first=!1;for(let e=0;e<n.length;e++)w[e]+=(n[e]-w[e])*T;let E=e=>w[T4[e]],D=this.b,ee=Math.min(this.feet[0].cur.y,this.feet[1].cur.y)-a.y;this.bodyY=K(this.bodyY,d?W(ee,-1.1,.4):0,14,t),D.pelvis.ap.set(E(`px`),E(`py`)+this.bodyY,E(`pz`)),this._set(D.pelvis,E(`prx`),E(`pry`),E(`prz`));let O=r.aim*W(c0(a.yaw,e.aimYaw),-.8,.8)*.5;this._set(D.spine,E(`srx`)-r.aim*e.aimPitch*.25,E(`sry`)*(1-r.aim*.7)+O,E(`srz`)),this._set(D.torso,E(`trx`),E(`try`),E(`trz`)),this._set(D.neck,0,0,0),n3.copy(D.pelvis.aq).multiply(D.spine.aq),t3.copy(n3).multiply(D.torso.aq),e3.copy(t3).invert();let k=c0(a.yaw,e.aimYaw),A=e.aimPitch;i3.set(Math.sin(k)*Math.cos(A),Math.sin(A),Math.cos(k)*Math.cos(A)).applyQuaternion(e3);let te=Math.max(r.aim,0),ne=Math.atan2(i3.x,i3.z),j=-Math.asin(W(i3.y,-1,1));this._set(D.head,G(E(`hrx`),W(j,-.6,.6),te),G(E(`hry`),W(ne,-1.1,1.1),te),E(`hrz`));for(let e=0;e<2;e++){let t=e?-1:1,n=e?`R`:`L`;E4.setFromEuler(r3.set(E(`u`+n+`x`),E(`u`+n+`y`)*t,E(`u`+n+`z`)*t));let a=E(`f`+n+`x`),o=E(`f`+n+`y`)*t;e===1&&r.aim>.001&&(l3.copy(i3).negate(),c3.set(1,0,0).addScaledVector(l3,-l3.x).normalize(),u3.crossVectors(c3,l3),p3.makeBasis(c3,l3,u3),e3.setFromRotationMatrix(p3),d3.set(1,0,0),e3.multiply(n3.setFromAxisAngle(d3,.1+this.recoil.x*.25)),E4.slerp(e3,r.aim),a=G(a,-.1-this.recoil.x*.35,r.aim),o*=1-r.aim),D.upper[e].aq.copy(E4),e3.identity().slerp(E4,.5),D.fender[e].aq.copy(e3),this._set(D.fore[e],a,o,0),this._set(D.hand[e],E(`h`+n+`x`),0,E(`h`+n+`z`)*t);let s=W(E(`c`+n),0,1.5);for(let n=0;n<4;n++)this._set(D.fa[e][n],0,0,-t*s*(.92+n*.05)),this._set(D.fb[e][n],0,0,-t*s*1.05);this._set(D.tb[e],0,0,-t*s*.5),this._set(D.skirt[e],W(-this.hipAngle(e)*.35,-.5,.35),0,t*(.05+r.slide*.3)),this._set(D.booster[e],(i.thrust>.1?.12:0)+r.move*r.run*.18,0,0),D.hood[e].ap.set(0,0,v*.004)}this._set(D.deck,W(-r.run*.28-r.air*.2,-.5,.1),0,0),this.armed=K(this.armed,+(e.aimW>.05),14,t),D.cannon.ap.set(0,.42*(1-this.armed)+this.recoil.x*.16,0),this.blade=K(this.blade,+!!e.bladeOn,e.bladeOn?26:12,t),D.bladeBase.ap.set(0,.45*(1-this.blade),0),D.bladeP.scaleY=Math.max(.001,this.blade),this.aimTurret(e,i3);for(let t of this.feet)this._leg(e,t);this._name(e,c,l,u,d)}aimTurret(e,t){let n=this.b,r=W(Math.atan2(t.x,t.z),-2.6,2.6),i=W(-Math.asin(W(t.y,-1,1)),-.7,.25);E4.setFromEuler(r3.set(0,r,0)),n.turret.aq.copy(E4),n.turret.uq.copy(E4),E4.setFromEuler(r3.set(i,0,0)),n.gun.aq.copy(E4),n.gun.uq.copy(E4)}hipAngle(e){return this.feet[e].hipA||0}_set(e,t,n,r){e.aq.setFromEuler(r3.set(t,n,r))}_feet(e,t,n,r,i,a,o){let s=e.vis,c=this.phys,l=Math.sin(s.yaw),u=Math.cos(s.yaw),d=n>1.1&&a&&!o&&!e.dead,f=3.2+n*.62,p=G(.62,.3,s0(4,20,n)),m=f/Math.max(n,1.6);d&&(this.phase=(this.phase+t/m)%1);let h=G(.78,.5,s0(5,18,n));for(let i of this.feet){let f=this.feet[1-i.i];if(!a||o||e.dead){let n=i.side*(o?1.05:e.dead?1:.72),r=o?i.side>0?1.75:-1.45:e.dead?i.side>0?.9:-1.2:i.side>0?.55:-.5,d=s.x+u*n+l*r,f=s.z-l*n+u*r,p=1-Math.exp(-(o||!a?30:6)*t);i.pos.x+=e.body.vel.x*t*+!e.dead,i.pos.z+=e.body.vel.z*t*+!e.dead,i.pos.x+=(d-i.pos.x)*p,i.pos.z+=(f-i.pos.z)*p,i.pos.y=a?c.ground(i.pos.x,i.pos.z,s.y,1.2):s.y,i.yaw=s.yaw+(o?i.side*.25:0),i.swing=-1,i.down=a,i.lift=K(i.lift,a?0:(i.side>0?.95:.35)*s0(-14,8,e.body.vel.y)+.12,12,t),i.pitch=K(i.pitch,a?0:.35,12,t),i.cur.copy(i.pos),i.cur.y+=i.lift,i.curPitch=i.pitch;continue}let g=-1;if(d){let t=(this.phase+(i.i?.5:0))%1;if(t>=p){g=(t-p)/(1-p),i.swing<0&&(i.from.copy(i.pos),i.fromYaw=i.yaw);let a=(1-g)*(1-p)*m,o=a+m*p*.5,l=s.yaw+W(e.robot.turn,-4,4)*a*.8,u=Math.sin(l),d=Math.cos(l),f=i.side*h,_=s.x+e.body.vel.x*o+d*f,v=s.z+e.body.vel.z*o-u*f,y=a0(g);i.pos.x=G(i.from.x,_,y),i.pos.z=G(i.from.z,v,y);let b=c.ground(i.pos.x,i.pos.z,s.y,1.3);i.pos.y=G(i.from.y,b,y),i.yaw=i.fromYaw+c0(i.fromYaw,l)*y,i.lift=Math.sin(Math.PI*g**.85)*G(.42,1.25,s0(4,20,n)),i.pitch=G(.75,0,s0(0,.45,g))-.28*s0(.55,.95,g)*(r>-.5)}else{i.swing>=0&&(this._step(e,i,n),i.pos.y=c.ground(i.pos.x,i.pos.z,s.y,1.3));let a=t/p;i.lift=0,i.pitch=a<.18?G(-.28,0,a/.18)*+(r>-.5):s0(.55,1,a)*.75}}else{let n=i.side*.8,r=i.side*.14,a=s.x+u*n+l*r,o=s.z-l*n+u*r,d=Math.hypot(a-i.pos.x,o-i.pos.z),p=Math.abs(c0(i.yaw,s.yaw));if(i.swing>=0?g=Math.min(1,i.swing+t/.26):(d>.55||p>.42)&&f.swing<0&&(g=0,i.from.copy(i.pos),i.fromYaw=i.yaw),g>=0){let n=a0(g);i.pos.x=G(i.from.x,a,n),i.pos.z=G(i.from.z,o,n),i.pos.y=G(i.from.y,c.ground(i.pos.x,i.pos.z,s.y,1.3),n),i.yaw=i.fromYaw+c0(i.fromYaw,s.yaw)*n,i.lift=Math.sin(Math.PI*g)*.34,i.pitch=K(i.pitch,0,12,t),g>=1&&(g=-1,this._step(e,i,3))}else i.lift=K(i.lift,0,16,t),i.pitch=K(i.pitch,0,10,t)}i.swing=g,i.down=g<0,i.cur.copy(i.pos),i.cur.y+=i.lift,i.curPitch=i.pitch}}_step(e,t,n){this.footfall.push({x:t.pos.x,y:t.pos.y,z:t.pos.z,k:i0(n/S4.sprint),side:t.side})}_leg(e,t){let n=this.b,r=t.i,i=e.vis,a=Math.sin(i.yaw),o=Math.cos(i.yaw),s=t.cur.x-i.x,c=t.cur.z-i.z,l=s*o-c*a,u=s*a+c*o,d=t.cur.y-i.y,f=c0(i.yaw,t.yaw),p=t.curPitch,m=p>=0?g3:_3;E4.setFromEuler(r3.set(p,f,0)),e3.setFromEuler(r3.set(0,f,0)),s3.copy(m).applyQuaternion(e3),i3.copy(m).applyQuaternion(E4),s3.sub(i3),s3.x+=l,s3.y+=d+.5,s3.z+=u-.05,o3.copy(n.thigh[r].rp).applyQuaternion(n.pelvis.aq).add(n.pelvis.rp).add(n.pelvis.ap),d3.subVectors(s3,o3);let h=d3.length();d3.multiplyScalar(1/(h||1));let g=h>3.585;g&&(h=3.585),h<.7&&(h=.7);let _=W((6.485-h*h)/(2*m3*h3),-1,1),v=Math.PI-Math.acos(_),y=W((m3*m3+h*h-h3*h3)/(2*m3*h),-1,1),b=Math.acos(y);f3.set(Math.sin(f*.6+t.side*.16),0,Math.cos(f*.6+t.side*.16)).applyQuaternion(n.pelvis.aq),f3.addScaledVector(d3,-f3.dot(d3)).normalize(),l3.copy(d3).multiplyScalar(-Math.cos(b)).addScaledVector(f3,-Math.sin(b)),c3.crossVectors(l3,f3).normalize(),u3.crossVectors(c3,l3),p3.makeBasis(c3,l3,u3),e3.setFromRotationMatrix(p3),n.thigh[r].aq.copy(n.pelvis.aq).invert().multiply(e3),a3.set(1,0,0),n.shin[r].aq.setFromAxisAngle(a3,v),e3.multiply(n.shin[r].aq),n.foot[r].aq.copy(e3).invert().multiply(E4),g&&(a3.set(1,0,0),n.foot[r].aq.multiply(n3.setFromAxisAngle(a3,.2))),this._set(n.toe[r],p>0&&t.lift<.05?-p*.9:W(-p*.2,-.2,.2),0,0),t.hipA=Math.atan2(-l3.z,l3.y),t.bend=v,this._set(n.knee[r],0,0,0),n.knee[r].ap.set(0,-v*.03,v*.05)}_name(e,t,n,r,i){let a=`idle`;e.dead?a=`destruction`:e.transform.active?a=`transformation`:e.victory?a=`victory`:e.attack?a=`melee`:e.robot.slam?a=`groundSlam`:i?this.w.heavy>.25?a=`heavyLanding`:this.crouch.x<-.28?a=`landing`:e.shieldOn?a=`shield`:Math.abs(this.hitP.x)>.12?a=`damage`:e.firing?a=`shooting`:e.aiming?a=`aiming`:this.w.slide>.5?a=`slide`:t>1.1?a=n<-1?`backward`:Math.abs(r)>Math.abs(n)*1.2?`strafing`:t>18?`sprint`:t>8.5?`run`:`walk`:Math.abs(e.robot.turn)>.5&&(a=`turning`):a=e.body.vel.y>1?`jump`:`falling`,this.state=a}},x3=[{t:.02,k:`unlock`,b:[`doorL`,`doorR`]},{t:.06,k:`servo`,b:[`roof`]},{t:.1,k:`spark`,b:[`carrierML`,`carrierMR`]},{t:.17,k:`servo`,b:[`thighL`,`thighR`]},{t:.24,k:`clank`,b:[`footL`,`footR`]},{t:.31,k:`servo`,b:[`spine`]},{t:.38,k:`plant`,b:[`footL`,`footR`]},{t:.46,k:`lock`,b:[`torso`]},{t:.52,k:`spark`,b:[`hoodL`,`hoodR`]},{t:.58,k:`servo`,b:[`foreL`,`foreR`]},{t:.64,k:`clank`,b:[`fenderL`,`fenderR`]},{t:.7,k:`visor`,b:[`head`]},{t:.785,k:`final`,b:[`torso`]}],S3=class{constructor(){this.tau=r4,this.dir=1,this.rate=0,this.active=!1,this.count=0,this.cool=0,this.events=[],this.glow=0}get k(){return i0(this.tau/r4)}get height(){let e=i0((this.tau-.12)/.4);return 3+(S4.height-3)*e}setForm(e){this.tau=e?r4:0,this.dir=e?1:-1,this.rate=0,this.active=!1,this.glow=0}start(e){let t=e?1:-1;this.active||(this.rate=t,this.count++),this.dir=t,this.active=!0}step(e){if(this.events.length=0,this.glow+=(+!!this.active-this.glow)*(1-Math.exp(-(this.active?30:5)*e)),!this.active)return;this.rate=u0(this.rate,this.dir,14*e);let t=this.tau;this.tau+=this.rate*e;for(let e of x3)(t<e.t&&this.tau>=e.t||t>=e.t&&this.tau<e.t)&&this.events.push(e);this.dir>0&&this.tau>=.8&&(this.tau=r4,this.active=!1,this.rate=0),this.dir<0&&this.tau<=0&&(this.tau=0,this.active=!1,this.rate=0)}},C3=new z(1,0,0),w3=new z(0,1,0),T3=26,E3=[{n:`wheelFL`,c:`carrierFL`,x:1.28,z:2.64,front:!0},{n:`wheelFR`,c:`carrierFR`,x:-1.28,z:2.64,front:!0},{n:`wheelML`,c:`carrierML`,x:1.31,z:-2.46},{n:`wheelMR`,c:`carrierMR`,x:-1.31,z:-2.46},{n:`wheelRL`,c:`carrierRL`,x:1.31,z:-3.86},{n:`wheelRR`,c:`carrierRR`,x:-1.31,z:-3.86}],e6=-1.23,t6=17,n6=2.4,r6=T3/102,i6=220/3.6,a6=172/3.6,o6=3.16,s6=5.8,c6=class{constructor(e){this.phys=e,this.wheels=E3.map(()=>({comp:0,prev:0,spin:0,contact:!0,slip:0,y:0})),this.reset()}reset(){this.steer=0,this.yawRate=0,this.throttle=0,this.brake=0,this.drift=0,this.pitch=0,this.roll=0,this.pr=0,this.rr=0,this.u=0,this.v=0,this.airTime=0,this.contacts=6,this.hitForce=0,this.landForce=0,this.boosting=!1,this.heave=0,this.accel=0,this.latAcc=0,this.handbrake=!1,this.reverse=!1}enter(e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw);this.u=e.vel.x*t+e.vel.z*n,this.v=e.vel.x*n-e.vel.z*t,this.yawRate=0,this.pitch=this.roll=this.pr=this.rr=0,this.airTime=e.grounded?0:.2,this.steer=0;for(let e of this.wheels)e.comp=e.prev=0}step(e,t,n,r){this.phys;let i=Math.sin(e.yaw),a=Math.cos(e.yaw),o=e.vel.x*i+e.vel.z*a,s=e.vel.x*a-e.vel.z*i,c=Math.abs(o),l=this.contacts>=2;this.hitForce=0,this.landForce=0;let u=W(t.moveY,-1,1),d=-W(t.moveX,-1,1);this.boosting=!!(t.boost&&r.canBoost&&u>=0&&o>-1),this.handbrake=!!t.handbrake;let f=.62/(1+(c/15)**1.35),p=d*f,m=(Math.abs(p)>Math.abs(this.steer)?3.4:5.2)*(.35+f);this.steer=u0(this.steer,p,m*n*1.6);let h=(this.boosting?i6:a6)*r.speed,g=0;if(this.reverse=!1,l?(this.boosting&&(g+=23*r.accel*(1-s0(h*.82,h,o))),u>0?g+=o<-.5?38*u:u*r.accel*15*(1-W(o/h,0,1)**2.2)*(.72+.28*s0(0,6,o)):u<0&&(o>.6?g-=36*-u:(g-=13*-u*(1-W(-o/14,0,1)),this.reverse=!0)),g-=o*.045+Math.sign(o)*(u===0&&!this.boosting?2.6:.35)*Math.min(1,c),this.handbrake&&(g-=Math.sign(o)*Math.min(11,c*3)),o>h&&(g-=(o-h)*.9),g-=Math.sin(this.pitch)*T3*.35):this.boosting&&(g+=7),o+=g*n,Math.abs(o)<.25&&u===0&&!this.boosting&&(o=K(o,0,12,n)),this.accel=K(this.accel,g,10,n),l){let e=this.handbrake?11:26,t=o*Math.tan(this.steer)/s6,r=e/Math.max(c,6),i=Math.abs(t)>r?r/Math.abs(t):1;t*=i,this.handbrake&&c>7&&(t=W(o*Math.tan(d*.5)/s6,-1.75,1.75)*s0(5,16,c)),this.yawRate=K(this.yawRate,t,this.handbrake?4.2:9.5,n);let a=this.yawRate*o6*+!this.handbrake-s,l=(this.handbrake?9:44)*n;s+=W(a*(1-Math.exp(-(this.handbrake?1.5:11)*n)),-l,l),this.latAcc=K(this.latAcc,o*this.yawRate,8,n)}else this.yawRate=K(this.yawRate,d*.9,1.6,n),this.latAcc=K(this.latAcc,0,4,n);let _=l?Math.abs(s-this.yawRate*o6*.4):0;this.drift=K(this.drift,s0(3,10,_)*s0(4,10,c)+(this.handbrake&&c>8?.35:0),8,n);let v=Math.sin(e.yaw+this.yawRate*n),y=Math.cos(e.yaw+this.yawRate*n);e.yaw+=this.yawRate*n;let b=o*i+s*a,x=o*a-s*i;this.handbrake||!l?(e.vel.x=b,e.vel.z=x):(e.vel.x=o*v+s*y,e.vel.z=o*y-s*v);let S=Math.hypot(e.vel.x,e.vel.z)*n,C=Math.max(1,Math.ceil(S/.8));for(let t=0;t<C;t++)e.pos.x+=e.vel.x*n/C,e.pos.z+=e.vel.z*n/C,this.collide(e,1);this._suspend(e,n,u,d);let w=Math.sin(e.yaw),T=Math.cos(e.yaw);this.u=e.vel.x*w+e.vel.z*T,this.v=e.vel.x*T-e.vel.z*w;for(let e=0;e<6;e++){let t=this.wheels[e],r=this.u/.62;this.handbrake&&!E3[e].front&&l?r*=.12:u>.5&&l&&Math.abs(this.u)<9&&!E3[e].front&&(r+=9*(1-Math.abs(this.u)/9)),t.spin+=r*n}}collide(e,t){let n=this.phys,r=this._t||={x:0,z:0},i=Math.sin(e.yaw),a=Math.cos(e.yaw);for(let o of t>.05?[2.9,-.3,-3.3]:[0]){let s=o*t;r.x=e.pos.x+i*s,r.z=e.pos.z+a*s;let c=r.x,l=r.z,u=e.pos.y+Math.sin(this.pitch)*s,d=Math.max(e.pos.y-.4,n.ground(r.x,r.z,u,1.1));if(n.resolve(r,1.5,d,d+3,.75)<=0)continue;let f=r.x-c,p=r.z-l;e.pos.x+=f,e.pos.z+=p;let m=Math.hypot(f,p)||1,h=f/m,g=p/m,_=e.vel.x*h+e.vel.z*g;if(_<0){let t=1+.18*s0(8,30,-_);if(e.vel.x-=h*_*t,e.vel.z-=g*_*t,e.vel.x*=.95,e.vel.z*=.95,this.hitForce=Math.max(this.hitForce,-_),this.hitX=e.pos.x+i*s-h*1.5,this.hitZ=e.pos.z+a*s-g*1.5,this.hitNx=h,this.hitNz=g,this.hitBox=n.pushBox,o>0){let e=a*h-i*g;this.yawRate+=W(e*-_*.05,-1.2,1.2)}else if(o<0){let e=a*h-i*g;this.yawRate-=W(e*-_*.03,-.8,.8)}}}}_suspend(e,t,n,r){let i=this.phys,a=Math.sin(e.yaw),o=Math.cos(e.yaw),s=t/2,c=e.pos.y+e6*Math.sin(this.pitch),l=e.vel.y,u=0,d=0,f=l;for(let t=0;t<2;t++){let r=-26,f=0,p=0;d=u=0;let m=Math.sin(this.pitch),h=Math.sin(this.roll);for(let n=0;n<6;n++){let s=E3[n],g=this.wheels[n],_=s.z-e6;if(t===0){let t=e.pos.x+a*s.z+o*s.x,n=e.pos.z+o*s.z-a*s.x;g.y=i.ground(t,n,c+_*m+.2,1)}let v=c+_*m+s.x*h,y=g.y-v,b=y+r6;if(g.contact=b>0,b>0){u++;let e=-(l+_*this.pr+s.x*this.rr),t=t6*b+n6*e;y>.22&&(t+=(y-.22)*160),t<0&&(t=0),r+=t,f+=t*_,p+=t*s.x}y>d&&(d=y),g.comp=W(y,-.26,.24)}let g=+(u>0);l+=r*s,this.pr+=(f/8.2+g*W(this.accel,-30,30)*.055)*s,this.rr+=(p/1.35+g*W(this.latAcc,-30,30)*.42)*s;let _=g?2.2:.8;this.pr-=this.pr*_*s,this.rr-=this.rr*_*s,g||(this.pr+=(-this.pitch*2.2-n*1.5)*s,this.rr+=-this.roll*6*s),c+=l*s,this.pitch+=this.pr*s,this.roll+=this.rr*s,d>.42&&(c+=d-.42,l<0&&(l*=.35)),this.pitch=W(this.pitch,-.62,.62),this.roll=W(this.roll,-.32,.32),Math.abs(this.roll)>=.32&&(this.rr*=.2)}u>=2?(this.airTime>.35&&(this.landForce=Math.max(0,-f)),this.airTime=0):this.airTime+=t,this.contacts=u,e.grounded=u>=2,e.vel.y=l,e.pos.y=c-e6*Math.sin(this.pitch)}apply(e,t){for(let n=0;n<6;n++){let r=E3[n],i=this.wheels[n],a=e.bone(r.n),o=e.bone(r.c);r.x,a.uq.setFromAxisAngle(C3,i.spin%(Math.PI*2)),a.aq.copy(a.uq),i.vis=K(i.vis||0,i.comp,30,t),r.front?(o.uq.setFromAxisAngle(w3,this.steer),o.up.set(0,i.vis,0)):o.up.set(0,0,-i.vis)}}},l6=new dn,u6=new hr(0,0,0,`YXZ`),d6=new z,f6=new z(1,1,1),p6=new z,m6=class{constructor(e){this.phys=e,this.rig=new x4,this.anim=new b3(this.rig,e),this.transform=new S3,this.vehicle=new c6(e),this.robot=new C4(e),this.robot.landImpulseVis=0,this.body={pos:new z,vel:new z,yaw:0,grounded:!0},this.prev={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.vis={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.cmd={moveX:0,moveY:0,camYaw:0,sprint:!1,boost:!1,handbrake:!1,jumpPressed:!1,jumpHeld:!1,aim:!1},this.mods={speed:1,accel:1,move:1,canBoost:!0,canAct:!0,faceYaw:null,height:S4.height},this.level={armor:0,speed:0,weapon:0},this.events=[],this.reset()}get isRobot(){return this.transform.dir>0}get maxHp(){return 100+this.level.armor*22}get maxArmor(){return 80+this.level.armor*20}get speed(){return Math.hypot(this.body.vel.x,this.body.vel.z)}reset(e=0,t=0,n=0,r=!0){this.body.pos.set(e,this.phys.ground(e,t,3,3),t),this.body.vel.set(0,0,0),this.body.yaw=n,this.body.grounded=!0,this.vehicle.reset(),this.robot.reset(),this.transform.setForm(r),this.hp=this.maxHp,this.armor=this.maxArmor,this.energy=100,this.boost=100,this.heat=0,this.overheat=!1,this.ult=0,this.ultT=0,this.sinceHit=99,this.sinceShield=99,this.dead=!1,this.victory=!1,this.attack=null,this.combo=0,this.comboT=0,this.aimYaw=n,this.aimPitch=0,this.aimW=0,this.aiming=!1,this.firing=!1,this.fireHold=0,this.shieldOn=!1,this.bladeOn=!1,this.bladeT=0,this.shiftT=0,this.denied=0,this.flash=0,this.dashT=0,this.invuln=0,this.safe={x:e,z:t,yaw:n},this._store(),Object.assign(this.vis,this.prev),this.anim.first=!0,this.anim.plant(this)}teleport(e,t,n){this.body.pos.set(e,this.phys.ground(e,t,3,3),t),this.body.vel.set(0,0,0),this.body.yaw=n,this._store(),Object.assign(this.vis,this.prev),this.anim.plant(this),this.vehicle.enter(this.body)}_store(){let e=this.body,t=this.prev;t.x=e.pos.x,t.y=e.pos.y,t.z=e.pos.z,t.yaw=e.yaw,t.pitch=this.vehicle.pitch,t.roll=this.vehicle.roll}clearance(){let e=this.body.pos;for(let[t,n]of[[0,0],[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]])if(this.phys.ceiling(e.x+t,e.z+n,e.y+2.2)<e.y+S4.height+.35)return!1;return!0}toggleForm(){if(this.dead)return!1;let e=!this.isRobot;if(e&&!this.clearance())return this.denied=1,this.events.push(`denied`),!1;let t=this.speed;return this.transform.start(e),e?(this.robot.enter(this.body),this.anim.plant(this),this.shiftT=t>100/3.6?1.5:0):(this.vehicle.enter(this.body),this.attack=null,this.robot.slam=0,this.shiftT=0),this.events.push(e?`toRobot`:`toTruck`),!0}startAttack(e){this.attack={name:e,t:0,hits:new Set,len:y3[e].len},this.bladeOn=!0,this.bladeT=1.4,this.events.push(e)}step(e){this._store();let t=this.body,n=this.mods,r=this.transform;n.speed=1+(this.ultT>0?.22:0),n.accel=(1+this.level.speed*.09)*(this.ultT>0?1.25:1),n.move=1+this.level.speed*.04,n.canBoost=this.boost>1&&!this.boostLock,n.canAct=!this.dead,n.height=r.active?r.height:S4.height,r.step(e);let i=this.cmd;if((this.dead||this.victory)&&(i.moveX=i.moveY=0,i.sprint=i.boost=i.jumpPressed=i.jumpHeld=i.handbrake=!1),this.isRobot){let a=this.attack?this.attackYaw:this.aimW>.3||this.shieldOn?this.aimYaw:null;n.faceYaw=this.dead?null:a,this.attack&&(i.sprint=!1),t.vel.y,this.robot.step(t,i,e,n),r.active&&this.vehicle.collide(t,1-i0(r.tau/.35)),r.active&&r.dir>0&&r.tau<.8*.75&&!this.clearance()&&(r.start(!1),this.vehicle.enter(t),this.denied=1,this.events.push(`denied`)),this.robot.landImpulse>0&&(this.robot.landImpulseVis=this.robot.landImpulse,this.landed=this.robot.landImpulse,this.robot.slam===2?(this.events.push(`slam`),this.robot.slam=0,this.robot.landImpulseVis=45):this.events.push(this.robot.landImpulse>34?`heavyLand`:`land`),this.robot.slam=0),this.robot.jumped===1?this.events.push(`jump`):this.robot.jumped===2&&this.events.push(`jet`),this.vehicle.boosting=!1,this.vehicle.latAcc=K(this.vehicle.latAcc,0,6,e),this.vehicle.drift=K(this.vehicle.drift,0,6,e),this.vehicle.pitch=K(this.vehicle.pitch,0,9,e),this.vehicle.roll=K(this.vehicle.roll,0,9,e);for(let t of this.vehicle.wheels)t.spinV=K(t.spinV||0,0,1.6,e),t.spin+=t.spinV*e,t.comp=K(t.comp,0,8,e)}else{this.vehicle.step(t,i,e,n),this.vehicle.landForce>5&&this.events.push(`truckLand`),this.vehicle.hitForce>6&&this.events.push(`crash`);for(let e of this.vehicle.wheels)e.spinV=this.vehicle.u/.62;this.robot.sliding=0,this.robot.thrust=0}if(this.sinceHit+=e,this.invuln=Math.max(0,this.invuln-e),this.vehicle.boosting?(this.boost=Math.max(0,this.boost-17*e),this.boost<=1&&(this.boostLock=!0)):this.boost=Math.min(100,this.boost+13*e),this.boostLock&&this.boost>22&&(this.boostLock=!1),this.shieldOn?(this.energy=Math.max(0,this.energy-13*e),this.sinceShield=0,this.energy<=0&&(this.shieldOn=!1,this.shieldLock=1.6,this.events.push(`shieldBreak`))):(this.sinceShield+=e,this.sinceShield>1.3&&(this.energy=Math.min(100,this.energy+20*e))),this.shieldLock=Math.max(0,(this.shieldLock||0)-e),this.heat=Math.max(0,this.heat-(this.overheat?38:this.firing?9:30)*e),this.overheat&&this.heat<=0&&(this.overheat=!1),this.sinceHit>6&&!this.dead&&(this.armor=Math.min(this.maxArmor,this.armor+9*e)),this.ultT>0&&(this.ultT-=e,this.ultT<=0&&this.events.push(`ultEnd`)),this.shiftT=Math.max(0,this.shiftT-e),this.comboT-=e,this.comboT<=0&&(this.combo=0),this.attack&&(this.attack.t+=e,this.attack.t>=this.attack.len&&(this.attack=null)),this.bladeT>0&&(this.bladeT-=e,this.bladeT<=0&&(this.bladeOn=!1)),this.fireHold=Math.max(0,this.fireHold-e),t.grounded&&t.pos.y>-.5&&!this.phys.isWater(t.pos.x,t.pos.z)&&(this.safeT=(this.safeT||0)+e,this.safeT>.6&&(this.safeT=0,this.safe.x=t.pos.x,this.safe.z=t.pos.z,this.safe.yaw=t.yaw)),t.pos.y<-7){this.events.push(`splash`);let e=this.safe;this.teleport(e.x,e.z,e.yaw)}}render(e,t){let n=this.body,r=this.prev,i=this.vis;i.x=G(r.x,n.pos.x,e),i.y=G(r.y,n.pos.y,e),i.z=G(r.z,n.pos.z,e),i.yaw=r.yaw+c0(r.yaw,n.yaw)*e,i.pitch=G(r.pitch,this.vehicle.pitch,e),i.roll=G(r.roll,this.vehicle.roll,e);let a=this.transform;a.k;let o=this.rig,s=!this.dead&&!this.attack&&(this.aiming||this.fireHold>0)&&this.isRobot&&!this.shieldOn?1:0;this.aimW=K(this.aimW,s,s?18:7,t),a.tau>0?this.anim.update(this,t):(u6.set(-i.pitch,i.yaw,i.roll),l6.setFromEuler(u6).invert(),p6.set(Math.sin(this.aimYaw)*Math.cos(this.aimPitch),Math.sin(this.aimPitch),Math.cos(this.aimYaw)*Math.cos(this.aimPitch)).applyQuaternion(l6),this.anim.aimTurret(this,p6),this.anim.state=`vehicle`,this.anim.footfall.length=0),this.vehicle.apply(o,t);let c=1-i0(a.tau/.5);u6.set(-i.pitch*c,i.yaw,i.roll*c),l6.setFromEuler(u6),o.root.compose(d6.set(i.x,i.y,i.z),l6,f6),o.pose(a.tau,+!!n.grounded);let l=o.palette,u=o.uniforms,d=this.anim.time,f=+(this.ultT>0);this.odV=K(this.odV||0,f,6,t);let p=i0((a.tau-.66)/.1)*(this.dead?Math.max(0,.3-this.anim.w.death):1),m=1+Math.sin(d*2.2)*.12;l.glow(o2.VISOR,(.1+3.1*p)*(1+this.odV*.8)),l.glow(o2.REACTOR,(.4+3*i0((a.tau-.42)/.2))*m*(this.dead?.1:1)*(1+this.odV*1.4)),l.glow(o2.CYAN,(2.2+a.glow*3+this.odV*3.5)*(this.dead?.1:1)),l.glow(o2.HEAD,this.dead?0:this.lights?9:3.2);let h=!this.isRobot&&(this.cmd.moveY<0&&this.vehicle.u>.6||this.cmd.handbrake);l.glow(o2.BRAKE,h?7:this.lights?2.2:1),this.thr=K(this.thr||0,this.vehicle.boosting?1:this.robot.thrust>.05?this.robot.thrust:0,14,t),l.glow(o2.THRUST,.5+this.thr*16),l.glow(o2.PLASMA,7+this.odV*5),this.flash=K(this.flash,0,11,t),u.uFlash.value.w=this.flash;let g=Math.max(a.glow*1.6,this.odV*(1.5+Math.sin(d*9)*.35));u.uSeam.value.set(G(.06,1,this.odV),G(.75,.35,this.odV),G(1,.05,this.odV),g)}hurtPose(e,t,n){let r=Math.sin(this.vis.yaw),i=Math.cos(this.vis.yaw);this.anim.hitP.kick(W((e*r+t*i)*n,-4,4)),this.anim.hitR.kick(W(-(e*i-t*r)*n,-4,4))}},h6=[`STANDARD`,`ACTION`,`CINEMATIC`,`COCKPIT`],g6=[[12.5,2.9,12.2,6.7,2.5,60],[9.2,2.6,8.4,6.9,2.3,64],[19,3.6,19.5,6.2,1.2,50],[0,0,7.4,7.2,1.9,72]],_6=new z,v6=new z,y6=new z,b6=new z,x6=new z,S6=new dn,C6=new hr(0,0,0,`YXZ`),w6=class{constructor(e){this.cam=new lf(60,16/9,.3,3200),this.phys=e,this.mode=0,this.yaw=0,this.pitch=-.1,this.dist=12,this.fov=60,this.roll=0,this.height=5,this.shoulder=2,this.boom=12,this.pivot=new z,this.shakeAmt=0,this.shakeT=0,this.lockT=0,this.kick=new f0(180,20),this.shakeScale=1,this.look=new z,this.dir=new z(0,0,1),this.ahead=0,this.cine=null,this.blendIn=1,this.zoom=1,this.aimK=0,this.cock=0}next(){return this.mode=(this.mode+1)%h6.length,h6[this.mode]}shake(e){this.shakeAmt=Math.min(.9,Math.max(this.shakeAmt,e))}snap(e){this.yaw=e.body.yaw,this.pitch=-.12,this.pivot.set(e.body.pos.x,e.body.pos.y+4,e.body.pos.z),this.boom=this.dist=12,this.first=!0}update(e,t,n,r){let i=a0(e.transform.k),a=g6[this.mode],o=e.vis,s=e.body.vel.x,c=e.body.vel.z,l=Math.hypot(s,c),u=1-i;this.zoom=W(this.zoom+t.wheel*.08,.7,1.6);let d=this.aimK=K(this.aimK,t.down.aim&&i>.5?1:0,12,n),f=G(1,.6,d);this.yaw-=t.mx*f,this.pitch=W(this.pitch-t.my*f,-1.05,.62);let p=t.time-t.lastLook,m=t.down.aim&&u>.5;if(u>.3&&p>.9){let t=l>6&&e.vehicle.u>0?Math.atan2(s,c):o.yaw,r=o.yaw+W(c0(o.yaw,t),-.7,.7)*.55,i=s0(.9,1.7,p)*s0(.5,9,l)*u;this.yaw=l0(this.yaw,r,4.2*i,n),this.pitch=K(this.pitch,-.13,2.4*i,n)}let h=s0(8,60,l)*u,g=G(a[1],a[3],i),_=G(a[0]+h*3.2-+!!e.vehicle.boosting,a[2],i)*this.zoom*G(1,.62,d)+Math.sin(Math.PI*e.transform.k)*2.2;this.height=K(this.height,g,9,n),this.dist=K(this.dist,_,6,n),this.shoulder=K(this.shoulder,a[4]*i*G(1,1.15,d),8,n),this.ahead=K(this.ahead,h*3.4,3,n);let v=G(28,22,i);x6.set(o.x+Math.sin(o.yaw)*this.ahead,o.y+this.height+(i>.5&&e.anim.out?e.anim.out[1]*.35:0),o.z+Math.cos(o.yaw)*this.ahead),this.first&&=(this.pivot.copy(x6),!1),this.pivot.x+=o.x-(this.lx===void 0?o.x:this.lx),this.pivot.z+=o.z-(this.lz===void 0?o.z:this.lz),this.lx=o.x,this.lz=o.z,this.pivot.x=K(this.pivot.x,x6.x,v,n),this.pivot.z=K(this.pivot.z,x6.z,v,n),this.pivot.y=K(this.pivot.y,x6.y,e.body.grounded?9:14,n);let y=this.yaw+(m?Math.PI:0);C6.set(-this.pitch,y,0),S6.setFromEuler(C6),_6.set(0,0,1).applyQuaternion(S6),v6.set(-Math.cos(y),0,Math.sin(y)),this.dir.copy(_6),y6.copy(this.pivot);let b=this.shoulder;if(b>.05){let e=this.phys.raycast(y6.x,y6.y,y6.z,v6.x,0,v6.z,b+.6,0);e&&(b=Math.max(0,e.d-.6))}y6.addScaledVector(v6,b);let x=this.dist,S=this.phys.raycast(y6.x,y6.y,y6.z,-_6.x,-_6.y,-_6.z,x+.8,.45);S&&(x=Math.max(1.2,S.d-.35)),this.boom=x<this.boom?K(this.boom,x,40,n):K(this.boom,x,5,n),this.boom>x+.4&&(this.boom=x+.4),b6.copy(y6).addScaledVector(_6,-this.boom);let C=this.phys.ground(b6.x,b6.z,b6.y+.4,.2)+.7;b6.y<C&&(b6.y=C),this.cock=K(this.cock,+(this.mode===3&&u>.96),10,n),this.cam.position.copy(b6),this.kick.step(n),C6.set(this.pitch-this.kick.x*.01,y+Math.PI,0),this.cam.quaternion.setFromEuler(C6),this.cock>.001&&(e.rig.point(`torso`,0,1.32,.52,x6),this.cam.position.lerp(x6,this.cock)),this.shakeAmt=K(this.shakeAmt,0,7,n),this.shakeT+=n*34;let w=this.shakeAmt*this.shakeScale,T=this.shakeT;w>.002&&(this.cam.position.x+=Math.sin(T*1.3)*w*.32,this.cam.position.y+=Math.sin(T*1.7+1)*w*.32,this.roll+=Math.sin(T*1.1+2)*w*.004),this.roll=K(this.roll,-W(e.vehicle.latAcc,-30,30)*.0011*u,5,n),this.cam.rotateZ(this.roll);let E=a[5]+h*15+(e.vehicle.boosting&&u>.5?7:0)-d*14+(e.robot.sprinting&&i>.5?5:0);this.fov=K(this.fov,E,5,n),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix()),this.cam.updateMatrixWorld()}},T6={KeyW:`up`,ArrowUp:`up`,KeyS:`down`,ArrowDown:`down`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,KeyF:`transform`,ShiftLeft:`sprint`,ShiftRight:`sprint`,Space:`jump`,KeyE:`melee`,KeyQ:`shield`,KeyR:`ultimate`,KeyC:`camera`,KeyM:`map`,Escape:`pause`,KeyP:`pause`,KeyN:`night`,Enter:`confirm`},E6=class{constructor(e){this.el=e,this.down={},this.pressed={},this.mx=0,this.my=0,this.wheel=0,this.sens=1,this.invert=!1,this.enabled=!1,this.locked=!1,this.touch={x:0,y:0,active:!1},this.isTouch=matchMedia(`(pointer: coarse)`).matches||`ontouchstart`in window&&navigator.maxTouchPoints>0&&!matchMedia(`(pointer: fine)`).matches,this.lastLook=-10,this.time=0,addEventListener(`keydown`,e=>{let t=T6[e.code];t&&(this.enabled&&(e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),e.repeat||this.press(t))}),addEventListener(`keyup`,e=>{let t=T6[e.code];t&&this.release(t)}),addEventListener(`blur`,()=>{this.down={}}),e.addEventListener(`mousedown`,e=>{this.enabled&&(!this.locked&&!this.isTouch&&this.lock(),this.press(e.button===2?`aim`:e.button===0?`fire`:`melee`))}),addEventListener(`mouseup`,e=>this.release(e.button===2?`aim`:e.button===0?`fire`:`melee`)),addEventListener(`contextmenu`,e=>{this.enabled&&e.preventDefault()}),addEventListener(`mousemove`,e=>{this.enabled&&(this.locked||e.buttons&3)&&this.look(e.movementX*.0023,e.movementY*.0021)}),addEventListener(`wheel`,e=>{this.enabled&&(this.wheel+=Math.sign(e.deltaY))},{passive:!0}),document.addEventListener(`pointerlockchange`,()=>{let t=this.locked;this.locked=document.pointerLockElement===e,t&&!this.locked&&this.enabled&&this.onUnlock&&this.onUnlock()})}lock(e=!0){if(this.isTouch)return;clearTimeout(this.rl);let t=()=>{e&&(this.rl=setTimeout(()=>{this.enabled&&!this.locked&&this.lock(!1)},1350))};try{let e=this.el.requestPointerLock();e&&e.catch&&e.catch(t)}catch{t()}}unlock(){document.pointerLockElement&&document.exitPointerLock()}press(e){this.down[e]||(this.pressed[e]=!0),this.down[e]=!0}release(e){this.down[e]=!1}look(e,t){this.mx+=e*this.sens,this.my+=t*this.sens*(this.invert?-1:1),this.lastLook=this.time}hit(e){return!!this.pressed[e]}get x(){return+!!this.down.right-!!this.down.left||this.touch.x}get y(){return+!!this.down.up-!!this.down.down||this.touch.y}endFrame(e){this.pressed={},this.mx=0,this.my=0,this.wheel=0,this.time+=e}clear(){this.down={},this.pressed={},this.mx=this.my=0,this.touch.x=this.touch.y=0}},eb=2600,tb=220,nb=900,rb=new z;new z,new V;var ib=(e=1)=>(Math.random()*2-1)*e,Q={cyan:[.12,.8,1],orange:[1,.42,.08],hot:[1,.72,.36],red:[1,.12,.06],white:[1,1,1],violet:[.6,.3,1],green:[.2,1,.55]},ab=class{constructor(e){this.scene=e,this.q=1,this.time=q.uTime,this._particles(),this._streaks(),this._tele(),this._marks(),this._lights(),this.shields=[],this.sn0=this.tn0=0,this.trail=new sb(e,26),this.boost=[new sb(e,34),new sb(e,34)],this.pulse={t:1,d:1}}_particles(){let e=new _f;e.setAttribute(`position`,new eo([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=(t,n)=>{let r=new cc(new Float32Array(eb*n),n).setUsage(bt);return e.setAttribute(t,r),r};this.pA=t(`aP`,4),this.pV=t(`aV`,4),this.pS=t(`aS`,4),this.pC=t(`aC`,4),this.pF=t(`aF`,4);for(let e=0;e<eb;e++)this.pA.array[e*4+3]=-99;e.instanceCount=eb,this.head=0,this.dirtyA=0,this.count=0;let n=new Cu({uniforms:{uTime:q.uTime,uNoise:q.uNoise,amb:{value:new H(1,1,1)}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 aP, aV, aS, aC, aF; uniform float uTime; varying vec2 vU; varying vec4 vC; varying vec4 vK;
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
        }`,fragmentShader:`uniform sampler2D uNoise; uniform vec3 amb; uniform float uTime; varying vec2 vU; varying vec4 vC; varying vec4 vK;
        void main(){
          int kd = int( vK.x + 0.5 ); float k = vK.y, r = length( vU ); float a = 0.0; vec3 c = vC.rgb; float add = vK.z;
          if ( kd == 0 ) { float n = texture2D( uNoise, vU * 0.17 + vec2( vK.w * 0.31, vK.w * 0.17 + k * 0.10 ) ).r, m = texture2D( uNoise, vU * 0.42 - vec2( vK.w, k * 0.2 ) ).g; float e = ( 1.0 - r ) * 1.5 + ( n - 0.5 ) * 1.7 + ( m - 0.5 ) * 0.5 - k * 0.55; a = smoothstep( 0.05, 0.85, e ) * smoothstep( 1.0, 0.75, r ) * smoothstep( 0.0, 0.08, k ) * ( 1.0 - k ); c *= amb * ( 0.72 + 0.42 * vU.y * 0.5 + 0.5 * n ); }
          else if ( kd == 1 ) { a = smoothstep( 1.0, 0.0, abs( vU.x ) ) * smoothstep( 1.0, 0.2, abs( vU.y ) ) * ( 1.0 - k * k ); }
          else if ( kd == 2 ) { float n = texture2D( uNoise, vU * 0.21 + vec2( vK.w, vK.w * 0.7 - k * 0.25 ) ).r, m = texture2D( uNoise, vU * 0.55 + vK.w ).g; float h = ( 1.0 - r * r ) * 1.35 + ( n - 0.5 ) * 2.0 + ( m - 0.5 ) * 0.7 - k * 1.25; a = smoothstep( 0.0, 0.5, h ) * smoothstep( 1.0, 0.7, r ); c = mix( vC.rgb * vec3( 0.55, 0.16, 0.05 ), mix( vC.rgb, vec3( 1.0, 0.86, 0.6 ), 0.55 ) * 1.6, smoothstep( 0.15, 1.1, h ) ); add = mix( add, 0.25, k ); }
          else if ( kd == 3 ) { a = pow( max( 1.0 - r, 0.0 ), 2.4 ) * ( 1.0 - k ) * ( 1.0 - k ); }
          else if ( kd == 4 || kd == 6 ) { float w = mix( 0.30, 0.05, k ); a = ( smoothstep( w, 0.0, abs( r - 0.92 + w * 0.5 ) ) + 0.12 * smoothstep( 1.0, 0.2, r ) ) * ( 1.0 - k ) * step( r, 1.0 ); }
          else { a = step( abs( vU.x ), 0.8 ) * step( abs( vU.y ), 0.8 ) * smoothstep( 1.0, 0.8, k ); c *= amb * ( 0.7 + 0.5 * vU.y ); }
          a *= min( vC.a, 1.0 ); if ( a < 0.004 ) discard; float I = max( vC.a, 1.0 ); gl_FragColor = vec4( c * I * a, a * ( 1.0 - add ) );
        }`});this.pm=n;let r=this.points=new vs(e,n);r.frustumCulled=!1,r.renderOrder=30,r.name=`particles`,this.scene.add(r)}p(e,t,n,r,i,a,o,s,c,l,u,d,{drag:f=0,grav:p=0,add:m=0,spin:h=0,rot:g=Math.random()*6.28}={}){let _=this.head;this.head=(_+1)%eb;let v=_*4,y=this.pA.array,b=this.pV.array,x=this.pS.array,S=this.pC.array,C=this.pF.array;y[v]=t,y[v+1]=n,y[v+2]=r,y[v+3]=this.time.value,b[v]=i,b[v+1]=a,b[v+2]=o,b[v+3]=s,x[v]=c,x[v+1]=l,x[v+2]=g,x[v+3]=e,S[v]=u[0],S[v+1]=u[1],S[v+2]=u[2],S[v+3]=d,C[v]=f,C[v+1]=p,C[v+2]=m,C[v+3]=h,this.dirtyA++}n(e){return Math.max(1,Math.round(e*this.q))}sparks(e,t,n,r,i,a,o,s=16,c=Q.hot,l=.05){for(let u=this.n(o);u--;)this.p(1,e,t,n,r*s*.6+ib(s*.7),i*s*.6+ib(s*.6)+s*.25,a*s*.6+ib(s*.7),.25+Math.random()*.5,l,.022,c,5+Math.random()*5,{drag:1.6,grav:26,add:1})}dust(e,t,n,r,i=2,a=[.52,.49,.44],o=.4,s=1.6,c=3){for(let l=this.n(r);l--;)this.p(0,e+ib(i*.4),t+Math.random()*.4,n+ib(i*.4),ib(c),Math.random()*s,ib(c),.8+Math.random()*.9,i*.5,i*(1.4+Math.random()),a,o,{drag:1.8,spin:ib(.8)})}smoke(e,t,n,r,i=1.6,a=[.16,.16,.17],o=.55,s=2.4){this.p(0,e,t,n,ib(.8),s,ib(.8),i,r*.5,r*1.9,a,o,{drag:.7,spin:ib(.6)})}glow(e,t,n,r,i,a,o=3){this.p(3,e,t,n,0,0,0,i,r,r*.7,a,o,{add:1})}ring(e,t,n,r,i,a,o=3,s=!0){this.p(s?4:6,e,t,n,0,0,0,i,r*.1,r,a,o,{add:1})}debris(e,t,n,r,i=12,a=[.18,.18,.19],o=.22){for(let s=this.n(r);s--;)this.p(5,e,t,n,ib(i),i*(.3+Math.random()*.8),ib(i),.9+Math.random()*.8,o*(.5+Math.random()),o*(.4+Math.random()*.5),a,1,{drag:.5,grav:28,spin:ib(12)})}muzzle(e,t,n,r,i,a,o=Q.cyan,s=1){this.p(3,e,t,n,0,0,0,.07,1.5*s,.8*s,o,5,{add:1});for(let c=2;c--;)this.p(1,e,t,n,r*22+ib(6),i*22+ib(6),a*22+ib(6),.09,.07*s,.03,o,6,{add:1});this.light(e,t,n,o,60*s,.09,18)}hit(e,t,n,r,i,a,o=Q.cyan,s=1){this.glow(e,t,n,1.4*s,.14,o,4),this.sparks(e,t,n,r,i,a,5*s,13,o,.045)}explosion(e,t,n,r=1,i=Q.orange){this.glow(e,t,n,7*r,.2,Q.hot,7),this.light(e,t+1,n,i,420*r,.4,28*Math.sqrt(r)+10);for(let a=this.n(8+4*r);a--;){let a=Math.random()*6.28,o=Math.random();this.p(2,e+Math.cos(a)*r*.7,t+ib(.6)*r,n+Math.sin(a)*r*.7,Math.cos(a)*6*r*o,(2+Math.random()*5)*r,Math.sin(a)*6*r*o,.45+Math.random()*.45,+r,2.9*r,i,3.4,{drag:2.6,add:.75,spin:ib(1.4)})}for(let i=this.n(5+2*r);i--;)this.p(0,e+ib(r),t+r*.6,n+ib(r),ib(2.4)*r,(2+Math.random()*3)*r,ib(2.4)*r,1.4+Math.random()*1.3,1.4*r,4.6*r,[.1,.095,.09],.62,{drag:1.1,spin:ib(.5)});this.sparks(e,t,n,0,.6,0,16*r,24*Math.sqrt(r),i,.07),this.debris(e,t,n,7*r,13*Math.sqrt(r),void 0,.26*Math.sqrt(r)),this.ring(e,Math.max(.12,t*.2),n,9*r,.4,i,1.6),t<5&&this.scorch(e,n,3.2*r)}shock(e,t,n,r,i=Q.orange,a=.6){this.ring(e,t+.15,n,r,a,i,4),this.ring(e,t+.5,n,r*.8,a*.8,Q.hot,2);let o=this.n(18);for(let i=o;i--;){let s=i/o*6.283,c=r/a*.55;this.p(0,e+Math.cos(s)*2,t+.5,n+Math.sin(s)*2,Math.cos(s)*c,1+Math.random()*2.5,Math.sin(s)*c,.9+Math.random()*.5,1.2,4.4,[.46,.43,.39],.5,{drag:2.4,spin:ib(.8)})}}_streaks(){let e=new _f;e.setAttribute(`position`,new eo([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=t=>{let n=new cc(new Float32Array(880),4).setUsage(bt);return e.setAttribute(t,n),n};this.sA=t(`aA`),this.sB=t(`aB`),this.sC=t(`aC`),this.sn=0,e.instanceCount=0;let n=new Cu({uniforms:{uTime:q.uTime},transparent:!0,depthWrite:!1,toneMapped:!1,blending:2,side:2,vertexShader:`attribute vec4 aA, aB, aC; varying vec2 vU; varying vec4 vC; varying float vL; void main(){ vec3 a = ( viewMatrix * vec4( aA.xyz, 1.0 ) ).xyz, b = ( viewMatrix * vec4( aB.xyz, 1.0 ) ).xyz; vec3 d = b - a; vL = length( d ); d /= max( vL, 1e-4 ); vec3 p = mix( a - d * aA.w, b + d * aA.w, position.y ); vec3 n = cross( d, normalize( p ) ); float nl = length( n ); n = nl > 1e-3 ? n / nl : vec3( 1.0, 0.0, 0.0 ); p += n * position.x * aA.w; vU = position.xy; vC = vec4( aC.rgb, aB.w ); vL = aC.w; gl_Position = projectionMatrix * vec4( p, 1.0 ); }`,fragmentShader:`varying vec2 vU; varying vec4 vC; varying float vL; uniform float uTime; void main(){ float x = abs( vU.x ); float core = smoothstep( 0.34, 0.12, x ), halo = pow( max( 1.0 - x, 0.0 ), 2.2 ); float e = vL > 0.5 ? 0.85 + 0.15 * sin( vU.y * 60.0 - uTime * 70.0 ) : smoothstep( 0.0, 0.55, vU.y ) * smoothstep( 1.0, 0.93, vU.y ); gl_FragColor = vec4( ( mix( vC.rgb, vec3( 1.0 ), 0.72 ) * core * 1.6 + vC.rgb * halo ) * e * vC.a, 1.0 ); }`});this.streakMesh=new vs(e,n),this.streakMesh.frustumCulled=!1,this.streakMesh.renderOrder=31,this.streakMesh.name=`streaks`,this.scene.add(this.streakMesh)}streak(e,t,n,r,i,a,o,s,c,l=!1){let u=this.sn;if(u>=tb)return;this.sn++;let d=u*4;this.sA.array.set([e,t,n,o],d),this.sB.array.set([r,i,a,c],d),this.sC.array.set([s[0],s[1],s[2],+!!l],d)}_tele(){let e=new _f;e.setAttribute(`position`,new eo([-1,0,-1,-1,0,1,1,0,1,1,0,-1],3)),e.setIndex([0,1,2,0,2,3]);let t=t=>{let n=new cc(new Float32Array(96),4).setUsage(bt);return e.setAttribute(t,n),n};this.tA=t(`aA`),this.tB=t(`aB`),this.tn=0,e.instanceCount=0;let n=new Cu({uniforms:{uTime:q.uTime},transparent:!0,depthWrite:!1,toneMapped:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:2,vertexShader:`attribute vec4 aA, aB; varying vec2 vU; varying vec3 vK; void main(){ vU = position.xz; vK = vec3( aB.x, aB.y, aA.w ); vec2 q = vec2( position.x * ( aB.y > 0.5 ? aB.w : aA.w ), position.z * aA.w ); float c = cos( aB.z ), s = sin( aB.z ); vec3 w = aA.xyz + vec3( q.x * c + q.y * s, 0.14, - q.x * s + q.y * c ); gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 ); }`,fragmentShader:`varying vec2 vU; varying vec3 vK; uniform float uTime; void main(){ float a; if ( vK.y > 0.5 ) { float e = smoothstep( 0.86, 1.0, abs( vU.x ) ); float ch = smoothstep( 0.35, 0.5, abs( fract( vU.y * 5.0 - abs( vU.x ) * 0.6 - uTime * 2.4 ) - 0.5 ) ); a = e * 1.6 + ch * 0.35 * step( vU.y * 0.5 + 0.5, vK.x * 1.1 ) + 0.10; } else { float r = length( vU ); if ( r > 1.0 ) discard; a = smoothstep( 1.0 - 0.5 / vK.z, 1.0 - 0.15 / vK.z, r ) * 1.7 + smoothstep( 0.03, 0.0, abs( r - vK.x ) ) * 1.2 + step( r, vK.x ) * 0.20 + 0.07; } gl_FragColor = vec4( vec3( 1.0, 0.10, 0.05 ) * a * 1.5, 1.0 ); }`});this.teleMesh=new vs(e,n),this.teleMesh.frustumCulled=!1,this.teleMesh.renderOrder=6,this.teleMesh.name=`telegraph`,this.scene.add(this.teleMesh)}tele(e,t,n,r,i,a=0,o=0,s=1){if(this.tn>=24)return;let c=this.tn++*4;this.tA.array.set([e,t+.05,n,r],c),this.tB.array.set([i,a,o,s],c)}_marks(){let e=new ho,t=[];this.mP=new wa(new Float32Array(nb*12),3).setUsage(bt),this.mU=new wa(new Float32Array(nb*16),4).setUsage(bt);for(let e=0;e<nb;e++)t.push(e*4,e*4+1,e*4+2,e*4,e*4+2,e*4+3);for(let e=0;e<nb*4;e++)this.mU.array[e*4+2]=-99;e.setAttribute(`position`,this.mP),e.setAttribute(`aU`,this.mU),e.setIndex(t),this.mh=0,this.lastMark=[null,null,null,null,null,null];let n=new Cu({uniforms:{uTime:q.uTime,uNoise:q.uNoise},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:2,toneMapped:!1,vertexShader:`attribute vec4 aU; varying vec4 vU; varying vec3 vW; void main(){ vU = aU; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`varying vec4 vU; varying vec3 vW; uniform float uTime; uniform sampler2D uNoise; void main(){ float age = uTime - vU.z; float n = texture2D( uNoise, vW.xz * 0.4 ).g; float a; if ( vU.w < 1.5 ) a = smoothstep( 1.0, 0.7, abs( vU.x ) ) * ( 0.55 + 0.5 * n ) * vU.w * 0.55 * smoothstep( 26.0, 16.0, age ); else { float r = length( vU.xy ); a = smoothstep( 1.0, 0.2, r + ( n - 0.5 ) * 0.7 ) * 0.72 * smoothstep( 40.0, 28.0, age ); } if ( a < 0.01 ) discard; gl_FragColor = vec4( vec3( 0.012 ), a ); }`});this.markMesh=new vs(e,n),this.markMesh.frustumCulled=!1,this.markMesh.renderOrder=5,this.markMesh.name=`marks`,this.scene.add(this.markMesh)}_quad(e,t,n){let r=this.mh;this.mh=(r+1)%nb;let i=this.mP.array,a=this.mU.array,o=this.time.value;for(let s=0;s<4;s++){i[(r*4+s)*3]=e[s*3],i[(r*4+s)*3+1]=e[s*3+1],i[(r*4+s)*3+2]=e[s*3+2];let c=(r*4+s)*4;a[c]=t[s*2],a[c+1]=t[s*2+1],a[c+2]=o,a[c+3]=n}this.mP.needsUpdate=this.mU.needsUpdate=!0}tyre(e,t,n,r,i,a,o,s=.24){let c=this.lastMark[e],l=-a*s,u=i*s;if(o<=0){this.lastMark[e]=null;return}let d=[t+l,n+.03,r+u,t-l,n+.03,r-u];if(!c){this.lastMark[e]={c:d,x:t,z:r};return}let f=Math.hypot(t-c.x,r-c.z);f<.5||(f<5&&this._quad([...c.c,d[3],d[4],d[5],d[0],d[1],d[2]],[1,0,-1,0,-1,1,1,1],Math.min(1,o)),this.lastMark[e]={c:d,x:t,z:r})}scorch(e,t,n,r=.04){this._quad([e-n,r,t-n,e+n,r,t-n,e+n,r,t+n,e-n,r,t+n],[-1,-1,1,-1,1,1,-1,1],2)}_lights(){this.pool=[0,1,2].map(()=>{let e=new pf(0xffffff,0,30,2);return e.position.set(0,-50,0),this.scene.add(e),{l:e,t:0,d:1,i:0}}),this.head2=new df(0xe8f4ff,0,95,.5,.65,1.35),this.scene.add(this.head2,this.head2.target),this.useLights=!0}light(e,t,n,r,i,a,o){if(!this.useLights)return;let s=this.pool[0];for(let e of this.pool)e.i*e.t/e.d<s.i*s.t/s.d&&(s=e);s.t>0&&s.i*s.t/s.d>i||(s.l.position.set(e,t,n),s.l.color.setRGB(r[0],r[1],r[2]),s.l.distance=o,s.i=i,s.t=s.d=a)}makeShield(e=Q.cyan){let t=new Cu({uniforms:{uTime:q.uTime,col:{value:new z(...e)},k:{value:0},hits:{value:Array.from({length:5},()=>new tr(0,1,0,9))}},transparent:!0,depthWrite:!1,side:2,blending:2,toneMapped:!1,vertexShader:`varying vec3 vN, vV, vO; void main(){ vO = normalize( position ); vec4 mv = modelViewMatrix * vec4( position, 1.0 ); vN = normalize( normalMatrix * normal ); vV = normalize( - mv.xyz ); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vN, vV, vO; uniform float uTime, k; uniform vec3 col; uniform vec4 hits[ 5 ];
        float hex( vec2 p ){ p.x *= 1.1547; p.y += mod( floor( p.x ), 2.0 ) * 0.5; p = abs( fract( p ) - 0.5 ); return abs( max( p.x * 1.5 + p.y, p.y * 2.0 ) - 1.0 ); }
        void main(){ float f = pow( 1.0 - abs( dot( vN, vV ) ), 2.4 ); vec2 uv = vec2( atan( vO.z, vO.x ) * 4.2, asin( clamp( vO.y, -1.0, 1.0 ) ) * 5.6 ); float h = smoothstep( 0.10, 0.0, hex( uv * 1.35 ) ); float w = 0.5 + 0.5 * sin( vO.y * 9.0 - uTime * 3.6 ); float e = f * 1.15 + h * ( 0.05 + 0.30 * f + 0.10 * w );
          for ( int i = 0; i < 5; i ++ ) { float d = acos( clamp( dot( vO, hits[ i ].xyz ), -1.0, 1.0 ) ), t = hits[ i ].w; if ( t < 0.6 ) { float r = t * 2.6; e += ( smoothstep( 0.32, 0.0, abs( d - r ) ) * ( 0.4 + 1.6 * h ) + smoothstep( 0.5, 0.0, d ) * ( 1.0 - t * 1.7 ) ) * ( 1.0 - t / 0.6 ) * 1.6; } }
          e *= smoothstep( -1.0, -0.72, vO.y ) * 0.9 + 0.1; gl_FragColor = vec4( col * e * k, 1.0 ); }`}),n=new vs(new mu(1,5),t);n.visible=!1,n.renderOrder=32,n.frustumCulled=!1,this.scene.add(n);let r={mesh:n,u:t.uniforms,k:0,target:0,hi:0};return r.hit=(e,t,i)=>{let a=r.u.hits.value[r.hi];r.hi=(r.hi+1)%5,rb.set(e,t,i).sub(n.position).divide(n.scale).normalize().applyQuaternion(ob.copy(n.quaternion).invert()),a.set(rb.x,rb.y,rb.z,0)},this.shields.push(r),r}clear(){for(let e=0;e<eb;e++)this.pA.array[e*4+3]=-99;this.pA.needsUpdate=!0;for(let e=0;e<nb*4;e++)this.mU.array[e*4+2]=-99;this.mU.needsUpdate=!0;for(let e of this.pool)e.t=0,e.l.intensity=0;this.trail.reset(),this.boost.forEach(e=>e.reset()),this.sn=this.tn=this.sn0=this.tn0=0,this.lastMark.fill(null)}stepBegin(){this.sn=this.tn=0}stepEnd(){this.sn0=this.sn,this.tn0=this.tn}begin(){this.sn=this.sn0,this.tn=this.tn0}update(e,t){if(this.dirtyA){let e=Math.min(eb,this.dirtyA),t=this.head;for(let n of[this.pA,this.pV,this.pS,this.pC,this.pF])n.clearUpdateRanges(),t>=e?n.addUpdateRange((t-e)*4,e*4):(n.addUpdateRange(0,t*4),n.addUpdateRange((eb-(e-t))*4,(e-t)*4)),n.needsUpdate=!0;this.dirtyA=0}if(this.streakMesh.geometry.instanceCount=this.sn,this.streakMesh.visible=this.sn>0,this.sn)for(let e of[this.sA,this.sB,this.sC])e.clearUpdateRanges(),e.addUpdateRange(0,this.sn*4),e.needsUpdate=!0;this.teleMesh.geometry.instanceCount=this.tn,this.teleMesh.visible=this.tn>0,this.tn&&(this.tA.needsUpdate=this.tB.needsUpdate=!0);for(let t of this.pool)t.t>0?(t.t=Math.max(0,t.t-e),t.l.intensity=t.i*(t.t/t.d)**1.5):t.l.intensity=0;for(let t of this.shields){t.k=K(t.k,t.target,t.target>t.k?14:9,e),t.mesh.visible=t.k>.01,t.u.k.value=t.k;for(let n of t.u.hits.value)n.w+=e}let n=1.05-t*.86;this.pm.uniforms.amb.value.setRGB(n,+n,n*(1+t*.12)),this.trail.update(e);for(let t of this.boost)t.update(e)}},ob=new dn,sb=class{constructor(e,t){this.n=t,this.pts=[];let n=new ho;this.pos=new wa(new Float32Array(t*6),3).setUsage(bt),this.uv=new wa(new Float32Array(t*4),2).setUsage(bt),n.setAttribute(`position`,this.pos),n.setAttribute(`uv`,this.uv);let r=[];for(let e=0;e<t-1;e++)r.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);n.setIndex(r),n.setDrawRange(0,0),this.u={col:{value:new z(.12,.8,1)},k:{value:2},soft:{value:0}};let i=new Cu({uniforms:this.u,transparent:!0,depthWrite:!1,side:2,blending:2,toneMapped:!1,vertexShader:`varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`varying vec2 vU; uniform vec3 col; uniform float k, soft; void main(){ float e = mix( pow( vU.y, 1.6 ), 1.0 - abs( vU.y * 2.0 - 1.0 ), soft ); float edge = mix( smoothstep( 0.9, 1.0, vU.y ), 0.0, soft ); gl_FragColor = vec4( ( col * e + vec3( 1.0 ) * edge * 0.7 ) * vU.x * vU.x * k, 1.0 ); }`});this.mesh=new vs(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=33,this.mesh.visible=!1,e.add(this.mesh),this.life=.2}push(e,t){this.pts.unshift([e.x,e.y,e.z,t.x,t.y,t.z,0]),this.pts.length>this.n&&this.pts.pop()}reset(){this.pts.length=0,this.mesh.visible=!1}update(e){let t=this.pts;for(let n of t)n[6]+=e;for(;t.length&&t[t.length-1][6]>this.life;)t.pop();if(this.mesh.visible=t.length>1,!(t.length<2)){for(let e=0;e<t.length;e++){let n=t[e],r=1-n[6]/this.life;this.pos.array.set([n[0],n[1],n[2],n[3],n[4],n[5]],e*6),this.uv.array.set([r,0,r,1],e*4)}this.mesh.geometry.setDrawRange(0,(t.length-1)*6),this.pos.needsUpdate=this.uv.needsUpdate=!0}}},cb=class{constructor(){this.ctx=null,this.vol={master:.8,sfx:1,music:.55},this.muted=!1,this.lx=0,this.ly=0,this.lz=0,this.rx=1,this.rz=0,this.voices=0,this.last={},this.intensity=0,this.beat=0}init(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`});this.master=t.createGain(),this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-16,this.comp.ratio.value=5,this.comp.attack.value=.004,this.comp.release.value=.18,this.master.connect(this.comp),this.comp.connect(t.destination);let n=()=>{let e=t.createGain();return e.connect(this.master),e};this.sfx=n(),this.eng=n(),this.amb=n(),this.mus=n(),this.ui=n();let r=(e,n)=>{let r=t.createBuffer(1,t.sampleRate*e,t.sampleRate);return n(r.getChannelData(0)),r};this.white=r(2,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}),this.brown=r(4,e=>{let t=0;for(let n=0;n<e.length;n++)t=(t+.02*(Math.random()*2-1))/1.02,e[n]=t*3.4});let i=t.createBuffer(2,t.sampleRate*1.7,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}this.rev=t.createConvolver(),this.rev.buffer=i,this.revG=t.createGain(),this.revG.gain.value=.22,this.rev.connect(this.revG),this.revG.connect(this.master);let a=new Float32Array(512);for(let e=0;e<512;e++){let t=e/256-1;a[e]=Math.tanh(t*2.6)}this.curve=a,this._continuous(),this.apply(),this.next=t.currentTime+.1,this.step=0}apply(){if(!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.vol.master,e,.03),this.sfx.gain.setTargetAtTime(this.vol.sfx,e,.03),this.ui.gain.setTargetAtTime(this.vol.sfx*.8,e,.03),this.mus.gain.setTargetAtTime(this.vol.music*1.2,e,.05)}suspend(e){if(this.ctx){let t=this.ctx.currentTime;this.eng.gain.setTargetAtTime(e?0:this.vol.sfx,t,.08),this.amb.gain.setTargetAtTime(e?.35:1,t,.1)}}_out(e){let t=this.ctx,n=t.createGain(),r=e.g??.5,i=0,a=0;if(e.pos){let t=e.pos.x-this.lx,n=e.pos.y-this.ly,o=e.pos.z-this.lz,s=Math.hypot(t,n,o),c=e.ref||26;if(s>c*14)return null;r*=1/(1+(s/c)**1.7),i=s>1?W((t*this.rx+o*this.rz)/s,-1,1)*.75:0,a=16e3/(1+s/90)}if(r<.004||this.voices>46)return null;let o=t.createStereoPanner();if(o.pan.value=i,a&&a<12e3){let e=t.createBiquadFilter();e.type=`lowpass`,e.frequency.value=a,n.connect(e),e.connect(o)}else n.connect(o);if(o.connect(e.bus||this.sfx),e.rev){let n=t.createGain();n.gain.value=e.rev,o.connect(n),n.connect(this.rev)}return n.v=r,n}_env(e,t,n,r,i){e.gain.setValueAtTime(1e-4,n),e.gain.linearRampToValueAtTime(t,n+r),e.gain.exponentialRampToValueAtTime(1e-4,n+r+i)}tone(e){if(!this.ctx)return;let t=this.ctx,n=t.currentTime+(e.at||0),r=this._out(e);if(!r)return;let i=t.createOscillator();i.type=e.type||`sine`,i.frequency.setValueAtTime(e.f0,n),e.f1&&i.frequency.exponentialRampToValueAtTime(Math.max(8,e.f1),n+(e.sweep||e.d)),e.det&&(i.detune.value=e.det);let a=i;if(e.lp){let r=t.createBiquadFilter();r.type=`lowpass`,r.Q.value=e.q||1,r.frequency.setValueAtTime(e.lp,n),e.lp1&&r.frequency.exponentialRampToValueAtTime(e.lp1,n+e.d),a.connect(r),a=r}if(e.drive){let e=t.createWaveShaper();e.curve=this.curve,a.connect(e),a=e}a.connect(r),this._env(r,r.v,n,e.a||.003,e.d),i.start(n),i.stop(n+(e.a||.003)+e.d+.03),this.voices++,i.onended=()=>{this.voices--}}noise(e){if(!this.ctx)return;let t=this.ctx,n=t.currentTime+(e.at||0),r=this._out(e);if(!r)return;let i=t.createBufferSource();i.buffer=e.brown?this.brown:this.white,i.loop=!0,i.playbackRate.value=e.rate||1;let a=t.createBiquadFilter();a.type=e.type||`bandpass`,a.Q.value=e.q??1,a.frequency.setValueAtTime(e.f0,n),e.f1&&a.frequency.exponentialRampToValueAtTime(e.f1,n+e.d),i.connect(a);let o=a;if(e.drive){let e=t.createWaveShaper();e.curve=this.curve,o.connect(e),o=e}o.connect(r),this._env(r,r.v,n,e.a||.002,e.d),i.start(n,Math.random()*1.5),i.stop(n+(e.a||.002)+e.d+.03),this.voices++,i.onended=()=>{this.voices--}}_gate(e,t){let n=performance.now();return n-(this.last[e]||0)<t?!1:(this.last[e]=n,!0)}play(e,t,n=1){if(!this.ctx||!this._gate(e,lb[e]||0))return;let r=ub[e];r&&r(this,t,n)}_loop(e,t,n,r,i){let a=this.ctx,o=a.createBufferSource();o.buffer=e,o.loop=!0;let s=a.createBiquadFilter();s.type=t,s.frequency.value=n,s.Q.value=r;let c=a.createGain();return c.gain.value=0,o.connect(s),s.connect(c),c.connect(i),o.start(),{s:o,b:s,g:c}}_continuous(){let e=this.ctx,t=(t,n)=>{let r=e.createOscillator();r.type=t,r.frequency.value=40;let i=e.createGain();return i.gain.value=0,r.connect(i),i.connect(n),r.start(),{s:r,g:i}},n=e.createGain(),r=e.createWaveShaper();r.curve=this.curve;let i=this.eLP=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=400,i.Q.value=1.1,n.connect(r),r.connect(i),this.eG=e.createGain(),this.eG.gain.value=0,i.connect(this.eG),this.eG.connect(this.eng),this.e1=t(`sawtooth`,n),this.e2=t(`square`,n),this.e3=t(`sawtooth`,n),this.e1.g.gain.value=.34,this.e2.g.gain.value=.2,this.e3.g.gain.value=.22,this.whine=t(`sine`,this.eng),this.turbo=this._loop(this.white,`bandpass`,2400,2.2,this.eng),this.skid=this._loop(this.white,`bandpass`,900,3.4,this.eng),this.skid2=this._loop(this.white,`bandpass`,1750,6,this.eng),this.wind=this._loop(this.brown,`lowpass`,500,.6,this.eng),this.road=this._loop(this.brown,`bandpass`,160,.8,this.eng),this.shieldV=t(`triangle`,this.eng),this.shieldV2=t(`sine`,this.eng),this.cityV=this._loop(this.brown,`lowpass`,260,.5,this.amb),this.hum=t(`sine`,this.amb),this.hum.s.frequency.value=55,this.gustV=this._loop(this.brown,`bandpass`,420,.7,this.amb),this.gear=0,this.rpm=.2}update(e,t,n,r){if(!this.ctx)return;let i=this.ctx.currentTime,a=(e,t,n=.04)=>e.setTargetAtTime(t,i,n),o=n.position;this.lx=o.x,this.ly=o.y,this.lz=o.z;let s=n.matrixWorld.elements;this.rx=s[0],this.rz=s[2];let c=+!!r.playing,l=1-t.transform.k,u=t.speed,d=t.vehicle,f=Math.max(0,t.cmd.moveY),p=[0,9,19,31,45,75],m=1;for(;m<5&&u>p[m]*1.02;)m++;m!==this.gear&&(m>this.gear&&l>.9&&c&&this.noise({f0:1800,f1:500,d:.09,g:.09,q:.7,bus:this.eng}),this.gear=m);let h=p[m-1]*.55,g=i0((u-h)/(p[m]-h));this.rpm=K(this.rpm,.18+g*.72+f*.1+(d.airTime>.1?f*.3:0),9,e);let _=26+this.rpm*78+(d.boosting?14:0),v=.35+f*.65;a(this.e1.s.frequency,_),a(this.e2.s.frequency,_*.5),a(this.e3.s.frequency,_*1.506),a(this.eLP.frequency,180+this.rpm*900*v+(d.boosting?700:0)),a(this.eG.gain,c*(.05+l*(.15+.16*v))*!t.dead),a(this.whine.s.frequency,300+this.rpm*1500+(d.boosting?500:0)),a(this.whine.g.gain,c*l*(.006+this.rpm*.012));let y=Math.max(t.robot.thrust||0,+!!d.boosting);a(this.turbo.g.gain,c*y*.2,.05),a(this.turbo.b.frequency,1300+u*32);let b=d.contacts>=2?d.drift:0,x=t.robot.sliding>.4?.9:0,S=Math.max(b*l,x);a(this.skid.g.gain,c*S*.26),a(this.skid.b.frequency,640+u*9+x*500),a(this.skid2.g.gain,c*b*l*.12),a(this.wind.g.gain,c*i0(u/60)**1.6*.5),a(this.wind.b.frequency,260+u*14),a(this.road.g.gain,c*l*+(d.contacts>=2)*i0(u/40)*.5);let C=+!!t.shieldOn;a(this.shieldV.g.gain,c*C*.05),a(this.shieldV2.g.gain,c*C*.05),a(this.shieldV.s.frequency,118+Math.sin(i*7)*3),a(this.shieldV2.s.frequency,237+Math.sin(i*5.1)*5),a(this.cityV.g.gain,.16+.03*Math.sin(i*.21),.3),a(this.hum.g.gain,.012+r.night*.01,.3),a(this.gustV.g.gain,.05+.05*Math.max(0,Math.sin(i*.37)*Math.sin(i*.13)),.4),this.intensity=K(this.intensity,r.intensity,r.intensity>this.intensity?1.4:.35,e),this._music()}_music(){let e=this.ctx,t=60/116/4;if(this.next<e.currentTime-.3&&(this.next=e.currentTime+.05),this.vol.music<.01||this.muted)this.next=e.currentTime+.1;else for(;this.next<e.currentTime+.14;){let e=this.step++,n=this.next,r=e%16,i=Math.floor(e/16),a=this.intensity;this.next+=t;let o=[38,38,34,41,38,38,43,45][i%8],s=e=>440*2**((e-69)/12);if(r===0)for(let[e,r]of[[12,-6],[19,5],[24,0],[i%2?27:26,7]])this._pad(s(o+e),n,t*17,.055*(1-a*.25),r,500+a*900);if(a>.18&&[1,0,1,1,0,1,0,1,1,0,1,1,0,1,1,0][r]&&this._pluck(s(o+(r===11||r===14?12:0)),n,t*.95,.15*a,220+a*1200+(r%4==0?400:0)),a>.4&&(r%4==0&&this._kick(n,.42*a),r%8==4&&this._snare(n,.17*a),r%2==1&&this._hat(n,.035*a)),a>.75){let e=[12,15,19,24,22,19,15,24][(r+i)%8];(r%2==0||a>.92)&&this._pluck(s(o+12+e),n,t*1.4,.045*a,2600)}}}_v(e,t,n,r){let i=this.ctx.createGain();return i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(r,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(this.mus),i}_pad(e,t,n,r,i,a){let o=this.ctx,s=o.createOscillator(),c=o.createBiquadFilter();s.type=`sawtooth`,s.frequency.value=e,s.detune.value=i,c.type=`lowpass`,c.frequency.setValueAtTime(a*.5,t),c.frequency.linearRampToValueAtTime(a,t+n*.5),s.connect(c),c.connect(this._v(t,n*.3,n,r)),s.start(t),s.stop(t+n)}_pluck(e,t,n,r,i){let a=this.ctx,o=a.createOscillator(),s=a.createBiquadFilter();o.type=`sawtooth`,o.frequency.value=e,s.type=`lowpass`,s.Q.value=5,s.frequency.setValueAtTime(i,t),s.frequency.exponentialRampToValueAtTime(90,t+n),o.connect(s),s.connect(this._v(t,.004,n,r)),o.start(t),o.stop(t+n+.02)}_kick(e,t){let n=this.ctx.createOscillator();n.frequency.setValueAtTime(130,e),n.frequency.exponentialRampToValueAtTime(38,e+.11),n.connect(this._v(e,.002,.24,t)),n.start(e),n.stop(e+.26)}_nz(e,t,n,r,i){let a=this.ctx,o=a.createBufferSource();o.buffer=this.white;let s=a.createBiquadFilter();s.type=r,s.frequency.value=i,o.connect(s),s.connect(this._v(e,.002,t,n)),o.start(e,Math.random()),o.stop(e+t+.02)}_snare(e,t){this._nz(e,.17,t,`bandpass`,1900)}_hat(e,t){this._nz(e,.05,t,`highpass`,8200)}},lb={step:90,hit:28,spark:40,shot:40,enemyShot:30,metal:50,prop:45,explosion:45,servo:30,hover:30,crash:110,shieldHit:50},ub={step:(e,t,n)=>{e.tone({f0:74,f1:30,d:.19,g:.5*n,pos:t,ref:30}),e.noise({f0:420,f1:110,d:.15,g:.28*n,q:.8,pos:t,ref:30}),e.noise({f0:2600,d:.05,g:.05*n,q:3,pos:t,at:.03})},servo:(e,t,n)=>{let r=260+Math.random()*180;e.tone({type:`sawtooth`,f0:r,f1:r*(1.5+Math.random()*.7),d:.16,g:.06*n,lp:1700,pos:t}),e.tone({type:`square`,f0:r*2.02,f1:r*2.8,d:.13,g:.022*n,lp:2600,pos:t})},hydraulic:(e,t,n)=>e.noise({f0:900,f1:3800,d:.24,g:.12*n,q:1.6,a:.02,pos:t}),unlock:(e,t)=>{e.noise({f0:3400,f1:900,d:.06,g:.3,q:2.4,pos:t}),e.tone({type:`square`,f0:190,f1:90,d:.08,g:.16,lp:1400,pos:t}),e.noise({f0:2100,f1:5200,d:.26,g:.13,q:1.2,a:.03,pos:t,at:.03})},clank:(e,t,n)=>{for(let r of[212,367,581,934])e.tone({type:`triangle`,f0:r*(.97+Math.random()*.06),d:.13+40/r,g:.1*n,pos:t,rev:.2});e.noise({f0:1500,d:.05,g:.28*n,q:1.1,pos:t})},lock:(e,t,n)=>{e.tone({f0:118,f1:42,d:.2,g:.5*n,pos:t}),ub.clank(e,t,.9*n)},spark:(e,t,n)=>e.noise({f0:5200,f1:2600,d:.09,g:.11*n,q:2,pos:t}),visor:(e,t)=>{e.tone({f0:620,f1:1860,d:.2,g:.08,pos:t,rev:.3}),e.tone({f0:930,f1:2480,d:.26,g:.045,pos:t,at:.05,rev:.3})},final:(e,t,n)=>{e.tone({f0:88,f1:26,d:.42,g:.85*n,pos:t,rev:.25}),e.noise({f0:700,f1:90,d:.32,g:.4*n,q:.6,pos:t}),ub.clank(e,t,1.2*n)},shot:(e,t,n)=>{e.tone({type:`sawtooth`,f0:1150+Math.random()*120,f1:170,d:.1,g:.17*n,lp:5200,lp1:700,pos:t}),e.tone({f0:190,f1:62,d:.09,g:.34*n,pos:t}),e.noise({f0:3600,f1:900,d:.07,g:.12*n,q:.8,pos:t})},enemyShot:(e,t,n)=>{e.tone({type:`square`,f0:520,f1:120,d:.15,g:.13*n,lp:2400,pos:t}),e.noise({f0:1500,f1:420,d:.1,g:.1*n,pos:t})},hit:(e,t,n)=>{e.noise({f0:2900,f1:900,d:.06,g:.19*n,q:1.2,pos:t}),e.tone({type:`triangle`,f0:540+Math.random()*260,d:.07,g:.1*n,pos:t})},confirm:(e,t,n)=>e.tone({type:`square`,f0:1480,d:.035,g:.05*n,lp:4200,bus:e.ui}),kill:e=>{e.tone({type:`square`,f0:990,d:.06,g:.07,lp:3800,bus:e.ui}),e.tone({type:`square`,f0:1480,d:.1,g:.07,lp:3800,bus:e.ui,at:.06})},slash:(e,t,n)=>{e.noise({f0:700,f1:4600,d:.17,g:.34*n,q:1.3,a:.03,pos:t}),e.tone({type:`sawtooth`,f0:210,f1:640,d:.18,g:.08*n,lp:2400,pos:t})},bladeHit:(e,t,n)=>{ub.clank(e,t,1.1*n),e.noise({f0:4200,f1:1200,d:.2,g:.32*n,q:.8,pos:t}),e.tone({f0:150,f1:48,d:.18,g:.45*n,pos:t})},blade:(e,t)=>{e.tone({type:`sawtooth`,f0:130,f1:520,d:.2,g:.09,lp:3e3,pos:t}),e.noise({f0:1800,f1:6e3,d:.18,g:.1,pos:t})},explosion:(e,t,n)=>{e.tone({f0:96,f1:24,d:.62*Math.sqrt(n),g:.95*Math.min(1.3,n),pos:t,ref:46,rev:.4}),e.noise({f0:1500,f1:80,d:.72*Math.sqrt(n),g:.75*Math.min(1.3,n),q:.45,type:`lowpass`,drive:!0,pos:t,ref:46,rev:.5}),e.noise({f0:3800,f1:700,d:.16,g:.24,pos:t,ref:36})},shieldOn:(e,t)=>{e.tone({f0:170,f1:520,d:.24,g:.18,pos:t}),e.noise({f0:900,f1:3400,d:.22,g:.12,pos:t})},shieldHit:(e,t,n)=>{e.tone({type:`triangle`,f0:820,f1:260,d:.16,g:.2*n,pos:t,rev:.3}),e.noise({f0:2400,f1:5200,d:.1,g:.12*n,q:3,pos:t})},shieldBreak:(e,t)=>{e.noise({f0:5200,f1:500,d:.5,g:.34,q:.8,pos:t,rev:.4}),e.tone({type:`sawtooth`,f0:700,f1:60,d:.45,g:.2,lp:3e3,pos:t})},slam:(e,t)=>{e.tone({f0:74,f1:18,d:.95,g:1.15,pos:t,ref:50,rev:.5}),e.noise({f0:900,f1:50,d:.85,g:.8,type:`lowpass`,q:.5,drive:!0,pos:t,ref:50,rev:.4}),ub.clank(e,t,1.2)},land:(e,t,n)=>{e.tone({f0:70,f1:26,d:.28,g:.62*n,pos:t}),e.noise({f0:520,f1:90,d:.24,g:.34*n,q:.7,pos:t}),e.noise({f0:1400,f1:3e3,d:.24,g:.08*n,q:1.4,a:.03,pos:t,at:.05})},jump:(e,t)=>{ub.hydraulic(e,t,1.5),e.tone({f0:60,f1:130,d:.18,g:.3,pos:t})},jet:(e,t)=>{e.noise({f0:500,f1:2600,d:.42,g:.42,q:.6,pos:t,rev:.2}),e.tone({type:`sawtooth`,f0:80,f1:190,d:.34,g:.16,lp:900,pos:t})},crash:(e,t,n)=>{e.noise({f0:1300,f1:160,d:.34,g:.5*n,q:.6,drive:!0,pos:t}),e.tone({f0:104,f1:34,d:.26,g:.6*n,pos:t}),ub.clank(e,t,n)},prop:(e,t,n)=>{e.noise({f0:2400,f1:500,d:.16,g:.27*n,q:.9,pos:t}),e.tone({type:`triangle`,f0:330+Math.random()*300,f1:120,d:.12,g:.16*n,pos:t})},metal:(e,t,n)=>ub.clank(e,t,.5*n),hurt:(e,t,n)=>{e.noise({f0:800,f1:200,d:.16,g:.3*n,q:.9}),e.tone({type:`square`,f0:140,f1:60,d:.14,g:.16*n,lp:700})},missile:(e,t)=>{e.noise({f0:600,f1:2200,d:.5,g:.36,q:.8,pos:t,ref:40}),e.tone({type:`sawtooth`,f0:90,f1:220,d:.4,g:.12,lp:800,pos:t})},charge:(e,t,n)=>e.tone({type:`sawtooth`,f0:90,f1:760,d:.8*n,g:.16,lp:600,lp1:3600,a:.1,pos:t,ref:46}),beam:(e,t)=>{e.tone({type:`sawtooth`,f0:74,d:.5,g:.28,lp:1500,pos:t,ref:50}),e.noise({f0:1700,d:.5,g:.16,q:.8,pos:t,ref:50})},detect:(e,t)=>{e.tone({type:`square`,f0:620,d:.07,g:.12,lp:2600,pos:t,ref:40}),e.tone({type:`square`,f0:880,d:.1,g:.12,lp:2600,pos:t,ref:40,at:.09})},roar:(e,t)=>{e.tone({type:`sawtooth`,f0:62,f1:34,d:1.5,g:.6,lp:800,drive:!0,a:.12,pos:t,ref:90,rev:.6}),e.tone({type:`sawtooth`,f0:93,f1:47,d:1.3,g:.3,lp:1200,a:.15,pos:t,ref:90,rev:.6}),e.noise({f0:320,f1:120,d:1.2,g:.4,q:.7,a:.1,pos:t,ref:90})},ult:(e,t)=>{e.tone({type:`sawtooth`,f0:55,f1:440,d:.8,g:.3,lp:400,lp1:5200,pos:t,rev:.4}),e.tone({f0:220,f1:880,d:.9,g:.16,pos:t,rev:.5}),e.tone({f0:58,f1:24,d:.9,g:.8,pos:t,at:.35}),e.noise({f0:400,f1:5200,d:.7,g:.22,pos:t})},overheat:(e,t)=>{e.noise({f0:4200,f1:1600,d:.7,g:.2,q:.8,pos:t}),e.tone({type:`square`,f0:300,f1:190,d:.24,g:.08,lp:1200,bus:e.ui})},denied:e=>{e.tone({type:`square`,f0:210,d:.09,g:.1,lp:1100,bus:e.ui}),e.tone({type:`square`,f0:158,d:.14,g:.1,lp:1100,bus:e.ui,at:.1})},uiMove:e=>e.tone({type:`triangle`,f0:1250,d:.03,g:.05,bus:e.ui}),uiClick:e=>{e.tone({type:`triangle`,f0:760,f1:1240,d:.07,g:.12,bus:e.ui}),e.noise({f0:4e3,d:.03,g:.05,bus:e.ui})},uiBack:e=>e.tone({type:`triangle`,f0:900,f1:520,d:.09,g:.1,bus:e.ui}),objective:e=>{[587,740,880].forEach((t,n)=>e.tone({type:`triangle`,f0:t,d:.26,g:.1,bus:e.ui,at:n*.09,rev:.3}))},checkpoint:e=>{e.tone({type:`triangle`,f0:880,d:.14,g:.11,bus:e.ui}),e.tone({type:`triangle`,f0:1174,d:.24,g:.11,bus:e.ui,at:.08})},win:e=>{[294,440,587,740,880,1174].forEach((t,n)=>e.tone({type:`sawtooth`,f0:t,d:1.2,g:.06,lp:2400,bus:e.ui,at:n*.1,rev:.5}))},fail:e=>{[294,262,220,147].forEach((t,n)=>e.tone({type:`sawtooth`,f0:t,d:.9,g:.08,lp:1100,bus:e.ui,at:n*.2,rev:.5}))},warn:e=>{for(let t=0;t<2;t++)e.tone({type:`square`,f0:480,d:.13,g:.07,lp:1700,bus:e.ui,at:t*.22})},pickup:e=>{e.tone({f0:660,f1:1320,d:.16,g:.12,bus:e.ui})},splash:(e,t)=>e.noise({f0:900,f1:260,d:.7,g:.5,q:.6})},db=new z,fb=new z,pb=new z,mb=new z,hb=[`slash1`,`slash2`,`slash3`],gb={slash1:[46,9],slash2:[46,9],slash3:[92,20],shift:[135,26]},_b=3.6,vb=[0],yb=[3.2,0,-2.8],bb=class{constructor(e){this.G=e,this.shots=Array.from({length:150},()=>({on:!1,x:0,y:0,z:0,px:0,py:0,pz:0,vx:0,vy:0,vz:0,life:0,dmg:0,own:0,kind:0,r:.3,hp:0,col:Q.cyan,w:.2})),this.shield=e.fx.makeShield(),this.reset()}reset(){for(let e of this.shots)e.on=!1;this.cool=0,this.side=1,this.queue=!1,this.ramT=0,this.ramCd=0,this.chain=[],this.chainT=0,this.mult=1,this.hitMark=0,this.killMark=0,this.lock=null,this.pulses=[],this.slowT=0,this.stats={shots:0,hits:0,kills:0,damage:0,taken:0},lv.uPulse.value.w=0}step(e){let t=this.G,n=t.ch,r=t.intent,i=n.body;if(this.cool-=e,this.ramCd-=e,this.ramT-=e,this.hitMark=Math.max(0,this.hitMark-e*5),this.killMark=Math.max(0,this.killMark-e*2.5),(this.chainT-=e)<=0&&this.chain.length&&(this.chain.length=0,this.mult=1),!n.dead&&!n.victory){this._aim();let a=r.shield&&n.energy>(n.shieldOn?0:15)&&!n.shieldLock&&!n.attack;a&&!n.shieldOn?(n.shieldOn=!0,t.audio.play(`shieldOn`,i.pos)):a||(n.shieldOn=!1),n.firing=r.fire&&!n.shieldOn&&!n.overheat&&!n.attack&&!(n.transform.active&&n.transform.k>.15&&n.transform.k<.9),n.firing&&(n.fireHold=.45,this.cool<=0&&this._fire()),r.melee&&(r.melee=!1,this._melee()),r.ult&&(r.ult=!1,n.ult>=100&&n.ultT<=0&&this._ultimate()),this.queue&&(!n.attack||n.attack.t>n.attack.len*.62)&&(this.queue=!1,this._combo()),n.attack&&this._swing(e),n.isRobot&&this._crush(),this._ram(e),this._bodies(e)}else n.firing=!1,n.shieldOn=!1;this._shots(e),this._pulse(e)}_aim(){let e=this.G,t=e.ch,n=e.cam,r=n.cam.position,i=n.dir,a=null,o=1e9,s=!t.isRobot,c=e.input.isTouch?.24:s?.2:t.aiming?.045:.065,l=320,u=e.phys.raycast(r.x,r.y,r.z,i.x,i.y,i.z,320);u&&(l=Math.max(u.d,t.isRobot?11:15));for(let n of e.enemies.list){if(n.dead)continue;let s=n.aimPoint(db,r,i),l=s.x-r.x,u=s.y-r.y,d=s.z-r.z,f=Math.hypot(l,u,d);if(f>210)continue;let p=(l*i.x+u*i.y+d*i.z)/f;if(p<.6)continue;let m=Math.acos(Math.min(1,p))-Math.min(.12,n.radius/f);if(m<c+(n.boss?.02:0)&&m+f*4e-4<o){if(!e.phys.clear3(t.body.pos.x,t.body.pos.y+5,t.body.pos.z,s.x,s.y,s.z))continue;o=m+f*4e-4,a=n,mb.copy(s),this.lockD=f}}this.lock=a;let d=this.point||=new z;if(a){let e=W(Math.hypot(mb.x-xb(t).x,mb.z-xb(t).z)/270,0,.8);d.set(mb.x+(a.vel?a.vel.x:0)*e,mb.y,mb.z+(a.vel?a.vel.z:0)*e)}else d.set(r.x+i.x*l,r.y+i.y*l,r.z+i.z*l);let f=t.isRobot?5.4:2.6,p=d.x-t.body.pos.x,m=d.y-t.body.pos.y-f,h=d.z-t.body.pos.z;t.aimYaw=Math.atan2(p,h),t.aimPitch=W(Math.atan2(m,Math.hypot(p,h)),-.9,1.1)}_fire(){let e=this.G,t=e.ch,n=t.ultT>0;this.cool=n?.062:.088,this.side=-this.side;let r=t.isRobot;r?t.rig.point(`cannon`,0,-1.55,0,db):t.rig.point(`turretGun`,this.side*.075,.02,1.15,db),r&&db.distanceTo(t.body.pos)>11&&db.set(t.body.pos.x,t.body.pos.y+5,t.body.pos.z),pb.subVectors(this.point,db);let i=pb.length();i<4?pb.copy(e.cam.dir):pb.divideScalar(i);let a=(t.aiming||this.lock?.003:.008)+t.heat*6e-5;pb.x+=(Math.random()-.5)*a,pb.y+=(Math.random()-.5)*a,pb.z+=(Math.random()-.5)*a,pb.normalize();let o=(r?9.5:8)*(1+t.level.weapon*.14)*(n?1.7:1);if(this.shoot(db.x,db.y,db.z,pb.x*290,pb.y*290,pb.z*290,{dmg:o,own:1,kind:+!!n,life:1.1,col:n?Q.orange:Q.cyan,w:n?.24:.15}),this.stats.shots++,e.fx.muzzle(db.x,db.y,db.z,pb.x,pb.y,pb.z,n?Q.orange:Q.cyan,n?1.3:1),e.audio.play(`shot`,db,n?1.2:1),t.anim.recoil.kick(r?7:3),e.cam.kick.kick(r?1.7:1),t.recoilT=.06,!n&&(t.heat+=2.5,t.heat>=100)){t.heat=100,t.overheat=!0,e.audio.play(`overheat`,db),e.ui.toast(`WEAPON OVERHEAT`,`warn`);for(let t=0;t<6;t++)e.fx.smoke(db.x,db.y,db.z,.8,1.1,[.5,.5,.52],.35)}}shoot(e,t,n,r,i,a,o){let s=this.shots.find(e=>!e.on);if(!s){s=this.shots[0];for(let e of this.shots)e.own===0&&e.kind!==2&&e.life<s.life&&(s=e)}return Object.assign(s,{on:!0,x:e,y:t,z:n,px:e,py:t,pz:n,vx:r,vy:i,vz:a,life:3,t:0,dmg:5,own:0,kind:0,r:.35,hp:0,col:Q.red,w:.2,from:null},o),s}missile(e,t,n,r,i,a,o){let s=this.shoot(e,t,n,r,i,a,{kind:2,life:7,dmg:o,r:.7,hp:14,col:Q.orange,w:.4});return s.smoke=0,this.G.audio.play(`missile`,s),s}mortar(e,t,n,r,i,a,o,s){let c=this.G.phys.ground(r,i,2,3);this.shoot(e,t,n,(r-e)/a,(c-t)/a+13*a,(i-n)/a,{kind:3,life:a+.4,dmg:o,r:s,col:Q.orange,w:.36,g:26,tx:r,tz:i,ty:c,T:a})}_shots(e){let t=this.G,n=t.ch,r=t.phys,i=t.fx,a=n.body.pos;for(let o of this.shots){if(!o.on)continue;if(o.t+=e,o.life-=e,o.life<=0){o.kind>=2&&this._burst(o),o.on=!1;continue}if(o.kind===2){let t=Math.min(46,Math.hypot(o.vx,o.vy,o.vz)+30*e);if(o.t>.45){pb.set(a.x-o.x,a.y+(n.isRobot?4:1.4)-o.y,a.z-o.z).normalize();let r=1-Math.exp(-(o.t>4.5?.3:2.1)*e);fb.set(o.vx,o.vy,o.vz).normalize().lerp(pb,r).normalize(),o.vx=fb.x*t,o.vy=fb.y*t,o.vz=fb.z*t}(o.smoke-=e)<=0&&(o.smoke=.045,i.smoke(o.x,o.y,o.z,.75,.9,[.55,.53,.5],.42,.4),i.glow(o.x,o.y,o.z,1.1,.08,Q.orange,4))}else o.kind===3&&(o.vy-=o.g*e,(o.smoke=(o.smoke||0)-e)<=0&&(o.smoke=.06,i.smoke(o.x,o.y,o.z,.6,.6,[.3,.28,.26],.4,0)));o.px=o.x,o.py=o.y,o.pz=o.z;let s=Math.hypot(o.vx,o.vy,o.vz),c=o.vx/s,l=o.vy/s,u=o.vz/s,d=s*e,f=r.raycast(o.x,o.y,o.z,c,l,u,d+.05),p=null;f&&f.d<d&&(d=f.d,p={nx:f.nx,ny:f.ny,nz:f.nz,tag:f.box.tag});let m=null,h=d;if(o.own){for(let e of t.enemies.list){if(e.dead)continue;let t=e.hitTest(o.x,o.y,o.z,c,l,u,h,.25);t>=0&&t<=h&&(h=t,m=e,this.part=e.part)}for(let e of this.shots)if(e.on&&e.kind===2&&!e.own){let t=Sb(e.x,e.y,e.z,1.5,o.x,o.y,o.z,c,l,u,h);t>=0&&(h=t,m=e)}}else{let e=this._hitPlayer(o.x,o.y,o.z,c,l,u,d,o.kind===2?.7:.25);e>=0&&(h=e,m=n)}if(o.x+=c*h,o.y+=l*h,o.z+=u*h,m){if(o.on=!1,m===n)o.kind>=2?this._burst(o):(i.hit(o.x,o.y,o.z,-c,.2,-u,o.col,1),this.hurt(o.dmg,o.x-c*8,o.z-u*8,{x:o.x,y:o.y,z:o.z}));else if(m.kind===2)m.hp-=o.dmg,i.hit(o.x,o.y,o.z,-c,0,-u,o.col),m.hp<=0&&(m.on=!1,i.explosion(m.x,m.y,m.z,.6),t.audio.play(`explosion`,m,.5),this.score(`INTERCEPT`,40,null));else{this.stats.hits++,m.part=this.part;let e=m.damage(o.dmg,{kind:`gun`,x:o.x,y:o.y,z:o.z,dx:c,dz:u,part:this.part});i.hit(o.x,o.y,o.z,-c,.25,-u,o.col,e>0?1.1:.6),this._confirm(e,m,o),o.kind===1&&this.blast(o.x,o.y,o.z,5,o.dmg*.6,1,m,!0)}}else p?(o.on=!1,o.kind>=2?this._burst(o):(i.hit(o.x,o.y,o.z,p.nx,p.ny,p.nz,o.col,.8),i.dust(o.x,o.y,o.z,1,.9,[.5,.48,.45],.35),t.audio.play(`hit`,o,.6),o.kind===1&&this.blast(o.x,o.y,o.z,5,o.dmg*.6,1,null,!0))):o.own&&o.y<14&&t.city.props.query(o.x,o.y,o.z,.35,e=>{o.on&&(o.on=!1,i.hit(o.x,o.y,o.z,-c,.3,-u,o.col,.8),this.breakProp(e,o.dmg,c*9,5,u*9))})}}_burst(e){let t=this.G,n=e.kind===3;if(t.fx.explosion(e.x,Math.max(.4,e.y),e.z,n?1.15:.9),t.audio.play(`explosion`,e,n?.8:.65),t.shake(e,n?.4:.32),e.own)this.blast(e.x,e.y,e.z,7,e.dmg,1);else{let r=t.ch.body.pos,i=Math.hypot(r.x-e.x,(r.y+1.5-e.y)*.5,r.z-e.z),a=n?e.r:6;i<a+1.4&&this.hurt(e.dmg*(1-.5*i0(i/a)),e.x,e.z,{x:e.x,y:e.y,z:e.z,knock:n?9:5})}t.city.props.query(e.x,0,e.z,5,t=>this.breakProp(t,60,(t.x-e.x)*2.4,8,(t.z-e.z)*2.4))}_hitPlayer(e,t,n,r,i,a,o,s){let c=this.G.ch,l=c.body.pos;if(c.dead)return-1;let u=c.shieldOn?1.6:0,d=-1;if(c.isRobot)for(let[c,f]of[[1.6,1.3],[3.8,1.5],[5.9,1.8]]){let p=Sb(l.x,l.y+c,l.z,f+s+u,e,t,n,r,i,a,o);p>=0&&(d<0||p<d)&&(d=p)}else{let f=Math.sin(c.body.yaw),p=Math.cos(c.body.yaw);for(let c of[2.4,0,-2.6]){let m=Sb(l.x+f*c,l.y+1.4,l.z+p*c,1.7+s+u,e,t,n,r,i,a,o);m>=0&&(d<0||m<d)&&(d=m)}}return d}_confirm(e,t,n){e<=0||(this.hitMark=1,this.G.audio.play(`hit`,n,.8),this.G.audio.play(`confirm`),this.stats.damage+=e,this.G.ch.ult=Math.min(100,this.G.ch.ult+e*.055))}blast(e,t,n,r,i,a,o=null,s=!1){let c=this.G;for(let l of c.enemies.list){if(l.dead||l===o)continue;let c=l.center(db),u=Math.hypot(c.x-e,(c.y-t)*.6,c.z-n)-l.radius;if(u>r)continue;let d=1-.6*i0(u/r),f=l.damage(i*d,{kind:`blast`,x:c.x,y:c.y,z:c.z,dx:(c.x-e)/(u+l.radius+.1),dz:(c.z-n)/(u+l.radius+.1),knock:s?1:9});a&&f>0&&this._confirm(f,l,c)}s||c.city.props.query(e,t,n,r*.8,t=>this.breakProp(t,i,(t.x-e)*2,9,(t.z-n)*2))}breakProp(e,t,n,r,i){if(!e.on)return;e.hp-=t;let a=this.G;if(e.hp>0){a.audio.play(`metal`,e,.5);return}a.city.props.smash(e,n,r,i);let o=e.T;if(o.wood?a.fx.debris(e.x,e.y+2,e.z,8,7,[.1,.16,.05],.3):(a.fx.sparks(e.x,e.y+1,e.z,0,1,0,7,11),a.fx.debris(e.x,e.y+1,e.z,4,8)),a.audio.play(`prop`,e,W(o.mass*1.4,.4,1.2)),a.fx.dust(e.x,e.y+.3,e.z,2,2),this.smashed=(this.smashed||0)+1,o.explosive){let t={x:e.x,y:e.y+.8,z:e.z};a.later(.06+Math.random()*.12,()=>{a.fx.explosion(t.x,t.y,t.z,1.25),a.audio.play(`explosion`,t,.9),a.shake(t,.5),this.blast(t.x,t.y,t.z,10,70,1);let e=a.ch.body.pos;Math.hypot(e.x-t.x,e.z-t.z)<6&&e.y<5&&this.hurt(8,t.x,t.z,{...t,knock:5})})}else if(o.car&&t>30){let t={x:e.x,y:e.y+.8,z:e.z};a.fx.explosion(t.x,t.y,t.z,.7),a.audio.play(`explosion`,t,.45)}}_melee(){let e=this.G,t=e.ch;!t.isRobot||t.transform.active&&t.transform.k<.6?this._ramBurst():!t.body.grounded&&t.robot.airTime>.12?t.robot.startSlam(t.body)&&(t.attack=null,e.audio.play(`servo`,t.body.pos,1.5)):t.shiftT>0&&t.speed>16?this._shift(!0):t.attack?this.queue=!0:this._combo()}_combo(){let e=this.G,t=e.ch,n=t.body,r=hb[t.combo%3];t.combo++,t.comboT=1.1;let i=null,a=24;for(let t of e.enemies.list){if(t.dead)continue;let r=Math.hypot(t.pos.x-n.pos.x,t.pos.z-n.pos.z)-t.radius,o=Math.abs(c0(e.cam.yaw,Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z)));r<a&&o<1.15&&(a=r,i=t)}t.attackYaw=i?Math.atan2(i.pos.x-n.pos.x,i.pos.z-n.pos.z):e.cam.yaw,t.bladeOn||e.audio.play(`blade`,n.pos),t.startAttack(r),t.attack.lunge=i?W(a-3.2,0,15):3.5,this.queue=!1}_shift(e){let t=this.G,n=t.ch,r=n.body;n.shiftT=0,n.attackYaw=Math.atan2(r.vel.x,r.vel.z),n.startAttack(`shift`),n.attack.shift=!0,n.attack.lunge=0,t.fx.shock(r.pos.x,r.pos.y,r.pos.z,9,Q.cyan,.45),t.audio.play(`ult`,r.pos,.6),t.ui.banner(`MOMENTUM SHIFT`),this.shifts=(this.shifts||0)+1}tryShift(){let e=this.G,t=e.ch,n=t.body;if(t.shiftT<=0||t.attack||!t.isRobot||t.transform.tau<.42)return;let r=t.speed||1;for(let t of e.enemies.list){if(t.dead)continue;let e=t.pos.x-n.pos.x,i=t.pos.z-n.pos.z,a=Math.hypot(e,i);if(a<34+t.radius&&(e*n.vel.x+i*n.vel.z)/(a*r)>.72&&Math.abs(t.pos.y-n.pos.y)<16){this._shift(!1);return}}}_swing(e){let t=this.G,n=t.ch,r=n.attack,i=n.body,a=y3[r.name];if(r.lunge>0&&r.t<.2&&i.grounded&&n.robot.sliding<.3){let e=r.lunge/.2;i.vel.x=G(i.vel.x,Math.sin(n.attackYaw)*e,.5),i.vel.z=G(i.vel.z,Math.cos(n.attackYaw)*e,.5)}if(r.shift&&n.speed>5&&(n.attackYaw=Math.atan2(i.vel.x,i.vel.z)),r.t<a.hit[0]||r.t>a.hit[1])return;let[o,s]=gb[r.name],c=r.shift?8:6.6,l=r.shift?3.2:1.35;for(let e of t.enemies.list){if(e.dead||r.hits.has(e))continue;let a=e.meleePoint?e.meleePoint(db,i.pos):e.center(db),u=a.x-i.pos.x,d=a.z-i.pos.z,f=Math.hypot(u,d);if(f-e.radius>c||a.y-e.radius>i.pos.y+11||Math.abs(c0(n.attackYaw,Math.atan2(u,d)))>l)continue;r.hits.add(e);let p=e.damage(o*(1+n.level.weapon*.12)*(n.ultT>0?1.6:1),{kind:r.shift?`shift`:`melee`,x:a.x,y:a.y,z:a.z,dx:u/(f||1),dz:d/(f||1),knock:s,heavy:r.name===`slash3`||r.shift,part:e.part});this._confirm(p,e,a);let m=i.pos.x+u*.7,h=i.pos.z+d*.7,g=W(a.y,i.pos.y+1,i.pos.y+7);t.fx.hit(m,g,h,-u/f,.4,-d/f,Q.cyan,2.6),t.fx.sparks(m,g,h,u/f,.4,d/f,14,22,Q.hot,.07),t.audio.play(`bladeHit`,a,r.name===`slash3`?1.2:.9),t.hitstop(r.name===`slash3`||r.shift?.075:.045),t.shake(a,.34)}if(!r.prop){r.prop=!0;let e=Math.sin(n.attackYaw)*4,a=Math.cos(n.attackYaw)*4;t.city.props.query(i.pos.x+e,i.pos.y,i.pos.z+a,4,t=>this.breakProp(t,90,e*5+(Math.random()-.5)*6,9,a*5+(Math.random()-.5)*6)),n.ultT>0&&this.shoot(i.pos.x+e,i.pos.y+4,i.pos.z+a,e*32,0,a*32,{dmg:60,own:1,kind:1,life:.8,col:Q.orange,w:1.1})}}slam(){let e=this.G,t=e.ch.body.pos,n=e.ch.ultT>0?1.5:1;e.fx.shock(t.x,t.y,t.z,17,Q.cyan,.55),e.fx.sparks(t.x,t.y+.4,t.z,0,1,0,26,24,Q.cyan,.07),e.fx.light(t.x,t.y+2,t.z,Q.cyan,700,.4,32),e.fx.debris(t.x,t.y,t.z,14,13,[.3,.29,.28],.35),e.fx.scorch(t.x,t.z,5,t.y+.04),e.audio.play(`slam`,t),e.shake(t,.8),e.hitstop(.05),this.pulse(t.x,t.z,26,34);let r=0;for(let i of e.enemies.list){if(i.dead)continue;let e=i.center(db),a=Math.hypot(i.pos.x-t.x,i.pos.z-t.z)-i.radius;if(a>16||e.y-t.y>15+i.radius)continue;r++;let o=i.damage(118*n*(1-.55*i0(a/16)),{kind:`slam`,x:e.x,y:e.y,z:e.z,dx:(e.x-t.x)/(a+i.radius+.1),dz:(e.z-t.z)/(a+i.radius+.1),knock:18,heavy:!0});this._confirm(o,i,e)}e.city.props.query(t.x,t.y,t.z,13,(e,n)=>this.breakProp(e,80,(e.x-t.x)*14/(n+1),11,(e.z-t.z)*14/(n+1))),r>1&&this.score(`CRATER x`+r,60*r,null)}_crush(){let e=this.G.ch,t=e.body;if(!t.grounded&&t.vel.y>0)return;let n=e.speed;this.G.city.props.query(t.pos.x,t.pos.y,t.pos.z,1.25,e=>{(n>4||e.T.mass<.3)&&this.breakProp(e,20+n*6,t.vel.x*.8+(Math.random()-.5)*4,4+n*.2,t.vel.z*.8+(Math.random()-.5)*4)})}_ramBurst(){let e=this.G,t=e.ch,n=t.body;if(this.ramCd>0||t.boost<12)return;t.boost-=14,this.ramCd=1.7,this.ramT=.7;let r=Math.sin(n.yaw),i=Math.cos(n.yaw);n.vel.x+=r*15,n.vel.z+=i*15,t.vehicle.u+=15,e.audio.play(`jet`,n.pos),e.fx.ring(n.pos.x-r*4,n.pos.y+1.4,n.pos.z-i*4,5,.35,Q.cyan,3,!1),e.cam.shake(.22)}_ram(e){let t=this.G,n=t.ch,r=n.body;if(n.transform.k>.6)return;let i=Math.sin(r.yaw),a=Math.cos(r.yaw),o=n.speed;for(let e of[2.7,0,-2.8])t.city.props.query(r.pos.x+i*e,r.pos.y,r.pos.z+a*e,1.45,e=>{if(o<3)return;let i=e.T.mass;if(this.breakProp(e,o*7+8,r.vel.x*1.05+(Math.random()-.5)*7,4+o*.18,r.vel.z*1.05+(Math.random()-.5)*7),!e.on){let e=1-i*.055;r.vel.x*=e,r.vel.z*=e,t.cam.shake(.1+i*.24),n.vehicle.pr-=i*.12,i>.6&&this.score(`ROADKILL`,5,null,!0)}});for(let e of t.enemies.list){if(e.dead||(e.ramCd||0)>t.time||e.pos.y+(e.fly||0)>r.pos.y+5.5||e.pos.y<r.pos.y-5)continue;let o=1e9;for(let t of[3.2,0,-2.8])o=Math.min(o,Math.hypot(e.pos.x-r.pos.x-i*t,e.pos.z-r.pos.z-a*t));if(o>e.radius+1.9)continue;let s=e.pos.x-r.pos.x,c=e.pos.z-r.pos.z,l=Math.hypot(s,c)||1,u=((r.vel.x-(e.vel?e.vel.x:0))*s+(r.vel.z-(e.vel?e.vel.z:0))*c)/l;if(u<7)continue;e.ramCd=t.time+.45;let d=u*_b,f=n.vehicle.boosting||this.ramT>0?1.5:1;db.set(e.pos.x-s/l*e.radius,r.pos.y+1.6,e.pos.z-c/l*e.radius);let p=e.damage(d*1.05*f,{kind:`ram`,kmh:d,x:db.x,y:db.y,z:db.z,dx:s/l,dz:c/l,knock:8+u*.55,heavy:!0});this._confirm(p,e,db);let m=1-(e.mass||.2)*.5;r.vel.x*=m,r.vel.z*=m,t.fx.sparks(db.x,db.y,db.z,-s/l,.5,-c/l,26,26,Q.hot,.08),t.fx.glow(db.x,db.y,db.z,5,.15,Q.hot,5),t.audio.play(`crash`,db,1.1),t.shake(db,.7),t.hitstop(.05),p>0&&this.score(f>1?`TURBO RAM`:`RAM`,30,`ram`)}}_bodies(){let e=this.G,t=e.ch,n=t.body,r=t.transform.k>.5,i=Math.sin(n.yaw),a=Math.cos(n.yaw),o=r?7:3;for(let t of e.enemies.list){if(t.dead||t.boss||t.type===`structure`||t.ghost&&r||t.pos.y+(t.fly||0)>n.pos.y+o||n.pos.y>t.pos.y+(t.fly||0)+t.height)continue;let e=0,s=0,c=1e9;for(let o of r?vb:yb){let r=n.pos.x+i*o-t.pos.x,l=n.pos.z+a*o-t.pos.z,u=Math.hypot(r,l);u<c&&(c=u,e=r,s=l)}let l=t.radius+1.3;if(c>=l||c<.01)continue;let u=l-c,d=t.mass>.5||t.ghost?1:r?.5:.15;if(e/=c,s/=c,n.pos.x+=e*u*d,n.pos.z+=s*u*d,t.shove&&t.shove(-e*u*(1-d),-s*u*(1-d)),!r){let r=(n.vel.x-(t.vel?t.vel.x:0))*e+(n.vel.z-(t.vel?t.vel.z:0))*s;r<0&&(n.vel.x-=e*r*d*.9,n.vel.z-=s*r*d*.9)}}}_ultimate(){let e=this.G,t=e.ch,n=t.body.pos;t.ult=0,t.ultT=12,t.heat=0,t.overheat=!1,t.boost=100,t.energy=100,t.invuln=.8,e.fx.shock(n.x,n.y,n.z,24,Q.orange,.7),e.fx.glow(n.x,n.y+4,n.z,13,.35,Q.orange,6),e.fx.light(n.x,n.y+4,n.z,Q.orange,2600,.7,60);for(let t=0;t<26;t++){let r=t/26*6.283;e.fx.p(1,n.x+Math.cos(r)*2,n.y+1+Math.random()*5,n.z+Math.sin(r)*2,Math.cos(r)*12,14+Math.random()*12,Math.sin(r)*12,.8,.09,.03,Q.orange,8,{drag:1.2,grav:10,add:1})}e.audio.play(`ult`,n),e.shake(n,.7),e.slowmo(.35,.35),e.ui.banner(`TITAN OVERDRIVE`),this.blast(n.x,n.y+2,n.z,24,90,1),this.score(`OVERDRIVE`,50,`ult`)}hurt(e,t,n,r={}){let i=this.G,a=i.ch;if(a.dead||a.invuln>0||a.victory||i.god)return 0;let o=a.body.pos;if(e*=i.difficulty,a.shieldOn&&!r.pierce)return a.energy-=e*.75,this.blocks=(this.blocks||0)+1,this.shield.hit(r.x??t,r.y??o.y+4,r.z??n),i.audio.play(`shieldHit`,o),a.energy<=0&&(a.energy=0,a.shieldOn=!1,a.shieldLock=1.8,a.events.push(`shieldBreak`)),0;this.stats.taken+=e,a.sinceHit=0;let s=Math.min(a.armor,e*.72);a.armor-=s,a.hp-=e-s,a.flash=Math.min(1,.25+e*.025),i.hurtFx(e,t,n),i.audio.play(`hurt`,o,W(e/12,.4,1.3));let c=o.x-t,l=o.z-n,u=Math.hypot(c,l)||1;return a.isRobot&&a.hurtPose(c/u,l/u,W(e*.16,.6,3)),r.knock&&(a.body.vel.x+=c/u*r.knock,a.body.vel.z+=l/u*r.knock),a.hp<=0&&(a.hp=0,i.playerDown()),e}score(e,t,n,r){let i=this.G;n&&(this.chain[this.chain.length-1]!==n&&this.chain.push(n),this.chain.length>6&&this.chain.shift(),this.chainT=5,this.mult=Math.min(5,new Set(this.chain).size));let a=Math.round(t*this.mult);i.addScore(a),r||i.ui.feed(e,a,this.mult)}onKill(e,t){this.stats.kills++,this.killMark=1;let n=this.G,r=n.ch;n.audio.play(`kill`);let i=t?t.kind:`gun`,a={gun:`DESTROYED`,blast:`BLASTED`,melee:`SLICED`,slam:`SLAMMED`,ram:`RAMMED`,shift:`SHIFT KILL`}[i]||`DESTROYED`;this.score(e.label+` `+a,e.points,i===`gun`?r.isRobot?`gun`:`turret`:i),r.hp=Math.min(r.maxHp,r.hp+(i===`melee`||i===`shift`?14:6)),r.energy=Math.min(100,r.energy+12),r.boost=Math.min(100,r.boost+18),r.ult=Math.min(100,r.ult+4+e.points*.03)}pulse(e,t,n,r,i=null){this.pulses.push({x:e,z:t,r:2,max:n,v:r,o:i,hit:!1})}_pulse(e){let t=this.G,n=t.ch,r=lv.uPulse.value;for(let r=this.pulses.length;r--;){let i=this.pulses[r];if(i.r+=i.v*e,i.o&&!i.hit){let r=Math.hypot(n.body.pos.x-i.x,n.body.pos.z-i.z);if(Math.abs(r-i.r)<1.6+i.v*e&&n.body.pos.y<(n.isRobot?1.7:1.1)&&(i.hit=!0,this.hurt(i.o.dmg,i.x,i.z,{knock:14}),t.shake(n.body.pos,.6)),(i.d=(i.d||0)-e)<=0){i.d=.05;for(let e=0;e<9;e++){let e=Math.random()*6.283;t.fx.p(2,i.x+Math.cos(e)*i.r,.5,i.z+Math.sin(e)*i.r,0,5,0,.35,.9,1.7,Q.orange,2.4,{add:.9})}}}i.r>i.max&&this.pulses.splice(r,1)}let i=this.pulses[this.pulses.length-1];i?r.set(i.x,i.z,i.r,(1-i.r/i.max)*(i.o?5:3)):r.w=0}render(e){let t=this.G,n=t.fx,r=t.ch;for(let t of this.shots){if(!t.on)continue;let r=G(t.px,t.x,e),i=G(t.py,t.y,e),a=G(t.pz,t.z,e),o=Math.hypot(t.vx,t.vy,t.vz)||1,s=t.own?Math.min(6.5,t.t*o):t.kind===2?1.6:t.kind===3?1.1:2.6;n.streak(r-t.vx/o*s,i-t.vy/o*s,a-t.vz/o*s,r,i,a,t.w*(t.own?1:1.5),t.col,t.own?3.4:4.4)}let i=this.shield,a=r.transform.k;if(i.target=r.shieldOn?1.15:0,(i.k>.01||r.shieldOn)&&(i.mesh.position.set(r.vis.x,r.vis.y+G(1.5,4.1,a),r.vis.z),i.mesh.rotation.y=r.vis.yaw,i.mesh.scale.set(G(2.9,4.1,a),G(2.7,5,a),G(5.7,4.1,a))),r.bladeOn&&r.attack&&r.isRobot&&r.attack.t>.03){r.rig.point(`blade`,0,-.4,0,db),r.rig.point(`blade`,0,-2.75,.14,fb);let e=r.ultT>0?Q.orange:Q.cyan;n.trail.u.col.value.set(e[0],e[1],e[2]),n.trail.u.k.value=2.6,n.trail.push(db,fb)}}},xb=e=>e.body.pos;function Sb(e,t,n,r,i,a,o,s,c,l,u){let d=e-i,f=t-a,p=n-o,m=d*s+f*c+p*l,h=d*d+f*f+p*p,g=r*r;if(h<g)return 0;if(m<0)return-1;let _=g-(h-m*m);if(_<0)return-1;let v=m-Math.sqrt(_);return v<=u?v:-1}var Cb={HULL:0,PLATE:1,ACC:2,BRASS:3,STEEL:4,RUBBER:5,EYE:6,VENT:7,CORE:8,GUN:9,BONE:10,SHELL:11},{HULL:wb,PLATE:Tb,ACC:Eb,BRASS:e8,STEEL:t8,RUBBER:n8,EYE:r8,VENT:i8,CORE:a8,GUN:o8,BONE:s8}=Cb,c8=(e,t,n,r,i=t8)=>{e.cyl(t,t,n,14,{p:r,axis:`x`,m:wb}),e.cyl(t*.62,t*.62,n+.08,12,{p:r,axis:`x`,m:i})},l8=(e,t,n,r)=>{let i=t.map((e,t)=>e+(n[t]-e)*.55);e.tube([t,i],r,{m:wb,seg:8,n:1}),e.tube([i,n],r*.6,{m:t8,seg:8,n:1})},u8=[{n:`body`,p:null,at:[0,0,0],g(e){e.lathe([[0,.62],[.5,.56],[.95,.26],[1.06,.02],[.92,-.24],[.4,-.46],[0,-.5]],12,{m:wb});for(let t=0;t<3;t++){let n=t*2.094+Math.PI,r=Math.cos(n),i=Math.sin(n);e.side([[-.62,.06],[-.2,.52],[.62,.42],[.86,.1],[.3,-.06]],.34,{p:[i*.62,.12,r*.62],r:[0,n,0],m:t?s8:Eb,b:.04}),e.box(.2,.18,1.25,{p:[i*1.45,.04,r*1.45],r:[0,n,0],m:t8,b:.04})}e.box(.5,.12,.6,{p:[0,.62,-.1],m:o8,b:.03}),e.cyl(.02,.03,.9,6,{p:[.22,1,-.3],m:t8}),e.box(.16,.05,.4,{p:[0,.7,-.1],m:i8,b:.01})}},{n:`eye`,p:`body`,at:[0,0,.86],g(e){e.sphere(.46,16,{m:o8}),e.ring(.44,.3,.18,18,{p:[0,0,.32],r:[1.5708,0,0],m:e8}),e.sphere(.27,14,{p:[0,0,.29],m:r8}),e.box(.7,.06,.1,{p:[0,.3,.32],m:wb,b:.02})}},{n:`gun`,p:`body`,at:[0,-.56,.25],g(e){e.box(.34,.24,.7,{m:wb,b:.04});for(let t of[-1,1])e.cyl(.055,.07,1,10,{p:[t*.13,-.02,.7],axis:`z`,m:o8}),e.cyl(.08,.08,.18,10,{p:[t*.13,-.02,1.15],axis:`z`,m:t8})}},...[0,1,2].flatMap(e=>{let t=e*2.094+Math.PI;return[{n:`pod`+e,p:`body`,at:[Math.sin(t)*2.1,.06,Math.cos(t)*2.1],yaw:t,g(e){e.ring(.86,.72,.42,20,{m:Tb}),e.ring(.9,.84,.12,20,{p:[0,.18,0],m:Eb});for(let t=0;t<3;t++)e.box(1.5,.05,.07,{r:[0,t*1.047,0],p:[0,-.13,0],m:wb,b:.01});e.cyl(.18,.13,.34,10,{m:wb}),e.ring(.74,.7,.08,20,{p:[0,-.2,0],m:i8})}},{n:`fan`+e,p:`pod`+e,at:[0,.05,0],g(e){for(let t=0;t<5;t++){let n=t*1.2566;e.box(.5,.025,.15,{p:[Math.cos(n)*.42,0,-Math.sin(n)*.42],r:[.42,n,0],m:t8,b:0})}}}]})],d8=[{n:`hip`,p:null,at:[0,2.9,0],g(e){e.box(1.3,.55,.9,{m:wb,b:.08}),e.cyl(.42,.5,.5,14,{p:[0,.42,0],m:t8});for(let t of[-1,1])c8(e,.36,.42,[t*.82,-.02,0]);e.hexa([[-.4,-.55,.3],[.4,-.55,.3],[-.5,.2,.42],[.5,.2,.42],[-.25,-.45,.6],[.25,-.45,.6],[-.4,.15,.62],[.4,.15,.62]],{m:s8,b:.03})}},{n:`torso`,p:`hip`,at:[0,.75,0],g(e){e.side([[-1.15,-.05],[-1.3,.75],[-.8,1.35],[.45,1.3],[1.35,.72],[1.45,.3],[.8,-.2]],1.5,{m:wb,b:.1});for(let t of[-1,1]){e.hexa([[.42,.12,-.6],[.98,.16,-.7],[.4,1.36,-.5],[.84,1.24,-.6],[.36,0,1.3],[.8,.18,1],[.34,.86,1.28],[.76,.82,1]],{m:s8,b:.05,s:[t,1,1]}),e.box(.5,.44,.7,{p:[t*.52,.72,-1.2],m:o8,b:.05});for(let n=0;n<3;n++)e.box(.4,.06,.05,{p:[t*.52,.58+n*.14,-1.56],m:i8,b:.01});c8(e,.3,.5,[t*1.12,.72,0],e8),e.box(.07,.3,.8,{p:[t*.93,.5,.2],m:Eb,b:.02})}e.box(.9,.1,1,{p:[0,1.36,-.2],m:Eb,b:.03}),e.cyl(.03,.045,1.1,6,{p:[-.5,1.9,-.6],m:t8})}},{n:`head`,p:`torso`,at:[0,.5,1.3],g(e){e.hexa([[-.42,-.26,-.2],[.42,-.26,-.2],[-.46,.3,-.2],[.46,.3,-.2],[-.24,-.2,.56],[.24,-.2,.56],[-.3,.12,.6],[.3,.12,.6]],{m:o8,b:.04}),e.box(.5,.075,.1,{p:[0,0,.58],m:r8,b:.02}),e.box(.62,.1,.5,{p:[0,.26,.24],r:[.2,0,0],m:s8,b:.02});for(let t of[-1,1])e.sphere(.07,8,{p:[t*.3,-.14,.44],m:r8})}},...[1,-1].flatMap(e=>{let t=e>0?`L`:`R`;return[{n:`arm`+t,p:`torso`,at:[e*1.45,.72,0],side:e,g(e){e.box(.5,.62,.9,{p:[.12,0,0],m:Tb,b:.08}),e.arch(.72,.6,.6,.1,3,8,{p:[.14,0,0],m:s8,b:.03}),e.box(.4,.42,1.7,{p:[.14,-.42,.7],m:wb,b:.05}),e.cyl(.13,.15,1.9,12,{p:[.14,-.42,1.9],axis:`z`,m:o8}),e.cyl(.2,.2,.42,12,{p:[.14,-.42,2.85],axis:`z`,m:t8}),e.ring(.24,.17,.14,14,{p:[.14,-.42,2.2],r:[1.5708,0,0],m:e8}),e.cyl(.32,.32,.5,14,{p:[.14,-.66,.4],axis:`x`,m:e8}),e.box(.05,.12,.9,{p:[.36,-.4,.7],m:i8,b:.01})}},{n:`thigh`+t,p:`hip`,at:[e*1.02,0,0],side:e,g(e){e.hexa([[-.2,-1.5,-.2],[.2,-1.5,-.2],[-.26,.2,-.36],[.3,.2,-.36],[-.2,-1.5,.22],[.2,-1.5,.22],[-.26,.2,.36],[.3,.2,.36]],{m:Tb,b:.05}),e.box(.12,1,.5,{p:[.3,-.62,0],m:s8,b:.03}),c8(e,.27,.56,[0,-1.55,0],e8),l8(e,[0,-.2,.42],[0,-1.35,.3],.07)}},{n:`shin`+t,p:`thigh`+t,at:[0,-1.55,0],side:e,g(e){e.hexa([[-.13,-1.55,-.13],[.13,-1.55,-.13],[-.2,0,-.24],[.2,0,-.24],[-.13,-1.55,.13],[.13,-1.55,.13],[-.2,0,.2],[.2,0,.2]],{m:wb,b:.04}),e.side([[.16,-.1],[.34,-.5],[.26,-1.3],[.14,-1.35]],.34,{m:s8,b:.03}),l8(e,[0,-.25,-.26],[0,-1.4,-.2],.06)}},{n:`foot`+t,p:`shin`+t,at:[0,-1.55,0],side:e,g(e){c8(e,.17,.4,[0,0,0]),e.hexa([[-.3,-.3,-.6],[.3,-.3,-.6],[-.16,-.05,-.4],[.16,-.05,-.4],[-.42,-.3,.55],[.42,-.3,.55],[-.2,0,.2],[.2,0,.2]],{m:Tb,b:.03});for(let t of[-.26,.26])e.hexa([[t-.13,-.3,.5],[t+.13,-.3,.5],[t-.11,-.08,.45],[t+.11,-.08,.45],[t-.07,-.3,1],[t+.07,-.3,1],[t-.05,-.22,.95],[t+.05,-.22,.95]],{m:e8,b:.02})}}]})],f8=[{n:`base`,p:null,at:[0,1.35,0],g(e){e.box(2.2,.9,4.2,{m:wb,b:.12}),e.cyl(1.25,1.4,.5,20,{p:[0,.62,0],m:t8}),e.hexa([[-1,-.6,2],[1,-.6,2],[-1,.42,2.05],[1,.42,2.05],[-.7,-.4,2.7],[.7,-.4,2.7],[-.8,.2,2.5],[.8,.2,2.5]],{m:Eb,b:.05})}},...[1,-1].map(e=>({n:`track`+(e>0?`L`:`R`),p:`base`,at:[e*1.85,-.2,0],side:e,g(e){e.side([[2.7,.2],[2.4,.75],[-2.3,.75],[-2.7,.25],[-2.1,-1],[2,-1]],1.1,{m:n8,b:.08}),e.side([[2.35,.3],[2.1,.55],[-2,.55],[-2.3,.25],[-1.85,-.75],[1.8,-.75]],1.24,{m:Tb,b:.05});for(let t=0;t<5;t++)e.cyl(.36,.36,1.34,12,{p:[0,-.55,-1.6+t*.8],axis:`x`,m:t%2?t8:wb});for(let t=0;t<13;t++)e.box(1.2,.12,.2,{p:[0,-1.03,-2+t*.34],m:wb,b:0}),e.box(1.2,.12,.2,{p:[0,.8,-2.2+t*.37],m:wb,b:0});e.side([[2.8,.55],[2.2,1.08],[-2.2,1.08],[-2.7,.7],[-2.2,.86],[2.2,.86]],1.35,{m:s8,b:.04}),e.box(.06,.12,2.2,{p:[.68,.96,0],m:i8,b:.01})}})),{n:`torso`,p:`base`,at:[0,.95,0],g(e){e.side([[-1.6,0],[-1.95,1.4],[-1.2,2.9],[.6,3.1],[1.6,2.2],[1.75,.9],[1.1,0]],2.7,{m:wb,b:.16}),e.hexa([[-1.5,.35,1.3],[1.5,.35,1.3],[-1.7,2.5,.9],[1.7,2.5,.9],[-1.1,.5,2.15],[1.1,.5,2.15],[-1.3,2.2,1.85],[1.3,2.2,1.85]],{m:s8,b:.08});for(let t of[-.72,.72])e.box(.36,1.3,.2,{p:[t,1.35,2.08],r:[-.18,0,0],m:Eb,b:.04});e.box(.7,.16,.16,{p:[0,.95,2.18],m:i8,b:.02});for(let t of[-1,1])c8(e,.72,.8,[t*1.7,2.15,.1],e8),e.hexa([[1.1,2.55,-1],[2.6,2.5,-.9],[1.1,3.35,-.7],[2.2,3.2,-.6],[1.1,2.6,1.1],[2.6,2.5,1],[1.1,3.2,.8],[2.2,3.1,.7]],{m:Tb,b:.08,s:[t,1,1]}),e.box(.95,.1,.8,{p:[t*1.75,3.24,0],m:Eb,b:.03});for(let t of[-.5,0,.5])e.cyl(.21,.23,1.1,12,{p:[t,3.3,-.35],r:[-.35,0,0],m:o8}),e.ring(.26,.19,.12,12,{p:[t,3.8,-.53],r:[-.35,0,0],m:e8});e.cyl(.95,.95,.5,18,{p:[0,1.5,-1.95],axis:`z`,m:t8}),e.ring(1,.72,.4,18,{p:[0,1.5,-2.2],r:[1.5708,0,0],m:wb}),e.cyl(.68,.68,.3,18,{p:[0,1.5,-2.2],axis:`z`,m:a8});for(let t=0;t<3;t++)e.box(1.5,.1,.12,{p:[0,1.5,-2.42],r:[0,0,t*1.047],m:wb,b:.02})}},{n:`head`,p:`torso`,at:[0,2.55,1.35],g(e){e.hexa([[-.6,-.4,-.5],[.6,-.4,-.5],[-.55,.45,-.5],[.55,.45,-.5],[-.42,-.42,.55],[.42,-.42,.55],[-.34,.2,.5],[.34,.2,.5]],{m:o8,b:.06}),e.box(.62,.11,.12,{p:[0,-.02,.56],m:r8,b:.02}),e.box(1.1,.16,.9,{p:[0,.42,.02],r:[.24,0,0],m:s8,b:.04})}},...[1,-1].flatMap(e=>{let t=e>0?`L`:`R`;return[{n:`arm`+t,p:`torso`,at:[e*2.35,2.15,.1],side:e,g(e){e.sphere(.62,16,{m:t8}),e.box(.8,1.9,.95,{p:[.12,-1,0],m:Tb,b:.12}),e.box(.2,1.3,.7,{p:[.55,-.95,0],m:s8,b:.05}),c8(e,.5,.95,[.1,-2,0],e8)}},{n:`fore`+t,p:`arm`+t,at:[e*.1,-2,0],side:e,g(e){e.box(.75,1.5,.85,{p:[0,-.8,0],m:wb,b:.1}),l8(e,[0,-.1,.6],[0,-1.4,.55],.12),e.hexa([[-.75,-3,-.8],[.75,-3,-.8],[-.7,-1.45,-.75],[.7,-1.45,-.75],[-.75,-3,.8],[.75,-3,.8],[-.7,-1.45,.75],[.7,-1.45,.75]],{m:Tb,b:.16}),e.box(1.2,.3,1.25,{p:[0,-3.12,0],m:e8,b:.06});for(let t of[-.4,.4])e.box(1.62,.18,.16,{p:[0,-2.2,t],m:i8,b:.03})}}]})],p8=[{n:`hull`,p:null,at:[0,.72,0],g(e){e.side([[3.3,-.25],[3.1,.02],[.9,.72],[-.6,1],[-2.6,.82],[-3.1,.35],[-2.9,-.3]],1.5,{m:wb,b:.1}),e.hexa([[-1.35,-.3,1],[1.35,-.3,1],[-1,.45,1],[1,.45,1],[-1,-.32,3.4],[1,-.32,3.4],[-.7,-.05,3.2],[.7,-.05,3.2]],{m:s8,b:.06}),e.hexa([[-.56,.5,0],[.56,.5,0],[-.46,1.08,-.5],[.46,1.08,-.5],[-.5,.42,1.55],[.5,.42,1.55],[-.4,.98,.1],[.4,.98,.1]],{m:o8,b:.04});for(let t of[-1,1])e.hexa([[.7,-.3,-2.9],[1.5,-.3,-2.7],[.7,.7,-2.6],[1.3,.5,-2.5],[.7,-.3,.9],[1.5,-.3,.7],[.7,.5,.7],[1.3,.35,.6]],{m:Tb,b:.06,s:[t,1,1]}),e.box(.08,.14,2.4,{p:[t*1.42,.12,-.9],m:Eb,b:.02}),e.box(.5,.07,.08,{p:[t*.62,-.02,3.3],m:r8,b:.01}),e.box(.6,.1,.08,{p:[t*.6,.5,-2.98],m:i8,b:.01}),e.cyl(.26,.3,.8,12,{p:[t*.5,.05,-3.1],axis:`z`,m:t8}),e.cyl(.2,.2,.1,12,{p:[t*.5,.05,-3.5],axis:`z`,m:i8});e.box(2.6,.1,.5,{p:[0,1.25,-2.7],r:[.16,0,0],m:Eb,b:.03});for(let t of[-1,1])e.box(.08,.5,.4,{p:[+t,1,-2.7],m:wb,b:.02})}},{n:`turret`,p:`hull`,at:[0,1.12,-1.2],g(e){e.cyl(.5,.6,.24,16,{m:t8}),e.box(.7,.4,.9,{p:[0,.28,0],m:o8,b:.06});for(let t of[-1,1])e.cyl(.07,.09,1.5,10,{p:[t*.2,.3,.95],axis:`z`,m:o8});e.box(.4,.06,.06,{p:[0,.4,.46],m:r8,b:.01})}},...[[1,1,2],[-1,1,2],[1,0,-1.9],[-1,0,-1.9]].map(([e,t,n],r)=>({n:`wheel`+r,p:`hull`,at:[e*1.42,-.14,n],side:e,g(e){let n=t?.56:.64;e.lathe([[n*.7,.26],[n*.96,.24],[n,.12],[n,-.12],[n*.96,-.24],[n*.7,-.26]],20,{r:[0,0,1.5708],m:n8}),e.cyl(n*.72,n*.72,.4,14,{axis:`x`,m:t8});for(let t=0;t<5;t++)e.box(.46,.12,n*.6,{p:[0,Math.sin(t*1.257)*n*.36,Math.cos(t*1.257)*n*.36],r:[-t*1.257,0,0],m:wb,b:.01});e.cyl(.13,.13,.52,8,{axis:`x`,m:Eb})}}))],m8={plates:[`plate0`,`plate1`,`plate2`,`plate3`,`plate4`,`plate5`],legA:9.2,legB:10.4,hipY:13.2};function h8(e){e.box(2.6,1.9,3.2,{m:Tb,b:.16}),e.box(2.8,.3,3.4,{p:[0,1,0],m:s8,b:.08});for(let t=0;t<3;t++)for(let n=0;n<2;n++)e.cyl(.32,.32,.4,12,{p:[-.8+t*.8,-.4+n*.85,1.5],axis:`z`,m:o8}),e.cyl(.22,.05,.4,10,{p:[-.8+t*.8,-.4+n*.85,1.62],axis:`z`,m:Eb})}function g8(e){e.hexa([[-1.9,-3,-.4],[1.5,-2.2,-.9],[-1.9,2.6,-.4],[2,2.4,-1.2],[-1.75,-2.7,.7],[1.1,-2,.2],[-1.75,2.1,.8],[1.5,2,-.1]],{m:s8,b:.16}),e.box(.35,3.4,.22,{p:[-.9,0,.78],m:Eb,b:.05});for(let t=0;t<4;t++)e.box(1.1,.14,.2,{p:[.35,-1.2+t*.5,.52],m:o8,b:.02});for(let t of[-2,1.7])e.bolt(.2,{p:[-1.45,t,.76],m:e8})}function _8(e){e.hexa([[-1.8,-.8,-2.6],[2.6,-1.9,-2.2],[-1.6,1.3,-1.9],[1.7,.6,-1.7],[-1.8,-.8,2.6],[2.6,-1.9,2.2],[-1.6,1.3,1.9],[1.7,.6,1.7]],{m:s8,b:.2}),e.hexa([[.6,.9,-.5],[1.4,.6,-.5],[1.5,2.9,-.2],[1.8,2.8,-.2],[.6,.9,.5],[1.4,.6,.5],[1.5,2.9,.2],[1.8,2.8,.2]],{m:Eb,b:.06}),e.box(.2,.3,3,{p:[2.35,-1.25,0],r:[0,0,.4],m:i8,b:.03})}function v8(e){e.hexa([[-1.7,-2.4,-.4],[1.7,-2.4,-.4],[-1.5,2.3,-.4],[1.5,2.3,-.4],[-1.3,-2,.5],[1.3,-2,.5],[-1.1,1.9,.6],[1.1,1.9,.6]],{m:s8,b:.16});for(let t=0;t<5;t++)e.box(1.9,.16,.24,{p:[0,-1.3+t*.65,.58],m:o8,b:.03})}var y8={drone:u8,walker:d8,crusher:f8,raider:p8,omega:[{n:`hip`,p:null,at:[0,13.2,0],g(e){e.lathe([[0,1.7],[3.4,1.6],[4.6,.6],[4.5,-.8],[3,-1.7],[0,-1.9]],8,{m:wb}),e.cyl(2.8,3.1,1,24,{p:[0,1.9,0],m:t8}),e.gear(3.5,.5,26,{p:[0,1.75,0],r:[0,0,1.5708],m:e8});for(let t=0;t<4;t++){let n=Math.PI/4+t*Math.PI/2,r=Math.sin(n),i=Math.cos(n);e.box(2.6,1.7,3.2,{p:[r*4.2,0,i*4.2],r:[0,n,0],m:Tb,b:.2}),e.hexa([[-1.1,.7,-1],[1.1,.7,-1],[-.9,1.3,-1],[.9,1.3,-1],[-1.4,.4,1.9],[1.4,.4,1.9],[-1,1.05,1.7],[1,1.05,1.7]],{p:[r*4.3,.2,i*4.3],r:[0,n,0],m:s8,b:.1}),e.cyl(.4,.4,.3,14,{p:[Math.sin(n+.785)*4.5,-.1,Math.cos(n+.785)*4.5],r:[1.5708,0,-(n+.785)],m:i8})}}},{n:`torso`,p:`hip`,at:[0,2.2,0],g(e){e.lathe([[0,9.4],[2.3,9.3],[4.3,7.8],[4.9,5.2],[4,2.4],[2.9,.6],[2.6,0]],10,{m:wb});for(let t=0;t<5;t++)e.ring(3.25+t*.12,2.6,.26,20,{p:[0,.7+t*.5,0],m:t%2?t8:o8});e.ring(1.9,1.45,1.3,20,{p:[0,5.1,4.1],r:[1.5708,0,0],m:e8}),e.sphere(1.42,20,{p:[0,5.1,4.2],m:a8});for(let t=0;t<4;t++)e.box(.22,3.5,.24,{p:[0,5.1,5],r:[0,0,t*.785],m:o8,b:.03});for(let t of[-1,1])c8(e,1.6,2.2,[t*5.3,6.5,0],e8),e.box(2.6,1,3.6,{p:[t*3.2,9.2,-.4],r:[0,0,-t*.24],m:o8,b:.14}),e.cyl(.95,.95,1.2,18,{p:[t*2.2,5.6,-4.1],axis:`z`,m:t8}),e.cyl(.78,.78,.4,18,{p:[t*2.2,5.6,-4.75],axis:`z`,m:a8}),e.tube([[t*1.4,8.8,-2.4],[t*2.6,10.6,-3.6],[t*2.2,13.4,-4.2]],.34,{m:o8,seg:10}),e.box(.5,.3,2.2,{p:[t*1.5,9.5,1.5],m:i8,b:.04}),e.tube([[t*1.9,1,2.4],[t*2.9,2.4,3.1],[t*2.2,4,3.9]],.26,{m:n8,seg:8});e.cyl(.8,1,1.1,16,{p:[0,9.6,.6],m:t8}),e.cyl(.9,.9,.5,18,{p:[0,8.6,-3],r:[1.9,0,0],m:a8}),e.ring(1.25,.9,.6,18,{p:[0,8.6,-3],r:[1.9,0,0],m:wb})}},{n:`head`,p:`torso`,at:[0,10.4,1],g(e){e.hexa([[-1.5,-.7,-1.7],[1.5,-.7,-1.7],[-1.2,1.3,-1.9],[1.2,1.3,-1.9],[-1.1,-.9,1.6],[1.1,-.9,1.6],[-1,.9,1.1],[1,.9,1.1]],{m:o8,b:.12}),e.box(1.9,.26,.4,{p:[0,.12,1.42],m:r8,b:.05}),e.box(.3,.9,.3,{p:[0,-.3,1.62],m:r8,b:.05}),e.hexa([[-1.4,.7,-1.4],[1.4,.7,-1.4],[-.5,2,-2.5],[.5,2,-2.5],[-1.2,.45,1.75],[1.2,.45,1.75],[-.4,1.35,.4],[.4,1.35,.4]],{m:s8,b:.1});for(let t of[-1,1])e.hexa([[.95,-1.1,-.4],[1.75,-.8,-1.2],[1.1,.8,-.8],[1.8,1,-1.6],[.85,-1.4,1.5],[1.25,-1.2,1.3],[1.05,.3,1.4],[1.4,.4,1]],{m:s8,b:.06,s:[t,1,1]})}},...[1,-1].flatMap(e=>{let t=e>0?`L`:`R`;return[{n:`arm`+t,p:`torso`,at:[e*6.6,6.5,0],side:e,g(e){e.sphere(1.5,18,{m:t8}),e.box(2,4.6,2.2,{p:[.3,-2.5,0],m:Tb,b:.24}),e.box(.5,3.2,1.6,{p:[1.4,-2.4,0],m:s8,b:.1}),c8(e,1.15,2.3,[.2,-5,0],e8),l8(e,[.2,-.8,1.5],[.2,-4.6,1.2],.26)}},{n:`fore`+t,p:`arm`+t,at:[e*.2,-5,0],side:e,g(e){e.lathe([[.9,.4],[1.4,-.6],[1.7,-3.2],[1.35,-4.8],[1,-5]],10,{m:wb});for(let t=0;t<3;t++){let n=t*2.094+.5;e.box(.7,3.4,.5,{p:[Math.sin(n)*1.55,-2.4,Math.cos(n)*1.55],r:[0,n,0],m:t?Tb:s8,b:.1})}e.ring(1.5,.95,1.2,18,{p:[0,-5.3,0],m:o8}),e.cyl(.9,.9,.3,18,{p:[0,-5.6,0],m:i8});for(let t=0;t<4;t++){let n=t*Math.PI/2+.785;e.hexa([[-.3,-7.4,-.2],[.3,-7.4,-.2],[-.5,-5.2,-.35],[.5,-5.2,-.35],[-.2,-7.4,.1],[.2,-7.4,.1],[-.4,-5.2,.35],[.4,-5.2,.35]],{p:[Math.sin(n)*1.35,0,Math.cos(n)*1.35],r:[0,n,0],m:e8,b:.05})}}}]}),{n:`rackL`,p:`torso`,at:[3.3,10.2,-1.6],side:1,g:h8},{n:`rackR`,p:`torso`,at:[-3.3,10.2,-1.6],side:-1,g:h8},{n:`plate0`,p:`torso`,at:[1.9,5.4,4.3],yaw:.36,side:1,g:g8},{n:`plate1`,p:`torso`,at:[-1.9,5.4,4.3],yaw:-.36,side:-1,g:g8},{n:`plate2`,p:`torso`,at:[5.6,8.1,0],side:1,g:_8},{n:`plate3`,p:`torso`,at:[-5.6,8.1,0],side:-1,g:_8},{n:`plate4`,p:`torso`,at:[2.2,5.6,-4.6],yaw:Math.PI,side:1,g:v8},{n:`plate5`,p:`torso`,at:[-2.2,5.6,-4.6],yaw:Math.PI,side:-1,g:v8},...[0,1,2,3].flatMap(e=>{let t=Math.PI/4+e*Math.PI/2;return[{n:`thigh`+e,p:`hip`,at:[Math.sin(t)*5.6,-.2,Math.cos(t)*5.6],g(e){e.sphere(1.35,16,{m:t8}),e.hexa([[-.75,-8.8,-.8],[.75,-8.8,-.8],[-1.1,.4,-1.2],[1.1,.4,-1.2],[-.75,-8.8,.8],[.75,-8.8,.8],[-1.1,.4,1.1],[1.1,.4,1.1]],{m:Tb,b:.16}),e.side([[1,-.6],[1.7,-2.2],[1.4,-7],[.8,-8.2]],1.7,{m:s8,b:.12}),c8(e,1.15,2.1,[0,-9.2,0],e8),l8(e,[0,-1,-1.5],[0,-8.4,-1.1],.26)}},{n:`shin`+e,p:`thigh`+e,at:[0,-9.2,0],g(e){e.hexa([[-.55,-9.4,-.55],[.55,-9.4,-.55],[-.95,.2,-.95],[.95,.2,-.95],[-.55,-9.4,.5],[.55,-9.4,.5],[-.95,.2,.9],[.95,.2,.9]],{m:wb,b:.14}),e.side([[.8,.9],[1.9,-.6],[1.5,-5.6],[.5,-8.6]],1.5,{m:s8,b:.12}),e.box(.4,4.2,.2,{p:[0,-3,1.72],r:[-.08,0,0],m:Eb,b:.04});for(let t=0;t<4;t++)e.box(1.5,.2,.2,{p:[0,-3-t*.8,-.9],m:i8,b:.03});l8(e,[0,-.8,-1.2],[0,-8.6,-.7],.22)}},{n:`foot`+e,p:`shin`+e,at:[0,-9.4,0],g(e){c8(e,.75,1.5,[0,0,0]),e.lathe([[.6,.2],[1.2,-.2],[2.1,-.75],[2.2,-1],[0,-1]],10,{m:Tb});for(let t=0;t<4;t++){let n=t*Math.PI/2+.785;e.hexa([[-.5,-1,1.4],[.5,-1,1.4],[-.4,-.35,1.3],[.4,-.35,1.3],[-.28,-1,3],[.28,-1,3],[-.18,-.8,2.8],[.18,-.8,2.8]],{r:[0,n,0],m:e8,b:.05})}}}]})],pylon:[{n:`base`,p:null,at:[0,0,0],g(e){e.lathe([[0,1],[2.6,1],[3.1,.5],[3.1,0]],8,{m:wb});for(let t=0;t<4;t++){let n=t*Math.PI/2;e.hexa([[-.4,.8,1.2],[.4,.8,1.2],[-.3,7.5,.9],[.3,7.5,.9],[-.5,.8,2.5],[.5,.8,2.5],[-.25,7.6,1.4],[.25,7.6,1.4]],{r:[0,n,0],m:t%2?s8:Tb,b:.06})}e.cyl(.55,.75,7,14,{p:[0,4.4,0],m:i8});for(let t=0;t<4;t++)e.ring(1.15,.75,.3,16,{p:[0,2+t*1.4,0],m:t8})}},{n:`orb`,p:`base`,at:[0,9.2,0],g(e){e.sphere(1,18,{m:a8}),e.ring(1.8,1.45,.35,24,{m:e8}),e.ring(1.8,1.45,.3,24,{r:[1.5708,0,0],m:t8})}}]},b8={},x8=new dn,S8=new z(1,1,1),C8=new z(0,1,0),w8=new z,T8=new V,E8=class{constructor(e){let t=y8[e];if(this.type=e,this.index={},this.bones=t.map((e,t)=>{this.index[e.n]=t;let n=new dn().setFromAxisAngle(C8,e.yaw||0);return{name:e.n,i:t,parent:e.p===null?-1:this.index[e.p],pos:new z(...e.at),p0:new z(...e.at),q:new dn,q0:n,s:1,m:new V,l:new V}}),this.palette=new b0([{c:2895667,metal:.75,rough:.46,wear:.9,detail:.9},{c:6514539,metal:.55,rough:.44,wear:1,detail:1},{c:8133414,metal:.4,rough:.4,wear:1,detail:.7},{c:0xa07c42,metal:.95,rough:.34,wear:.4,detail:.3},{c:0x9ba0a5,metal:1,rough:.26,wear:.3,detail:.2},{c:1184276,rough:.92,wear:0,detail:0},{c:2229258,e:0xff1c48,ei:7,rough:.2,wear:0,detail:0},{c:2361858,e:0xff5a14,ei:3,rough:.4,wear:0,detail:0},{c:2757636,e:0xffa626,ei:6,rough:.3,wear:0,detail:0},{c:1513756,metal:.85,rough:.34,wear:.7,detail:.4},{c:0xc9bfa9,metal:.25,rough:.5,wear:1,detail:.9},{c:4474958,metal:.7,rough:.4,wear:.9,detail:1}]),this.material=x0(this.palette,{key:`enemy`,detailScale:e===`omega`?.24:.5}),this.u=this.material.userData.uniforms,this.u.uDirt.value=.8,!b8[e]){let n=new Sv;t.forEach((e,t)=>{n.into(t,e.side<0?-1:1),e.g(n)});let r=n.build();this._fk(T8),S0(r,this.bones.map(e=>e.m),0,{cell:e===`omega`?.42:e===`pylon`?.3:.15,radius:6,min:.15}),r.userData.tris=n.triangleCount,b8[e]=r}this.geometry=b8[e],this.three=this.bones.map(()=>{let e=new rc;return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e}),this.skeleton=new sc(this.three,this.three.map(()=>T8)),this.mesh=new nc(this.geometry,this.material),this.mesh.bind(this.skeleton,new V),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.matrixAutoUpdate=!1,this.mesh.boundingSphere=new io(new z,{drone:4,walker:7,crusher:10,raider:5,omega:34,pylon:12}[e]),this.mesh.boundingBox=new aa,this.mesh.name=`enemy-`+e,this.root=new V,this.flash=0}b(e){return this.bones[this.index[e]]}_fk(e){for(let t of this.bones)x8.copy(t.q0).multiply(t.q),t.l.compose(t.pos,x8,t.s===1?S8:w8.setScalar(Math.max(t.s,1e-4))),t.parent>=0?t.m.multiplyMatrices(this.bones[t.parent].m,t.l):t.m.multiplyMatrices(e,t.l)}update(e){this._fk(this.root);for(let e=0;e<this.bones.length;e++)this.three[e].matrixWorld.copy(this.bones[e].m);let t=this.mesh.boundingSphere.center.setFromMatrixPosition(this.root);this.type===`omega`?t.y+=14:this.type!==`drone`&&(t.y+=3),this.flash*=Math.exp(-14*e),this.u.uFlash.value.set(1,.72,.6,this.flash)}point(e,t,n,r,i){return i.set(t,n,r).applyMatrix4(this.b(e).m)}leg(e,t,n,r,i,a,o,s){let c=this.b(e),l=this.b(t);ex.subVectors(r,c.pos);let u=ex.length(),d=(i+a)*.998;u>d&&(u=d),u<Math.abs(i-a)+.05&&(u=Math.abs(i-a)+.05),ex.normalize(),tx.copy(o).addScaledVector(ex,-o.dot(ex)).normalize();let f=(i*i+u*u-a*a)/(2*i*u),p=Math.sqrt(Math.max(0,1-f*f));nx.copy(ex).multiplyScalar(i*f).addScaledVector(tx,i*p),ux(nx,tx,ix),c.q.copy(c.q0).invert().multiply(ix),rx.copy(ex).multiplyScalar(u).sub(nx),ux(rx,tx,ax),l.q.copy(ix).invert().multiply(ax),n&&this.b(n).q.copy(ax).invert().multiply(s)}},ex=new z,tx=new z,nx=new z,rx=new z,ix=new dn,ax=new dn,ox=new z,sx=new z,cx=new z,lx=new V;function ux(e,t,n){sx.copy(e).normalize().negate(),ox.crossVectors(sx,t).normalize(),ox.lengthSq()<.5&&ox.set(1,0,0),cx.crossVectors(ox,sx),n.setFromRotationMatrix(lx.makeBasis(ox,sx,cx))}var dx=new z,fx=new z,px=new z,mx=new dn,hx=new hr(0,0,0,`YXZ`),gx=new z(1,1,1);new V,new dn;var _x=Math.random,vx=class{constructor(e){this.c=e,this.N=96,this.d=new Uint16Array(this.N*this.N),this.q=new Int32Array(this.N*this.N),this.t=0,this.ox=this.oz=0,this.ready=!1}update(e,t,n){this.t-=e,this.t>0||(this.t=.35,this.build(t,n))}build(e,t){let n=this.c,r=n.navCell,i=this.N,a=n.navN,o=n.nav,s=this.d,c=this.q,l=Math.floor((e+750)/r),u=Math.floor((t+750)/r);this.ox=W(l-i/2,0,a-i),this.oz=W(u-i/2,0,a-i),s.fill(65535);let d=0,f=0,p=W(l-this.ox,0,i-1),m=W(u-this.oz,0,i-1);for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++){let d=p+l,h=m+u;if(d<0||h<0||d>=i||h>=i||o[(h+this.oz)*a+d+this.ox])continue;let g=(d+this.ox+.5)*r-750,_=(h+this.oz+.5)*r-750;(!l&&!u||n.phys.clear3(e,1.6,t,g,1.6,_))&&(s[h*i+d]=0,c[f++]=h*i+d)}for(f||(s[m*i+p]=0,c[f++]=m*i+p);d<f;){let e=c[d++],t=e%i,n=e/i|0,r=s[e]+1;for(let e=0;e<4;e++){let l=t+(e===0?1:e===1?-1:0),u=n+(e===2?1:e===3?-1:0);if(l<0||u<0||l>=i||u>=i)continue;let d=u*i+l;s[d]<=r||o[(u+this.oz)*a+l+this.ox]||(s[d]=r,c[f++]=d)}}this.ready=!0}dir(e,t,n){let r=this.c.navCell,i=this.N,a=Math.floor((e+750)/r)-this.ox,o=Math.floor((t+750)/r)-this.oz;if(!this.ready||a<1||o<1||a>=i-1||o>=i-1)return!1;let s=65535,c=0,l=0,u=this.d,d=o*i+a,f=u[d];if(f===0)return!1;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){if(!e&&!t)continue;let n=u[d+t*i+e];if(n===65535||e&&t&&(u[d+e]===65535||u[d+t*i]===65535))continue;let r=n+(e&&t?.4:0);r<s&&(s=r,c=e,l=t)}if(s===65535||f!==65535&&s>f+1)return!1;let p=(a+c+this.ox+.5)*r-750-e,m=(o+l+this.oz+.5)*r-750-t,h=Math.hypot(p,m)||1;return n.x=p/h,n.z=m/h,n.d=s*r,!0}},yx={drone:{hp:34,radius:1.7,height:2,points:60,label:`SCOUT DRONE`,speed:17,mass:.08,sight:95},walker:{hp:125,radius:1.7,height:5.4,points:120,label:`ASSAULT WALKER`,speed:10,mass:.3,sight:85},crusher:{hp:460,radius:3.1,height:6.4,points:400,label:`HEAVY CRUSHER`,speed:8,mass:.85,sight:80},raider:{hp:330,radius:2.2,height:2.4,points:260,label:`RAIDER`,speed:40,mass:.35,sight:160},pylon:{hp:100,radius:3.2,height:10,points:350,label:`SHIELD PYLON`,mass:.6,sight:0}},bx=class{constructor(e,t){this.type=e,this.sys=t,this.G=t.G,Object.assign(this,yx[e]),this.maxHp=this.hp,this.rig=new E8(e),this.pos=new z,this.vel=new z,this.prev={x:0,y:0,z:0,yaw:0},this.vis={x:0,y:0,z:0,yaw:0},this.nav={x:0,z:0,d:0},this.fly=0,this.active=!1}spawn(e,t,n={}){let r=this.G;Object.assign(this,yx[this.type]),this.hp=this.maxHp=yx[this.type].hp*(n.hpK||1)*(1+(r.threat||0)*.08),this.pos.set(e,n.y??r.phys.ground(e,t,n.y0??1,2),t),this.vel.set(0,0,0),this.yaw=n.yaw??_x()*6.28,this.dead=!1,this.active=!0,this.state=`patrol`,this.t=0,this.cd=1+_x()*1.5,this.home={x:e,z:t},this.wp=null,this.goal=n.goal||null,this.hold=n.hold||0,this.los=!1,this.losT=_x()*.2,this.recent=0,this.evCd=0,this.dir=_x()<.5?-1:1,this.phase=_x(),this.ramCd=0,this.tag=n.tag||``,this.alerted=!!n.alert,n.alert&&(this.state=`chase`),this.stag=0,this.gait=0,this.move=0,this.dieT=0,this.born=0,this.passive=!!n.passive,this.rig.mesh.visible=!0,this.rig.palette.glow(Cb.EYE,7),this.rig.palette.glow(Cb.VENT,3),this.rig.palette.glow(Cb.CORE,6),this.init(n),this._store(),Object.assign(this.vis,this.prev)}init(){}_store(){let e=this.prev;e.x=this.pos.x,e.y=this.pos.y,e.z=this.pos.z,e.yaw=this.yaw}center(e){return e.set(this.pos.x,this.pos.y+this.fly+this.height*.55,this.pos.z)}aimPoint(e){return this.center(e)}hitTest(e,t,n,r,i,a,o,s){let c=this.pos,l=this.height,u=this.radius+s;this.part=null;let d=-1,f=l>this.radius*2.2?3:1;for(let s=0;s<f;s++){let p=Sb(c.x,c.y+this.fly+(f===1?l*.5:u*.8+(l-u*1.5)*(s/(f-1))),c.z,u,e,t,n,r,i,a,o);p>=0&&(d<0||p<d)&&(d=p)}return d}shove(e,t){this.pos.x+=e,this.pos.z+=t}go(e){this.state=e,this.t=0}damage(e,t){if(this.dead)return 0;if(e=this.mod(e,t),this.hp-=e,this.recent+=e,this.rig.flash=Math.min(.6,.22+e*.006),!this.alerted&&!this.passive&&this.alert(),t.knock){let e=t.knock*(1-(this.mass||0)*.8);this.vel.x+=(t.dx||0)*e,this.vel.z+=(t.dz||0)*e,t.heavy&&this.mass<.6&&this.go(`stagger`)}return this.hp<=0&&this.die(t),e}mod(e){return e}alert(){this.alerted=!0,this.G.audio.play(`detect`,this.pos),this.state===`patrol`&&this.go(`alert`),this.sys.alertNear(this)}die(e){this.dead=!0,this.hp=0,this.dieT=0,this.sys.release(this),this.G.combat.onKill(this,e),this.sys.onKill&&this.sys.onKill(this,e),this.rig.palette.glow(Cb.EYE,.2),(this.state===`aim`||this.state===`burst`)&&(this.state=`dead`)}explode(e){let t=this.center(dx),n=this.G;n.fx.explosion(t.x,t.y,t.z,e),n.fx.debris(t.x,t.y,t.z,12*e,16,[.12,.12,.13],.42),n.audio.play(`explosion`,t,W(e*.8,.5,1.4)),n.shake(t,.3*e),this.remove()}remove(){this.active=!1,this.rig.mesh.visible=!1}target(){let e=this.goal,t=this.G.ch.body.pos,n=this.sys.tgt;return e&&e.hp>0&&Math.hypot(t.x-this.pos.x,t.z-this.pos.z)>42?(n.x=e.x,n.y=e.y,n.z=e.z,n.r=e.r,n.obj=e):(n.x=t.x,n.y=t.y+(this.G.ch.isRobot?4.4:1.3),n.z=t.z,n.r=1.5,n.obj=null),n}sense(e,t){if(this.losT-=e,this.losT<=0){this.losT=.22+_x()*.08;let e=this.center(dx);this.los=this.G.phys.clear3(e.x,e.y+.6,e.z,t.x,t.y+.5,t.z)||t.obj&&this.dist<50}}path(e,t){let n=this.nav,r=e.obj?this.sys.flowGoal:this.sys.flow;return(!this.los||t>60)&&r.dir(this.pos.x,this.pos.z,n)||(n.x=(e.x-this.pos.x)/(t||1),n.z=(e.z-this.pos.z)/(t||1)),n}integrate(e,t,n,r,i=1.2){for(let e of this.sys.list){if(e===this||e.dead||e.boss||e.fly>5!=this.fly>5)continue;let r=this.pos.x-e.pos.x,i=this.pos.z-e.pos.z,a=r*r+i*i,o=this.radius+e.radius+2.2;if(a<o*o&&a>.01){let e=Math.sqrt(a),s=(o-e)*3.2;t+=r/e*s,n+=i/e*s}}let a=1-Math.exp(-r*e);this.vel.x+=(t-this.vel.x)*a,this.vel.z+=(n-this.vel.z)*a;let o=this.G.phys,s=Math.hypot(this.vel.x,this.vel.z),c=Math.max(1,Math.ceil(s*e/.9));this.bump=0;for(let t=0;t<c;t++){this.pos.x+=this.vel.x*e/c,this.pos.z+=this.vel.z*e/c;let t=this.pos.y+(this.fly>0?this.fly-1:0);if(o.resolve(this.pos,Math.min(this.radius,2.4),t,t+(this.fly>0?2.5:this.height),this.fly>0?0:i)>0){let e=this.vel.x*o.nx+this.vel.z*o.nz;e<0&&(this.vel.x-=o.nx*e,this.vel.z-=o.nz*e,this.bump=-e)}}o.isWater(this.pos.x,this.pos.z)&&this.fly<=0&&o.ground(this.pos.x,this.pos.z,this.pos.y,1)<-1&&(this.pos.x=this.prev.x,this.pos.z=this.prev.z,this.vel.multiplyScalar(-.3));let l=o.ground(this.pos.x,this.pos.z,this.pos.y,i);this.pos.y=l<this.pos.y-1.3&&this.fly<=0?Math.max(l,this.pos.y-20*e):K(this.pos.y,l,16,e)}wander(e,t){(!this.wp||Math.hypot(this.wp[0]-this.pos.x,this.wp[1]-this.pos.z)<4||this.bump>1||(this.wpT-=e)<0)&&(this.wp=this.G.city.free(this.home.x,this.home.z,4,26),this.wpT=6);let n=this.wp[0]-this.pos.x,r=this.wp[1]-this.pos.z,i=Math.hypot(n,r)||1;this.integrate(e,n/i*t,r/i*t,3),this.yaw=l0(this.yaw,Math.atan2(n,r),3,e)}shootAt(e,t,n,r,i,a,o,s,c){this.rig.point(t,n,r,i,dx);let l=this.G.ch.body.vel,u=Math.hypot(e.x-dx.x,e.y-dx.y,e.z-dx.z),d=e.obj?0:W(u/a,0,1.2)*.62;fx.set(e.x+l.x*d-dx.x,e.y-dx.y,e.z+l.z*d-dx.z).normalize(),fx.x+=(_x()-.5)*s,fx.y+=(_x()-.5)*s*.6,fx.z+=(_x()-.5)*s,fx.normalize(),this.G.combat.shoot(dx.x,dx.y,dx.z,fx.x*a,fx.y*a,fx.z*a,{dmg:o,own:0,kind:0,life:2.6,col:Q.red,w:.24,...c}),this.G.fx.muzzle(dx.x,dx.y,dx.z,fx.x,fx.y,fx.z,Q.red,1),this.G.audio.play(`enemyShot`,dx)}step(e){this._store(),this.t+=e,this.cd-=e,this.evCd-=e,this.born+=e,this.recent=Math.max(0,this.recent-34*e);let t=this.target();this.dist=Math.hypot(t.x-this.pos.x,t.z-this.pos.z),this.dead?this.dying(e):(this.type!==`pylon`&&this.sense(e,t),!this.alerted&&!this.passive&&(this.goal||this.los&&this.dist<this.sight||this.dist<24)&&this.alert(),this.think(e,t),t.obj&&t.obj.hit&&this.fired&&(this.fired=!1))}interp(e){let t=this.prev,n=this.vis;n.x=G(t.x,this.pos.x,e),n.y=G(t.y,this.pos.y,e),n.z=G(t.z,this.pos.z,e),n.yaw=t.yaw+c0(t.yaw,this.yaw)*e}spin(e,t,n){this.rig.b(e).q.setFromAxisAngle(t,n)}},xx=new z(1,0,0),Sx=new z(0,1,0),Cx=new z(0,0,1),wx={drone:class extends bx{init(){this.fly=9+_x()*5,this.alt=this.fly,this.tiltX=this.tiltZ=0,this.shots=0}think(e,t){let n=this.dist,r=0,i=0,a=3.2,o=(t.x-this.pos.x)/(n||1),s=(t.z-this.pos.z)/(n||1),c=Math.atan2(o,s);switch(this.state){case`patrol`:this.wander(e,6),this.fly=K(this.fly,this.alt,1,e);return;case`alert`:this.t>.4&&this.go(`chase`);break;case`evade`:r=-s*this.dir*30,i=o*this.dir*30,a=9,this.t>.4&&this.go(`chase`);break;case`stagger`:a=1.4,this.fly=K(this.fly,this.alt*.6,3,e),this.t>.6&&this.go(`chase`);break;case`retreat`:r=-o*20,i=-s*20,this.t>1.6&&this.go(`chase`);break;case`aim`:r=-s*this.dir*5,i=o*this.dir*5,this.rig.palette.glow(Cb.EYE,7+14*Math.abs(Math.sin(this.t*24))),this.t>.42&&(this.shots=3,this.go(`burst`));break;case`burst`:r=-s*this.dir*5,i=o*this.dir*5,this.t>.13&&(this.t=0,this.shootAt(t,`gun`,this.shots%2?.13:-.13,-.02,1.3,64,4.2,.03),this.hitGoal(t,3),--this.shots<=0&&(this.sys.release(this),this.rig.palette.glow(Cb.EYE,7),this.cd=1.3+_x()*1.4,this.go(this.hp<this.maxHp*.4&&_x()<.4?`retreat`:`chase`)));break;default:{let e=t.obj?20:21;if(n>e+7||!this.los){let e=this.path(t,n);r=e.x*this.speed*(n>60?1.5:1),i=e.z*this.speed*(n>60?1.5:1),n>30&&(c=Math.atan2(r,i))}else{let t=W((n-e)/6,-1,1);r=o*t*12-s*this.dir*10,i=s*t*12+o*this.dir*10}this.bump>1&&(this.dir=-this.dir),this.cd<=0&&this.los&&n<52&&this.sys.token(this)&&this.go(`aim`)}}this.recent>9&&this.evCd<=0&&this.state!==`burst`&&(this.evCd=1.8,this.dir=_x()<.5?-1:1,this.sys.release(this),this.go(`evade`));let l=this.alt+Math.sin(this.G.time*1.7+this.phase*9)*.8+(this.G.ch.body.pos.y-this.pos.y>6?this.G.ch.body.pos.y-this.pos.y:0);this.fly=K(this.fly,l,1.8,e),this.integrate(e,r,i,a),this.yaw=l0(this.yaw,c,6,e)}hitGoal(e,t){if(e.obj){let n=e.obj;this.G.later(.3,()=>n.hit(t))}}dying(e){this.dieT+=e,this.vel.y-=26*e,this.fly+=this.vel.y*e,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.yaw+=9*e,_x()<.5&&this.G.fx.smoke(this.pos.x,this.pos.y+this.fly,this.pos.z,.9,.8),(this.pos.y+this.fly<.8||this.dieT>1.3)&&(this.fly=Math.max(.6,this.fly),this.explode(.75),this.vel.y=0)}render(e,t){this.interp(t);let n=this.vis,r=Math.sin(n.yaw),i=Math.cos(n.yaw),a=this.vel.x*r+this.vel.z*i,o=this.vel.x*i-this.vel.z*r;this.tiltX=K(this.tiltX,W(a*.02,-.45,.45),6,e),this.tiltZ=K(this.tiltZ,W(-o*.022,-.5,.5),6,e),this.dead&&(this.tiltX+=e*5),hx.set(this.tiltX,n.yaw,this.tiltZ),this.rig.root.compose(px.set(n.x,n.y+this.fly+1,n.z),mx.setFromEuler(hx),gx);let s=this.G.time*34;for(let e=0;e<3;e++)this.spin(`fan`+e,Sx,s+e),this.spin(`pod`+e,xx,this.tiltX*.8);let c=this.sys.tgtP,l=c.y-(n.y+this.fly+1),u=Math.max(3,Math.hypot(c.x-n.x,c.z-n.z)),d=W(-Math.atan2(l,u)-this.tiltX,-.4,1.1);this.spin(`eye`,xx,d),this.spin(`gun`,xx,d),this.rig.update(e)}},walker:class extends bx{init(){this.shots=0,this.torso=0,this.pitch=0,this.kick=[0,0],this.lean=0,this.sway=0}think(e,t){let n=this.dist,r=(t.x-this.pos.x)/(n||1),i=(t.z-this.pos.z)/(n||1),a=0,o=0,s=null,c=this.rig.palette;switch(this.state){case`patrol`:this.wander(e,3.6),this.torso=K(this.torso,Math.sin(this.G.time*.7+this.phase*6)*.7,2,e);return;case`alert`:s=Math.atan2(r,i),this.t>.55&&this.go(`chase`);break;case`stagger`:this.t>.7&&this.go(`chase`);break;case`evade`:a=-i*this.dir*17,o=r*this.dir*17,this.t>.5&&this.go(`chase`);break;case`retreat`:{let e=this.path(t,n);a=-e.x*12,o=-e.z*12,this.t>2.2&&this.go(`chase`);break}case`aim`:{s=Math.atan2(r,i);let e=i0(this.t/.6);c.glow(Cb.EYE,7+e*12),this.rig.point(`armL`,.14,-.42,3,dx),this.G.fx.streak(dx.x,dx.y,dx.z,G(dx.x,t.x,.96),G(dx.y,t.y,.96),G(dx.z,t.z,.96),.05+.05*e,Q.red,.5+e*1.6,!0),this.t>.6&&(this.shots=6,this.go(`burst`));break}case`burst`:if(s=Math.atan2(r,i),this.t>.11){this.t=0;let e=this.shots%2;if(this.kick[e]=1,this.shootAt(t,e?`armL`:`armR`,e?.14:-.14,-.42,3.1,74,5.2,.035),t.obj){let e=t.obj;this.G.later(.35,()=>e.hit(5))}--this.shots<=0&&(this.sys.release(this),c.glow(Cb.EYE,7),this.cd=1.2+_x()*1.6,this.dir=-this.dir,this.go(this.hp<this.maxHp*.3&&_x()<.5?`retreat`:`recover`))}break;case`recover`:s=Math.atan2(r,i),a=-i*this.dir*6.5,o=r*this.dir*6.5,this.t>1.1&&this.go(`chase`);break;default:{let e=t.obj?26:25;if(n>e+8||!this.los){let e=this.path(t,n),r=this.speed*(n>60?1.45:1);a=e.x*r,o=e.z*r}else{let t=W((n-e)/7,-1,1);a=r*t*8-i*this.dir*4.5,o=i*t*8+r*this.dir*4.5,s=Math.atan2(r,i),this.bump>1&&(this.dir=-this.dir)}this.cd<=0&&this.los&&n<56&&this.sys.token(this)&&this.go(`aim`)}}this.recent>34&&this.evCd<=0&&this.state!==`stagger`&&(this.evCd=3,this.sys.release(this),this.dir=_x()<.5?-1:1,this.go(`evade`)),this.integrate(e,a,o,this.state===`stagger`?2:6);let l=Math.hypot(this.vel.x,this.vel.z),u=Math.atan2(this.vel.x,this.vel.z);l>1.5&&(s===null||Math.abs(c0(s,u))<1)?this.yaw=l0(this.yaw,u,5,e):s!==null&&(this.yaw=l0(this.yaw,s,5,e)),this.torso=l0(this.torso,W(c0(this.yaw,Math.atan2(r,i)),-1.5,1.5),9,e),this.pitch=K(this.pitch,W(-Math.atan2(t.y-this.pos.y-4.4,n),-.6,.5),8,e)}dying(e){this.dieT+=e,this.vel.multiplyScalar(1-3*e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,_x()<.35&&this.G.fx.sparks(this.pos.x,this.pos.y+3.5,this.pos.z,0,1,0,2,9,Q.hot),this.dieT>.62&&this.explode(1.1)}render(e,t){this.interp(t);let n=this.vis,r=Math.sin(n.yaw),i=Math.cos(n.yaw),a=this.vel.x*r+this.vel.z*i,o=this.vel.x*i-this.vel.z*r,s=Math.hypot(a,o);this.move=K(this.move,s0(.3,2.5,s),8,e);let c=W(1+s*.16,1,2.9),l=this.gait;this.gait+=s*e/(c*2);let u=this.dead?a0(this.dieT/.6):0,d=this.state===`stagger`?Math.sin(Math.min(1,this.t/.7)*Math.PI):0;this.lean=K(this.lean,W(a*.014,-.2,.25),5,e);let f=Math.abs(Math.sin(this.gait*6.283))*.16*this.move;hx.set(this.lean+u*1.1-d*.35,n.yaw,u*.4),this.rig.root.compose(px.set(n.x,n.y-f-u*1.4-.12-d*.25,n.z),mx.setFromEuler(hx),gx);let p=this.rig.b(`hip`);p.pos.y=p.p0.y,p.q.setFromAxisAngle(Cx,Math.sin(this.gait*6.283)*.05*this.move),mx.setFromAxisAngle(xx,-this.lean);for(let e=0;e<2;e++){let t=e?-1:1,u=((this.gait+e*.5)%1+1)%1,p,m=0;if(u<.5)p=.5-u*2;else{let e=(u-.5)*2;p=-.5+a0(e),m=Math.sin(e*Math.PI)*.75}let h=this.move,g=s>.1?o/s:0,_=s>.1?a/s:1;dx.set(t*1.12+g*p*c*h,-2.58+m*h+f*.9+.12+d*.25,.15+_*p*c*h+(1-h)*t*.35);let v=e?`R`:`L`;this.rig.leg(`thigh`+v,`shin`+v,`foot`+v,dx,1.55,1.55,fx.set(0,.1,-1),mx),Math.floor(l+e*.5)!==Math.floor(this.gait+e*.5)&&h>.4&&(this.G.audio.play(`step`,n,.45),this.G.fx.dust(n.x+i*t,n.y+.1,n.z-r*t,1,1.1))}this.spin(`torso`,Sx,this.torso),this.spin(`head`,xx,this.pitch*.6);for(let t=0;t<2;t++){this.kick[t]=K(this.kick[t],0,16,e);let n=t?`L`:`R`,r=this.rig.b(`arm`+n);r.q.setFromAxisAngle(xx,this.alerted?this.pitch:.45),r.pos.z=r.p0.z-this.kick[t]*.34}this.rig.update(e)}},crusher:class extends bx{init(){this.guard=170,this.arm=[0,0],this.lunge=0,this.torso=0,this.crack=!1,this.wind=0,this.mort=0,this.rig.palette.setColor(Cb.BONE,0xc9bfa9),this.fore=0,this.spinT=0}mod(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw),i=(t.dx||0)*-n+(t.dz||0)*-r;if(this.crit=!1,t.kind===`gun`||t.kind===`blast`)return i<-.35&&t.kind===`gun`?(this.crit=!0,e*1.9):this.guard>0&&i>-.2?(this.guard-=e*.3,e*.35):e;if(this.guard>0){if(this.guard-=e,this.guard<=0){this.crack=!0,this.G.ui.feed(`ARMOR BROKEN`,100,1),this.G.addScore(100);let e=this.center(dx);this.G.fx.debris(e.x,e.y,e.z,16,15,[.5,.46,.4],.5),this.G.audio.play(`clank`,e,2),this.rig.palette.setColor(Cb.BONE,3814448),this.sys.release(this),this.go(`stun`)}return e*.75}return e*(this.state===`stun`?1.35:1.1)}think(e,t){let n=this.dist,r=(t.x-this.pos.x)/(n||1),i=(t.z-this.pos.z)/(n||1),a=this.G,o=this.rig.palette,s=0,c=0,l=3,u=2.2,d=Math.atan2(r,i);this.wind=K(this.wind,0,8,e);let f=Math.sin(this.yaw),p=Math.cos(this.yaw);switch(this.state){case`patrol`:this.wander(e,3),this.pose(0,0,e);return;case`alert`:this.pose(-.6,-.8,e),this.t>.7&&this.go(`chase`);break;case`stagger`:case`stun`:u=0,this.pose(.35,-.2,e),_x()<.2&&a.fx.sparks(this.pos.x,this.pos.y+4,this.pos.z,0,1,0,3,9),this.t>(this.state===`stun`?2.3:.5)&&this.go(`chase`);break;case`smash`:{let t=i0(this.t/.95);u=t<.7?2.4:0;let n=this.pos.x+f*5.2,r=this.pos.z+p*5.2;if(this.t<.95)this.pose(-2.75*a0(t*1.4),-.5,e,14),a.fx.tele(n,this.pos.y,r,11,t),o.glow(Cb.VENT,3+t*12);else{if(this.pose(-.5,-.25,e,40),!this.done){this.done=!0,a.fx.shock(n,this.pos.y,r,12,Q.red,.5),a.fx.scorch(n,r,3.6,this.pos.y+.04),a.fx.debris(n,this.pos.y,r,12,12,[.3,.29,.28],.4),a.audio.play(`slam`,this.pos);let e=a.ch.body.pos,t=Math.hypot(e.x-n,e.z-r);t<12.5&&e.y<this.pos.y+2.6&&a.combat.hurt(30*(1-.45*i0(t/12)),n,r,{knock:20}),a.shake({x:n,y:0,z:r},.8),o.glow(Cb.VENT,3),this.sys.release(this)}this.t>2&&(this.cd=1.4+_x(),this.go(`chase`))}break}case`charge`:this.t<.9?(u=3,this.pose(.45,-1.7,e),this.wind=1,o.glow(Cb.VENT,3+this.t*13),a.fx.tele(this.pos.x+f*21,this.pos.y,this.pos.z+p*21,21,this.t/.9,1,this.yaw,3.4),this.snd||(this.snd=!0,a.audio.play(`charge`,this.pos,1))):(u=.35,s=f*34,c=p*34,l=6,this.pose(-1.25,-.4,e,14),_x()<.7&&a.fx.dust(this.pos.x-f*2.6,this.pos.y+.3,this.pos.z-p*2.6,2,2.4),!this.done&&n<5.8&&(this.done=!0,a.combat.hurt(34,this.pos.x,this.pos.z,{knock:30}),a.audio.play(`crash`,this.pos,1.2),a.shake(this.pos,.9)),a.city.props.query(this.pos.x+f*2,this.pos.y,this.pos.z+p*2,3,e=>a.combat.breakProp(e,200,f*26,8,p*26)),this.bump>9?(a.audio.play(`crash`,this.pos,1.4),a.shake(this.pos,.8),a.fx.dust(this.pos.x+f*3,this.pos.y+1.5,this.pos.z+p*3,10,4),this.sys.release(this),o.glow(Cb.VENT,3),this.cd=1.5,this.go(`stun`)):this.t>2.15&&(this.sys.release(this),o.glow(Cb.VENT,3),this.cd=1.8+_x(),this.go(`chase`)));break;case`mortar`:if(this.pose(-.3,-1.1,e),this.t>.7+this.mort*.32){let e=this.mort++;if(e<3){let n=a.ch.body.vel,r=1.45,i=t.x+(t.obj?0:n.x*r*(.4+e*.32))+(_x()-.5)*6,o=t.z+(t.obj?0:n.z*r*(.4+e*.32))+(_x()-.5)*6;if(this.rig.point(`torso`,(e-1)*.5,3.9,-.55,dx),a.combat.mortar(dx.x,dx.y,dx.z,i,o,r,17,6.5),this.sys.marks.push({x:i,z:o,r:6.5,t:0,T:r}),a.fx.muzzle(dx.x,dx.y,dx.z,0,1,0,Q.orange,1.8),a.audio.play(`missile`,dx),t.obj){let e=t.obj;a.later(r,()=>e.hit(16))}}else this.sys.release(this),this.cd=2.6+_x()*1.6,this.go(`chase`)}break;default:if(this.done=!1,this.snd=!1,this.mort=0,this.pose(-.35,-.75,e),n>9||!this.los){let e=this.path(t,n),r=this.speed*(n>60?1.7:1);s=e.x*r,c=e.z*r,this.los||(d=Math.atan2(e.x,e.z))}if(this.cd<=0&&this.los){let e=n<13&&!t.obj;this.sys.token(this)&&(e?this.go(`smash`):n<44&&_x()<.55&&!t.obj&&Math.abs(c0(this.yaw,d))<.6?this.go(`charge`):n<100?this.go(`mortar`):this.sys.release(this))}}if(this.integrate(e,s,c,l,1.2),u>0){let t=c0(this.yaw,d);this.yaw+=W(t,-u*e,u*e)}}pose(e,t,n,r=7){this.arm[0]=K(this.arm[0],e,r,n),this.fore=K(this.fore,t,r,n)}dying(e){if(this.dieT+=e,this.pose(.4,-.1,e),_x()<.12){let e=this.center(dx);this.G.fx.explosion(e.x+(_x()-.5)*4,e.y+(_x()-.5)*3,e.z+(_x()-.5)*4,.5),this.G.audio.play(`explosion`,e,.4)}this.dieT>1.3&&this.explode(2)}render(e,t){this.interp(t);let n=this.vis,r=this.vel.x*Math.sin(n.yaw)+this.vel.z*Math.cos(n.yaw),i=this.dead?a0(this.dieT/1.2):0,a=+(this.state===`stun`);this.lunge=K(this.lunge,W(-r*.008+this.wind*.1,-.12,.14),5,e),this.rig.root.compose(px.set(n.x,n.y+Math.sin(this.G.time*31)*.012,n.z),mx.setFromAxisAngle(Sx,n.yaw),gx),this.rig.b(`base`).q.setFromAxisAngle(xx,-this.lunge*.4),this.rig.b(`torso`).q.setFromEuler(hx.set(-this.lunge+i*.5+a*(.24+Math.sin(this.G.time*9)*.04),0,0)),this.rig.b(`head`).q.setFromEuler(hx.set(a*.4,Math.sin(this.G.time*.9+this.phase*5)*.12*(1-a),0));for(let[e,t]of[[`L`,1],[`R`,-1]])this.rig.b(`arm`+e).q.setFromEuler(hx.set(this.arm[0],0,t*.16)),this.rig.b(`fore`+e).q.setFromEuler(hx.set(this.fore,0,0));Math.abs(r)>3&&(this.spinT-=e)<0&&(this.spinT=.16,this.G.fx.dust(n.x,n.y+.1,n.z,1,2,void 0,.25)),this.rig.update(e)}},raider:class extends bx{init(e){let t=this.sys.loop;this.s=e.s??0,this.lat=e.lat??0,this.latT=this.lat,this.sp=30,this.wob=0,this.shots=0,this.roll=0,this.pitch=0,this.spinW=0,this.tur=0,this.ghost=!0;let n=t.at(this.s,this.lat,dx);this.pos.set(n.x,this.G.phys.ground(n.x,n.z,20,0),n.z),this.yaw=n.w||0,this.gap=e.gap??40,this.mine=4}damage(e,t){let n=super.damage(e*(t.kind===`gun`?.8:1),t);return(t.kind===`ram`||t.kind===`shift`||t.kind===`slam`)&&(this.wob=1,this.sp*=.8,this.latT=W(this.latT+(t.dx||0)*5,-7.5,7.5)),n}think(e,t){let n=this.G,r=this.sys.loop,i=r.near(n.ch.body.pos.x,n.ch.body.pos.z),a=this.s-i,o=r.len;a=((a+o/2)%o+o)%o-o/2;let s=n.ch.speed,c=a<this.gap?Math.min(56,s+7):a>this.gap+60?26:W(s*.9,27,44);a<-8&&(c=Math.min(58,s+14)),a>170&&(c=17),this.sp=K(this.sp,c,a<0?1.6:.8,e),(this.latC=(this.latC||0)-e)<0&&(this.latC=1.6+_x()*2.4,this.latT=W((_x()-.5)*15,-7,7)),this.wob=K(this.wob,0,1.4,e),this.lat=K(this.lat,this.latT,1.6,e),this.s=(this.s+this.sp*e)%o;let l=this.pos.x,u=this.pos.z,d=r.at(this.s,this.lat+Math.sin(n.time*9)*this.wob*1.4,dx);this.pos.x=K(l,d.x,14,e),this.pos.z=K(u,d.z,14,e),this.vel.set((this.pos.x-l)/e,0,(this.pos.z-u)/e);let f=n.phys.ground(this.pos.x,this.pos.z,this.pos.y,2.2);this.pos.y=f>this.pos.y?K(this.pos.y,f,24,e):Math.max(f,this.pos.y-14*e);let p=Math.atan2(this.vel.x,this.vel.z),m=c0(this.yaw,p);this.yaw=l0(this.yaw,p+Math.sin(n.time*13)*this.wob*.5,9,e),this.roll=K(this.roll,W(-m*.8,-.2,.2)+this.wob*Math.sin(n.time*11)*.14,6,e);let h=n.phys.ground(this.pos.x+Math.sin(this.yaw)*2.4,this.pos.z+Math.cos(this.yaw)*2.4,this.pos.y+.5,1.5),g=n.phys.ground(this.pos.x-Math.sin(this.yaw)*2.4,this.pos.z-Math.cos(this.yaw)*2.4,this.pos.y+.5,1.5);this.pitch=K(this.pitch,W(Math.atan2(h-g,4.8),-.35,.35),10,e),n.city.props.query(this.pos.x,this.pos.y,this.pos.z,2,e=>n.combat.breakProp(e,200,this.vel.x,7,this.vel.z)),this.dist<95&&this.los&&this.cd<=0&&this.state!==`burst`&&this.sys.list.filter(e=>e.type===`raider`&&!e.dead&&e.state===`burst`).length<2&&(this.shots=5,this.go(`burst`)),this.state===`burst`&&(this.t<.45?this.rig.palette.glow(Cb.EYE,7+this.t*30):this.t>.6&&(this.t=.47,this.shootAt(t,`turret`,this.shots%2?.2:-.2,.3,1.8,92,3.3,.036),--this.shots<=0&&(this.cd=1.7+_x()*1.5,this.rig.palette.glow(Cb.EYE,7),this.go(`chase`)))),this.spinW+=this.sp*e/.6,a<60&&(this.sys.nearRaider=!0)}dying(e){this.dieT+=e,this.yaw+=7*e,this.vel.multiplyScalar(1-1.2*e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.pos.y=Math.max(this.G.phys.ground(this.pos.x,this.pos.z,this.pos.y,1.5),this.pos.y-16*e),this.G.fx.smoke(this.pos.x,this.pos.y+1,this.pos.z,1.3,1),this.dieT>.7&&this.explode(1.5)}render(e,t){this.interp(t);let n=this.vis;hx.set(-this.pitch,n.yaw,this.roll),this.rig.root.compose(px.set(n.x,n.y,n.z),mx.setFromEuler(hx),gx);for(let e=0;e<4;e++)this.spin(`wheel`+e,xx,this.spinW);let r=this.sys.tgtP;this.tur=l0(this.tur,c0(n.yaw,Math.atan2(r.x-n.x,r.z-n.z)),9,e),this.spin(`turret`,Sx,this.tur),this.sp>34&&_x()<.5&&(this.rig.point(`hull`,_x()<.5?.5:-.5,.05,-3.6,dx),this.G.fx.glow(dx.x,dx.y,dx.z,.7,.1,Q.orange,3)),this.rig.update(e)}},pylon:class extends bx{init(){this.alerted=!0,this.state=`idle`,this.rise=0}mod(e,t){let n=this.G;return t.kind===`ram`?t.kmh>=88?200:t.kmh>=45?45:(n.ui.hint(`RAM FASTER - 90 KM/H OR MORE`),8):((!this.sys.pylonHint||n.time>this.sys.pylonHint)&&(this.sys.pylonHint=n.time+6,n.ui.hint(`PYLON DEFLECTS WEAPONS - RAM IT IN TRUCK FORM`)),e*.03)}shove(){}think(){this.vel.set(0,0,0)}dying(e){this.dieT+=e,this.dieT>.05&&this.explode(2.2)}render(e,t){this.interp(t);let n=this.vis;this.rise=Math.min(1,this.rise+e*.8),this.rig.root.compose(px.set(n.x,n.y-(1-a0(this.rise))*11,n.z),mx.identity(),gx),this.rig.b(`orb`).q.setFromEuler(hx.set(this.G.time*.7,this.G.time*1.6,0)),this.rig.b(`orb`).pos.y=9.2+Math.sin(this.G.time*2)*.25,this.rig.update(e)}}},Tx=class{constructor(e){this.p=e,this.l=[0];for(let t=1;t<=e.length;t++){let n=e[t-1],r=e[t%e.length];this.l.push(this.l[t-1]+Math.hypot(r[0]-n[0],r[1]-n[1]))}this.len=this.l[e.length]}at(e,t,n){e=(e%this.len+this.len)%this.len;let r=0;for(;r<this.p.length-1&&this.l[r+1]<e;)r++;let i=this.p[r],a=this.p[(r+1)%this.p.length],o=this.l[r+1]-this.l[r]||1,s=(e-this.l[r])/o,c=(a[0]-i[0])/o,l=(a[1]-i[1])/o;return n.set(i[0]+c*o*s+l*t,0,i[1]+l*o*s-c*t),n.w=Math.atan2(c,l),n}near(e,t){let n=1e12,r=0;for(let i=0;i<this.p.length;i++){let a=this.p[i],o=this.p[(i+1)%this.p.length],s=o[0]-a[0],c=o[1]-a[1],l=s*s+c*c||1,u=i0(((e-a[0])*s+(t-a[1])*c)/l),d=(a[0]+s*u-e)**2+(a[1]+c*u-t)**2;d<n&&(n=d,r=this.l[i]+u*Math.sqrt(l))}return r}},Ex=class{constructor(e){this.G=e,this.list=[],this.pool={drone:[],walker:[],crusher:[],raider:[],pylon:[]},this.flow=new vx(e.city),this.flowGoal=new vx(e.city),this.tokens=new Set,this.tgt={x:0,y:0,z:0,r:1,obj:null},this.tgtP=new z,this.loop=new Tx(e.city.poi.loop),this.marks=[],this.onKill=null,this.boss=null}warm(){let e={drone:7,walker:6,crusher:3,raider:4,pylon:4};for(let t in e)for(let n=0;n<e[t];n++){let e=new wx[t](t,this);e.rig.mesh.visible=!1,this.G.scene.add(e.rig.mesh),this.pool[t].push(e)}}spawn(e,t,n,r){let i=this.pool[e].find(e=>!e.active);return i||(i=new wx[e](e,this),this.G.scene.add(i.rig.mesh),this.pool[e].push(i)),i.spawn(t,n,r),this.list.push(i),e!==`pylon`&&!(r&&r.quiet)&&this.G.fx.glow(t,i.pos.y+2+i.fly,n,4,.3,Q.red,3),i}clear(){for(let e of this.list)e.remove();this.list.length=0,this.tokens.clear(),this.marks.length=0,this.onKill=null,this.boss&&=(this.boss.remove(),null)}token(e){for(let e of this.tokens)(e.dead||!e.active)&&this.tokens.delete(e);return this.tokens.has(e)?!0:this.tokens.size>=3?!1:(this.tokens.add(e),!0)}release(e){this.tokens.delete(e)}alertNear(e){for(let t of this.list)!t.alerted&&!t.passive&&!t.dead&&Math.hypot(t.pos.x-e.pos.x,t.pos.z-e.pos.z)<48&&(t.alerted=!0,t.state===`patrol`&&t.go(`alert`))}alive(e){let t=0;for(let n of this.list)n.dead||e&&n.tag!==e||t++;return t}engaged(){let e=0;for(let t of this.list)!t.dead&&t.alerted&&t.type!==`pylon`&&t.dist<130&&e++;return e}step(e){let t=this.G.ch.body.pos;this.flow.update(e,t.x,t.z);let n=this.goal;n&&this.flowGoal.update(e,n.x,n.z),this.tgtP.set(t.x,t.y+(this.G.ch.isRobot?4.4:1.3),t.z);for(let t of this.list)t.active&&t.step(e);for(let e=this.list.length;e--;)this.list[e].active||this.list.splice(e,1);for(let t=this.marks.length;t--;){let n=this.marks[t];n.t+=e,n.t>n.T&&this.marks.splice(t,1)}}render(e,t){for(let n of this.list)n.active&&n.render(e,t);for(let e of this.marks)this.G.fx.tele(e.x,e.y||.2,e.z,e.r,e.t/e.T)}},$=new z,e5=new z,t5=new z,n5=new dn,r5=new dn,i5=new hr(0,0,0,`YXZ`),a5=new z(1,1,1);new z(1,0,0);var o5=new z(0,1,0),s5=Math.random,c5=210,l5=270,u5=12.5,d5=[[0,5.1,4.9],[2.2,5.6,-4.8],[-2.2,5.6,-4.8],[0,8.8,-3.4]],f5=class{constructor(e){this.sys=e,this.G=e.G,this.type=`omega`,this.boss=!0,this.label=`OMEGA WARDEN`,this.points=5e3,this.mass=1,this.radius=6.5,this.height=26,this.fly=0,this.ghost=!0,this.rig=new E8(`omega`),this.rig.mesh.visible=!1,this.G.scene.add(this.rig.mesh),this.pos=new z,this.vel=new z,this.shield=this.G.fx.makeShield(Q.violet),this.feet=[0,1,2,3].map(e=>({a:Math.PI/4+e*Math.PI/2,x:0,z:0,fx:0,fz:0,tx:0,tz:0,t:1,y:0})),this.active=!1}center(e){return e.set(this.pos.x,16,this.pos.z)}spawn(e=1){this.pos.set(yy.x,0,yy.z),this.yaw=Math.PI,this.dead=!1,this.gone=!1,this.active=!0,this.alerted=!0,this.phase=e,this.sinceWave=0,this.wh=!1,this.bs=this.bz=this.sh=this.fh=0,this.state=`intro`,this.t=0,this.cd=2.5,this.kneel=0,this.recoil=0,this.torsoYaw=0,this.arm=[-.3,-.3],this.fore=[-.9,-.9],this.beamT=0,this.dieT=0,this.seq=0,this.dist=100,this.vel.set(0,0,0),this.shudder=0,this.lastAtk=``,this.plates=m8.plates.map(e=>({n:e,hp:c5,on:!0})),this.cores=d5.map((e,t)=>({i:t,p:e,hp:l5,on:!0}));for(let e of m8.plates)this.rig.b(e).s=1;for(let e of this.feet)e.x=e.fx=e.tx=this.pos.x+Math.sin(this.yaw+e.a)*u5,e.z=e.fz=e.tz=this.pos.z+Math.cos(this.yaw+e.a)*u5,e.t=1,e.y=0;let t=this.rig.palette;if(t.glow(Cb.EYE,9),t.glow(Cb.VENT,4),t.glow(Cb.CORE,e===3?9:1.2),t.setColor(Cb.BONE,0xc9bfa9),this.pylons=[],e===1)for(let[e,t]of this.G.city.poi.pylons)this.pylons.push(this.sys.spawn(`pylon`,e,t,{y:0}));if(e>=3)for(let e of this.plates)e.on=!1,this.rig.b(e.n).s=0;this.maxPlate=1260,this.maxCore=l5*4,this.rig.mesh.visible=!0,this.sys.list.push(this),this.sys.boss=this,this.G.audio.play(`roar`,this.pos),this.render(.016,1)}remove(){this.active=!1,this.rig.mesh.visible=!1,this.shield.target=0}get shielded(){return this.phase===1}bar(){return this.phase===1?this.pylons.filter(e=>!e.dead).length/4:this.phase===2?this.plates.reduce((e,t)=>e+Math.max(0,t.hp),0)/this.maxPlate:this.cores.reduce((e,t)=>e+Math.max(0,t.hp),0)/this.maxCore}plateAt(e,t){let n=this.rig.b(e.n);return t.setFromMatrixPosition(n.m)}coreAt(e,t){return this.rig.point(`torso`,e.p[0],e.p[1],e.p[2],t)}aimPoint(e,t,n){let r=-2;e.set(this.pos.x,17,this.pos.z);let i=e=>{let i=e.x-t.x,a=e.y-t.y,o=e.z-t.z,s=(i*n.x+a*n.y+o*n.z)/Math.hypot(i,a,o);s>r&&(r=s,t5.copy(e))};if(this.phase===2)for(let e of this.plates)e.on&&i(this.plateAt(e,e5));else if(this.phase===3)for(let e of this.cores)e.on&&i(this.coreAt(e,e5));return r>-2&&e.copy(t5),e}meleePoint(e,t){this.part=null;let n=1e9;e.set(this.pos.x,5,this.pos.z);let r=(e,r)=>{let i=Math.hypot(e.x-t.x,e.z-t.z);e.y<t.y+15&&i<n&&(n=i,t5.copy(e),this.part=r)};if(this.phase===2)for(let e of this.plates)e.on&&r(this.plateAt(e,e5),e);else if(this.phase===3)for(let e of this.cores)e.on&&r(this.coreAt(e,e5),e);if(this.part){e.copy(t5);let r=n||1;return r>7&&(e.x=t.x+(e.x-t.x)*7/r,e.z=t.z+(e.z-t.z)*7/r),e}for(let r of this.feet){let i=Math.hypot(r.x-t.x,r.z-t.z);i<n&&(n=i,e.set(r.x,3,r.z))}return e}hitTest(e,t,n,r,i,a,o,s){this.part=null;let c=-1,l=(l,u,d,f,p)=>{let m=Sb(l,u,d,f+s,e,t,n,r,i,a,o);m>=0&&(c<0||m<c)&&(c=m,this.part=p)};if(this.shielded&&this.state!==`break`)return l(this.pos.x,13,this.pos.z,18,`shield`),c;for(let e of this.plates)e.on&&(this.plateAt(e,e5),l(e5.x,e5.y,e5.z,2.7,e));if(this.phase===3)for(let e of this.cores)e.on&&(this.coreAt(e,e5),l(e5.x,e5.y,e5.z,2.1,e));this.rig.point(`torso`,0,5.4,0,e5),l(e5.x,e5.y,e5.z,3.7,`body`),this.rig.point(`hip`,0,0,0,e5),l(e5.x,e5.y,e5.z,4.2,`body`);for(let e of this.feet)l(e.x,3,e.z,1.5,`leg`);return c}damage(e,t){let n=this.G,r=t.part||this.part;if(this.dead||this.state===`intro`||this.state===`break`)return 0;if(this.shielded)return this.shield.hit(t.x,t.y,t.z),n.audio.play(`shieldHit`,t,.7),(!this.sh||n.time>this.sh)&&(this.sh=n.time+7,n.ui.hint(`SHIELD ACTIVE - RAM THE FOUR PYLONS AT HIGH SPEED`)),0;let i=n.ch.isRobot;if(this.phase===2){let a=r&&r.n?r:null;return!a&&t.kind!==`gun`&&(a=this._near(this.plates,e=>this.plateAt(e,e5),t)),!a||!a.on?(t.kind===`gun`&&n.audio.play(`metal`,t,.5),0):(!i&&t.kind===`gun`&&(e*=.3,!this.fh||n.time>this.fh)&&(this.fh=n.time+8,n.ui.hint(`TRUCK CANNON IS TOO WEAK - SHIFT TO ROBOT FORM`)),t.kind===`ram`&&(e*=.5),(t.kind===`melee`||t.kind===`shift`)&&(e*=1.5),a.hp-=e,this.rig.flash=Math.min(.3,.08+e*.003),a.hp<=0&&this._breakPlate(a),e)}let a=r&&r.p?r:null;return!a&&t.kind!==`gun`&&(a=this._near(this.cores,e=>this.coreAt(e,e5),t)),!a||!a.on?t.kind===`gun`?(n.audio.play(`metal`,t,.4),e*0):0:(this.kneel<.5&&(e*=.6),t.kind===`melee`&&(e*=1.5),a.hp-=e,this.rig.flash=Math.min(.32,.1+e*.003),a.hp<=0&&this._breakCore(a,t),e)}_near(e,t,n){let r=1e9,i=null;for(let a of e)if(a.on){t(a);let e=Math.hypot(e5.x-n.x,e5.y-n.y,e5.z-n.z);e<r&&(r=e,i=a)}return i}_breakPlate(e){let t=this.G;e.on=!1,e.hp=0,this.plateAt(e,$),this.rig.b(e.n).s=0,t.fx.explosion($.x,$.y,$.z,1.9),t.fx.debris($.x,$.y,$.z,24,20,[.55,.5,.42],.9),t.audio.play(`explosion`,$,1.1),t.audio.play(`clank`,$,2.4),t.shake($,.8),t.hitstop(.06),t.combat.score(`ARMOR PLATE DESTROYED`,300,null),this.shudder=1,this.plates.every(e=>!e.on)&&this._phase(3)}_breakCore(e,t){let n=this.G;e.on=!1,e.hp=0,this.coreAt(e,$),n.fx.explosion($.x,$.y,$.z,2.4),n.audio.play(`explosion`,$,1.3),n.shake($,1),n.hitstop(.08),n.combat.score(`CORE DESTROYED`,600,null),this.shudder=1.4,this.cores.every(e=>!e.on)&&(this.dead=!0,this.dieT=0,this.boom=0,n.combat.onKill(this,t),n.slowmo(.25,1.1),n.audio.play(`roar`,this.pos),this.sys.onKill&&this.sys.onKill(this,t))}_phase(e){let t=this.G;this.phase=e,this.go(`break`),this.beamT=0,t.audio.play(`roar`,this.pos),e===2?(t.audio.play(`shieldBreak`,this.pos),t.fx.shock(this.pos.x,0,this.pos.z,40,Q.violet,.9),t.fx.glow(this.pos.x,14,this.pos.z,26,.5,Q.violet,4),t.ui.banner(`SHIELD DOWN - STRIKE THE ARMOR`)):(this.rig.palette.glow(Cb.CORE,9),this.rig.palette.setColor(Cb.BONE,7229504),t.fx.shock(this.pos.x,0,this.pos.z,40,Q.orange,.9),t.ui.banner(`CORES EXPOSED - END IT`)),this.onPhase&&this.onPhase(e)}go(e){this.state=e,this.t=0,this.seq=0}step(e){let t=this.G,n=t.ch.body.pos;if(this.t+=e,this.cd-=e,!this.active)return;let r=n.x-this.pos.x,i=n.z-this.pos.z,a=this.dist=Math.hypot(r,i),o=Math.atan2(r,i);if(this.shield.target=this.phase===1&&this.state!==`break`?1.1:0,this.dead){this._dying(e);return}this.phase===1&&this.state!==`intro`&&this.pylons.every(e=>e.dead)&&this._phase(2);let s=0,c=0,l=.5,u=this.state===`overheat`?1:this.state===`break`?.55:0;this.kneel=K(this.kneel,u,u>this.kneel?5:2.2,e);let d=-.3,f=-.3,p=-.9,m=-.9;switch(this.state){case`intro`:l=0,this.t>2.2&&this.go(`idle`);break;case`break`:l=0,d=f=.25,s5()<.3&&(this.rig.point(`torso`,(s5()-.5)*7,s5()*8,(s5()-.5)*6,$),t.fx.sparks($.x,$.y,$.z,0,0,0,5,14)),this.t>(this.phase===2?3.6:3)&&(this.cd=.8,this.go(`idle`));break;case`volley`:if(l=1.1,d=f=-1.35,p=m=-.2,this.t<.9)this.rig.palette.glow(Cb.VENT,4+this.t*16),this.seq||(this.seq=1,t.audio.play(`charge`,this.pos,1));else if(this.t>.9+this.seq*.24-.24){let e=this.seq%2?`L`:`R`;this.rig.point(`fore`+e,0,-7.2,0,$);let r=t.ch.body.vel,i=W(a/62,0,1.4)*.7;e5.set(n.x+r.x*i-$.x,n.y+1.6-$.y,n.z+r.z*i-$.z).normalize(),t.combat.shoot($.x,$.y,$.z,e5.x*62,e5.y*62,e5.z*62,{dmg:11,own:0,life:3.5,col:Q.orange,w:.75,r:.6}),t.fx.muzzle($.x,$.y,$.z,e5.x,e5.y,e5.z,Q.orange,3),t.audio.play(`enemyShot`,$,2),this.recoil=1,++this.seq>(this.phase===1?7:9)&&this._end(1.4)}break;case`missiles`:if(l=.7,this.t>.7+this.seq*.2){let e=this.phase===1?4:6,n=this.seq%2?`rackL`:`rackR`;this.rig.point(n,(s5()-.5)*1.6,0,1.8,$),t.combat.missile($.x,$.y,$.z,Math.sin(this.yaw+this.torsoYaw+(s5()-.5)*1.8)*16,20,Math.cos(this.yaw+this.torsoYaw+(s5()-.5)*1.8)*16,13),t.fx.smoke($.x,$.y,$.z,2,1.2,[.6,.6,.58],.5),++this.seq>=e&&this._end(1.9)}break;case`stomp`:{l=0;let e=i0(this.t/1.15);d=f=-2.9*a0(e*1.3),p=m=-.25;let r=this.pos.x+Math.sin(this.yaw)*9,i=this.pos.z+Math.cos(this.yaw)*9;if(this.t<1.15)t.fx.tele(r,0,i,21,e);else{if(d=f=-.75,!this.seq){this.seq=1,this.recoil=1.5,t.fx.shock(r,0,i,24,Q.red,.7),t.fx.scorch(r,i,8),t.fx.debris(r,0,i,26,18,[.3,.29,.28],.6),t.audio.play(`slam`,$.set(r,0,i)),t.shake($,1);let e=Math.hypot(n.x-r,n.z-i);e<22&&n.y<3&&t.combat.hurt(34*(1-.4*i0(e/22)),r,i,{knock:30})}this.t>2&&this._end(1)}break}case`beam`:{l=.15,f=d=-.6,this.seq||(this.seq=1,this.bdir=s5()<.5?-1:1,this.byaw=o-this.bdir*.75,t.audio.play(`charge`,this.pos,1.5));let r=i0((this.t-1.2)/2.6),i=this.byaw+this.bdir*1.6*a0(r);this.lookYaw=i,this.rig.point(`head`,0,.1,1.7,$),G(26,60,.5+.5*Math.sin(r*Math.PI)),$.x+Math.sin(i)*118,$.z+Math.cos(i)*118;let s=Math.max(16,a),c=this.pos.x+Math.sin(i)*s,u=this.pos.z+Math.cos(i)*s;this.t<1.2?(t.fx.streak($.x,$.y,$.z,c,.3,u,.1+this.t*.1,Q.red,1.2,!0),this.rig.palette.glow(Cb.EYE,9+this.t*14)):this.t<3.8?(t.fx.streak($.x,$.y,$.z,c,.3,u,1.5+Math.sin(this.t*60)*.12,Q.red,3.4,!0),(this.bz=(this.bz||0)-e)<0&&(this.bz=.05,t.fx.p(2,c,.6,u,(s5()-.5)*6,7,(s5()-.5)*6,.5,1.2,3,Q.orange,3,{add:.8,drag:1}),t.fx.sparks(c,.4,u,0,1,0,6,18,Q.hot),t.fx.scorch(c,u,1.8),t.fx.light(c,2,u,Q.red,500,.12,30),t.audio.play(`beam`,e5.set(c,1,u))),(this.bs=(this.bs||0)-e)<0&&Math.hypot(n.x-c,n.z-u)<3.6&&n.y<3.4&&(this.bs=.16,t.combat.hurt(6.5,c,u,{x:n.x,y:n.y+2,z:n.z,knock:2}))):(this.rig.palette.glow(Cb.EYE,9),this._end(1.5));break}case`waves`:{l=0;let e=this.t-this.seq*1.35;d=f=-2.6*a0(i0(e/.75)),p=m=-.2,e<.8?t.fx.tele(this.pos.x,0,this.pos.z,16,i0(e/.8)):this.seq<3&&(this.seq++,this.recoil=1.6,t.combat.pulse(this.pos.x,this.pos.z,120,44,{dmg:26}),t.fx.shock(this.pos.x,0,this.pos.z,22,Q.orange,.6),t.audio.play(`slam`,this.pos),t.shake(this.pos,.7),this.wh||(this.wh=!0,t.ui.hint(`JUMP OVER THE SHOCKWAVES`))),this.seq>=3&&this.t>4.450000000000001&&(this.go(`overheat`),t.ui.hint(`IT IS OVERHEATED - HIT THE CORES`));break}case`overheat`:l=0,d=f=.35,p=m=-.1,s5()<.4&&(this.rig.point(`torso`,(s5()-.5)*6,8,(s5()-.5)*5,$),t.fx.smoke($.x,$.y,$.z,2.4,1.5,[.6,.6,.6],.4,6)),this.t>6.5&&this._end(.8);break;default:if(l=.8,a>44?(s=r/a*7,c=i/a*7):a<20&&(s=-r/a*3,c=-i/a*3),this.cd<=0){let e=this.phase===1?[`volley`,`missiles`]:this.phase===2?[`volley`,`missiles`,`beam`]:[`waves`,`beam`,`missiles`,`waves`],t=a<25&&s5()<.65&&this.lastAtk!==`stomp`?`stomp`:e[Math.floor(s5()*e.length)];if(t===this.lastAtk&&(t=e[(e.indexOf(t)+1)%e.length]),this.phase===3&&this.sinceWave>2&&(t=`waves`),this.sinceWave=t===`waves`?0:(this.sinceWave||0)+1,this.lastAtk=t,this.go(t),this.phase===2&&this.sys.alive(`add`)<2&&s5()<.5)for(let e of[-1,1])this.sys.spawn(`drone`,this.pos.x+e*26,this.pos.z+20,{alert:!0,tag:`add`})}}this.state!==`beam`&&(this.lookYaw=void 0),this.arm[0]=K(this.arm[0],d,5.5,e),this.arm[1]=K(this.arm[1],f,5.5,e),this.fore[0]=K(this.fore[0],p,5,e),this.fore[1]=K(this.fore[1],m,5,e),this.state!==`volley`&&this.rig.palette.glow(Cb.VENT,K(this.rig.palette.intensity[Cb.VENT],this.state===`overheat`?11:4,3,e)),this.vel.x=K(this.vel.x,s,1.5,e),this.vel.z=K(this.vel.z,c,1.5,e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e;let h=this.pos.x-yy.x,g=this.pos.z-yy.z,_=Math.hypot(h,g);if(_>72&&(this.pos.x=yy.x+h/_*72,this.pos.z=yy.z+g/_*72),this.yaw+=W(c0(this.yaw,o),-l*e,l*e),this.torsoYaw=l0(this.torsoYaw,W(c0(this.yaw,this.lookYaw??o),-1.3,1.3),2.6,e),this._feet(e),!t.ch.dead)for(let e of this.feet){let r=n.x-e.x,i=n.z-e.z,a=Math.hypot(r,i),o=t.ch.isRobot?3.4:3.9;if(a<o&&a>.01&&e.y<6&&n.y<9){n.x+=r/a*(o-a),n.z+=i/a*(o-a);let e=t.ch.body.vel,s=(e.x*r+e.z*i)/a;s<0&&(e.x-=r/a*s,e.z-=i/a*s)}}}_end(e){this.rig.palette.glow(Cb.VENT,4),this.cd=e*(this.phase===3?.7:1),this.go(`idle`)}_feet(e){let t=0;for(let e of this.feet)e.t<1&&t++;let n=null,r=4.4;for(let t=0;t<4;t++){let i=this.feet[t],a=this.pos.x+Math.sin(this.yaw+i.a)*u5+this.vel.x*.5,o=this.pos.z+Math.cos(this.yaw+i.a)*u5+this.vel.z*.5;if(i.t<1){i.t+=e/.62;let t=Math.min(1,i.t),n=a0(t);if(i.x=G(i.fx,i.tx,n),i.z=G(i.fz,i.tz,n),i.y=Math.sin(t*Math.PI)*3.4,i.t>=1){i.t=1,i.y=0;let e=this.G;e.fx.dust(i.x,.3,i.z,8,3.6),e.audio.play(`step`,m5(i),2.4),e.shake(m5(i),.5);let t=e.ch.body.pos;Math.hypot(t.x-i.x,t.z-i.z)<5&&t.y<3&&e.combat.hurt(14,i.x,i.z,{knock:16})}}else{let e=Math.hypot(a-i.x,o-i.z);e>r&&(r=e,n=i,n.hx=a,n.hz=o)}}n&&t<1&&(n.t=0,n.fx=n.x,n.fz=n.z,n.tx=n.hx,n.tz=n.hz)}_dying(e){let t=this.G;this.dieT+=e,this.kneel=K(this.kneel,1.25,1.2,e),this.arm[0]=K(this.arm[0],.5,1.5,e),this.arm[1]=K(this.arm[1],.2,1.5,e),this.boom-=e,this.boom<=0&&this.dieT<4.2&&(this.boom=.26,this.rig.point(`torso`,(s5()-.5)*9,s5()*9,(s5()-.5)*8,$),t.fx.explosion($.x,$.y,$.z,1.3+s5()),t.audio.play(`explosion`,$,.9),t.shake($,.5)),this.dieT>4.4&&this.active&&(t.fx.explosion(this.pos.x,10,this.pos.z,5),t.fx.explosion(this.pos.x+4,5,this.pos.z-3,3.4),t.fx.shock(this.pos.x,0,this.pos.z,60,Q.orange,1.2),t.fx.debris(this.pos.x,12,this.pos.z,60,34,[.16,.16,.17],1.3),t.fx.light(this.pos.x,14,this.pos.z,Q.orange,9e3,1.4,150),t.audio.play(`explosion`,this.pos,2),t.shake(this.pos,1),this.gone=!0,this.remove())}render(e,t){let n=this.G;this.recoil=K(this.recoil,0,5,e),this.shudder=K(this.shudder,0,3,e);let r=Math.sin(n.time*1.1)*.12,i=this.kneel*6.2+this.recoil*.9,a=this.dead?s0(0,4,this.dieT):0,o=this.rig.b(`hip`);this.rig.root.compose($.set(this.pos.x,0,this.pos.z),n5.setFromAxisAngle(o5,this.yaw),a5),o.pos.set(Math.sin(n.time*27)*this.shudder*.15,m8.hipY+r-i,0),o.q.setFromEuler(i5.set(this.vel.length()*.008+a*.2,0,Math.sin(n.time*23)*this.shudder*.03)),this.rig.b(`torso`).q.setFromEuler(i5.set(this.kneel*.32+this.recoil*.1+a*.3+r*.05,this.torsoYaw,0));let s=n.ch.vis,c=Math.max(8,this.dist);this.rig.b(`head`).q.setFromEuler(i5.set(W(Math.atan2(24-i-s.y,c),0,.9)*(1-a)-this.kneel*.3,0,0));for(let[e,t,n]of[[`L`,1,0],[`R`,-1,1]])this.rig.b(`arm`+e).q.setFromEuler(i5.set(this.arm[n],0,t*.24)),this.rig.b(`fore`+e).q.setFromEuler(i5.set(this.fore[n]+this.recoil*.12,0,0));n5.setFromAxisAngle(o5,-this.yaw);let l=r5.copy(o.q).invert();this.feet.forEach((e,t)=>{$.set(e.x-this.pos.x,e.y+1,e.z-this.pos.z).applyQuaternion(n5).sub(o.pos).applyQuaternion(l),this.rig.leg(`thigh`+t,`shin`+t,`foot`+t,$,m8.legA,m8.legB,e5.set(Math.sin(e.a),1.7,Math.cos(e.a)),l)}),this.phase===3&&this.rig.palette.glow(Cb.CORE,7+Math.sin(n.time*9)*3),this.rig.update(e);for(let e of this.cores)!e.on&&!this.dead&&s5()<.12&&(this.coreAt(e,$),n.fx.smoke($.x,$.y,$.z,1.8,1.3));let u=this.shield;if(u.mesh.position.set(this.pos.x,11,this.pos.z),u.mesh.scale.set(18,17,18),this.phase===1)for(let e of this.pylons)!e.dead&&e.rise>.9&&n.fx.streak(e.pos.x,9.2,e.pos.z,this.pos.x+(e.pos.x-this.pos.x)*.16,14,this.pos.z+(e.pos.z-this.pos.z)*.16,.42,Q.violet,1.3,!0)}},p5={x:0,y:0,z:0},m5=e=>(p5.x=e.x,p5.z=e.z,p5);new z;var h5=3.6,g5=Math.PI,_5=[null,{id:1,name:`AWAKENING`,place:`DOWNTOWN`,brief:`Bring TITAN-X6 online. Learn to move, fight, shift form and strike at speed.`,par:240,score:7200,night:!1},{id:2,name:`HIGHWAY RUSH`,place:`SKYLINE HIGHWAY`,brief:`A raider convoy is running stolen cores along the elevated highway. Run them down.`,par:170,score:6400,night:!1},{id:3,name:`CITY DEFENSE`,place:`HELIOS STATION`,brief:`Four assault waves are closing on HELIOS station. Keep it standing.`,par:260,score:12e3,night:!1},{id:4,name:`DARK FACTORY`,place:`KILN INDUSTRIAL`,brief:`Shut down three generators feeding the machine foundry, then break its guard.`,par:300,score:17e3,night:!0},{id:5,name:`FINAL TITAN`,place:`ENERGY CORE`,brief:`OMEGA WARDEN has seized the core. Ram its pylons, strip its armor, destroy its heart.`,par:330,score:14500,night:!0}],v5=[`C`,`B`,`A`,`S`],y5=class{constructor(e,t,n,r){this.G=e,this.i=r,this.type=`structure`,this.label=`GENERATOR`,this.points=500,this.pos=new z(t,.2,n),this.vel=new z,this.radius=4.2,this.height=7,this.fly=0,this.mass=1,this.ghost=!0,this.alerted=!0,this.maxHp=this.hp=620,this.dead=!1,this.active=!0,this.dist=99,this.tag=`gen`,this.prop=e.city.props.add(`generator`,t,.2,n,0,1),e.city.props.last.x=1e9,this.box=e.phys.add({x:t,z:n,hx:3,hz:3,y0:0,y1:7,tag:`generator`})}center(e){return e.set(this.pos.x,3.6,this.pos.z)}aimPoint(e){let t=this.G.ch.body.pos,n=t.x-this.pos.x,r=t.z-this.pos.z,i=Math.hypot(n,r)||1,a=Math.min(4.5,Math.max(3.4,i-.3));return e.set(this.pos.x+n/i*a,3.6,this.pos.z+r/i*a)}hitTest(e,t,n,r,i,a,o,s){return this.part=null,Sb(this.pos.x,3.6,this.pos.z,4.3+s,e,t,n,r,i,a,o)}damage(e,t){if(this.dead)return 0;(t.kind===`melee`||t.kind===`shift`)&&(e*=1.6),this.hp-=e;let n=this.G;return n.fx.sparks(t.x??this.pos.x,t.y??3,t.z??this.pos.z,0,1,0,6,14,Q.hot),this.hp<=0&&(this.dead=!0,n.fx.explosion(this.pos.x,3,this.pos.z,3),n.fx.shock(this.pos.x,.2,this.pos.z,20,Q.orange,.7),n.fx.debris(this.pos.x,4,this.pos.z,30,22,[.2,.2,.21],.7),n.audio.play(`explosion`,this.pos,1.5),n.shake(this.pos,1),n.combat.score(`GENERATOR DOWN`,500,null),n.combat.stats.kills++,this.off()),e}off(){this.dead=!0,this.hp=0,this.active=!1,this.box.off=!0,this.prop.on=!1,this.G.city.props.last.x=1e9}remove(){this.off();let e=this.G.city.props.types.generator.list,t=e.indexOf(this.prop);t>=0&&e.splice(t,1)}step(){this.dist=Math.hypot(this.G.ch.body.pos.x-this.pos.x,this.G.ch.body.pos.z-this.pos.z)}render(e){Math.random()<e*5&&this.G.fx.p(3,this.pos.x+(Math.random()-.5)*3,3+Math.random()*3,this.pos.z+(Math.random()-.5)*3,0,1,0,.3,1.2,.5,Q.orange,2.4,{add:1}),this.hp<this.maxHp*.6&&Math.random()<e*9&&this.G.fx.smoke(this.pos.x,6,this.pos.z,2,1.8)}},b5=class{constructor(e){this.G=e,this.id=0,this.stage=null,this.objects=[],this.boss=new f5(e.enemies),this.reset()}reset(){for(let e of this.objects)e.remove();this.objects.length=0,this.stages=[],this.i=-1,this.stage=null,this.time=0,this.state=`idle`,this.v={},this.goal=null,this.beacon=null,this.data={},this.gen=null,this.onSlam=null,this.G.enemies.goal=null,lv.uArena.value.set(1,.35,.08,.6)}start(e,t=null){let n=this.G;n.enemies.clear(),this.reset(),this.id=e;let r=_5[e];this.def=r,n.threat=e?e-1:2,r&&n.sky.set(r.night,!0),this.data=t?{...t.data}:{},this.time=t?t.time:0,n.scoreV=t?t.score:0,this.taken=t?t.taken:0,this.stages=e?T5[e](this):function(e){let t=e.G,n=t.ch;return[{at:()=>[...[[0,-190,0],[-375,60,0],[375,-60,0],[-250,-400,g5/2]][Math.floor(Math.random()*4)],!1],text:`FREE ROAM`,sub:()=>by[Sy(n.body.pos.x,n.body.pos.z)],hint:()=>w5(e,`[M] CITY MAP   [N] DAY / NIGHT   [C] CAMERA`,`EXPLORE THE CITY`),enter:e=>{e.t=8,e.n=0},step:(r,i)=>{if(i.t-=r,i.t<=0&&(i.t=22+Math.random()*12,t.enemies.alive()<5)){i.n++;let t=n.body.pos,r=Math.random()*6.283,a=W(t.x+Math.cos(r)*110,-700,700),o=W(t.z+Math.sin(r)*110,-700,700),s=[[`drone`,`drone`],[`walker`,`drone`],[`walker`,`walker`,`drone`],[`crusher`,`drone`]];x5(e,s[Math.min(s.length-1,Math.floor(Math.random()*(1+i.n*.6)))],a,o,0,28,{alert:!1})}for(let e of t.enemies.list)!e.dead&&e.dist>330&&(e.dead=!0,e.remove());let a=n.isRobot?0:n.vehicle.airTime;a>.45?i.air=Math.max(i.air||0,a):i.air&&n.body.grounded&&(t.combat.score(`AIRTIME `+i.air.toFixed(1)+`S`,Math.round(i.air*80),null),i.air=0)},done:()=>!1}]}(this),this.state=`run`,this.i=t?t.stage:0;let i=this.stages[this.i].at||this.stages[0].at,[a,o,s,c]=typeof i==`function`?i():i;n.ch.reset(a,o,s,c),n.cam.snap(n.ch),this.cp=t||null,this._enter(this.i,!0)}_enter(e,t){let n=this.stage=this.stages[e];this.i=e,this.t=0,this.v={},n.cp&&!t&&this.checkpoint(e),n.enter&&n.enter(this.v),n.say&&this.G.ui.say(n.say),n.hint&&this.G.ui.hint(typeof n.hint==`function`?n.hint():n.hint,7),t||this.G.audio.play(`objective`)}checkpoint(e){let t=this.G;this.cp={mission:this.id,stage:e,score:t.scoreV,time:this.time,taken:this.taken+t.combat.stats.taken,data:{...this.data}},t.save.data.cp=this.cp,t.save.write(),t.ui.toast(`CHECKPOINT SAVED`,`ok`),t.audio.play(`checkpoint`);let n=t.ch;n.hp=Math.min(n.maxHp,n.hp+n.maxHp*.5),n.armor=n.maxArmor}next(){this.i+1<this.stages.length?this._enter(this.i+1):this.complete()}step(e){if(this.state!==`run`||!this.stage)return;this.time+=e,this.t+=e;let t=this.stage;t.step&&t.step(e,this.v),this.state===`run`&&t.done&&t.done(this.v)&&(t.pts&&this.G.combat.score(`OBJECTIVE`,t.pts,null),this.next());let n=this.marker;n&&n.r&&this._beam(n,e)}get text(){let e=this.stage;return e?typeof e.text==`function`?e.text(this.v):e.text:``}get sub(){let e=this.stage;return e&&e.sub?e.sub(this.v):``}get marker(){let e=this.stage;return e&&e.mark?e.mark(this.v):null}_beam(e){let t=this.G.fx;t.streak(e.x,0,e.z,e.x,46,e.z,.5,e.c||Q.cyan,.5,!0),(this.rt=(this.rt||0)-1)<0&&(this.rt=40,t.ring(e.x,(e.y||0)+.2,e.z,e.r,1,e.c||Q.cyan,1.6))}near(e,t,n){let r=this.G.ch.body.pos;return Math.hypot(r.x-e,r.z-t)<n}complete(){let e=this.G,t=this.def,n=e.save.data;this.state=`done`,e.enemies.goal=null;let r=this.taken+e.combat.stats.taken,i=Math.max(0,Math.round((t.par-this.time)*12)),a=Math.max(0,Math.round(1200-r*5)),o=e.scoreV+i+a,s=o/t.score,c=s>1.35?3:s>1?2:+(s>.65),l=n.best[this.id],u=1+ +(c>=2)+ +(c===3)+ +!l;n.points+=u,n.best[this.id]={score:Math.max(o,l?l.score:0),rank:Math.max(c,l?l.rank:0),time:l?Math.min(l.time,this.time):this.time},n.unlocked=Math.max(n.unlocked,Math.min(5,this.id+1)),n.cp=this.id<5?{mission:this.id+1,stage:0,score:0,time:0,taken:0,data:{}}:null,this.id===5&&(n.finished=!0),e.save.write(),this.result={win:!0,id:this.id,name:t.name,base:e.scoreV,tb:i,db:a,score:o,rank:v5[c],time:this.time,kills:e.combat.stats.kills,taken:r,pts:u,best:l&&l.score>o},e.victory(this.result)}fail(e){if(this.state!==`run`)return;this.state=`failed`;let t=this.G;this.result={win:!1,id:this.id,name:this.def?this.def.name:`FREE ROAM`,reason:e,score:t.scoreV,time:this.time,kills:t.combat.stats.kills,cp:this.cp&&this.cp.stage>0},t.failed(this.result)}},x5=(e,t,n,r,i,a,o={})=>{for(let s of t){let t=e.G.city.free(n,r,i,a);e.G.enemies.spawn(s,t[0],t[1],{alert:!0,...o})}},S5=(e,t)=>e.G.enemies.alive(t)===0,C5=(e,t)=>{let n=e.G.ch.body.pos,r=1e9,i=null;for(let a of e.G.enemies.list)if(!a.dead&&(!t||a.tag===t)){let e=Math.hypot(a.pos.x-n.x,a.pos.z-n.z);e<r&&(r=e,i=a)}return i?{x:i.pos.x,y:i.pos.y+(i.fly||0)+(i.height||4)+1,z:i.pos.z,foe:!0}:null},w5=(e,t,n)=>e.G.input.isTouch?n:t,T5={1:e=>{let t=e.G,n=t.ch,r=t.combat,i=(t,n,r)=>({mark:()=>({x:t,z:n,r}),done:()=>e.near(t,n,r)}),a=[[0,125],[125,125],[125,0],[250,0],[250,-125],[125,-125],[0,-125]];return[{at:[0,-190,0,!0],text:`MOVE TO THE BEACON`,hint:()=>w5(e,`[W A S D] MOVE   [MOUSE] LOOK`,`[LEFT STICK] MOVE   [SWIPE] LOOK`),say:`Titan-X6, systems are live. Walk it off and find your balance.`,...i(0,-140,6),pts:50},{text:`SPRINT TO THE NEXT BEACON`,hint:()=>w5(e,`HOLD [SHIFT] TO SPRINT`,`HOLD [TURBO] TO SPRINT`),...i(0,-50,7),pts:50},{text:`BOOST JUMP`,sub:e=>`${Math.min(1,e.n||0)} / 1`,hint:()=>w5(e,`[SPACE] JUMP   [SPACE] AGAIN IN THE AIR TO BOOST`,`TAP [JUMP] TWICE`),step:(e,t)=>{n.robot.jumps>=2&&(t.n=1)},done:e=>e.n>=1&&n.body.grounded,pts:50},{text:`SHOOT DOWN THE TARGET DRONES`,sub:()=>`${3-t.enemies.alive(`t`)} / 3`,hint:()=>w5(e,`[LEFT MOUSE] FIRE   [RIGHT MOUSE] AIM`,`HOLD [FIRE]`),say:`Range drones are up. Your cannon heats up, so fire in bursts.`,enter:()=>{let e=n.body.pos;for(let n of[-1,0,1]){let r=t.enemies.spawn(`drone`,n*7,e.z+34+Math.abs(n)*5,{passive:!0,tag:`t`,hpK:.7});r.home={x:n*7,z:r.pos.z},r.alt=6+Math.abs(n)*2}},mark:()=>C5(e,`t`),done:()=>S5(e,`t`),pts:100},{text:`CUT DOWN THE WALKER`,hint:()=>w5(e,`[E] PLASMA BLADE - PRESS THREE TIMES FOR A COMBO`,`[BLADE] THREE TIMES FOR A COMBO`),enter:()=>{let e=n.body.pos,r=t.enemies.spawn(`walker`,0,W(e.z+24,-120,90),{passive:!0,tag:`t`,yaw:g5,hpK:1.4});r.home={x:0,z:r.pos.z}},mark:()=>C5(e,`t`),done:()=>S5(e,`t`),pts:100},{text:`BLOCK INCOMING FIRE`,sub:e=>`${Math.min(3,e.n||0)} / 3`,hint:()=>w5(e,`HOLD [Q] TO RAISE THE SHIELD`,`HOLD [SHIELD]`),say:`Live fire now. Raise the shield and take the hits.`,enter:e=>{let i=n.body.pos;e.e=t.enemies.spawn(`drone`,i.x+4,i.z+26,{alert:!0,tag:`s`,hpK:30}),e.n=0,e.b0=r.blocks||0},step:(e,t)=>{t.n=(r.blocks||0)-t.b0,n.hp=Math.max(n.hp,40)},mark:()=>C5(e,`s`),done:e=>e.n<3?!1:(e.e.maxHp=30,e.e.hp=Math.min(e.e.hp,6),!0),pts:100},{cp:!0,at:[0,0,0,!0],text:`SHIFT TO TRUCK FORM`,hint:()=>w5(e,`[F] TRANSFORM`,`[SHIFT] TRANSFORM`),say:`Good. Now the part they built you for. Shift.`,done:()=>!n.isRobot&&!n.transform.active,pts:100},{text:`DRIVE THROUGH THE GATES`,sub:e=>`${e.n||0} / ${a.length}`,hint:()=>w5(e,`[W S] THROTTLE   [A D] STEER   [SPACE] HANDBRAKE DRIFT`,`[STICK] DRIVE   [JUMP] HANDBRAKE`),enter:e=>{e.n=0},mark:e=>({x:a[e.n%a.length][0],z:a[e.n%a.length][1],r:11}),step:(n,i)=>{let o=a[i.n];o&&e.near(o[0],o[1],14)&&(i.n++,t.audio.play(`checkpoint`),r.score(`GATE`,40,null))},done:e=>e.n>=a.length,pts:150},{text:`HIT 170 KM/H WITH TURBO`,sub:()=>`${Math.round(n.speed*h5)} KM/H`,hint:()=>w5(e,`HOLD [SHIFT] FOR TURBO ON A LONG STRAIGHT`,`HOLD [TURBO] ON A LONG STRAIGHT`),done:()=>!n.isRobot&&n.speed*h5>170,pts:150},{cp:!0,at:[0,-150,0,!0],text:`GROUND SLAM`,hint:()=>w5(e,`ROBOT FORM: [SPACE] THEN [E] IN THE AIR`,`ROBOT FORM: [JUMP] THEN [BLADE] IN THE AIR`),enter:t=>{t.s=0,e.onSlam=()=>{t.s=1}},done:e=>e.s>0,pts:150},{text:`MOMENTUM SHIFT`,sub:e=>e.w>0?`TARGETS RESET`:`TRANSFORM ABOVE 100 KM/H NEXT TO THE TARGETS`,hint:()=>w5(e,`DRIVE AT THE TARGETS ABOVE 100 KM/H, THEN [F] - THE BLADE DOES THE REST`,`DRIVE AT THE TARGETS ABOVE 100 KM/H, THEN [SHIFT]`),say:`Signature move. Hit them at speed and shift. Let momentum carry the blade.`,enter:e=>{e.s0=r.shifts||0,e.w=0,e.p=0},step:(r,i)=>{if(i.w-=r,S5(e,`m`)&&i.w<=0){let e=n.body.pos,r=[[0,160],[0,-160],[250,60],[-250,-60]];r.sort((t,n)=>Math.hypot(n[0]-e.x,n[1]-e.z)-Math.hypot(t[0]-e.x,t[1]-e.z));let a=r[i.p++%2];for(let e of[-1,0,1]){let n=t.enemies.spawn(`walker`,a[0]+e*5,a[1]+Math.abs(e)*4,{passive:!0,tag:`m`,hpK:.9});n.home={x:n.pos.x,z:n.pos.z},n.anchor=!0}i.w=3}},mark:()=>C5(e,`m`),done:e=>(r.shifts||0)>e.s0,pts:300},{cp:!0,at:[0,-40,g5,!0],text:`CLEAR THE PLAZA`,sub:()=>`${t.enemies.alive(`w`)} HOSTILES`,say:`Hostiles in the plaza, and these ones shoot back. Use everything.`,enter:()=>{for(let e of t.enemies.list)e.tag===`m`&&(e.passive=!1);n.ult=Math.max(n.ult,70),x5(e,[`drone`,`drone`,`drone`,`walker`,`walker`],-62.5,-62.5,10,38,{tag:`w`})},hint:()=>w5(e,`[R] TITAN OVERDRIVE WHEN THE GAUGE IS FULL`,`[OVERDRIVE] WHEN THE GAUGE IS FULL`),mark:()=>C5(e,`w`),done:()=>S5(e,`w`),pts:300}]},2:e=>{let t=e.G,n=t.ch,r=t.enemies;e.v2={t:0};let i=(i,a)=>({text:`DESTROY THE RAIDER CONVOY`,sub:e=>`${i-r.alive(`r`)} / ${i}   ${E5(e.t)}`,enter:e=>{e.t=170,e.k=r.alive(`r`);let t=r.loop.near(n.body.pos.x,n.body.pos.z);for(let e=0;e<i;e++)r.spawn(`raider`,0,0,{s:t+(a?46:60)+e*26,lat:e%2?4:-4,gap:24+e*15,tag:`r`,alert:!0,quiet:!0});e.last=i},step:(i,a)=>{a.t-=i;let o=r.alive(`r`);o<a.last&&(a.t=Math.min(170,a.t+25),n.armor=Math.min(n.maxArmor,n.armor+40),t.audio.play(`pickup`),t.ui.toast(`ARMOR SALVAGED`,`ok`),a.last=o,o>0&&x5(e,[`drone`],n.body.pos.x+Math.sin(n.body.yaw)*90,n.body.pos.z+Math.cos(n.body.yaw)*90,0,24,{tag:`x`})),a.t<=0&&e.fail(`THE CONVOY ESCAPED`)},mark:()=>C5(e,`r`),done:()=>S5(e,`r`),pts:400});return[{at:[-500,-196,g5,!1],text:`CATCH THE CONVOY`,hint:()=>w5(e,`[SHIFT] TURBO   [E] RAM BURST   [LEFT MOUSE] TURRET`,`[TURBO] + [BLADE] TO RAM   [FIRE] TURRET`),say:`Convoy is climbing the west ramp. Stay on their tail and take them apart.`,...i(3,!0)},{cp:!0,at:[-500,-196,g5,!1],say:`Second group ahead, heavier escort. Momentum Shift cuts straight through them.`,...i(4,!1)},{text:`CLEAR THE ESCORT`,sub:()=>`${r.alive()} LEFT`,mark:()=>C5(e),done:()=>S5(e),pts:200}]},3:e=>{let t=e.G;t.ch;let n=t.enemies,[r,i]=t.city.poi.station,a=e.goal={x:r,y:7,z:i,r:9,hp:900,max:900,name:`HELIOS STATION`,hit(n){if(!(this.hp<=0||t.god)&&(this.hp=Math.max(0,this.hp-n*t.difficulty),t.fx.sparks(r+(Math.random()-.5)*12,4+Math.random()*8,i+(Math.random()-.5)*12,0,1,0,6,12),(!this.w||t.time>this.w)&&(this.w=t.time+14,this.hp<450&&t.ui.toast(`STATION UNDER HEAVY ATTACK`,`warn`)),this.hp<=0)){for(let e=0;e<5;e++)t.later(e*.3,()=>{t.fx.explosion(r+(Math.random()-.5)*12,6+Math.random()*8,i+(Math.random()-.5)*12,3),t.audio.play(`explosion`,{x:r,y:5,z:i},1.5)});e.fail(`HELIOS STATION DESTROYED`)}}};n.goal=a,a.hp=e.data.hp||900;let o=(o,s,c)=>({text:`HOLD THE STATION   WAVE ${o} / 4`,sub:()=>`${n.alive(`w`)} HOSTILES`,enter:e=>{e.q=s.slice(),e.n=0,t.ui.banner(`WAVE `+o)},step:(e,o)=>{if(o.n-=e,o.q.length&&o.n<=0&&n.alive(`w`)<8){o.n=.7;let e=o.a=(o.a??Math.random()*6)+2.1+Math.random(),s=o.q.shift(),c=t.city.free(W(r+Math.cos(e)*118,-730,730),W(i+Math.sin(e)*118,-730,730),0,30);n.spawn(s,c[0],c[1],{goal:a,tag:`w`,alert:!0})}},mark:()=>C5(e,`w`),done:t=>t.q.length||!S5(e,`w`)?!1:(a.hp=Math.min(900,a.hp+135),e.data.hp=a.hp,!0),pts:300,...c});return[{at:[r,i-34,g5,!0],text:`TAKE POSITION AT THE STATION`,sub:()=>`${Math.max(0,Math.ceil(6-e.t))}`,say:`HELIOS feeds half the city. They will aim for it, not for you. Pull them off it.`,hint:`GET CLOSE TO AN ENEMY TO DRAW ITS FIRE AWAY FROM THE STATION`,done:()=>e.t>6},o(1,[`drone`,`drone`,`walker`,`drone`,`walker`,`walker`,`drone`]),o(2,[`walker`,`drone`,`walker`,`drone`,`drone`,`walker`,`walker`,`drone`,`walker`,`drone`]),o(3,[`crusher`,`drone`,`walker`,`drone`,`walker`,`drone`,`walker`],{cp:!0,at:[r,i-34,g5,!0],say:`Crusher inbound. Its front plate shrugs off gunfire. Use the blade, or shoot the reactor on its back.`}),o(4,[`crusher`,`walker`,`drone`,`walker`,`drone`,`crusher`,`walker`,`drone`,`walker`,`drone`],{cp:!0,at:[r,i-34,g5,!0],say:`Last wave. Everything they have left.`})]},4:e=>{let t=e.G,n=t.ch,r=t.enemies,i=t.city.poi,a=i.gens,o=()=>e.data.down||(e.data.down=[]),s=()=>{e.gen=a.map(([n,i],a)=>{let s=new y5(t,n,i,a);if(e.objects.push(s),o().includes(a))s.off();else{r.list.push(s);let o=t.city.free(n,i,12,26);r.spawn(`crusher`,o[0],o[1],{tag:`g`+a,hpK:.85,quiet:!0}),x5(e,[`walker`,`walker`,`drone`,`drone`],n,i,14,38,{tag:`g`+a,alert:!1,quiet:!0})}return s})},c=()=>{let t=n.body.pos,r=1e9,i=null;for(let n of e.gen)if(!n.dead){let e=Math.hypot(n.pos.x-t.x,n.pos.z-t.z);e<r&&(r=e,i=n)}return i},l=t=>({cp:t>0,at:[-352,-62,-g5/2,!1],text:`DESTROY THE GENERATORS`,sub:()=>{let e=c();return`${o().length} / 3${e&&e.hp<e.maxHp?`   `+Math.ceil(e.hp/e.maxHp*100)+`%`:``}`},enter:()=>{e.gen||s()},mark:()=>{let e=c();return e?{x:e.pos.x,y:9,z:e.pos.z}:null},done:()=>{for(let t of e.gen)t.dead&&!o().includes(t.i)&&o().push(t.i);return o().length>t},pts:300});return[{...l(0),say:`Three generators keep the foundry alive. Each yard is guarded. Go in fast, come out loud.`,hint:`GENERATORS TAKE EXTRA DAMAGE FROM THE BLADE`},{...l(1),say:`One down. The guards know you are here.`},{...l(2),say:`Two down. Last one.`},{cp:!0,at:[-500,-62,-g5/2,!0],text:`BREAK THE FOUNDRY GUARD`,sub:()=>`${r.alive(`f`)} HOSTILES`,say:`Power is out. The foundry guard is all that is left.`,enter:()=>{e.gen||s();for(let e of r.list)!e.dead&&e.tag&&e.tag[0]===`g`&&e.type!==`structure`&&(e.alerted=!0);let[t,n]=i.factory;x5(e,[`crusher`,`crusher`,`walker`,`walker`,`walker`,`drone`,`drone`],t+62,n,0,30,{tag:`f`})},mark:()=>C5(e,`f`),done:()=>S5(e,`f`),pts:500},{text:`REACH EXTRACTION`,hint:`GET CLEAR - THE FOUNDRY IS GOING UP`,sub:e=>E5(e.t),enter:e=>{e.t=75,e.b=0},step:(n,r)=>{if(r.t-=n,r.b-=n,r.b<=0){r.b=1.1+Math.random();let[e,n]=i.factory,a=e+(Math.random()-.5)*90,o=n+(Math.random()-.5)*60;t.fx.explosion(a,8+Math.random()*14,o,3),t.audio.play(`explosion`,{x:a,y:8,z:o},1.4),t.shake({x:a,y:0,z:o},.7)}r.t<=0&&e.fail(`CAUGHT IN THE BLAST`)},mark:()=>({x:-250,z:-125,r:12}),done:()=>e.near(-250,-125,14),pts:300}]},5:e=>{let t=e.G.ch,n=e.boss,{x:r,z:i}=yy,a=[r,i-118,0,!1],o=(e,t,n,r)=>lv.uArena.value.set(e,t,n,r),s=e=>{n.active||(n.spawn(e),n.state=e>1?`idle`:`intro`)};return[{at:[0,388,0,!1],text:`ENTER THE CORE ARENA`,say:`It is bigger than anything on file. Codename: OMEGA WARDEN. Finish this, Titan.`,mark:()=>({x:r,z:i-108,r:14}),done:()=>e.near(r,i,118)},{cp:!0,at:a,text:`RAM THE SHIELD PYLONS`,sub:()=>`${n.pylons?n.pylons.filter(e=>e.dead).length:0} / 4   90 KM/H OR FASTER`,hint:()=>w5(e,`TRUCK FORM: [SHIFT] TURBO   [E] RAM BURST`,`TRUCK FORM: [TURBO] + [BLADE]`),say:`Four pylons feed its shield. Nothing cracks them but mass and speed.`,enter:()=>{o(.6,.3,1,1.4),s(1)},mark:()=>{let e=t.body.pos,r=1e9,i=null;for(let t of n.pylons||[])if(!t.dead){let n=Math.hypot(t.pos.x-e.x,t.pos.z-e.z);n<r&&(r=n,i=t)}return i?{x:i.pos.x,y:13,z:i.pos.z}:null},done:()=>n.phase>=2,pts:600},{cp:!0,at:a,text:`STRIP THE ARMOR`,sub:()=>`${n.plates.filter(e=>!e.on).length} / 6 PLATES`,hint:()=>w5(e,`ROBOT FORM: CANNON, BLADE AND SLAM`,`ROBOT FORM: CANNON, BLADE AND SLAM`),say:`Shield is down. Get on your feet and tear those plates off.`,enter:()=>{o(1,.35,.08,1.4),s(2)},done:()=>n.phase>=3,pts:900},{cp:!0,at:a,text:`DESTROY THE CORES`,sub:()=>`${n.cores.filter(e=>!e.on).length} / 4 CORES`,hint:`JUMP THE SHOCKWAVES - STRIKE WHEN IT OVERHEATS`,say:`Cores are open. It will burn itself out. Survive the waves, then hit it with everything.`,enter:()=>{o(1,.12,.05,1.8),s(3),t.ult=Math.max(t.ult,60)},done:()=>n.dead&&n.gone,pts:1500}]}},E5=e=>(e=Math.max(0,e||0),`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`),e7=new z,t7=3.6,n7={cy:`#38d4ff`,or:`#ff7f24`,rd:`#ff3b3b`,wh:`#eef3f7`},r7={armor:[`ARMOR`,`More hull and plating`],speed:[`SPEED`,`Faster acceleration and stride`],weapon:[`WEAPONS`,`More cannon and blade damage`]},i7=5,a7=e=>[1,1,2,2,3][e],o7=[[`W A S D`,`Move / drive`],[`MOUSE`,`Look`],[`F`,`Transform`],[`SHIFT`,`Sprint / turbo`],[`SPACE`,`Jump, boost jump / handbrake`],[`LEFT MOUSE`,`Fire`],[`RIGHT MOUSE`,`Aim / rear view`],[`E`,`Blade combo / ram burst`],[`E IN THE AIR`,`Ground slam`],[`Q`,`Energy shield`],[`R`,`Titan Overdrive`],[`C`,`Camera mode`],[`M`,`City map`],[`N`,`Day / night (Free Roam)`],[`ESC`,`Pause`],[`WHEEL`,`Camera distance`]],s7=[[`LEFT STICK`,`Move / drive`],[`SWIPE RIGHT SIDE`,`Look`],[`SHIFT`,`Transform`],[`TURBO`,`Sprint / turbo`],[`JUMP`,`Jump twice to boost / handbrake`],[`FIRE`,`Cannon, aim assist`],[`BLADE`,`Combo, slam in the air, ram in truck form`],[`SHIELD`,`Energy shield`],[`OVERDRIVE`,`Ultimate`]],c7=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},l7=(e,t,n=``,r=``)=>`<button class="b ${r}" data-act="${e}"><span>${t}</span>${n?`<small>${n}</small>`:``}</button>`,u7=class{constructor(e){this.G=e;let t=this.root=document.getElementById(`ui`);this.cache=new Map,this.screen=``,this.t=0,this.map30=0,t.classList.toggle(`touch`,e.input.isTouch),t.append(this._hud(),c7(`<div id="scr"></div>`)),this.scr=t.querySelector(`#scr`),this.$=e=>t.querySelector(e),this.el={},t.querySelectorAll(`[data-e]`).forEach(e=>{this.el[e.dataset.e]=e}),t.addEventListener(`click`,t=>{let n=t.target.closest(`[data-act]`);n&&!n.disabled&&(e.audio.init(),e.audio.play(n.dataset.act===`back`?`uiBack`:`uiClick`),this.act(n.dataset.act,n))}),t.addEventListener(`pointerover`,t=>{let n=t.target.closest(`button`);n&&n!==this.hov&&!n.disabled&&(this.hov=n,e.audio.play(`uiMove`)),n||(this.hov=null)}),t.addEventListener(`input`,e=>{e.target.dataset.set&&this._setting(e.target)}),addEventListener(`keydown`,e=>this._keys(e)),this.mapCanvas=null,this.mini=this.el.mini.getContext(`2d`),this.gauge=this.el.gauge.getContext(`2d`),this.ret=this.el.ret.getContext(`2d`),this.spread=10,this.foes=Array.from({length:6},()=>{let e=c7(`<i class="foe"></i>`);return this.el.marks.append(e),e}),this.dm=Array.from({length:4},()=>{let e=c7(`<i class="dm"></i>`);return this.el.marks.append(e),{e,t:0,a:0}}),this._drag(),e.input.isTouch&&this._touch(),this.resize()}_hud(){return c7(`<div class="hud" hidden>
      <div class="tl"><div class="unit"><b>TITAN-X6</b><span data-e="form">ROBOT</span></div><div class="bar hp"><i data-e="hp"></i><em data-e="hpn">100</em></div><div class="bar ar"><i data-e="ar"></i></div><div class="bar en"><i data-e="en"></i></div><div class="lbl"><span>HULL</span><span>ARMOR</span><span>ENERGY</span></div></div>
      <div class="tc"><div class="obj" data-e="obj"></div><div class="sub" data-e="sub"></div><div class="boss" data-e="boss" hidden><div class="bn"><b>OMEGA WARDEN</b><span data-e="bp"></span></div><div class="bb"><i data-e="bb"></i></div></div><div class="boss st" data-e="stn" hidden><div class="bn"><b data-e="sn"></b><span data-e="sp"></span></div><div class="bb"><i data-e="sb"></i></div></div></div>
      <div class="tr"><canvas data-e="mini" width="220" height="220"></canvas><div class="dist" data-e="dist"></div><div class="score"><b data-e="score">0</b><span data-e="mult"></span></div></div>
      <div class="bl"><div class="boost"><span>BOOST</span><div class="bar bo"><i data-e="bo"></i></div></div><div class="abil"><div class="ab" data-e="abE"><kbd>E</kbd><span data-e="abEt">BLADE</span></div><div class="ab" data-e="abQ"><kbd>Q</kbd><span>SHIELD</span></div><div class="ab" data-e="abS"><kbd>SPACE</kbd><span data-e="abSt">JUMP</span></div></div></div>
      <div class="bc"><div class="shift" data-e="shift"><kbd>F</kbd><b data-e="shiftT">SHIFT TO TRUCK</b></div><div class="ult"><div class="bar ul"><i data-e="ul"></i></div><span data-e="ulT">OVERDRIVE</span></div></div>
      <canvas class="gauge" data-e="gauge" width="400" height="300"></canvas><canvas class="ret" data-e="ret" width="240" height="240"></canvas>
      <div class="marks" data-e="marks"><div class="wp" data-e="wp"><i></i><span data-e="wpd"></span></div><div class="tgt" data-e="tgt"><span data-e="tn"></span><div><i data-e="tb"></i></div></div></div>
      <div class="feed" data-e="feed"></div><div class="banner" data-e="banner"></div><div class="mt" data-e="mt"><small></small><b></b><span></span></div><div class="hint" data-e="hint"></div><div class="say" data-e="say"><b>CONTROL</b><span></span></div><div class="toast" data-e="toast"></div><div class="fps" data-e="fps" hidden></div>
    </div>`)}set(e,t){this.cache.get(e)!==t&&(this.cache.set(e,t),this.el[e].textContent=t)}bar(e,t){t=Math.round(i0(t)*200)/200,this.cache.get(e)!==t&&(this.cache.set(e,t),this.el[e].style.transform=`scaleX(${t})`)}cls(e,t,n){let r=e+`.`+t;this.cache.get(r)!==n&&(this.cache.set(r,n),this.el[e].classList.toggle(t,n))}hide(e,t){let n=e+`.h`;this.cache.get(n)!==t&&(this.cache.set(n,t),this.el[e].hidden=t)}_pop(e,t=`on`){let n=this.el[e];n.classList.remove(t),n.offsetWidth,n.classList.add(t)}toast(e,t=``){this.el.toast.textContent=e,this.el.toast.className=`toast `+t,this._pop(`toast`)}banner(e){this.el.banner.textContent=e,this._pop(`banner`)}hint(e,t=5){this.el.hint.innerHTML=e.replace(/\[([^\]]+)\]/g,`<kbd>$1</kbd>`),this.cls(`hint`,`on`,!0),this.hintT=t}say(e){this.el.say.lastChild.textContent=e,this.cls(`say`,`on`,!0),this.sayT=2.5+e.length*.055}clearMessages(){for(let e of[`toast`,`banner`,`mt`,`hint`,`say`])this.el[e].classList.remove(`on`);this.cache.clear(),this.hintT=this.sayT=0,this.el.feed.replaceChildren();for(let e of this.dm)e.t=0,e.e.style.opacity=0}title(e){if(!e)return;let t=this.el.mt;t.children[0].textContent=`MISSION 0`+e.id,t.children[1].textContent=e.name,t.children[2].textContent=e.place,this._pop(`mt`)}feed(e,t,n){let r=this.el.feed,i=c7(`<div><span></span><b>+${t}</b></div>`);for(i.firstChild.textContent=e+(n>1?`  x`+n:``),r.prepend(i);r.children.length>5;)r.lastChild.remove();setTimeout(()=>i.remove(),2600)}damageFrom(e,t){let n=this.G.ch.vis,r=this.dm.reduce((e,t)=>e.t<t.t?e:t);r.t=1,r.w=Math.atan2(e-n.x,t-n.z)}show(e){let t=this.G;this.screen=e,this.root.dataset.s=e;let n=this.root.querySelector(`.hud`);n.hidden=e!==`hud`&&e!==`pause`&&e!==`result`,n.classList.toggle(`dim`,e!==`hud`),this.scr.replaceChildren(),this.stack=[],e===`hud`?(this.cache.clear(),this.el.feed.replaceChildren(),this.hide(`fps`,!t.save.settings.fps)):e!==`result`&&this._open(e)}_open(e){let t=this[`_`+e]();t.dataset.scr=e,this.scr.replaceChildren(t),this.cur=e;let n=t.querySelector(`.b:not([disabled])`);n&&!this.G.input.isTouch&&n.focus({preventScroll:!0}),e===`map`&&this._drawMap(),e===`garage`&&this._garageSync()}_push(e){this.stack.push(this.cur),this._open(e)}_menu(){let e=this.G.save.data,t=e.cp,n=e.started&&(t||e.finished);return c7(`<div class="menu"><header><div class="ey">TITAN-X6 / ONLINE</div><h1>TITAN SHIFT</h1><h2>STEEL HORIZON</h2></header><nav>${l7(`continue`,`CONTINUE`,t?_5[t.mission].name+(t.stage?` / CHECKPOINT`:``):n?`MISSION SELECT`:`NO SAVED PROGRESS`,n?`pri`:``).replace(`<button`,n?`<button`:`<button disabled`)}${l7(`new`,`NEW GAME`,`MISSION 01 AWAKENING`,n?``:`pri`)}${l7(`missions`,`MISSIONS`,`${Object.keys(e.best).length} / 5 COMPLETE`)}${l7(`roam`,`FREE ROAM`,`OPEN CITY`)}${l7(`garage`,`GARAGE`,e.points?e.points+` UPGRADE POINTS`:`PAINT / UPGRADES`)}${l7(`settings`,`SETTINGS`)}${l7(`controls`,`CONTROLS`)}</nav><footer>ARROWS / ENTER OR MOUSE</footer></div>`)}_confirm(){return c7(`<div class="panel sm"><h3>START A NEW GAME?</h3><p>Mission progress, scores and upgrades on this computer will be erased. Settings and paint stay.</p><div class="row">${l7(`newyes`,`ERASE AND START`,``,`warn`)}${l7(`back`,`KEEP MY SAVE`)}</div></div>`)}_missions(){let e=this.G.save.data;return c7(`<div class="panel"><h3>MISSIONS</h3><div class="mlist">${_5.slice(1).map(t=>{let n=e.best[t.id],r=t.id>e.unlocked;return`<button class="b m" data-act="m${t.id}" ${r?`disabled`:``}><i>0${t.id}</i><span>${t.name}<small>${r?`COMPLETE THE PREVIOUS MISSION`:t.brief}</small></span><em>${n?`<b class="rk">${v5[n.rank]}</b>${n.score.toLocaleString(`en-US`)}<br>${E5(n.time)}`:r?`LOCKED`:`READY`}</em></button>`}).join(``)}</div>${l7(`back`,`BACK`)}</div>`)}_pause(){let e=this.G.missions;return c7(`<div class="panel sm"><h3>PAUSED</h3><p>${e.def?e.def.name+` / `+e.text:`FREE ROAM`}</p><nav>${l7(`resume`,`RESUME`,``,`pri`)}${e.id?l7(`retrycp`,`RESTART FROM CHECKPOINT`)+l7(`restart`,`RESTART MISSION`):``}${l7(`settings`,`SETTINGS`)}${l7(`controls`,`CONTROLS`)}${l7(`menu`,`MAIN MENU`)}</nav></div>`)}_controls(){return c7(`<div class="panel"><h3>CONTROLS</h3><div class="keys">${(this.G.input.isTouch?s7:o7).map(([e,t])=>`<div><kbd>${e}</kbd><span>${t}</span></div>`).join(``)}</div>${l7(`back`,`BACK`)}</div>`)}_settings(){let e=this.G.save.settings,t=(t,n)=>`<div class="seg">${n.map(([n,r])=>`<button data-act="set" data-k="${t}" data-v="${n}" class="${String(e[t])===String(n)?`on`:``}">${r}</button>`).join(``)}</div>`,n=(t,n,r,i)=>`<input type="range" aria-label="${t}" min="${n}" max="${r}" step="${i}" value="${e[t]}" data-set="${t}"><output>${Math.round(e[t]*100)}</output>`,r=[[!1,`OFF`],[!0,`ON`]],i=(e,t)=>`<div class="r"><label>${e}</label><div>${t}</div></div>`;return c7(`<div class="panel"><h3>SETTINGS</h3><div class="sets"><section><h4>GRAPHICS</h4>${i(`QUALITY`,t(`quality`,[[`auto`,`AUTO`],[`low`,`LOW`],[`medium`,`MED`],[`high`,`HIGH`],[`ultra`,`ULTRA`]]))}${i(`BLOOM`,t(`bloom`,r))}${i(`NEAR SHADOWS`,t(`shadows`,r))}${i(`FPS COUNTER`,t(`fps`,r))}<h4>GAME</h4>${i(`DIFFICULTY`,t(`difficulty`,[[0,`EASY`],[1,`NORMAL`],[2,`HARD`]]))}</section><section><h4>CONTROLS</h4>${i(`LOOK SPEED`,n(`sens`,.3,2.5,.05))}${i(`INVERT Y`,t(`invert`,r))}${i(`CAMERA SHAKE`,n(`shake`,0,1.5,.05))}<h4>SOUND</h4>${i(`MASTER`,n(`master`,0,1,.02))}${i(`EFFECTS`,n(`sfx`,0,1,.02))}${i(`MUSIC`,n(`music`,0,1,.02))}${i(`MUTE`,t(`muted`,r))}</section></div>${l7(`back`,`BACK`)}</div>`)}_setting(e){let t=this.G;t.save.settings[e.dataset.set]=+e.value,e.nextElementSibling.textContent=Math.round(e.value*100),t.settings()}_garage(){return c7(`<div class="garage"><div class="gl panel"><h3>GARAGE</h3><h4>ARMOR PAINT</h4><div class="paint">${s9.map((e,t)=>`<button data-act="paint" data-i="${t}" aria-label="${e[0]}" title="${e[0]}"><i style="background:#${e[1].toString(16).padStart(6,`0`)}"></i><i style="background:#${e[2].toString(16).padStart(6,`0`)}"></i></button>`).join(``)}</div><div class="pn" data-g="pn"></div><h4>UPGRADES <em data-g="pts"></em></h4>${Object.keys(r7).map(e=>`<div class="up"><div><b>${r7[e][0]}</b><small>${r7[e][1]}</small><div class="pips" data-g="${e}"></div></div><button class="b" data-act="up" data-k="${e}"></button></div>`).join(``)}${l7(`back`,`BACK`)}</div><div class="gr">${l7(`gform`,`TRANSFORM`,`PREVIEW`,`pri`)}${l7(`gweapon`,`WEAPONS`,`PREVIEW`)}</div><div class="gt">DRAG TO ROTATE${this.G.input.isTouch?``:` / SCROLL TO ZOOM`}</div></div>`)}_garageSync(){let e=this.G.save.data,t=e=>this.scr.querySelector(`[data-g="${e}"]`);if(t(`pn`)){t(`pn`).textContent=s9[e.paint][0],t(`pts`).textContent=e.points+(e.points===1?` POINT`:` POINTS`),this.scr.querySelectorAll(`.paint button`).forEach((t,n)=>t.classList.toggle(`on`,n===e.paint));for(let n in r7){t(n).innerHTML=Array.from({length:i7},(t,r)=>`<i class="${r<e.up[n]?`on`:``}"></i>`).join(``);let r=this.scr.querySelector(`[data-act="up"][data-k="${n}"]`),i=e.up[n];r.innerHTML=i>=i7?`<span>MAX</span>`:`<span>+1</span><small>${a7(i)} PT</small>`,r.disabled=i>=i7||e.points<a7(i)}}}_map(){return c7(`<div class="mapv"><canvas width="1100" height="1100"></canvas><div class="panel sm"><h3>CITY MAP</h3><div class="leg"><div><i style="background:${n7.cy}"></i>TITAN-X6</div><div><i style="background:${n7.or}"></i>OBJECTIVE</div><div><i style="background:${n7.rd}"></i>HOSTILE</div><div><i style="background:#3f7f96"></i>ELEVATED HIGHWAY</div><div><i style="background:#17465c"></i>CANAL</div><div><i style="background:#6a5a2e"></i>LOW TUNNEL</div></div>${l7(`resume`,`CLOSE MAP`,this.G.input.isTouch?``:`M`,`pri`)}</div></div>`)}result(e){let t=e=>Math.round(e).toLocaleString(`en-US`);this.show(`result`);let n=this.G.save.data,r=e.win?c7(`<div class="panel res"><div class="ey">MISSION 0${e.id} / ${e.name}</div><h3>MISSION COMPLETE</h3><div class="rank">${e.rank}</div><dl><dt>COMBAT</dt><dd>${t(e.base)}</dd><dt>TIME BONUS ${E5(e.time)}</dt><dd>${t(e.tb)}</dd><dt>DAMAGE BONUS</dt><dd>${t(e.db)}</dd><dt>MACHINES DESTROYED</dt><dd>${e.kills}</dd><dt class="tot">SCORE</dt><dd class="tot">${t(e.score)}</dd></dl><p class="pt">+${e.pts} UPGRADE POINT${e.pts===1?``:`S`} / ${n.points} AVAILABLE</p>${e.id===5?`<p>OMEGA WARDEN is scrap and the horizon is quiet. The city is yours to roam.</p>`:``}<div class="row">${e.id<5?l7(`next`,`NEXT MISSION`,_5[e.id+1].name,`pri`):l7(`roam`,`FREE ROAM`,``,`pri`)}${l7(`garage`,`GARAGE`)}${l7(`restart`,`REPLAY`)}${l7(`menu`,`MAIN MENU`)}</div></div>`):c7(`<div class="panel res fail"><div class="ey">${e.name}</div><h3>${e.id?`MISSION FAILED`:`TITAN DOWN`}</h3><p>${e.reason}</p><dl><dt>SCORE</dt><dd>${t(e.score)}</dd><dt>TIME</dt><dd>${E5(e.time)}</dd><dt>MACHINES DESTROYED</dt><dd>${e.kills}</dd></dl><div class="row">${e.cp?l7(`retrycp`,`RETRY FROM CHECKPOINT`,``,`pri`):``}${l7(`restart`,e.id?`RESTART MISSION`:`TRY AGAIN`,``,e.cp?``:`pri`)}${l7(`garage`,`GARAGE`)}${l7(`menu`,`MAIN MENU`)}</div></div>`);r.dataset.scr=`result`,this.scr.replaceChildren(r),this.cur=`result`;let i=r.querySelector(`.b`);i&&!this.G.input.isTouch&&i.focus({preventScroll:!0})}act(e,t){let n=this.G,r=n.save.data;if(/^m\d$/.test(e))n.play(+e[1]);else switch(this.res=null,e){case`continue`:r.cp?n.play(r.cp.mission,r.cp.stage||r.cp.score?r.cp:null):this._push(`missions`);break;case`new`:r.started&&(r.unlocked>1||Object.keys(r.best).length||r.cp&&r.cp.stage)?this._push(`confirm`):n.play(1);break;case`newyes`:n.save.resetProgress(),n.play(1);break;case`missions`:case`settings`:case`controls`:this._push(e);break;case`roam`:n.play(0);break;case`garage`:n.enemies.clear(),n.missions.reset(),n.toGarage();break;case`menu`:n.toMenu();break;case`resume`:n.resume();break;case`retrycp`:n.retry(!0);break;case`restart`:n.retry(!1);break;case`next`:n.play(Math.min(5,n.missions.result.id+1));break;case`back`:this.stack.length?this._open(this.stack.pop()):n.mode===`garage`&&n.toMenu(!0);break;case`set`:{let e=t.dataset.v,r=t.dataset.k;n.save.settings[r]=e===`true`?!0:e===`false`?!1:r===`difficulty`?+e:e,t.parentElement.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===t)),n.settings();break}case`paint`:n.paint(+t.dataset.i),n.save.write(),this._garageSync();break;case`up`:{let e=t.dataset.k,i=a7(r.up[e]);r.points>=i&&r.up[e]<i7&&(r.points-=i,r.up[e]++,n.ch.level={...r.up},n.save.write(),n.audio.play(`pickup`),this._garageSync());break}case`gform`:n.ch.toggleForm();break;case`gweapon`:n.hangar.weapon(n.ch)}}_keys(e){if(this.screen===`hud`||!this.screen)return;let t=[...this.scr.querySelectorAll(`button:not([disabled]),input`)],n=t.indexOf(document.activeElement),r=r=>{let i=t[(n+r+t.length)%t.length];i&&(i.focus(),this.G.audio.play(`uiMove`)),e.preventDefault()};if(e.code===`ArrowDown`)r(1);else if(e.code===`ArrowUp`)r(n<0?0:-1);else if(document.activeElement?.type!==`range`&&e.code===`ArrowRight`)r(1);else if(document.activeElement?.type!==`range`&&e.code===`ArrowLeft`)r(-1);else if((e.code===`Escape`||e.code===`KeyM`&&this.screen===`map`||e.code===`KeyP`&&this.screen===`pause`)&&!e.repeat){if(this.stack.length)this.act(`back`);else if(this.screen===`pause`&&performance.now()-this.G.pausedAt>300)this.G.resume();else if(this.screen===`map`){if(this.mapT&&performance.now()-this.mapT<200)return;this.G.resume()}else this.screen===`garage`&&this.act(`back`)}}_drag(){let e=null;this.root.addEventListener(`pointerdown`,t=>{this.G.mode===`garage`&&!t.target.closest(`.panel,.b`)&&(e=[t.clientX,t.clientY])}),addEventListener(`pointermove`,t=>{e&&=(this.G.hangar.drag(t.clientX-e[0],t.clientY-e[1]),[t.clientX,t.clientY])}),addEventListener(`pointerup`,()=>{e=null}),addEventListener(`wheel`,e=>{this.G.mode===`garage`&&this.G.hangar.zoom(Math.sign(e.deltaY))},{passive:!0})}resize(){let e=W(Math.min(innerWidth/1500,innerHeight/820),.52,1.5);this.root.style.setProperty(`--u`,e),this.k=e}_touch(){let e=this.G.input,t=c7(`<div class="tch"><div class="look"></div><div class="stick"><i></i></div><button class="tb fire" data-t="fire">FIRE</button><button class="tb jump" data-t="jump">JUMP</button><button class="tb trans" data-t="transform">SHIFT</button><button class="tb turbo" data-t="sprint">TURBO</button><button class="tb blade" data-t="melee">BLADE</button><button class="tb shield" data-t="shield">SHIELD</button><button class="tb over" data-t="ultimate">OVER<br>DRIVE</button><button class="tb s pause" data-t="pause">II</button><button class="tb s cam" data-t="camera">CAM</button><button class="tb s mapb" data-t="map">MAP</button></div>`);this.root.append(t,c7(`<div class="rot"><b>ROTATE YOUR DEVICE</b><span>TITAN SHIFT plays in landscape.</span></div>`));let n=t.querySelector(`.stick`),r=n.firstChild,i=null,a=null,o=0,s=0,c=t=>{let i=n.getBoundingClientRect(),a=i.width/2,o=(t.clientX-i.left-a)/(a*.72),s=(t.clientY-i.top-a)/(a*.72),c=Math.hypot(o,s);c>1&&(o/=c,s/=c),e.touch.x=Math.abs(o)<.12?0:o,e.touch.y=Math.abs(s)<.12?0:-s,r.style.transform=`translate(${o*a*.6}px,${s*a*.6}px)`};n.addEventListener(`pointerdown`,e=>{i=e.pointerId,n.setPointerCapture(i),c(e),e.preventDefault()}),n.addEventListener(`pointermove`,e=>{e.pointerId===i&&c(e)});let l=t=>{t.pointerId===i&&(i=null,e.touch.x=e.touch.y=0,r.style.transform=``)};n.addEventListener(`pointerup`,l),n.addEventListener(`pointercancel`,l);let u=t.querySelector(`.look`);u.addEventListener(`pointerdown`,e=>{a===null&&(a=e.pointerId,o=e.clientX,s=e.clientY,u.setPointerCapture(a))}),u.addEventListener(`pointermove`,t=>{t.pointerId===a&&(e.look((t.clientX-o)*.0062,(t.clientY-s)*.0048),o=t.clientX,s=t.clientY)});let d=e=>{e.pointerId===a&&(a=null)};u.addEventListener(`pointerup`,d),u.addEventListener(`pointercancel`,d),t.querySelectorAll(`[data-t]`).forEach(t=>{let n=0,r=0;t.addEventListener(`pointerdown`,i=>{i.preventDefault(),i.stopPropagation(),n=i.clientX,r=i.clientY,t.setPointerCapture(i.pointerId),t.classList.add(`on`),e.press(t.dataset.t)}),t.addEventListener(`pointermove`,i=>{t.dataset.t===`fire`&&t.classList.contains(`on`)&&(e.look((i.clientX-n)*.0062,(i.clientY-r)*.0048),n=i.clientX,r=i.clientY)});let i=()=>{t.classList.remove(`on`),e.release(t.dataset.t)};t.addEventListener(`pointerup`,i),t.addEventListener(`pointercancel`,i)}),addEventListener(`touchmove`,e=>{this.screen===`hud`&&e.preventDefault()},{passive:!1}),addEventListener(`gesturestart`,e=>e.preventDefault()),this.tch=t}_mapBase(){if(this.mapCanvas)return this.mapCanvas;let e=1536,t=this.mapCanvas=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=e/1500,i=t=>e-(t+750)*r,a=t=>e-(t+750)*r,o=(e,t)=>{n.fillStyle=t,n.fillRect(i(e.x+e.hx),a(e.z+e.hz),e.hx*2*r,e.hz*2*r)};n.fillStyle=`#2b333b`,n.fillRect(0,0,e,e);let s=this.G.city.canal;n.fillStyle=`#143d50`,n.fillRect(i(s.x1),a(363),(s.x1-s.x0)*r,726*r);let c=this.G.city.map;for(let e of c)e.t===`lot`&&o(e,`#151a1f`);for(let e of c)e.t===`bridge`&&o(e,`#38434d`);for(let e of c)e.t===`bld`&&o(e,e.h>40?`#4d5a66`:`#36404a`);for(let e of c)e.t===`tunnel`&&o(e,`rgba(150,122,52,.65)`);n.lineJoin=`round`;for(let e of c)if(e.t===`deck`)for(let[t,o]of[[e.w+6,`#0d1216`],[e.w,`#3f7f96`]])n.lineWidth=t*r,n.strokeStyle=o,n.beginPath(),e.pts.forEach((e,t)=>n[t?`lineTo`:`moveTo`](i(e[0]),a(e[1]))),n.stroke();let l=this.G.city.poi.arena;return n.strokeStyle=`#ff7f24`,n.lineWidth=3,n.beginPath(),n.arc(i(l[0]),a(l[1]),146*r,0,7),n.stroke(),t}_drawMap(){let e=this.scr.querySelector(`canvas`),t=e.getContext(`2d`),n=e.width,r=n/1500,i=e=>n-(e+750)*r,a=e=>n-(e+750)*r,o=this.G;this.mapT=performance.now(),t.drawImage(this._mapBase(),0,0,n,n),t.font=`600 20px Bahnschrift,"Segoe UI",sans-serif`,t.textAlign=`center`,t.fillStyle=`rgba(238,243,247,.85)`;for(let[e,r,o]of[[`downtown`,0,20],[`industrial`,-560,-90],[`highway`,0,-560],[`harbor`,690,30],[`energy`,0,690]])t.save(),t.shadowColor=`#000`,t.shadowBlur=8,t.fillText(by[e],W(i(r),90,n-90),a(o)),t.restore();let s=(e,n,r,o)=>{t.fillStyle=r,t.beginPath(),t.arc(i(e),a(n),o,0,7),t.fill(),t.lineWidth=2,t.strokeStyle=`#0a0d11`,t.stroke()};for(let e of o.enemies.list)e.dead||s(e.pos.x,e.pos.z,n7.rd,e.boss?13:6);let c=o.missions.marker;c&&(s(c.x,c.z,n7.or,9),t.strokeStyle=n7.or,t.beginPath(),t.arc(i(c.x),a(c.z),18,0,7),t.stroke());let l=o.ch.body;t.save(),t.translate(i(l.pos.x),a(l.pos.z)),t.rotate(-l.yaw),t.fillStyle=n7.cy,t.strokeStyle=`#0a0d11`,t.lineWidth=3,t.beginPath(),t.moveTo(0,-17),t.lineTo(11,13),t.lineTo(0,7),t.lineTo(-11,13),t.closePath(),t.stroke(),t.fill(),t.restore()}_mini(){let e=this.G,t=this.mini,n=e.ch.vis,r=this._mapBase(),i=r.width/1500,a=110/(this.mr=K(this.mr||100,e.ch.isRobot?95:150+e.ch.speed*1.1,3,.04)),o=e.cam.yaw;t.clearRect(0,0,220,220),t.save(),t.beginPath(),t.moveTo(22,0),t.lineTo(220,0),t.lineTo(220,198),t.lineTo(198,220),t.lineTo(0,220),t.lineTo(0,22),t.closePath(),t.clip(),t.fillStyle=`#0c1014`,t.fillRect(0,0,220,220),t.translate(110,110),t.rotate(o),t.scale(a/i,a/i),t.globalAlpha=.94,t.drawImage(r,-(r.width-(n.x+750)*i),-(r.height-(n.z+750)*i)),t.restore();let s=Math.cos(o),c=Math.sin(o),l=(e,t,r)=>{let i=e-n.x,o=t-n.z,l=-(i*s-o*c)*a,u=-(i*c+o*s)*a,d=Math.max(Math.abs(l),Math.abs(u));if(d>101){if(!r)return null;l*=101/d,u*=101/d}return[110+l,110+u]};for(let n of e.enemies.list){if(n.dead||!n.active)continue;let e=l(n.pos.x,n.pos.z,n.alerted&&n.dist<160||n.boss);if(!e)continue;t.fillStyle=n.type===`structure`||n.type===`pylon`?n7.or:n7.rd;let r=n.boss?7:n.type===`crusher`?5:3.5;t.beginPath(),t.moveTo(e[0],e[1]-r),t.lineTo(e[0]+r,e[1]),t.lineTo(e[0],e[1]+r),t.lineTo(e[0]-r,e[1]),t.fill()}let u=e.missions.marker;if(u){let e=l(u.x,u.z,!0);t.strokeStyle=n7.or,t.lineWidth=2.5,t.beginPath(),t.arc(e[0],e[1],6.5,0,7),t.stroke()}t.save(),t.translate(110,110),t.rotate(-c0(o,n.yaw)),t.fillStyle=n7.cy,t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.fill(),t.restore()}_gauge(){let e=this.G,t=e.ch,n=this.gauge,r=t.transform.k;n.clearRect(0,0,400,300);let i=Math.PI*.8,a=Math.PI*2.2,o=t.speed*t7,s=(e,t,r,i,a)=>{n.lineWidth=i,n.strokeStyle=a,n.beginPath(),n.arc(246,160,e,t,r),n.stroke()},c=(1-r)*i0(o/220)+r*t.heat/100,l=i+(a-i)*c;s(118,i,a,12,`rgba(8,11,14,.62)`);let u=r>.5?t.overheat?n7.rd:t.heat>70?n7.or:n7.cy:t.vehicle.boosting?n7.or:n7.cy;c>.004&&s(118,i,l,7,u),s(105,i,a,1.5,`rgba(238,243,247,.35)`);for(let e=0;e<=11;e++){let t=i+(a-i)*e/11,r=Math.cos(t),o=Math.sin(t),s=e%2?7:12;n.lineWidth=2,n.strokeStyle=e/11<=c?u:`rgba(238,243,247,.5)`,n.beginPath(),n.moveTo(246+r*104,160+o*104),n.lineTo(246+r*(104-s),160+o*(104-s)),n.stroke()}n.textAlign=`center`,n.shadowColor=`rgba(0,0,0,.8)`,n.shadowBlur=6;let d=`Bahnschrift,"DIN Alternate","Segoe UI",sans-serif`;r<.99&&(n.globalAlpha=i0(1-r*1.8),n.fillStyle=n7.wh,n.font=`600 74px ${d}`,n.fillText(Math.round(o),246,180),n.font=`600 19px ${d}`,n.fillStyle=`rgba(238,243,247,.75)`,n.fillText(`KM/H`,246,206),n.fillStyle=u,n.font=`700 26px ${d}`,n.fillText(t.vehicle.u<-.5?`R`:o<2?`N`:e.audio.gear||Math.min(5,1+Math.floor(o/45)),246,242)),r>.01&&(n.globalAlpha=i0(r*1.8-.8),n.fillStyle=t.overheat?n7.rd:n7.wh,n.font=`600 27px ${d}`,n.fillText(t.ultT>0?`NOVA CANNON`:`PULSE CANNON`,246,162,170),n.font=`600 19px ${d}`,n.fillStyle=t.overheat?n7.rd:`rgba(238,243,247,.75)`,n.fillText(t.overheat?`OVERHEATED`:`HEAT ${Math.round(t.heat)}`,246,190)),n.globalAlpha=1,n.shadowBlur=0}_reticle(e){let t=this.G,n=t.ch,r=t.combat,i=this.ret,a=+!n.dead;if(this.spread=K(this.spread,(n.aiming?9:n.isRobot?16:20)+n.heat*.1+(n.firing?6:0)+Math.min(10,n.speed*.12),18,e),i.clearRect(0,0,240,240),!a)return;let o=this.spread,s=n.overheat?n7.rd:r.lock?n7.or:n7.wh;i.save(),i.translate(120,120),i.strokeStyle=`rgba(0,0,0,.55)`;for(let[e,t]of[[5,`rgba(0,0,0,.45)`],[2.4,s]]){i.lineWidth=e,i.strokeStyle=t;for(let e=0;e<4;e++)i.rotate(Math.PI/2),i.beginPath(),n.isRobot?(i.moveTo(o,0),i.lineTo(o+11,0)):(i.moveTo(o+4,-8),i.lineTo(o+10,0),i.lineTo(o+4,8)),i.stroke()}if(i.fillStyle=s,i.beginPath(),i.arc(0,0,2.2,0,7),i.fill(),r.hitMark>.02||r.killMark>.02){let e=Math.max(r.hitMark,r.killMark),t=r.killMark>.02;i.globalAlpha=Math.min(1,e*1.6),i.strokeStyle=t?n7.rd:n7.wh,i.lineWidth=t?4:3;let n=12+(1-e)*8+(t?5:0);for(let e=0;e<4;e++)i.save(),i.rotate(Math.PI/4+e*Math.PI/2),i.beginPath(),i.moveTo(n,0),i.lineTo(n+(t?13:9),0),i.stroke(),i.restore();i.globalAlpha=1}n.overheat&&(i.lineWidth=3,i.strokeStyle=n7.rd,i.beginPath(),i.arc(0,0,40,-1.57,-1.57+6.283*n.heat/100),i.stroke()),i.restore()}_proj(e,t,n,r,i){let a=this.G.cam.cam;e7.set(e,t,n).applyMatrix4(a.matrixWorldInverse);let o=e7.z>-.5;o&&(e7.z=-.5),e7.applyMatrix4(a.projectionMatrix);let s=e7.x,c=e7.y,l=o||Math.abs(s)>r||Math.abs(c)>i;if(l){let e=Math.hypot(s/r,c/i)||1;s/=e,c/=e}return{x:(s*.5+.5)*innerWidth,y:(.5-c*.5)*innerHeight,off:l,a:Math.atan2(s*innerWidth,c*innerHeight)}}update(e){this.t+=e;let t=this.G;if(this.screen!==`hud`)return;let n=t.ch,r=t.missions,i=t.combat,a=n.isRobot;this.bar(`hp`,n.hp/n.maxHp),this.set(`hpn`,Math.ceil(Math.max(0,n.hp))),this.bar(`ar`,n.armor/n.maxArmor),this.bar(`en`,n.energy/100),this.bar(`bo`,n.boost/100),this.cls(`hp`,`low`,n.hp<n.maxHp*.3),this.cls(`bo`,`low`,!!n.boostLock),this.set(`form`,a?`ROBOT`:`TRUCK`),this.set(`abEt`,a?n.body.grounded?`BLADE`:`SLAM`:`RAM`),this.set(`abSt`,a?`JUMP`:`DRIFT`),this.cls(`abQ`,`off`,!n.shieldOn&&n.energy<=15||n.shieldLock>0),this.cls(`abQ`,`act`,n.shieldOn),this.cls(`abE`,`off`,!a&&i.ramCd>0),this.cls(`abE`,`act`,!!n.attack||i.ramT>0);let o=n.transform,s=!a&&n.speed*t7>100&&!o.active;this.set(`shiftT`,o.active?`SHIFTING`:s?`MOMENTUM SHIFT READY`:a?`SHIFT TO TRUCK`:`SHIFT TO ROBOT`),this.cls(`shift`,`hot`,s),this.cls(`shift`,`act`,o.active),this.bar(`ul`,n.ultT>0?n.ultT/12:n.ult/100),this.set(`ulT`,n.ultT>0?`OVERDRIVE ACTIVE`:n.ult>=100?t.input.isTouch?`OVERDRIVE READY`:`R  OVERDRIVE READY`:`OVERDRIVE ${Math.floor(n.ult)}%`),this.cls(`ul`,`rdy`,n.ult>=100||n.ultT>0),this.set(`obj`,r.text),this.set(`sub`,r.sub);let c=r.boss;this.hide(`boss`,!c.active||c.dead),c.active&&(this.bar(`bb`,c.bar()),this.set(`bp`,[``,`PHASE 1  SHIELD`,`PHASE 2  ARMOR`,`PHASE 3  CORES`][c.phase]));let l=r.goal;this.hide(`stn`,!l),l&&(this.set(`sn`,l.name),this.bar(`sb`,l.hp/l.max),this.set(`sp`,Math.ceil(l.hp/l.max*100)+`%`),this.cls(`stn`,`bad`,l.hp<l.max*.35)),this.shown=K(this.shown||0,t.scoreV,9,e),this.set(`score`,Math.round(Math.abs(this.shown-t.scoreV)<1?t.scoreV:this.shown).toLocaleString(`en-US`)),this.set(`mult`,i.mult>1?`FORM COMBO x${i.mult}`:``),this.set(`dist`,by[Sy(n.vis.x,n.vis.z)]),(this.map30-=e)<=0&&(this.map30=1/30,this._mini(),this._gauge()),this._reticle(e),this.el.gauge.style.opacity=1;let u=r.marker,d=this.el.wp;if(u&&!(u.foe&&i.lock)){let e=Math.hypot(u.x-n.vis.x,u.z-n.vis.z),t=this._proj(u.x,(u.y??5)+(u.r?4:1),u.z,.82,.72);d.style.transform=`translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`,this.set(`wpd`,Math.round(e)+` M`),this.cls(`wp`,`off`,!1),this.cls(`wp`,`edge`,t.off),d.firstChild.style.transform=t.off?`rotate(${t.a}rad)`:``,this.cls(`wp`,`foe`,!!u.foe)}else this.cls(`wp`,`off`,!0);let f=i.lock;if(f&&!f.dead){let e=f.boss?f.aimPoint(e7,t.cam.cam.position,t.cam.dir):f.center(e7),n=this._proj(e.x,e.y+(f.boss?3:f.radius+.8),e.z,1,1);this.el.tgt.style.transform=`translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px)`,this.set(`tn`,f.label),this.bar(`tb`,f.boss?f.bar():f.hp/f.maxHp),this.cls(`tgt`,`on`,!n.off)}else this.cls(`tgt`,`on`,!1);let p=0;for(let e of t.enemies.list){if(p>=6)break;if(e.dead||!e.alerted||e.dist>95||e.type===`structure`||e.type===`pylon`)continue;let t=this._proj(e.pos.x,e.pos.y+(e.fly||0)+3,e.pos.z,.9,.84);if(!t.off)continue;let n=this.foes[p++];n.style.transform=`translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px) rotate(${t.a}rad)`,n.style.opacity=1-e.dist/130}for(;p<6;p++)this.foes[p].style.opacity!==`0`&&(this.foes[p].style.opacity=0);for(let n of this.dm)n.t<=0||(n.t-=e*1.1,n.e.style.opacity=i0(n.t*1.5),n.e.style.transform=`rotate(${-c0(t.cam.yaw,n.w)}rad)`);if(this.hintT>0&&(this.hintT-=e)<=0&&this.cls(`hint`,`on`,!1),this.sayT>0&&(this.sayT-=e)<=0&&this.cls(`say`,`on`,!1),t.save.settings.fps&&(this.fT=(this.fT||0)-e)<0){this.fT=.4;let e=t.perf;this.set(`fps`,`${Math.round(e.fps)} FPS   ${e.gpu.toFixed(1)} MS GPU   ${Math.round(t.R.scale*100)}%   ${e.level.toUpperCase()}   ${t.R.calls} CALLS   ${(t.R.tris/1e3).toFixed(0)}K TRIS`)}}},d7=`titan-shift-steel-horizon.v1`,f7=()=>({unlocked:1,best:{},points:0,up:{armor:0,speed:0,weapon:0},cp:null,roam:0,paint:0,started:!1}),p7={quality:`auto`,bloom:!0,shadows:!0,fps:!1,sens:1,invert:!1,shake:1,difficulty:1,master:.8,sfx:1,music:.55,muted:!1,night:!1},m7=class{constructor(){this.data=f7(),this.settings={...p7};try{let e=JSON.parse(localStorage.getItem(d7)||`null`);e&&(e.data&&(this.data={...f7(),...e.data,up:{...f7().up,...e.data.up}}),e.settings&&(this.settings={...p7,...e.settings}))}catch{}}write(){try{return localStorage.setItem(d7,JSON.stringify({data:this.data,settings:this.settings})),!0}catch{return!1}}resetProgress(){let e=this.data.paint;this.data=f7(),this.data.paint=e,this.write()}get hasProgress(){return this.data.started}},h7={low:{dprCap:.9,samples:2,bloom:!1,shadow:1024,radius:44,far:2048,dist:.55,cone:.36,fx:.4,lights:!1,floor:.6},medium:{dprCap:1,samples:2,bloom:!0,shadow:1536,radius:54,far:2048,dist:.8,cone:.32,fx:.7,lights:!0,floor:.62},high:{dprCap:1.25,samples:4,bloom:!0,shadow:2048,radius:62,far:4096,dist:1,cone:.3,fx:1,lights:!0,floor:.7},ultra:{dprCap:2,samples:4,bloom:!0,shadow:4096,radius:84,far:4096,dist:1.3,cone:.24,fx:1.3,lights:!0,floor:.85}},g7=[`low`,`medium`,`high`,`ultra`],_7=class{constructor(e){this.G=e,this.level=`high`,this.auto=!0,this.avg=1/60,this.fps=60,this.gpu=0,this.cpu=0,this.hold=2,this.bad=0,this.good=0,this.hist=new Float32Array(600),this.hi=0,this.n=0;let t=this.gl=e.R.gl;this.ext=t.getExtension(`EXT_disjoint_timer_query_webgl2`),this.q=[],this.free=[],this.refresh=1/60,this.minDt=1}guess(){let e=this.gl,t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):``;return this.gpuName=n,this.G.input.isTouch||/Mali|Adreno|PowerVR|Apple GPU/i.test(n)||/SwiftShader|llvmpipe|Software|Basic Render/i.test(n)?`low`:/Intel|Radeon\(TM\) Graphics|Vega|UHD|Iris/i.test(n)&&!/Arc/i.test(n)?`medium`:`high`}set(e){this.auto=e===`auto`,this.apply(this.auto?this.guess():e)}apply(e){let t=h7[e],n=this.G,r=n.save.settings;this.level=e,this.P=t;let i=n.R;i.configure({dprCap:t.dprCap*(n.input.isTouch?1.4:1),samples:t.samples,bloom:t.bloom&&r.bloom}),i.scale=1,n.sky.setShadowQuality(t.shadow,t.radius),n.sky.sun.castShadow=r.shadows,n.hangar&&(n.hangar.key.castShadow=r.shadows),n.sky.farSize!==t.far&&(n.sky.farSize=t.far,n.sky.bakeFar()),n.city.props.distK=t.dist,n.city.props.cone=t.cone,n.city.props.shadowR=t.radius*1.5,n.city.props.last.x=1e9,n.fx.q=t.fx,n.fx.useLights=t.lights,this.hold=2.5,this.bad=this.good=0}begin(){this.t0=performance.now();let e=this.ext,t=this.gl;if(!e||this.open||this.q.length>3)return;let n=this.free.pop()||t.createQuery();t.beginQuery(e.TIME_ELAPSED_EXT,n),this.open=n}end(){this.cpu+=(performance.now()-this.t0-this.cpu)*.08;let e=this.ext,t=this.gl;if(e)for(this.open&&=(t.endQuery(e.TIME_ELAPSED_EXT),this.q.push(this.open),null);this.q.length&&t.getQueryParameter(this.q[0],t.QUERY_RESULT_AVAILABLE);){let n=this.q.shift();if(!t.getParameter(e.GPU_DISJOINT_EXT)){let e=t.getQueryParameter(n,t.QUERY_RESULT)/1e6;this.gpu+=(e-this.gpu)*(this.gpu?.1:1)}this.free.push(n)}}frame(e){if(e<=0||e>.4||(this.hist[this.hi]=e,this.hi=(this.hi+1)%this.hist.length,this.n=Math.min(this.hist.length,this.n+1),this.avg+=(e-this.avg)*.06,this.fps=1/this.avg,(this.hold-=e)>0||document.hidden))return;let t=this.G.R,n=this.G.input.isTouch?1/44:1/60,r=this.avg>n*1.09,i=this.gpu?this.gpu>n*1e3*.82:r,a=this.gpu?this.gpu<n*1e3*.58:this.avg<n*1.02,o=this.P.floor;if(r&&i){if(this.good=0,this.bad+=e,this.bad>.35){let e=W(this.avg/n,1,1.6),r=W(t.scale/Math.sqrt(e)-.02,o,1);t.scale>o+.01?(t.scale=r,this.hold=.5):this.auto&&this.bad>3&&this.level!==`low`&&(this.apply(g7[g7.indexOf(this.level)-1]),this.stepped=!0),t.scale>o+.01&&(this.bad=0)}}else a&&!r?(this.bad=0,this.good+=e,this.good>1.4&&t.scale<1&&(t.scale=Math.min(1,t.scale+.05),this.good=.7)):(this.bad=Math.max(0,this.bad-e),this.good=0)}stats(){let e=Array.from(this.hist.slice(0,this.n)).sort((e,t)=>e-t),t=e.length||1,n=e.reduce((e,t)=>e+t,0)/t;return{fps:1/n,low1:1/(e[Math.floor(t*.99)]||n),ms:n*1e3,p95:(e[Math.floor(t*.95)]||n)*1e3,gpu:this.gpu,cpu:this.cpu,scale:this.G.R.scale,level:this.level,calls:this.G.R.calls,tris:this.G.R.tris,w:this.G.R.W,h:this.G.R.H}}},v7=0,y7=1,b7=2,x7=3,S7=4,C7=5,w7=6,T7=7,E7=8,e9=9,t9=new z,n9=new z,r9=class{constructor(e){this.R=e;let t=this.scene=new _i;t.fog=new gi(725014,.0022),t.background=new H(329482),this.pal=new b0([{c:3159613,metal:.45,rough:.55,wear:.7,detail:1},{c:5660520,metal:.4,rough:.48,wear:.8,detail:1},{c:9278361,metal:1,rough:.3,wear:.3,detail:.3},{c:0xc85e10,metal:.4,rough:.45,wear:1,detail:.8},{c:136218,e:1095918,ei:5,rough:.4,wear:0,detail:0},{c:2236962,e:0xe6f1ff,ei:4.2,rough:.4,wear:0,detail:0},{c:1707266,e:0xff8a2a,ei:5,rough:.4,wear:0,detail:0},{c:3488578,metal:.35,rough:.34,wear:.3,detail:1},{c:789774,rough:.9,wear:0,detail:0},{c:6055019,metal:.75,rough:.36,wear:.9,detail:1}]),this.mat=x0(this.pal,{key:`hangar`,detailScale:.22}),this.mat.userData.uniforms.uDirt.value=.55;let n=new Sv;n.into(0),this._build(n);let r=n.build({skinned:!1});S0(r,null,0,{cell:.55,radius:6,min:.12}),this.tris=n.triangleCount;let i=this.mesh=new vs(r,this.mat);i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,t.add(i),this.gantries=[-1,1].map(e=>{let n=new Sv;n.into(0),this._gantry(n,e);let r=n.build({skinned:!1});S0(r,null,0,{cell:.55,radius:5,min:.2}),this.tris+=n.triangleCount;let i=new vs(r,this.mat);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.userData.side=e,t.add(i),i});let a=this.key=new gf(0xfff0de,2.3);a.position.set(-16,26,20),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:4,far:70}),a.shadow.normalBias=.03,a.shadow.bias=-3e-4,a.shadow.radius=2,t.add(a,a.target),a.target.position.set(0,3,0),this.fill=new Cd(0xb8cbe0,4207916,.9),t.add(this.fill),this.fx=new ab(t),this.fx.head2.color.setRGB(.5,.8,1),this.fx.head2.position.set(13,15,-14),this.fx.head2.target.position.set(0,4,0),this.fx.head2.intensity=420,this.fx.head2.distance=60,this.fx.head2.angle=.6,this.cam=new lf(34,16/9,.3,400),this.t=0,this.yaw=.55,this.pitch=.05,this.dist=21,this.tYaw=.55,this.tPitch=.05,this.tDist=21,this.shift=0,this.vx=0,this.mode=`menu`,this.seq=0,this.look=new z(0,4.3,0),this.sx=0}_build(e){e.box(74,.5,74,{p:[0,-.62,0],m:T7,b:0}),e.lathe([[0,0],[7.2,0],[7.5,-.12],[7.5,-.5]],64,{p:[0,0,0],m:v7}),e.ring(7.36,7.2,.03,72,{p:[0,.005,0],m:S7,b:.004}),e.ring(8.7,7.5,.16,64,{p:[0,-.3,0],m:e9});for(let t=0;t<24;t++){let n=t/24*6.283;e.box(.5,.05,1,{p:[Math.sin(n)*8.1,-.2,Math.cos(n)*8.1],r:[0,n,0],m:t%2?x7:E7,b:.01})}for(let t=0;t<6;t++){let n=t/6*6.283;e.box(.1,.02,3.8,{p:[Math.sin(n)*4.9,.006,Math.cos(n)*4.9],r:[0,n,0],m:b7,b:0})}for(let t of[-24,-16,16,24])e.box(60,.03,.22,{p:[0,-.36,t],m:w7,b:0});for(let t of[-13,13])e.box(.16,.03,60,{p:[t,-.36,0],m:S7,b:0});for(let t of[-1,1]){e.box(1.2,24,74,{p:[t*30,11,0],m:v7,b:0});for(let n=0;n<9;n++){let r=-32+n*8;e.side([[-.9,0],[.9,0],[.9,20],[-.9,20]],2.4,{p:[t*28.6,0,r],m:y7,b:.08}),e.box(1.6,.8,2.6,{p:[t*28,5,r],m:b7,b:.06}),e.box(.2,7.5,.35,{p:[t*27.3,10.5,r],m:n%3==1?S7:C7,b:.02}),n<8&&(e.box(.5,5.4,6.2,{p:[t*29.1,3.6,r+4],m:e9,b:.1}),e.box(.3,2.2,4.4,{p:[t*28.8,9.2,r+4],m:v7,b:.05}),e.box(.12,.14,4.2,{p:[t*28.6,6.8,r+4],m:w7,b:.01}))}}e.box(62,24,1.2,{p:[0,11,-33],m:v7,b:0});for(let t of[-1,1]){e.plate([[.35,0],[13,0],[13,17],[3.4,17],[.35,12]].map(([e,n])=>[e*t,n]),1.2,{p:[0,0,-31.6],m:y7,b:.1});for(let n=0;n<4;n++)e.box(9.5,.5,.5,{p:[t*7.4,2.4+n*3.6,-30.9],m:n===1?x7:e9,b:.06});e.box(2,20,2.6,{p:[t*14.6,9.6,-31.2],m:e9,b:.2}),e.box(.4,15,.2,{p:[t*14.6,9,-29.8],m:C7,b:.02})}e.box(.24,12,.3,{p:[0,6,-31.2],m:S7,b:0}),e.box(31,2.2,3,{p:[0,18.4,-31],m:e9,b:.2});for(let t=-6;t<=6;t++)e.box(1.1,.5,.3,{p:[t*2.2,18.4,-29.4],r:[0,0,.5],m:t%2?x7:E7,b:.02});e.box(62,24,1.2,{p:[0,11,36],m:v7,b:0});for(let t=-4;t<=4;t++){e.box(5.6,15,.8,{p:[t*6.2,7.4,35],m:t%2?e9:y7,b:.12});for(let n=0;n<5;n++)e.box(5,.35,.4,{p:[t*6.2,2+n*2.8,34.5],m:v7,b:.04});e.box(.22,9,.2,{p:[t*6.2+3.1,8,34.6],m:t%3?C7:S7,b:.01})}e.box(56,1.6,2.4,{p:[0,16.4,34.6],m:e9,b:.15}),e.box(50,.14,.12,{p:[0,15.4,33.4],m:w7,b:.01}),e.box(74,.8,74,{p:[0,23,0],m:v7,b:0});for(let t=0;t<8;t++){let n=-28+t*8;e.box(58,1,.7,{p:[0,20.4,n],m:y7,b:.06});for(let t=-7;t<8;t++)e.box(.22,2.6,.22,{p:[t*3.8,21.6,n],r:[0,0,t%2?.6:-.6],m:b7,b:0})}for(let t of[-9,-3,3,9])for(let n of[-6,6])e.box(1.3,.3,7,{p:[t,18.4,n],m:v7,b:.05}),e.box(.9,.08,6.4,{p:[t,18.22,n],m:C7,b:.01});let t=(e,t)=>{let n=Math.sin(e*91.7+t*13.3)*43758.5;return n-Math.floor(n)};for(let n=0;n<26;n++){let r=(n%2?1:-1)*(17+t(n,1)*8),i=-26+(n>>1)*4.1,a=1+t(n,2)*1.6;e.box(1.6+t(n,3)*1.6,a,1.4+t(n,4),{p:[r,a/2-.37,i],r:[0,t(n,5)*.6,0],m:[y7,e9,x7,v7][Math.floor(t(n,6)*4)],b:.07}),n%4==0&&e.box(.8,.08,.05,{p:[r,a-.7,i+1.1],m:S7,b:0})}for(let[t,n]of[[-19,6],[20,-8]])for(let r=0;r<3;r++)e.lathe([[.42,.26],[.6,.24],[.64,0],[.6,-.24],[.42,-.26]],20,{p:[t,0+r*.52,n],m:E7})}_gantry(e,t){let n=t*11.6;for(let r of[-5,5])e.box(.9,13,.9,{p:[n,6.2,r],m:y7,b:.08}),e.box(1.7,.7,1.7,{p:[n,0,r],m:e9,b:.08}),e.box(.12,9,.12,{p:[n-t*.5,7,r],m:w7,b:.01});e.box(1.6,.35,12,{p:[n,5.4,0],m:e9,b:.05}),e.box(1.6,.35,12,{p:[n,10.2,0],m:e9,b:.05});for(let r of[6.5,11.3])e.box(.08,.08,12,{p:[n-t*.7,r,0],m:x7,b:0});e.cyl(.5,.6,.8,16,{p:[n-t*1.1,10.4,-2.6],m:b7}),e.tube([[n-t*1.1,10.6,-2.6],[n-t*2.6,12.4,-2.4],[n-t*4.1,10.6,-2.4]],.24,{m:x7,seg:10}),e.sphere(.4,12,{p:[n-t*4.1,10.6,-2.4],m:b7}),e.cyl(.05,.2,1.3,10,{p:[n-t*4.2,9.8,-2.4],m:b7}),e.tube([[n,12.4,4],[n+t*3,9,7],[n+t*6,13,10]],.16,{m:E7,seg:8})}bake(e){let t=e.visible;e.visible=!1;let n=q.uFarOn.value,r=q.uCloud.value;q.uFarOn.value=q.uCloud.value=0;let i=new lm(this.R.r),a=this.key.castShadow;this.key.castShadow=!1,this.scene.environmentIntensity=1;let o=i.fromScene(this.scene,.02,.5,200,{size:128,position:new z(0,5,0)});this.scene.environment=o.texture;let s=i.fromScene(this.scene,.01,.5,200,{size:256,position:new z(0,5,0)});this.scene.environment=s.texture,o.dispose(),i.dispose(),this.key.castShadow=a,this.scene.environmentIntensity=1.35,e.visible=t,q.uFarOn.value=n,q.uCloud.value=r}enter(e,t){this.scene.add(e.rig.mesh),e.reset(0,0,0,!0),e.lights=!0,this.setMode(t,!0),this.auto=6}setMode(e,t){this.mode=e;let n=e===`garage`;this.tDist=n?19:20.5,this.tPitch=n?.1:.02,this.tYaw=n?.6:.5,this.shift=n?-.16:-.2,t&&(this.yaw=this.tYaw,this.pitch=this.tPitch,this.dist=this.tDist,this.sx=this.shift)}drag(e,t){this.tYaw-=e*.008,this.tPitch=W(this.tPitch+t*.005,-.08,1.1),this.idle=0}zoom(e){this.tDist=W(this.tDist*(1+e*.09),9,27)}weapon(e){e.isRobot||e.toggleForm(),this.demo={t:e.transform.active?-.8:0,n:0,s:0}}_demo(e,t,n){let r=this.demo;if(r){if(r.t+=t,e.aimYaw=0,e.aimPitch=.02,r.t>0&&r.t<1.3&&(e.fireHold=.3,r.t>.25&&r.t>.25+r.n*.1&&(r.n++,e.rig.point(`cannon`,0,-1.55,0,t9),this.fx.muzzle(t9.x,t9.y,t9.z,0,0,1,Q.cyan,1),n.play(`shot`,null,.6),e.anim.recoil.kick(7),r.b=[t9.x,t9.y,t9.z,0],(this.bolts||=[]).push([t9.x,t9.y,t9.z]))),r.t>1.7&&r.s<3&&(!e.attack||e.attack.t>e.attack.len*.7)){let t=[`slash1`,`slash2`,`slash3`][r.s++];e.attackYaw=e.body.yaw,e.startAttack(t),n.play(`slash`,null,.7)}r.t>5&&(this.demo=null)}}update(e,t,n){if(this.t+=e,this.idle=(this.idle??9)+e,this.mode===`menu`?this.tYaw=.5+Math.sin(this.t*.11)*.42:this.idle>7&&(this.tYaw+=e*.12),this.yaw=K(this.yaw,this.tYaw,5,e),this.pitch=K(this.pitch,this.tPitch,5,e),this.dist=K(this.dist,this.tDist,4,e),this.sx=K(this.sx,this.shift,4,e),this.mode===`menu`&&!t.transform.active&&(this.auto-=e)<0&&(this.auto=t.isRobot?6:9,t.toggleForm()),this._demo(t,e,n),this.fx.sn0=this.fx.tn0=0,this.fx.begin(),this.bolts){for(let t of this.bolts){let n=t[2];t[2]+=190*e,this.fx.streak(t[0],t[1],n-3,t[0],t[1],t[2],.15,Q.cyan,3.4)}this.bolts=this.bolts.filter(e=>e[2]<60)}for(let e of t.transform.events)for(let n of e.b)t.rig.point(n,0,0,0,t9),e.k!==`servo`&&this.fx.sparks(t9.x,t9.y,t9.z,0,.5,0,6,9,Q.hot,.03);t.bladeOn&&t.attack&&t.attack.t>.03&&(t.rig.point(`blade`,0,-.4,0,t9),t.rig.point(`blade`,0,-2.75,.14,n9),this.fx.trail.u.k.value=2.6,this.fx.trail.push(t9,n9));let r=4.1-(1-a0(t.transform.k))*2.1;this.look.y=K(this.look.y,r,3,e);let i=this.cam,a=this.dist*(innerWidth<innerHeight?1.7:1),o=Math.cos(this.pitch);i.position.set(Math.sin(this.yaw)*o*a,this.look.y+Math.sin(this.pitch)*a+.2,Math.cos(this.yaw)*o*a),i.position.y=Math.max(.5,i.position.y),i.lookAt(this.look);let s=innerWidth,c=innerHeight;s>c?i.setViewOffset(s,c,this.sx*s,0,s,c):i.clearViewOffset(),i.updateMatrixWorld();for(let t of this.gantries)t.position.y=K(t.position.y,this.mode===`garage`&&i.position.x*t.userData.side>6&&Math.abs(i.position.z)<17.5?-15:0,5,e);this.pal.glow(S7,5+Math.sin(this.t*1.7)*.8),this.fx.update(e,.2)}render(){let e=q.uFarOn.value,t=q.uCloud.value,n=this.R.exposure,r=q.uNight.value;q.uFarOn.value=q.uCloud.value=q.uNight.value=0,this.R.exposure=.82,this.R.hurt=this.R.overdrive=this.R.speed=0,this.R.render(this.scene,this.cam),this.R.exposure=n,q.uFarOn.value=e,q.uCloud.value=t,q.uNight.value=r}},i9=1/60,a9=new z,o9=new z,s9=[[`PEARL TITANIUM`,0xd6d8d6,0xe8700f],[`NIGHTSHIFT`,2369581,1288649],[`DUNE RUNNER`,0xb39a6c,2894374],[`VERDANT`,5003845,0xd9a21b],[`SOLAR`,0xd79a1e,2040358]],c9={slash1:1,slash2:1.05,slash3:1.25,shift:1.4},l9=class{constructor(e){this.canvas=e,this.mode=`boot`,this.time=0,this.acc=0,this.hs=0,this.slowT=0,this.slowK=1,this.queue=[],this.difficulty=1,this.threat=0,this.god=!1,this.scoreV=0,this.intent={fire:!1,shield:!1,melee:!1,ult:!1},this.jump=!1,this.last=0,this.hurtK=0,this.steps=0,this.fadeT=0,this.fade=0,this.auto=!0}async load(e){let t=async(t,n)=>{e(t,n),await new Promise(e=>{let t=new MessageChannel;requestAnimationFrame(()=>{t.port1.onmessage=e,t.port2.postMessage(0)}),setTimeout(e,120)})};await t(.03,`SURFACE MAPS`),function(){if(m0)return;m0=!0;let e=cp;e.skinbase_vertex=`#ifdef USE_SKINNING
    mat4 boneMatX = getBoneMatrix( skinIndex.x );
  #endif`,e.skinning_vertex=`#ifdef USE_SKINNING
    transformed = ( bindMatrixInverse * ( boneMatX * ( bindMatrix * vec4( transformed, 1.0 ) ) ) ).xyz;
  #endif`,e.skinnormal_vertex=`#ifdef USE_SKINNING
    objectNormal = ( bindMatrixInverse * ( boneMatX * ( bindMatrix * vec4( objectNormal, 0.0 ) ) ) ).xyz;
    #ifdef USE_TANGENT
      objectTangent = ( bindMatrixInverse * ( boneMatX * ( bindMatrix * vec4( objectTangent, 0.0 ) ) ) ).xyz;
    #endif
  #endif`,e.fog_pars_vertex=`varying vec3 vWPos;
  #ifdef USE_FOG
    varying float vFogDepth;
  #endif`,e.fog_vertex=`vWPos = cameraPosition + transpose( mat3( viewMatrix ) ) * mvPosition.xyz;
  #ifdef USE_FOG
    vFogDepth = length( mvPosition.xyz );
  #endif`,e.fog_pars_fragment=`varying vec3 vWPos;
  #ifdef USE_FOG
    uniform vec3 fogColor;
    varying float vFogDepth;
    uniform float fogDensity;
    uniform vec3 uSunDir;
    uniform vec3 uSunFog;
  #endif`,e.fog_fragment=`#ifdef USE_FOG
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
  #endif`;let t=e.lights_fragment_begin,n=t.indexOf(`directionalLightShadow = directionalLightShadows[ i ];`),r=t.indexOf(`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`,n);e.lights_fragment_begin=t.slice(0,r)+`
    #if defined( USE_FAR_SHADOW ) && ( UNROLLED_LOOP_INDEX == 0 )
      directLight.color *= farSunShadow( vWPos );
    #endif
    `+t.slice(r),e.lights_pars_begin+=`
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
  #endif`}(),q.uDetail.value||(q.uDetail.value=v0(512)),q.uNoise.value||(q.uNoise.value=y0(256)),this.save=new m7,this.R=new T0(this.canvas),this.input=new E6(this.canvas),this.audio=new cb,await t(.12,`CITY GRID`),this.scene=new _i,this.phys=new sv,this.city=new i2(this.scene,this.phys),this.sky=new tv(this.scene,this.R),this.sky.casters=[this.city.facades,this.city.ground],await t(.34,`TITAN-X6 FRAME`),this.ch=new m6(this.phys),this.scene.add(this.ch.rig.mesh),this.cam=new w6(this.phys),this.fx=new ab(this.scene),this.rim=new pf(0xa9c8ff,0,22,1.6),this.scene.add(this.rim),await t(.48,`HOSTILE MACHINES`),this.enemies=new Ex(this),this.combat=new bb(this),this.enemies.warm(),await t(.6,`SERVICE HANGAR`),this.hangar=new r9(this.R),this.ui=new u7(this),this.missions=new b5(this),await t(.7,`REFLECTIONS`),this.ch.reset(0,-190,0,!0),this.ch.render(1,.016),this.city.props.update(.016,-40,-40,0);let n=[this.ch.rig.mesh,this.fx.points,this.fx.streakMesh,this.fx.markMesh,this.fx.teleMesh];this.sky.bakeEnvironment(n,-20,14,-160),this.hangar.bake(this.ch.rig.mesh),this.perf=new _7(this),this.settings(!0),this.paint(this.save.data.paint),await t(.82,`SHADERS`),await this._precompile(),await t(.97,`FINAL CHECK`),addEventListener(`resize`,()=>{this.R.resize(),this.ui.resize()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.mode===`play`&&this.pause()}),this.input.onUnlock=()=>{this.mode===`play`&&!this.noPause&&this.pause()},this.toMenu(!0),e(1,`READY`),this.last=performance.now(),this.R.r.setAnimationLoop(e=>{this.auto&&this.frame(e)})}async _precompile(){let e=this.cam.cam,t=this.ch;this.cam.snap(t),this.cam.update(t,this.input,.016);let n=Object.values(this.enemies.pool).map(e=>e[0]);n.push(this.missions.boss),n.forEach((e,t)=>{e.rig.mesh.visible=!0,e.rig.root.makeTranslation((t-3)*4,3,-150),e.rig.update(.016),e.rig.mesh.boundingSphere.radius=1e4}),t.shieldOn=!0,this.combat.shield.target=1,this.combat.shield.k=1;let r=this.fx;r.stepBegin();for(let e=0;e<7;e++)r.p(e,e,3,-150,0,0,0,1,1,1,Q.cyan,2);r.streak(0,2,-150,4,2,-150,1,Q.cyan,1),r.tele(0,0,-150,4,.5),r.scorch(0,-150,2),r.trail.push({x:0,y:1,z:-150},{x:0,y:3,z:-150}),r.trail.push({x:1,y:1,z:-150},{x:1,y:3,z:-150}),r.update(.016,0),q.uTime.value+=.02;try{await this.R.r.compileAsync(this.scene,e)}catch{}this.R.render(this.scene,e),n.forEach(e=>{e.rig.mesh.visible=!1,e.rig.mesh.boundingSphere.radius={drone:4,walker:7,crusher:10,raider:5,omega:34,pylon:12}[e.rig.type]}),t.shieldOn=!1,this.combat.shield.target=this.combat.shield.k=0,r.clear(),this.hangar.enter(t,`menu`),t.render(1,.016),this.hangar.update(.016,t,this.audio);try{await this.R.r.compileAsync(this.hangar.scene,this.hangar.cam)}catch{}this.hangar.render()}settings(e){let t=this.save.settings,n=this.input;n.sens=t.sens,n.invert=t.invert,this.cam.shakeScale=t.shake,this.difficulty=[.6,1,1.45][t.difficulty]??1,Object.assign(this.audio.vol,{master:t.master,sfx:t.sfx,music:t.music}),this.audio.muted=t.muted,this.audio.apply();let r=t.quality+t.bloom+t.shadows;(e||r!==this.qKey)&&(this.qKey=r,this.perf.set(t.quality)),e||this.save.write()}paint(e){let t=s9[e]||s9[0];this.save.data.paint=e,this.ch.rig.palette.setColor(o2.PEARL,t[1]),this.ch.rig.palette.setColor(o2.ORANGE,t[2])}toMenu(e){this.mode=`menu`,this.input.enabled=!1,this.input.unlock(),this.input.clear(),this.enemies.clear(),this.missions.reset(),this.combat.reset(),this.fx.clear(),this.queue.length=0,this.ch.level={...this.save.data.up},this.hangar.enter(this.ch,`menu`),this.audio.suspend(!0),this.ui.show(`menu`),e||(this.fade=1)}toGarage(){this.mode=`garage`,this.hangar.enter(this.ch,`garage`),this.ui.show(`garage`)}play(e,t=null){this.save.data.started=!0,this.audio.init(),this.audio.suspend(!1),this.queue.length=0,this.slowT=this.hs=0,this.acc=0,this.hurtK=0,this.city.props.reset(),this.fx.clear(),this.combat.reset(),this.scene.add(this.ch.rig.mesh),this.ch.level={...this.save.data.up},e||this.sky.set(this.save.settings.night,!0),this.ui.clearMessages(),this.missions.start(e,t),this.ch.lights=this.sky.isNight,this.mode=`play`,this.fade=1,this.R.fade=1,this.input.clear(),this.input.enabled=!0,this.input.lock(),this.ui.show(`hud`),this.ui.title(this.missions.def),this.perf.hold=3,this.save.write()}pause(){this.mode===`play`&&(this.mode=`pause`,this.pausedAt=performance.now(),this.input.enabled=!1,this.input.unlock(),this.input.clear(),this.audio.suspend(!0),this.ui.show(`pause`))}resume(){(this.mode===`pause`||this.mode===`map`)&&(this.mode=`play`,this.input.clear(),this.input.enabled=!0,this.input.lock(),this.audio.suspend(!1),this.ui.show(`hud`),this.last=performance.now())}map(){this.mode===`map`?this.resume():this.mode===`play`&&(this.mode=`map`,this.noPause=!0,this.input.unlock(),setTimeout(()=>{this.noPause=!1},200),this.audio.suspend(!0),this.ui.show(`map`))}retry(e=!0){let t=this.missions;this.play(t.id,e?t.cp:null)}playerDown(){let e=this.ch.body.pos;this.ch.dead=!0,this.ch.attack=null,this.slowmo(.3,.9),this.fx.explosion(e.x,e.y+3,e.z,2),this.audio.play(`explosion`,e,1.3),this.cam.shake(.8),this.later(1.6,()=>this.missions.fail(`TITAN-X6 OFFLINE`))}victory(e){this.ch.victory=!0,this.audio.play(`win`),this.ui.banner(`MISSION COMPLETE`),this.later(2.6,()=>this._result(e))}failed(e){this.audio.play(`fail`),this.later(this.ch.dead?.7:1.8,()=>this._result(e))}_result(e){this.mode=`result`,this.input.enabled=!1,this.input.unlock(),this.input.clear(),this.audio.suspend(!0),this.ui.result(e)}later(e,t){this.queue.push({t:this.time+e,fn:t})}shake(e,t){let n=this.ch.body.pos,r=Math.hypot(e.x-n.x,e.z-n.z);this.cam.shake(t/(1+(r/24)**2))}hitstop(e){this.hs=Math.max(this.hs,e)}slowmo(e,t){this.slowK=e,this.slowT=t}addScore(e){this.scoreV+=e}hurtFx(e,t,n){this.hurtK=Math.min(1,this.hurtK+.18+e*.022),this.cam.shake(W(e*.022,.1,.6)),this.ui.damageFrom(t,n)}frame(e){let t=Math.max(0,(e-this.last)/1e3);this.last=e,this.perf.frame(t);let n=Math.min(t,.05);if(this.perf.begin(),this.mode===`play`)this._controls(),this.advance(n),this.view(n),this.R.render(this.scene,this.cam.cam);else if(this.mode===`menu`||this.mode===`garage`){this.time+=n,q.uTime.value+=n;let e=this.ch;for(e.cmd.moveX=e.cmd.moveY=0,this.acc+=n;this.acc>=i9;)e.step(i9),this._formSounds(!0),this.acc-=i9;e.events.length=0,e.render(this.acc/i9,n),this.hangar.update(n,e,this.audio),this.audio.update(n,e,this.hangar.cam,{playing:!1,night:0,intensity:.12}),this.hangar.render()}else this.audio.update(n,this.ch,this.cam.cam,{playing:!1,night:this.sky.k,intensity:.08}),(this.idleT=(this.idleT||0)-n)<0&&(this.idleT=.05,this.R.render(this.scene,this.cam.cam));this.perf.end(),this.ui.update(n),this.input.endFrame(n)}_controls(){let e=this.input,t=this.ch,n=t.cmd,r=this.intent;e.hit(`pause`)&&performance.now()-(this.pausedAt||0)>250?this.pause():e.hit(`map`)?this.map():(e.hit(`camera`)&&(this.ui.toast(this.cam.next()+` CAMERA`),this.audio.play(`uiMove`)),e.hit(`night`)&&!this.missions.id&&(this.sky.set(!this.sky.isNight),this.save.settings.night=this.sky.isNight,this.save.write(),this.ch.lights=this.sky.isNight),e.hit(`transform`)&&t.toggleForm(),e.hit(`melee`)&&(r.melee=!0),e.hit(`ultimate`)&&(t.ult>=100&&t.ultT<=0?r.ult=!0:(this.audio.play(`denied`),this.ui.toast(`OVERDRIVE NOT CHARGED`))),e.hit(`jump`)&&(this.jump=!0),n.moveX=e.x,n.moveY=e.y,n.camYaw=this.cam.yaw,n.sprint=n.boost=!!e.down.sprint,n.jumpHeld=n.handbrake=!!e.down.jump,t.aiming=n.aim=!!e.down.aim&&t.isRobot,r.fire=!!e.down.fire,r.shield=!!e.down.shield)}advance(e){let t=1;this.hs>0?(this.hs-=e,t=.06):this.slowT>0&&(this.slowT-=e,t=this.slowK),this.sdt=e*t,this.acc+=this.sdt;let n=0;for(;this.acc>=i9&&this.mode===`play`;){if(++n>4){this.acc=0;break}this.step(i9),this.acc-=i9}}step(e){let t=this.ch;this.time+=e,this.steps++;for(let e=this.queue.length;e--;)this.queue[e].t<=this.time&&this.queue.splice(e,1)[0].fn();this.mode===`play`&&(t.cmd.jumpPressed=this.jump,this.jump=!1,this.fx.stepBegin(),t.step(e),this._formSounds(!1),this._events(),this.combat.step(e),this.combat.tryShift(),this.enemies.step(e),this.missions.step(e),this.fx.stepEnd())}_formSounds(e){let t=this.ch,n=e?null:t.vis;for(let r of t.transform.events){let i=t.transform.dir<0,a=r.k===`plant`?`clank`:r.k;if(i&&(a=a===`final`?`unlock`:a===`unlock`?`final`:a),this.audio.play(a,n,e?.7:1),!e){if(r.k!==`servo`)for(let e of r.b)t.rig.point(e,0,0,0,a9),this.fx.sparks(a9.x,a9.y,a9.z,0,.5,0,r.k===`spark`?9:4,10,Q.hot,.035);a===`final`&&(this.cam.shake(.2),t.body.grounded&&(this.fx.ring(t.vis.x,t.vis.y+.2,t.vis.z,i?5:4,.35,Q.cyan,1.3),this.fx.dust(t.vis.x,t.vis.y+.2,t.vis.z,6,2.2)))}}}_events(){let e=this.ch,t=e.body.pos,n=this.fx,r=this.audio;for(let i of e.events)switch(i){case`denied`:r.play(`denied`,t),this.ui.toast(`NOT ENOUGH CLEARANCE`,`warn`);break;case`toRobot`:case`toTruck`:r.play(`unlock`,t),n.light(t.x,t.y+3,t.z,Q.cyan,260,.6,22),this.forms=(this.forms||0)+1;break;case`slam`:this.combat.slam(),this.missions.onSlam&&this.missions.onSlam();break;case`land`:r.play(`land`,t,W(e.landed/30,.4,1)),n.dust(t.x,t.y+.2,t.z,5,2),this.cam.shake(.12);break;case`heavyLand`:r.play(`land`,t,1.6),n.dust(t.x,t.y+.2,t.z,14,3.2),n.ring(t.x,t.y+.15,t.z,7,.4,[.7,.65,.55],.7),this.cam.shake(.4);break;case`jump`:r.play(`jump`,t),n.dust(t.x,t.y+.2,t.z,4,1.8);break;case`jet`:r.play(`jet`,t);for(let t of[`footL`,`footR`])e.rig.point(t,0,-.45,0,a9),n.glow(a9.x,a9.y,a9.z,2,.2,Q.cyan,4),n.p(2,a9.x,a9.y,a9.z,0,-9,0,.25,.8,.3,Q.cyan,3,{add:1});break;case`truckLand`:r.play(`land`,t,W(e.vehicle.landForce/14,.4,1.5)),n.dust(t.x,t.y+.2,t.z,10,3),this.cam.shake(W(e.vehicle.landForce*.03,.1,.55));break;case`crash`:{let i=e.vehicle,a=i.hitForce;r.play(`crash`,t,W(a/22,.35,1.4)),n.sparks(i.hitX??t.x,t.y+1.2,i.hitZ??t.z,i.hitNx||0,.4,i.hitNz||0,W(a,6,26),18),this.cam.shake(W(a*.022,.1,.7));break}case`shieldBreak`:r.play(`shieldBreak`,t),n.ring(t.x,t.y+4,t.z,7,.4,Q.cyan,3,!1),this.ui.toast(`SHIELD DEPLETED`,`warn`);break;case`ultEnd`:this.ui.toast(`OVERDRIVE ENDED`),r.play(`final`,t,.6);break;case`splash`:r.play(`splash`,t),this.ui.toast(`RECOVERED FROM THE CANAL`),this.cam.snap(e),this.fade=.8;break;default:c9[i]&&r.play(`slash`,t,c9[i])}e.events.length=0}view(e){let t=this.ch,n=this.fx,r=i0(this.acc/i9),i=this.sdt;q.uTime.value+=i,n.begin(),t.render(r,i),this.cam.update(t,this.input,e),this.enemies.render(i,r),this.combat.render(r,i),this._truckFx(i);for(let e of t.anim.footfall)this.audio.play(`step`,e,.5+e.k*.6),e.k>.3&&n.dust(e.x,e.y+.1,e.z,e.k>.7?3:1,1.3+e.k),e.k>.55&&this.cam.shake(.05+e.k*.05);let a=this.cam.cam.position,o=this.cam.dir,s=Math.hypot(o.x,o.z)||1;this.city.props.update(i,a.x,a.z,this.sky.k,o.x/s,o.z/s),this.sky.update(e,t.vis,o.x/s,o.z/s),n.update(i,this.sky.k),this._blobs(),this._lamp();let c=this.R;this.hurtK=K(this.hurtK,0,2.4,e);let l=!t.dead&&t.hp<t.maxHp*.3?.35+.15*Math.sin(this.time*5):0;c.hurt=Math.max(this.hurtK,l,t.dead?.8:0),c.overdrive=K(c.overdrive,+(t.ultT>0),5,e),c.speed=K(c.speed,this.cam.mode===3?0:s0(38,62,t.speed)*(1-t.transform.k)*(t.vehicle.boosting?1:.5),4,e),this.fade=Math.max(0,this.fade-e*1.6),c.fade=this.fade*this.fade;let u=this.missions.boss,d=this.enemies.engaged(),f=u.active&&!u.dead?.95:W(d*.16+(d?.3:0)+(t.ultT>0?.2:0)+t.speed*.003,.12,1);this.audio.update(e,t,this.cam.cam,{playing:!0,night:this.sky.k,intensity:f})}_truckFx(e){let t=this.ch,n=t.vehicle,r=t.vis,i=this.fx,a=t.transform.k,o=t.speed,s=Math.sin(r.yaw),c=Math.cos(r.yaw),l=Math.max(n.drift*+(o>5),t.cmd.handbrake&&o>6?.8:0,t.cmd.moveY>.5&&o<7&&!t.isRobot?.5:0);if(a<.2&&t.body.grounded)for(let a=0;a<6;a++){let o=E3[a],u=n.wheels[a],d=r.x+o.x*c+o.z*s,f=r.z-o.x*s+o.z*c,p=u.contact&&(a>1||l>.6)?l:0;i.tyre(a,d,r.y+.02,f,s,c,p>.3?p:0),p>.35&&a!==2&&a!==3&&Math.random()<e*26*p*i.q&&i.p(0,d,r.y+.3,f,t.body.vel.x*.22+(Math.random()-.5)*2,.8+Math.random(),t.body.vel.z*.22+(Math.random()-.5)*2,.9+Math.random()*.6,.9,3.2,[.72,.72,.74],.34*p,{drag:1.6,spin:(Math.random()-.5)*1.4})}else for(let e=0;e<6;e++)i.lastMark[e]=null;let u=+!!n.boosting;for(let e=0;e<2;e++){let n=e?`boosterR`:`boosterL`;if(u&&a<.3){t.rig.point(n,0,0,-.45,a9),t.rig.point(n,0,0,-1,o9),o9.sub(a9).normalize();let r=2.6+Math.random()*1.1;i.streak(a9.x+o9.x*r,a9.y+o9.y*r,a9.z+o9.z*r,a9.x,a9.y,a9.z,.34,Q.cyan,2.6),o9.copy(a9),o9.y+=.12,a9.y-=.12,i.boost[e].u.k.value=1.5,i.boost[e].life=.34,i.boost[e].u.soft.value=1,i.boost[e].push(a9,o9)}}u&&a<.3&&i.light(r.x-s*4.6,r.y+1.6,r.z-c*4.6,Q.cyan,60,.08,14);let d=t.robot.thrust;if(t.isRobot&&d>.1)for(let e of[`footL`,`footR`])t.rig.point(e,0,-.46,0,a9),i.streak(a9.x,a9.y-2.4*d,a9.z,a9.x,a9.y,a9.z,.3,Q.cyan,3*d);if(t.isRobot&&t.robot.sliding>.4&&t.body.grounded&&o>10)for(let n of[`footL`,`footR`])Math.random()<e*60&&(t.rig.point(n,0,-.4,.2,a9),i.sparks(a9.x,r.y+.1,a9.z,-t.body.vel.x/o,.5,-t.body.vel.z/o,2,14,Q.hot,.04),Math.random()<.4&&i.dust(a9.x,r.y+.2,a9.z,1,2));t.hp<t.maxHp*.35&&Math.random()<e*5&&(t.rig.point(`torso`,.3,.6,-.4,a9),i.smoke(a9.x,a9.y,a9.z,.8,1.2)),!t.isRobot&&o>20&&Math.random()<e*o*.12&&i.dust(r.x-s*4.4+(Math.random()-.5)*2,r.y+.1,r.z-c*4.4,1,1.6,void 0,.14)}_blobs(){let e=lv.uBlob.value,t=this.ch,n=t.vis,r=t.transform.k,i=Math.sin(n.yaw),a=Math.cos(n.yaw),o=i0(1-(n.y-this.phys.ground(n.x,n.z,n.y,1))/6);r>.5&&t.anim.w?(t.rig.point(`footL`,0,0,.1,a9),t.rig.point(`footR`,0,0,.1,o9),e[0].set(a9.x,a9.z,1.5,o*.7*i0(1.4-(a9.y-n.y))),e[1].set(o9.x,o9.z,1.5,o*.7*i0(1.4-(o9.y-n.y)))):(e[0].set(n.x+i*1.9,n.z+a*1.9,3.1,o*.85),e[1].set(n.x-i*2.1,n.z-a*2.1,3.1,o*.85));let s=2;for(let t of this.enemies.list){if(s>=10)break;t.dead||t.boss||t.dist>90||t.type===`structure`||e[s++].set(t.vis.x,t.vis.z,t.radius*1.25,t.fly>4?.22:.7)}let c=this.missions.boss;if(c.active)for(let t of c.feet)s<10&&e[s++].set(t.x,t.z,3.4,.8*i0(1-t.y*.4));for(;s<10;s++)e[s].w=0}_lamp(){let e=this.fx.head2,t=this.ch,n=t.vis,r=Math.sin(n.yaw),i=Math.cos(n.yaw),a=t.lights&&!t.dead?this.sky.k:0,o=1-t.transform.k;e.intensity=K(e.intensity,a*(260+760*o),6,.016),o>.4?(e.position.set(n.x+r*3.7,n.y+1.3,n.z+i*3.7),e.target.position.set(n.x+r*34,n.y-.4,n.z+i*34)):(e.position.set(n.x+r*1.4,n.y+6.2,n.z+i*1.4),e.target.position.set(n.x+r*26,n.y+1,n.z+i*26)),e.target.updateMatrixWorld();let s=this.rim,c=this.cam.cam.position,l=c.x-n.x,u=c.z-n.z,d=Math.hypot(l,u)||1;s.intensity=this.sky.k*(150*(1-o)+260*o*.6+60),s.position.set(n.x+l/d*6-u/d*5,n.y+10,n.z+u/d*6+l/d*5)}get district(){return Sy(this.ch.body.pos.x,this.ch.body.pos.z)}},u9=e=>document.getElementById(e),d9=u9(`boot`);function f9(e,t){d9.classList.add(`err`),d9.querySelector(`.boot-t`).textContent=e,d9.querySelector(`.boot-s`).textContent=t,d9.querySelector(`.boot-bar`).remove(),d9.querySelector(`.boot-l`).remove()}var p9=document.createElement(`canvas`).getContext(`webgl2`);if(!p9)f9(`WEBGL 2 IS OFF`,`Turn on hardware acceleration in the browser settings, then reload the page.`);else{p9.getExtension(`WEBGL_lose_context`)?.loseContext();let e=new l9(u9(`view`));window.__titan=e,e.load((e,t)=>{u9(`boot-i`).style.transform=`scaleX(${e})`,u9(`boot-l`).textContent=t,u9(`boot-p`).textContent=Math.round(e*100),e>=1&&(d9.classList.add(`off`),setTimeout(()=>d9.remove(),700),window.ready=!0)}).catch(e=>{console.error(e),f9(`START-UP FAILED`,String(e&&e.message||e))}),u9(`view`).addEventListener(`webglcontextlost`,t=>{t.preventDefault(),e.mode===`play`&&e.pause(),e.ui&&e.ui.toast(`GRAPHICS DEVICE LOST - RELOAD THE PAGE`,`warn`)})}