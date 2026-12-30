(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=1e3,ts=1001,wc=1002,Tc=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,re=33777,A=33778,ie=33779,ae=35840,oe=35841,j=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,ft=2303,M=2400,pt=2401,mt=2402,ht=3200,gt=`srgb`,N=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=`300 es`,Ct=2e3;function wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Tt={};function Et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function en(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function tn(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function nn(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in Tt||(Tt[t]=!0,tn(...e))}var an={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=Math.PI/180,ln=180/Math.PI;function un(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function dn(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t,n){return(1-n)*e+n*t}function pn(e){return 2**Math.floor(Math.log2(e))}function mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var P=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},F=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:tn(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new I,gn=new F,_n=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new _n,yn=new _n().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new _n().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:N,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[N]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=wt(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return tn(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(tn(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new I,ir=class e extends on{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ts,i=ts,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=un(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _n,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?tn(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x-=Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y-=Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this.w=dn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this.w=dn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tc,this.minFilter=Tc,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tc,this.minFilter=Tc,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ur=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),i=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pr,e,mr)}lookAt(e,t,n){let r=this.elements;return _r.subVectors(e,t),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),hr.crossVectors(n,_r),hr.lengthSq()===0&&(Math.abs(n.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),hr.crossVectors(n,_r)),hr.normalize(),gr.crossVectors(_r,hr),r[0]=hr.x,r[4]=gr.x,r[8]=_r.x,r[1]=hr.y,r[5]=gr.y,r[9]=_r.y,r[2]=hr.z,r[6]=gr.z,r[10]=_r.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*ae,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*ae,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*ae,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),s=dr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fr.copy(this);let c=1/a,l=1/o,u=1/s;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=u,fr.elements[9]*=u,fr.elements[10]*=u,t.setFromRotationMatrix(fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new I,fr=new ur,pr=new I(0,0,0),mr=new I(1,1,1),hr=new I,gr=new I,_r=new I,vr=new ur,yr=new F,br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:tn(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yr.setFromEuler(this),this.setFromQuaternion(yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER=`XYZ`;var xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sr=0,Cr=new I,wr=new F,Tr=new ur,Er=new I,ei=new I,ti=new I,ni=new F,ri=new I(1,0,0),ii=new I(0,1,0),ai=new I(0,0,1),oi={type:`added`},si={type:`removed`},ci={type:`childadded`,child:null},li={type:`childremoved`,child:null},ui=!0,di=!0,fi=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=un(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new br,r=new F,i=new I(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ur},normalMatrix:{value:new _n}}),this.matrix=new ur,this.matrixWorld=new ur,this.matrixAutoUpdate=ui,this.matrixWorldAutoUpdate=di,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(ri,e)}rotateY(e){return this.rotateOnAxis(ii,e)}rotateZ(e){return this.rotateOnAxis(ai,e)}translateOnAxis(e,t){return Cr.copy(e).applyQuaternion(this.quaternion),this.position.add(Cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ri,e)}translateY(e){return this.translateOnAxis(ii,e)}translateZ(e){return this.translateOnAxis(ai,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ei,Er,this.up):Tr.lookAt(Er,ei,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Tr),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?nn(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null):nn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,e,ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,ni,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di=e}};fi.DEFAULT_UP=new I(0,1,0);var L=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new L,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new L,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new L,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new L;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var R=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=dn(t,0,1),n=dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&tn(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:tn(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);tn(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=hi[e.toLowerCase()];return n===void 0?tn(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return xn.workingToColorSpace(yi.copy(this),e),Math.round(dn(yi.r*255,0,255))*65536+Math.round(dn(yi.g*255,0,255))*256+Math.round(dn(yi.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=gt){xn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=fn(gi.h,_i.h,t),r=fn(gi.s,_i.s,t),i=fn(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new R;R.NAMES=hi;var bi=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new I,Si=new I,Ci=new I,wi=new I,Ti=new I,Ei=new I,ea=new I,ta=new I,na=new I,ra=new I,ia=new ar,aa=new ar,oa=new ar,sa=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xi.subVectors(e,t),r.cross(xi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xi.subVectors(r,t),Si.subVectors(n,t),Ci.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Si),s=xi.dot(Ci),c=Si.dot(Si),l=Si.dot(Ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)!==null&&wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wi.x),s.addScaledVector(a,wi.y),s.addScaledVector(o,wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ia.setScalar(0),aa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,i.x),a.addScaledVector(aa,i.y),a.addScaledVector(oa,i.z),a}static isFrontFacing(e,t,n,r){return xi.subVectors(n,t),Si.subVectors(e,t),xi.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),xi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ti.subVectors(r,n),Ei.subVectors(i,n),ta.subVectors(e,n);let s=Ti.dot(ta),c=Ei.dot(ta);if(s<=0&&c<=0)return t.copy(n);na.subVectors(e,r);let l=Ti.dot(na),u=Ei.dot(na);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ti,a);ra.subVectors(e,i);let f=Ti.dot(ra),p=Ei.dot(ra);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ca=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ua):ua.fromBufferAttribute(r,t),ua.applyMatrix4(e.matrixWorld),this.expandByPoint(ua);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ua),ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ya.subVectors(this.max,va),fa.subVectors(e.a,va),pa.subVectors(e.b,va),ma.subVectors(e.c,va),!Ca(Sa,fa,pa,ma,ya)))return!1;ha.subVectors(pa,fa),ga.subVectors(ma,pa),_a.subVectors(fa,ma);let t=[0,-ha.z,ha.y,0,-ga.z,ga.y,0,-_a.z,_a.y,ha.z,0,-ha.x,ga.z,0,-ga.x,_a.z,0,-_a.x,-ha.y,ha.x,0,-ga.y,ga.x,0,-_a.y,_a.x,0];return Ca(t,fa,pa,ma,ya)?(ba.crossVectors(ha,ga),t=[ba.x,ba.y,ba.z],Ca(t,fa,pa,ma,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(la)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},la=[new I,new I,new I,new I,new I,new I,new I,new I],ua=new I,da=new ca,fa=new I,pa=new I,ma=new I,ha=new I,ga=new I,_a=new I,va=new I,ya=new I,ba=new I,xa=new I,Sa=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xa.fromArray(e,a);let o=i.x*Math.abs(xa.x)+i.y*Math.abs(xa.y)+i.z*Math.abs(xa.z),s=t.dot(xa),c=n.dot(xa),l=r.dot(xa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new I,Ta=new P,Ea=0,z=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},eo=class extends z{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends z{constructor(e,t,n){super(new Uint32Array(e),t,n)}},no=class extends z{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new ca,io=new I,ao=new I,oo=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new ur,lo=new fi,uo=new I,fo=new ca,po=new ca,mo=new I,ho=new I,go=new I,_o=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=un(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new _n().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new no(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&tn(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)nn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,fo.min),go.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)nn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(fo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(fo.min,po.min),go.addVectors(fo.max,po.max),fo.expandByPoint(ho),fo.expandByPoint(go)):(fo.expandByPoint(po.min),fo.expandByPoint(po.max))}fo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mo.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),mo.add(uo)),r=Math.max(r,n.distanceToSquared(mo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new z(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let l=new I,u=new I,d=new I,f=new P,p=new P,m=new P,h=new I,g=new I;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new I,b=new I,x=new I,S=new I;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new z(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mo.fromBufferAttribute(e,t),mo.normalize(),e.setXYZ(t,mo.x,mo.y,mo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new z(a,r,i)}if(this.index===null)return tn(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=new I,yo=new I,bo=new _n,xo=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vo.subVectors(n,t).cross(yo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bo.getNormalMatrix(e),r=this.coplanarPoint(vo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},So=0,Co=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=un(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tn(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?tn(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new R().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wo=new I,To=new I,Eo=new I,es=new I,t=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wo.copy(this.origin).addScaledVector(this.direction,t),wo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){To.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),es.copy(this.origin).sub(To);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=es.dot(this.direction),s=-es.dot(Eo),c=es.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(To).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;wo.subVectors(e.center,this.origin);let n=wo.dot(this.direction),r=wo.dot(wo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*D,j=E-ie*D,se=O-A*k,ce=ee-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,fe=oe*ue-j*le,pe=se*j-ce*oe;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ae*(de*D+fe*k+pe*re);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new R(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=new ur,is=new t,as=new oo,os=new I,ss=new I,cs=new I,ls=new I,us=new I,ds=new I,fs=new I,ps=new P,ms=new P,hs=new P,gs=new ar,_s=new ar,vs=new I,ys=new I,B=class extends fi{constructor(e=new _o,t=new ns){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_s.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gs.fromBufferAttribute(a[e],t),o?_s.addScaledVector(gs,r):_s.addScaledVector(gs.sub(n),r))}n.add(_s)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(i),is.copy(e.ray).recast(e.near),as.containsPoint(is.origin)===!1&&(is.intersectSphere(as,os)===null||is.origin.distanceToSquared(os)>(e.far-e.near)**2)||(rs.copy(i).invert(),is.copy(e.ray).applyMatrix4(rs),(n.boundingBox===null||is.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=bs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=bs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=bs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=bs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ss),e.getVertexAttribute(`position`,c,cs),e.getVertexAttribute(`position`,l,ls);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ys.copy(s),ys.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ys);return c<n.near||c>n.far?null:{distance:c,point:ys.clone(),object:e}}(e,t,n,r,ss,cs,ls,vs);if(u){let t=new I;sa.getBarycoord(vs,ss,cs,ls,t),i&&(e.getVertexAttribute(`uv`,s,ps),e.getVertexAttribute(`uv`,c,ms),e.getVertexAttribute(`uv`,l,hs),u.uv=new P().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ps),e.getVertexAttribute(`uv1`,c,ms),e.getVertexAttribute(`uv1`,l,hs),u.uv1=new P().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),o&&(e.getVertexAttribute(`normal`,s,us),e.getVertexAttribute(`normal`,c,ds),e.getVertexAttribute(`normal`,l,fs),u.normal=new I().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new I,materialIndex:0};sa.getNormal(ss,cs,ls,n.normal),u.face=n,u.barycoord=t}return u}var xs=class extends ir{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Tc,l=Tc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ss=class extends z{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new ur,ws=new ur,Ts=[],Es=new ca,ec=new ur,tc=new B,nc=new oo,rc=class extends B{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ec)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ca),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Es.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Es)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),nc.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(nc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(tc.geometry=this.geometry,tc.material=this.material,tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nc.copy(this.boundingSphere),nc.applyMatrix4(n),e.ray.intersectsSphere(nc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Cs),ws.multiplyMatrices(n,Cs),tc.matrixWorld=ws,tc.raycast(e,Ts);for(let e=0,n=Ts.length;e<n;e++){let n=Ts[e];n.instanceId=i,n.object=this,t.push(n)}Ts.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ic=new oo,ac=new P(.5,.5),oc=new I,sc=class{constructor(e=new xo,t=new xo,n=new xo,r=new xo,i=new xo,a=new xo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ct,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ic.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ic.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ic)}intersectsSprite(e){return ic.center.set(0,0,0),ic.radius=.7071067811865476+ac.distanceTo(e.center),ic.applyMatrix4(e.matrixWorld),this.intersectsSphere(ic)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oc.x=r.normal.x>0?e.max.x:e.min.x,oc.y=r.normal.y>0?e.max.y:e.min.y,oc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cc=new ur,lc=class e{constructor(){this.coordinateSystem=Ct,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sc),n[e].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uc=class extends ir{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Tc,this.minFilter=Tc,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this}},dc=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fc=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pc=class extends ir{constructor(e,t,n=m,r,i,a,o=Tc,s=Tc,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mc=class extends pc{constructor(e,t=m,n=301,r,i,a=Tc,o=Tc,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hc=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gc=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new no(c,3)),this.setAttribute(`normal`,new no(l,3)),this.setAttribute(`uv`,new no(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_c=class e extends _o{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new I,g=new I;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new no(o,3)),this.setAttribute(`normal`,new no(s,3)),this.setAttribute(`uv`,new no(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},vc=class e extends _o{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new I,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new no(a,3)),this.setAttribute(`normal`,new no(o,3)),this.setAttribute(`uv`,new no(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yc=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new no(u,3)),this.setAttribute(`normal`,new no(d,3)),this.setAttribute(`uv`,new no(f,2));function _(n){let i=p,a=new P,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bc=class e extends yc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xc=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new I,t=new I,n=new I,r=new I,o=new P,s=new P,c=new P;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new no(i,3)),this.setAttribute(`normal`,new no(i.slice(),3)),this.setAttribute(`uv`,new no(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Sc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tn(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new P:new I);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new ur;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cc=class extends Sc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends Cc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ec=new I,el=new I,tl=new r,nl=new r,rl=new r,il=class extends Sc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(el.subVectors(n[0],n[1]).add(n[0]),s=el);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Ec.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Ec),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),tl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),nl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),rl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(tl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),nl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),rl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(tl.calc(o),nl.calc(o),rl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function al(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ol(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function sl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var cl=class extends Sc{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(sl(e,n.x,r.x,i.x,a.x),sl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Sc{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(sl(e,n.x,r.x,i.x,a.x),sl(e,n.y,r.y,i.y,a.y),sl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends Sc{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Sc{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Sc{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2;return t.set(ol(e,n.x,r.x,i.x),ol(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Sc{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(ol(e,n.x,r.x,i.x),ol(e,n.y,r.y,i.y),ol(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Sc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(al(a,o.x,s.x,c.x,l.x),al(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:il,CubicBezierCurve:cl,CubicBezierCurve3:ll,EllipseCurve:Cc,LineCurve:ul,LineCurve3:dl,QuadraticBezierCurve:fl,QuadraticBezierCurve3:pl,SplineCurve:ml}),gl=class extends Sc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new hl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_l=class extends gl{constructor(e){super(),this.type=`Path`,this.currentPoint=new P,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ul(this.currentPoint.clone(),new P(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new fl(this.currentPoint.clone(),new P(e,t),new P(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new cl(this.currentPoint.clone(),new P(e,t),new P(n,r),new P(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ml([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Cc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vl=class extends _l{constructor(e){super(e),this.uuid=un(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new _l().fromJSON(n))}return this}};function yl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=bl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=bl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(iu(o))}i.sort(eu);for(let e=0;e<i.length;e++)n=tu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Sl(a,o,n,s,c,l,0),o}function bl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=hu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=hu(i/r|0,e[i],e[i+1],a);return a&&lu(a,a.next)&&(gu(a),a=a.next),a}function xl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(lu(n,n.next)||cu(n.prev,n,n.next)===0)){if(gu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Sl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ru(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?wl(e,r,i,a):Cl(e))t.push(c.i,e.i,l.i),gu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Tl(xl(e),t),Sl(e,t,n,r,i,a,2)):o===2&&El(e,t,n,r,i,a):Sl(xl(e),t,n,r,i,a,1);break}}}function Cl(e){let t=e.prev,n=e.next;if(cu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ou(r,o,i,s,a,c,p.x,p.y)&&cu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wl(e,t,n,r){let i=e.prev,a=e.next;if(cu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ru(f,p,t,n,r),_=ru(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ou(o,l,s,u,c,d,v.x,v.y)&&cu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ou(o,l,s,u,c,d,y.x,y.y)&&cu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ou(o,l,s,u,c,d,v.x,v.y)&&cu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ou(o,l,s,u,c,d,y.x,y.y)&&cu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!lu(r,i)&&uu(r,n,n.next,i)&&pu(r,i)&&pu(i,r)&&(t.push(r.i,n.i,i.i),gu(n),gu(n.next),n=e=i),n=n.next}while(n!==e);return xl(n)}function El(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&su(o,e)){let s=mu(o,e);o=xl(o,o.next),s=xl(s,s.next),Sl(o,t,n,r,i,a,0),Sl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function eu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function tu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(lu(e,n))return n;do{if(lu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&au(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);pu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&nu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=mu(n,e);return xl(r,r.next),xl(n,n.next)}function nu(e,t){return cu(e.prev,e,t.prev)<0&&cu(t.next,e,e.next)<0}function ru(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function iu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function au(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ou(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&au(e,t,n,r,i,a,o,s)}function su(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&uu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(pu(e,t)&&pu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(cu(e.prev,e,t.prev)||cu(e,t.prev,t))||lu(e,t)&&cu(e.prev,e,e.next)>0&&cu(t.prev,t,t.next)>0)}function cu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lu(e,t){return e.x===t.x&&e.y===t.y}function uu(e,t,n,r){let i=fu(cu(e,t,n)),a=fu(cu(e,t,r)),o=fu(cu(n,r,e)),s=fu(cu(n,r,t));return!!(i!==a&&o!==s||i===0&&du(e,n,t)||a===0&&du(e,r,t)||o===0&&du(n,e,r)||s===0&&du(n,t,r))}function du(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fu(e){return e>0?1:e<0?-1:0}function pu(e,t){return cu(e.prev,e,e.next)<0?cu(e,t,e.next)>=0&&cu(e,e.prev,t)>=0:cu(e,t,e.prev)<0||cu(e,e.next,t)<0}function mu(e,t){let n=_u(e.i,e.x,e.y),r=_u(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function hu(e,t,n,r){let i=_u(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function gu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function _u(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var vu=class{static triangulate(e,t,n=2){return yl(e,t,n)}},yu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];bu(e),xu(n,e);let a=e.length;t.forEach(bu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,xu(n,t[e]);let o=vu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function bu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function xu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Su=class e extends _o{constructor(e=new vl([new P(.5,.5),new P(-.5,.5),new P(-.5,-.5),new P(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new no(r,3)),this.setAttribute(`uv`,new no(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Cu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new I,b=new I,x=new I}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;yu.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];yu.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||nn(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new P(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new P(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let ne=[],re,A=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];re=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),re[e]=k(t[e],t[r],t[i]);ne.push(re),A=A.concat(re)}let ie;if(p===0)ie=yu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];re=ne[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],re[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ie=yu.triangulateShape(e,t)}let ae=ie.length,oe=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],A[e],oe):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],A[t],oe):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];re=ne[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],re[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<ae;e++){let n=ie[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<ae;e++){let n=ie[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ae;e++){let t=ie[e];ce(t[2],t[1],t[0])}for(let e=0;e<ae;e++){let t=ie[e];ce(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;j(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];j(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function j(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hl[i.type]().fromJSON(i)),new e(r,t.options)}},Cu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new P(a,o),new P(s,c),new P(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new P(o,1-c),new P(l,1-d),new P(f,1-m),new P(h,1-_)]:[new P(s,1-c),new P(u,1-d),new P(p,1-m),new P(g,1-_)]}},wu=class e extends xc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tu=class e extends _o{constructor(e=[new P(0,-.5),new P(.5,0),new P(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=dn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new I,d=new P,f=new I,p=new I,m=new I,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new no(a,3)),this.setAttribute(`uv`,new no(o,2)),this.setAttribute(`normal`,new no(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Eu=class e extends xc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ed=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new no(p,3)),this.setAttribute(`normal`,new no(m,3)),this.setAttribute(`uv`,new no(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},td=class e extends _o{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new I,p=new P;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new no(s,3)),this.setAttribute(`normal`,new no(c,3)),this.setAttribute(`uv`,new no(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nd=class e extends _o{constructor(e=new vl([new P(0,.5),new P(-.5,-.5),new P(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new no(r,3)),this.setAttribute(`normal`,new no(i,3)),this.setAttribute(`uv`,new no(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;yu.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];yu.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=yu.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},rd=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new no(p,3)),this.setAttribute(`normal`,new no(m,3)),this.setAttribute(`uv`,new no(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},id=class e extends _o{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new I,f=new I,p=new I;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new no(c,3)),this.setAttribute(`normal`,new no(l,3)),this.setAttribute(`uv`,new no(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ad=class e extends _o{constructor(e=new pl(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,s=new I,c=new P,l=new I,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new no(u,3)),this.setAttribute(`normal`,new no(d,3)),this.setAttribute(`uv`,new no(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function od(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(cd(i))i.isRenderTargetTexture?(tn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(cd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function sd(e){let t={};for(let n=0;n<e.length;n++){let r=od(e[n]);for(let e in r)t[e]=r[e]}return t}function cd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ld(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var ud={clone:od,merge:sd},dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pd=class extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=od(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new R().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new _n().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ur().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},md=class extends pd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},V=class extends Co{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new R(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hd=class extends Co{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new R(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gd=class extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_d=class extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var bd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xd=class extends bd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:M,endingEnd:M}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Sd=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Cd=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wd=class extends bd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ef(n,t,g,y,r);i[p]=Td(x,o,_,b,m)}return i}};function Td(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ed(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ef(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Td(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ed(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var tf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vd(t,this.TimeBufferType),this.values=vd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vd(e.times,Array),values:vd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yd(e.settings)&&(n.settings={inTangents:vd(e.settings.inTangents,Array),outTangents:vd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return tn(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yd(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yd(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(nn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){nn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){nn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){nn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function rf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}tf.prototype.ValueTypeName=``,tf.prototype.TimeBufferType=Float32Array,tf.prototype.ValueBufferType=Float32Array,tf.prototype.DefaultInterpolation=ut;var af=class extends tf{constructor(e,t,n){super(e,t,n)}};af.prototype.ValueTypeName=`bool`,af.prototype.ValueBufferType=Array,af.prototype.DefaultInterpolation=lt,af.prototype.InterpolantFactoryMethodLinear=void 0,af.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`color`;var sf=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}};sf.prototype.ValueTypeName=`number`;var cf=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)F.slerpFlat(i,0,a,c-o,a,c,s);return i}},lf=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}};lf.prototype.ValueTypeName=`quaternion`,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends tf{constructor(e,t,n){super(e,t,n)}};uf.prototype.ValueTypeName=`string`,uf.prototype.ValueBufferType=Array,uf.prototype.DefaultInterpolation=lt,uf.prototype.InterpolantFactoryMethodLinear=void 0,uf.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}};df.prototype.ValueTypeName=`vector`;var ff={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(pf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!pf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function pf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var mf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},hf=class{constructor(e){this.manager=e===void 0?mf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var gf=new WeakMap,_f=class extends hf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ff.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=gf.get(a);e===void 0&&(e=[],gf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=wt(`img`);function s(){l(),t&&t(this);let n=gf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}gf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ff.remove(`image:${e}`);let n=gf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}gf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ff.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},vf=class extends hf{constructor(e){super(e)}load(e,t,n,r){let i=new ir,a=new _f(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},yf=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new R(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bf=new ur,xf=new I,Sf=new I,Cf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ur,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new ar(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(xf),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wf=new I,Tf=new F,Ef=new I,ep=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ur,this.projectionMatrix=new ur,this.projectionMatrixInverse=new ur,this.coordinateSystem=Ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wf,Tf,Ef),Ef.x===1&&Ef.y===1&&Ef.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wf,Tf,Ef.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wf,Tf,Ef),Ef.x===1&&Ef.y===1&&Ef.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wf,Tf,Ef.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},tp=new I,np=new P,rp=new P,ip=class extends ep{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ln*2*Math.atan(Math.tan(cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tp.x,tp.y).multiplyScalar(-e/tp.z),tp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tp.x,tp.y).multiplyScalar(-e/tp.z)}getViewSize(e,t){return this.getViewBounds(e,np,rp),t.subVectors(rp,np)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ap=class extends Cf{constructor(){super(new ip(90,1,.5,500)),this.isPointLightShadow=!0}},op=class extends yf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sp=class extends ep{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cp=class extends Cf{constructor(){super(new sp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lp=class extends yf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new cp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},up=class extends yf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},dp=-90,fp=1,pp=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ip(dp,fp,e,t);r.layers=this.layers,this.add(r);let i=new ip(dp,fp,e,t);i.layers=this.layers,this.add(i);let a=new ip(dp,fp,e,t);a.layers=this.layers,this.add(a);let o=new ip(dp,fp,e,t);o.layers=this.layers,this.add(o);let s=new ip(dp,fp,e,t);s.layers=this.layers,this.add(s);let c=new ip(dp,fp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mp=class extends ip{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hp=RegExp(`[\\[\\]\\.:\\/]`,`g`),gp=`[^\\[\\]\\.:\\/]`,_p=`((?:WC+[\\/:])*)`.replace(`WC`,gp),vp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gp),yp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gp),bp=RegExp(`^`+_p+`([^\\[\\]:\\/]+)?`+vp+yp+`$`),xp=[`material`,`materials`,`bones`,`map`],Sp=[`__proto__`,`constructor`,`prototype`],Cp=class{constructor(e,t,n){let r=n||wp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hp,``)}static parseTrackName(e){let t=bp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){tn(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sp.includes(r)||Sp.includes(n.objectIndex)||Sp.includes(i)||Sp.includes(a)){nn(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){nn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){nn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){nn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){nn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){nn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){nn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){nn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){nn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){nn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){nn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){nn(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function Tp(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case A:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case j:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}wp.Composite=Cp,wp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wp.prototype.GetterByBindingType=[wp.prototype._getValue_direct,wp.prototype._getValue_array,wp.prototype._getValue_arrayElement,wp.prototype._getValue_toArray],wp.prototype.SetterByBindingTypeAndVersioning=[[wp.prototype._setValue_direct,wp.prototype._setValue_direct_setNeedsUpdate,wp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wp.prototype._setValue_array,wp.prototype._setValue_array_setNeedsUpdate,wp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wp.prototype._setValue_arrayElement,wp.prototype._setValue_arrayElement_setNeedsUpdate,wp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wp.prototype._setValue_fromArray,wp.prototype._setValue_fromArray_setNeedsUpdate,wp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?tn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Ep(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function em(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var tm={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},nm=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gc(5,5,5),i=new pd({name:`CubemapFromEquirect`,uniforms:od(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new B(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new pp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pp(1,10,null),this._boxMesh=new B(new gc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=om(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function im(e,t,n){return new nm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:N,depthBuffer:n})}function am(e,t,n){return new pd({name:e,uniforms:t,vertexShader:tm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function om(e){return am(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function sm(e){return am(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cm=256,lm=256,um=512,dm=class{constructor(e){this._cubeMapGenerator=new rm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pn(6/i),16),cm),s=Math.min(2*a,lm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=im(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=am(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pn(n),lm),um);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=im(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},H={common:{diffuse:{value:new R(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _n}},envmap:{envMap:{value:null},envMapRotation:{value:new _n},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _n}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _n}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _n},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _n},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _n},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _n}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _n}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _n}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new R(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0},uvTransform:{value:new _n}},sprite:{diffuse:{value:new R(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}}},fm={basic:{uniforms:sd([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:tm.meshbasic_vert,fragmentShader:tm.meshbasic_frag},lambert:{uniforms:sd([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new R(0)},envMapIntensity:{value:1}}]),vertexShader:tm.meshlambert_vert,fragmentShader:tm.meshlambert_frag},phong:{uniforms:sd([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new R(0)},specular:{value:new R(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tm.meshphong_vert,fragmentShader:tm.meshphong_frag},standard:{uniforms:sd([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new R(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tm.meshphysical_vert,fragmentShader:tm.meshphysical_frag},toon:{uniforms:sd([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new R(0)}}]),vertexShader:tm.meshtoon_vert,fragmentShader:tm.meshtoon_frag},matcap:{uniforms:sd([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:tm.meshmatcap_vert,fragmentShader:tm.meshmatcap_frag},points:{uniforms:sd([H.points,H.fog]),vertexShader:tm.points_vert,fragmentShader:tm.points_frag},dashed:{uniforms:sd([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tm.linedashed_vert,fragmentShader:tm.linedashed_frag},depth:{uniforms:sd([H.common,H.displacementmap]),vertexShader:tm.depth_vert,fragmentShader:tm.depth_frag},normal:{uniforms:sd([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:tm.meshnormal_vert,fragmentShader:tm.meshnormal_frag},sprite:{uniforms:sd([H.sprite,H.fog]),vertexShader:tm.sprite_vert,fragmentShader:tm.sprite_frag},background:{uniforms:{uvTransform:{value:new _n},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tm.background_vert,fragmentShader:tm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _n}},vertexShader:tm.backgroundCube_vert,fragmentShader:tm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tm.cube_vert,fragmentShader:tm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tm.equirect_vert,fragmentShader:tm.equirect_frag},distance:{uniforms:sd([H.common,H.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tm.distance_vert,fragmentShader:tm.distance_frag},shadow:{uniforms:sd([H.lights,H.fog,{color:{value:new R(0)},opacity:{value:1}}]),vertexShader:tm.shadow_vert,fragmentShader:tm.shadow_frag}};fm.physical={uniforms:sd([fm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _n},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _n},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _n},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _n},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _n},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _n},sheen:{value:0},sheenColor:{value:new R(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _n},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _n},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _n},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _n},attenuationDistance:{value:0},attenuationColor:{value:new R(0)},specularColor:{value:new R(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _n},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _n},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _n}}]),vertexShader:tm.meshphysical_vert,fragmentShader:tm.meshphysical_frag};var pm={r:0,b:0,g:0},mm=new ur,hm=new _n;hm.set(-1,0,0,0,1,0,0,0,1);function gm(e,t,n,r,i,a){let o=new R(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new dm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(pm,ld(e)),n.buffers.color.setClear(pm.r,pm.g,pm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new B(new gc(1,1,1),new pd({name:`BackgroundCubeMaterial`,uniforms:od(fm.backgroundCube.uniforms),vertexShader:fm.backgroundCube.vertexShader,fragmentShader:fm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hm),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new B(new ed(2,2),new pd({name:`BackgroundMaterial`,uniforms:od(fm.background.uniforms),vertexShader:fm.background.vertexShader,fragmentShader:fm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function _m(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function vm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ym(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(tn(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&tn(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&tn(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function bm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xo,s=new _n,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xm=256,Sm=3,Cm=20,wm=256,Tm=16,Em=3,eh=new I,th=new R,nh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=eh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(th));let h=new pp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xm,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=im(e,!1,!1),n=Math.log2(e)-Sm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=im(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=am(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wm}u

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
	`),this._integrationMaterial=am(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Em)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=am(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function rh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new nh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new nh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new nm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ih(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ah(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function oh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function sh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:nn(`WebGLInfo: Unknown draw mode:`,r)}}}}function ch(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new cr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new P(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function lh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var uh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dh(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new no([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new no([0,2,0,0,2,0],2));let d=new md({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new B(u,d),p=new sp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new sr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=uh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var fh=new ir,ph=new pc(1,1),mh=new mc(1),hh=new cr,gh=new e,_h=new dc,vh=[],yh=[],bh=new Float32Array(16),xh=new Float32Array(9),Sh=new Float32Array(4);function Ch(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vh[i];if(a===void 0&&(a=new Float32Array(i),vh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function wh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Th(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Eh(e,t){let n=yh[t];n===void 0&&(n=new Int32Array(t),yh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wh(n,t))return;e.uniform2fv(this.addr,t),Th(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wh(n,t))return;e.uniform3fv(this.addr,t),Th(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wh(n,t))return;e.uniform4fv(this.addr,t),Th(n,t)}}function ig(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Th(n,t)}else{if(wh(n,r))return;Sh.set(r),e.uniformMatrix2fv(this.addr,!1,Sh),Th(n,r)}}function ag(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Th(n,t)}else{if(wh(n,r))return;xh.set(r),e.uniformMatrix3fv(this.addr,!1,xh),Th(n,r)}}function og(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Th(n,t)}else{if(wh(n,r))return;bh.set(r),e.uniformMatrix4fv(this.addr,!1,bh),Th(n,r)}}function sg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wh(n,t))return;e.uniform2iv(this.addr,t),Th(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wh(n,t))return;e.uniform3iv(this.addr,t),Th(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wh(n,t))return;e.uniform4iv(this.addr,t),Th(n,t)}}function dg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wh(n,t))return;e.uniform2uiv(this.addr,t),Th(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wh(n,t))return;e.uniform3uiv(this.addr,t),Th(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wh(n,t))return;e.uniform4uiv(this.addr,t),Th(n,t)}}function hg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?hg(ph):fh,n.setTexture2D(t||a,i)}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gh,i)}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?hg(mh):_h,n.setTextureCube(t||a,i)}function yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hh,i)}function bg(e,t){e.uniform1fv(this.addr,t)}function xg(e,t){let n=Ch(t,this.size,2);e.uniform2fv(this.addr,n)}function Sg(e,t){let n=Ch(t,this.size,3);e.uniform3fv(this.addr,n)}function Cg(e,t){let n=Ch(t,this.size,4);e.uniform4fv(this.addr,n)}function wg(e,t){let n=Ch(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Tg(e,t){let n=Ch(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Eg(e,t){let n=Ch(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e_(e,t){e.uniform1iv(this.addr,t)}function t_(e,t){e.uniform2iv(this.addr,t)}function n_(e,t){e.uniform3iv(this.addr,t)}function r_(e,t){e.uniform4iv(this.addr,t)}function i_(e,t){e.uniform1uiv(this.addr,t)}function a_(e,t){e.uniform2uiv(this.addr,t)}function o_(e,t){e.uniform3uiv(this.addr,t)}function s_(e,t){e.uniform4uiv(this.addr,t)}function c_(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i),o;wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?hg(ph):fh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function l_(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i);wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gh,a[e])}function u_(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i),o;wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?hg(mh):_h;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function d_(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i);wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hh,a[e])}var f_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return rg;case 35674:return ig;case 35675:return ag;case 35676:return og;case 5124:case 35670:return sg;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}(t.type)}},p_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return bg;case 35664:return xg;case 35665:return Sg;case 35666:return Cg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return r_;case 5125:return i_;case 36294:return a_;case 36295:return o_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}(t.type)}},m_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},h_=/(\w+)(\])?(\[|\.)?/g;function g_(e,t){e.seq.push(t),e.map[t.id]=t}function __(e,t,n){let r=e.name,i=r.length;for(h_.lastIndex=0;;){let a=h_.exec(r),o=h_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){g_(n,l===void 0?new f_(s,e,t):new p_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new m_(s),g_(n,e)),n=e}}}var v_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);__(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function y_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var b_=37297,x_=0,S_=new _n;function C_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var w_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},T_=new I;function E_(e){return e!==``}function e1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function t1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function r1(e){return e.replace(n1,i1)}function i1(e,t){let n=tm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return r1(n)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o1(e){return e.replace(a1,s1)}function s1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function c1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var l1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},u1={302:`ENVMAP_MODE_REFRACTION`},d1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function f1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return l1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:u1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:d1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(E_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(E_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(E_).join(`
`)).length>0&&(g+=`
`)):(h=[c1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(E_).join(`
`),g=[c1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:tm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=w_[t];return n===void 0?(tn(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,tm.colorspace_pars_fragment,function(e,t){let n=function(e){xn._getMatrix(S_,xn.workingColorSpace,e);let t=`mat3( ${S_.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return tn(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(T_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${T_.x.toFixed(4)}, ${T_.y.toFixed(4)}, ${T_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(E_).join(`
`)),o=r1(o),o=e1(o,n),o=t1(o,n),s=r1(s),s=e1(s,n),s=t1(s,n),o=o1(o),s=o1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=y_(i,i.VERTEX_SHADER,v),x=y_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=C_(i,b,`vertex`),n=C_(i,x,`fragment`);nn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):tn(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new v_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,b_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var p1=0,m1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new h1(e),t.set(e,n)),n}},h1=class{constructor(e){this.id=p1++,this.code=e,this.usedTimes=0}};function g1(e,t,n,r,i,a){let o=new xr,s=new m1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&tn(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=fm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,j=oe&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,M=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=j?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:j,envMapMaxLod:j?ht.length-1:null,envMapSize:j?ht[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:M,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=fm[t];n=ud.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new f1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function _1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function v1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function b1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||v1),r.length>1&&r.sort(t||y1),i.length>1&&i.sort(t||y1)}}}function x1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new b1,e.set(t,[i])):n>=r.length?(i=new b1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function S1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new R};break;case`SpotLight`:n={position:new I,direction:new I,color:new R,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new R,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new R,groundColor:new R};break;case`RectAreaLight`:n={color:new R,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}var C1=0;function w1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function T1(e){let t=new S1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new ur,o=new ur;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(w1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=C1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function E1(e){let t=new T1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function e0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new E1(e),t.set(n,[a])):r>=i.length?(a=new E1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var t0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n0=`uniform sampler2D shadow_pass;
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
}`,r0=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],i0=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],a0=new ur,o0=new I,s0=new I;function c0(e,t,n){let r=new sc,i=new P,a=new P,s=new ar,c=new gd,l=new _d,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new pd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:t0,fragmentShader:n0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new _o;v.setAttribute(`position`,new z(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new B(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(tn(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){tn(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){tn(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new sr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new pc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Tc,f.map.depthTexture.magFilter=Tc}else u.isPointLight?(f.map=new nm(i.x),f.map.depthTexture=new mc(i.x,m)):(f.map=new sr(i.x,i.y),f.map.depthTexture=new pc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Tc,f.map.depthTexture.magFilter=Tc);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),o0.setFromMatrixPosition(u.matrixWorld),e.position.copy(o0),s0.copy(e.position),s0.add(r0[t]),e.up.copy(i0[t]),e.lookAt(s0),e.updateMatrixWorld(),n.makeTranslation(-o0.x,-o0.y,-o0.z),a0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(a0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function l0(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new R(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new ar().fromArray(ie),j=new ar().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:nn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:nn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:nn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:nn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){nn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){nn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){nn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){nn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){nn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){nn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){nn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){nn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){nn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){nn(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new R(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function u0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new P,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):wt(`canvas`)}function C(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),tn(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&tn(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];tn(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||tn(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,tn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function re(e){ie(e.target)}function A(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ae(t){t.removeEventListener(`dispose`,A),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let j=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)tn(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)tn(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?tn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[lr]:e.REPEAT,[ts]:e.CLAMP_TO_EDGE,[wc]:e.MIRRORED_REPEAT},ue={[Tc]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Tc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Tc),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Ce(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=Tp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else tn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?tn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=Tp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(l.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&tn(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):nn(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=j;return e>=l.maxTextures&&tn(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,A),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}y.clear(),g.clear()}}function d0(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var f0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p0=`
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

}`,m0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pd({vertexShader:f0,fragmentShader:p0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new ed(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h0=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new m0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new P,ee=null,k=null,te=new ip;te.viewport=new ar;let ne=new ip;ne.viewport=new ar;let re=[te,ne],A=new mp,ie=null,ae=null;function oe(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&tn(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&tn(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new sr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new pc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new sr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ln*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new Ep;ue.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new ip,o.layers.enable(n),o.viewport=new ar,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new hc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},g0=new ur,_0=new _n;_0.set(-1,0,0,0,1,0,0,0,1);function v0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ld(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function y0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?tn(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):tn(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var b0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),x0=null,S0=class{constructor(e={}){let{canvas:t=function(){let e=wt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},re=null,A=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=gt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new ar,ve=new ar,ye=null,be=new R(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new ar(0,0,Se,Ce),tt=new ar(0,0,Se,Ce),nt=!1,rt=new sc,it=new lc,at=!1,ot=!1,st=new ur,ct=new I,lt=new ar,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let M=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,N,_t,vt,yt,bt,xt,St,Tt,en,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,P;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gn,!1),t.addEventListener(`webglcontextrestored`,_n,!1),t.addEventListener(`webglcontextcreationerror`,vn,!1),M===null){let t=`webgl2`;if((M=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}F()}catch(e){throw t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),nn(`WebGLRenderer: `+e.message),e}function F(){mt=new ih(M),mt.init(),pn=new d0(M,mt),ht=new ym(M,mt,e,pn),N=new l0(M,mt),ht.reversedDepthBuffer&&b&&N.buffers.depth.setReversed(!0),le=M.createFramebuffer(),ue=M.createFramebuffer(),de=M.createFramebuffer(),_t=new sh(M),vt=new _1,yt=new u0(M,mt,N,vt,ht,pn,_t),bt=new rh(j),xt=new em(M),mn=new _m(M,xt),St=new ah(M,xt,_t,mn),Tt=new lh(M,St,xt,mn,_t),un=new ch(M,ht,yt),sn=new bm(vt),en=new g1(j,bt,mt,ht,mn,sn),rn=new v0(j,vt),an=new x1,on=new e0(mt),ln=new gm(j,bt,N,Tt,S,u),cn=new c0(j,Tt,ht),P=new y0(M,_t,ht,N),dn=new vm(M,mt,_t),fn=new oh(M,mt,_t),_t.programs=en.programs,j.capabilities=ht,j.extensions=mt,j.properties=vt,j.renderLists=an,j.shadowMap=cn,j.state=N,j.info=_t}C!==1009&&(oe=new dh(C,t.width,t.height,s,r,i));let hn=new h0(j,M);function gn(e){e.preventDefault(),Et(`WebGLRenderer: Context Lost.`),se=!0}function _n(){Et(`WebGLRenderer: Context Restored.`),se=!1;let e=_t.autoReset,t=cn.enabled,n=cn.autoUpdate,r=cn.needsUpdate,i=cn.type;F(),_t.autoReset=e,cn.enabled=t,cn.autoUpdate=n,cn.needsUpdate=r,cn.type=i}function vn(e){nn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yn(e){let t=e.target;t.removeEventListener(`dispose`,yn),function(e){(function(e){let t=vt.get(e).programs;t!==void 0&&(t.forEach(function(e){en.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&en.releaseShaderCache(e)})(e),vt.remove(e)}(t)}function bn(e,t,n,r){ce!==null&&e.isNodeMaterial&&ce.setObject(r,e),at===!0&&sn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,or(e,t,r),e.side=0,e.needsUpdate=!0,or(e,t,r),e.side=2):or(e,t,r)}this.xr=hn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){hn.isPresenting?tn(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)nn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){tn(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),N.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),N.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){N.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(ln.getClearColor())},this.setClearColor=function(){ln.setClearColor(...arguments)},this.getClearAlpha=function(){return ln.getClearAlpha()},this.setClearAlpha=function(){ln.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=w.has(t)}if(e){let e=me.texture.type,t=T.has(e),n=ln.getClearColor(),r=ln.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferuiv(M.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,M.clearBufferiv(M.COLOR,0,D))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),oe!==null&&oe.dispose(),ln.dispose(),an.dispose(),on.dispose(),yt.dispose(),vt.dispose(),bt.dispose(),Tt.dispose(),St.dispose(),mn.dispose(),P.dispose(),en.dispose(),hn.dispose(),hn.removeEventListener(`sessionstart`,Cn),hn.removeEventListener(`sessionend`,wn),Tn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),yt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:xn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=bt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=vt.get(r),x=A.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;sn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==sn.numPlanes||b.numIntersection!==sn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ir(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=vt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=or(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):or(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(N.useProgram(w.program)&&(D=E=T=!0),r.id!==he&&(he=r.id,E=!0),T||ge!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(M,`sunShadowMap`,x.state.sunShadowMap,yt),x.state.directionalShadowMap.length>0&&O.setValue(M,`directionalShadowMap`,x.state.directionalShadowMap,yt),x.state.spotShadowMap.length>0&&O.setValue(M,`spotShadowMap`,x.state.spotShadowMap,yt),x.state.pointShadowMap.length>0&&O.setValue(M,`pointShadowMap`,x.state.pointShadowMap,yt)),i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,yt),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,yt),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,yt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&un.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(x0===null&&(x0=new xs(b0,16,16,ee,g),x0.name=`DFG_LUT`,x0.minFilter=o,x0.magFilter=o,x0.wrapS=ts,x0.wrapT=ts,x0.generateMipmaps=!1,x0.needsUpdate=!0),x0)),E){if(O.setValue(M,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&rn.refreshFogUniforms(k,a),rn.refreshMaterialUniforms(k,r,we,Ce,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}v_.upload(M,cr(b),k,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(v_.upload(M,cr(b),k,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];P.update(n,w),P.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=St.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;mn.setup(i,r,c,n,l);let _,v=dn;if(l!==null&&(_=xt.get(l),(v=fn).setIndex(_)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(M.LINES)):v.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ft()),i.isLineSegments?v.setMode(M.LINES):i.isLineLoop?v.setMode(M.LINE_LOOP):v.setMode(M.LINE_STRIP)}else i.isPoints?v.setMode(M.POINTS):i.isSprite&&v.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?xt.get(l).bytesPerElement:1,o=vt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ce!==null&&ce.renderStart(e,t,n),A=on.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ce!==null&&ce.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=sn.init(this.clippingPlanes,ot))===!0&&sn.setGlobalState(this.clippingPlanes,t),ce!==null&&cn.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bn(o,n,t,e),r.add(o)}else bn(i,n,t,e),r.add(i)}}),A=ae.pop(),ce!==null&&ce.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=vt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Sn=null;function Cn(){Tn.stop()}function wn(){Tn.start()}let Tn=new Ep;function En(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Tt.update(e),a=e.material;a.visible&&re.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&re.push(e,i,c,n,lt.z,s,t)}}else a.visible&&re.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)En(i[e],t,n,r)}function er(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&sn.setGlobalState(j.clippingPlanes,n),r&&N.viewport(_e.copy(r)),i.length>0&&nr(i,t,n),a.length>0&&nr(a,t,n),o.length>0&&nr(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function tr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),u=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&ln.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&sn.setGlobalState(j.clippingPlanes,r),nr(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,u,d),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=f}function nr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rr(o,t,n,s,l,c)}}function rr(e,t,n,r,i,a){ce!==null&&i.isNodeMaterial&&ce.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function ir(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function or(e,t,n){t.isScene!==!0&&(t=ut);let r=vt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=en.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=en.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return lr(e,s),d}else s.uniforms=en.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,j),d=en.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=sn.uniform),lr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ir(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=v_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function lr(e,t){let n=vt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dr(e){let t=vt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}Tn.setAnimationLoop(function(e){Sn&&Sn(e)}),typeof self<`u`&&Tn.setContext(self),this.setAnimationLoop=function(e){Sn=e,hn.setAnimationLoop(e),e===null?Tn.stop():Tn.start()},hn.addEventListener(`sessionstart`,Cn),hn.addEventListener(`sessionend`,wn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){nn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=hn.enabled===!0&&hn.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hn.enabled===!0&&hn.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(hn.cameraAutoUpdate===!0&&hn.updateCamera(t),t=hn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=on.get(e,ae.length),A.init(t),A.state.textureUnits=yt.getTextureUnits(),ae.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,Ct,t.reversedDepth),ot=this.localClippingEnabled,at=sn.init(this.clippingPlanes,ot),re=an.get(e,ie.length),re.init(),ie.push(re),this.info.render.frame++,hn.enabled===!0&&hn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&En(e,t,-1/0,j.sortObjects)}En(e,t,0,j.sortObjects),re.finish(),ce!==null&&ce.updateLights(A.state.lightsArray),j.sortObjects===!0&&re.sort(Te,Ee),(dt=hn.enabled===!1||hn.isPresenting===!1||hn.hasDepthSensing()===!1)&&ln.addToRenderList(re,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&sn.beginShadows();let i=A.state.shadowsArray;if(cn.render(i,e,t),at===!0&&sn.endShadows(),(r&&oe.hasRenderPass())===!1){let n=re.opaque,r=re.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tr(n,r,e,i[t]);dt&&ln.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];er(re,e,n,n.viewport)}}else r.length>0&&tr(n,r,e,t),dt&&ln.render(e),er(re,e,t)}me!==null&&pe===0&&(yt.updateMultisampleRenderTarget(me),yt.updateRenderTargetMipmap(me)),r&&oe.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),mn.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],yt.setTextureUnits(A.state.textureUnits),at===!0&&sn.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ie.pop(),re=ie.length>0?ie[ie.length-1]:null,ce!==null&&ce.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=vt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),vt.get(e.texture).__webglTexture=t,vt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=vt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=vt.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,vt.get(e.texture).__webglTexture,vt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&vt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=vt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?vt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).round(),ve.copy(tt).multiplyScalar(we).round(),ye=nt;if(n!==0&&(r=le),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),i){let r=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=vt.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){nn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=dr(o);if(u.__formatReadable===!1){nn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){nn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,pn.convert(c),pn.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=dr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,pn.convert(u),pn.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pn.convert(t.format),_=pn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=vt.get(e),r=vt.get(t),h=vt.get(n.__renderTarget),g=vt.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||vt.has(e)){let n=vt.get(e),r=vt.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ue),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){vt.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,N.reset(),mn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},C0=[{id:`classic`,name:`Classic`,line:`60 seconds. Each swish adds a second.`},{id:`power`,name:`Power Play`,line:`Beat the clock, buy power-ups.`},{id:`glass`,name:`High Tide`,line:`The water rises. Score to push it down.`},{id:`smash`,name:`Shatter`,line:`Score before the glass breaks.`},{id:`endless`,name:`Moving Target`,line:`5 lives, and the hoop moves.`},{id:`precision`,name:`Precision`,line:`Ten shots. Swish 3, bank 2, rim 1.`},{id:`challenge`,name:`Challenge`,line:`One goal each. Win backboards and hoops.`}],w0=[{id:`warm-up`,name:`Warm-up`,goal:`Score 3 baskets in 45 seconds`,target:3,seconds:45,measure:e=>e.tally.baskets},{id:`untouched`,name:`Untouched`,goal:`Score without touching the rim, in 5 shots`,target:1,shots:5,measure:e=>e.tally.swish},{id:`soft-hands`,name:`Soft hands`,goal:`Three swishes in one minute`,target:3,seconds:60,measure:e=>e.tally.swish},{id:`high-five`,name:`High five`,goal:`Five baskets in a row`,target:5,seconds:90,measure:e=>e.streak},{id:`off-the-glass`,name:`Off the board`,goal:`Score 2 shots off the backboard`,target:2,seconds:90,measure:e=>e.tally.bank+e.boardLucky},{id:`back-to-back`,name:`Back to back`,goal:`Three swishes in a row`,target:3,seconds:90,measure:e=>e.swishRun},{id:`rush-hour`,name:`Rush hour`,goal:`Eight baskets in 30 seconds`,target:8,seconds:30,measure:e=>e.tally.baskets},{id:`no-mistakes`,name:`No mistakes`,goal:`Ten shots, ten baskets`,target:10,shots:10,measure:e=>e.tally.baskets},{id:`rattle`,name:`Rattle it in`,goal:`Score 5 off the rim in one minute`,target:5,seconds:60,measure:e=>e.tally.rim},{id:`one-of-each`,name:`One of each`,goal:`A swish, one off the rim and one off the board`,target:3,seconds:90,measure:e=>Math.min(1,e.tally.swish)+Math.min(1,e.tally.rim)+Math.min(1,e.tally.bank+e.boardLucky)},{id:`last-second`,name:`Last second`,goal:`Shoot before time runs out, score after it`,target:1,seconds:12,measure:e=>e.buzzerBeaters},{id:`quick-start`,name:`Quick start`,goal:`Score your first 3 shots`,target:3,shots:3,measure:e=>e.tally.baskets},{id:`big-score`,name:`Big score`,goal:`Score 30 points in 45 seconds`,target:30,seconds:45,measure:e=>e.score},{id:`silky`,name:`Silky`,goal:`Three swishes in ten shots`,target:3,shots:10,measure:e=>e.tally.swish},{id:`carpenter`,name:`Carpenter`,goal:`Score 3 shots off the backboard in two minutes`,target:3,seconds:120,measure:e=>e.tally.bank+e.boardLucky},{id:`sprint`,name:`Sprint`,goal:`Six baskets in 20 seconds`,target:6,seconds:20,measure:e=>e.tally.baskets},{id:`five-clean`,name:`Five clean`,goal:`Five swishes in 12 shots`,target:5,shots:12,measure:e=>e.tally.swish},{id:`rim-run`,name:`Rim run`,goal:`Score 8 off the rim in 90 seconds`,target:8,seconds:90,measure:e=>e.tally.rim},{id:`two-each`,name:`Two of each`,goal:`Two swishes, two off the rim and two off the board`,target:6,seconds:150,measure:e=>Math.min(2,e.tally.swish)+Math.min(2,e.tally.rim)+Math.min(2,e.tally.bank+e.boardLucky)},{id:`long-minute`,name:`Long minute`,goal:`Score 50 points in one minute`,target:50,seconds:60,measure:e=>e.score},{id:`ten-straight`,name:`Ten straight`,goal:`Ten baskets in a row`,target:10,seconds:150,measure:e=>e.streak},{id:`fifteen`,name:`Fifteen straight`,goal:`Fifteen baskets in a row`,target:15,seconds:210,measure:e=>e.streak}],T0=class{mode;challenge;tally={attempts:0,baskets:0,swish:0,rim:0,bank:0,lucky:0};score=0;streak=0;heat=0;bestStreak=0;swishRun=0;boardLucky=0;charged=0;buzzerBeaters=0;elapsed=0;timeLeft=null;shotsLeft=null;overtime=!1;over=!1;won=!1;resting=!1;inFlight=!1;constructor(e,t=null){this.mode=e,this.challenge=t,e===`classic`&&(this.timeLeft=60),e===`precision`&&(this.shotsLeft=10),t?.seconds&&(this.timeLeft=t.seconds),t?.shots&&(this.shotsLeft=t.shots)}tick(e){this.over||this.resting||(this.elapsed+=e,this.timeLeft===null||this.overtime||(this.timeLeft=Math.max(0,this.timeLeft-e),this.timeLeft===0&&(this.inFlight?this.overtime=!0:this.over=!0)))}attempt(){return this.over||this.resting||this.overtime||this.shotsLeft===0?!1:(this.tally.attempts++,this.inFlight=!0,this.shotsLeft!==null&&this.shotsLeft--,!0)}takeBack(){this.inFlight&&(this.inFlight=!1,this.tally.attempts--,this.shotsLeft!==null&&this.shotsLeft++,this.overtime&&(this.over=!0))}shakenIn(){if(this.over||this.resting||this.overtime)return null;let e=+(this.mode===`classic`);return this.score+=e,e}basket(e){if(this.over||!this.inFlight)return null;this.inFlight=!1,this.tally.baskets++,this.tally[e.kind]++,e.kind===`lucky`&&e.boardHits>0&&this.boardLucky++,this.streak++,this.heat+=e.kind===`swish`?2:1,this.swishRun=e.kind===`swish`?this.swishRun+1:0,this.bestStreak=Math.max(this.bestStreak,this.streak);let t,n=0;this.mode===`precision`?t=e.kind===`swish`?3:e.kind===`bank`?2:1:(t=(e.kind===`swish`?3:2)+Math.min(3,Math.floor((this.streak-1)/3)),this.mode===`classic`&&e.kind===`swish`&&!this.overtime&&(n=1,this.timeLeft=Math.min(99,this.timeLeft+n)));let r=this.pay(t);this.score+=r.points;let i=this.overtime;return i&&this.buzzerBeaters++,this.settle(),{...r,kind:e.kind,streak:this.streak,heat:this.heat,bonusSeconds:n,buzzer:i}}miss(e){!this.over&&this.inFlight&&(this.inFlight=!1,this.streak=0,this.heat=0,this.swishRun=0,this.settle())}finish(){this.over=!0}pay(e){return{points:e,coins:0}}settle(){this.challenge&&this.challenge.measure(this)>=this.challenge.target?this.won=this.over=!0:(this.overtime||this.shotsLeft===0)&&(this.over=!0)}get accuracy(){return this.tally.attempts?this.tally.baskets/this.tally.attempts:0}get result(){return this.score}},E0=4,ev=[[0,0],[.15,6],[.21,5],[.26,4.4],[.3,3.8],[.33,3.2],[.33,2.7]],tv=class extends T0{lives=5;constructor(){super(`endless`)}get level(){return Math.max(0,Math.floor((this.tally.baskets-3)/E0)+1)}get slide(){return ev[Math.min(this.level,ev.length-1)]}basket(e){let t=this.level,n=super.basket(e);return n?(this.score=this.tally.baskets,n.points=1,e.kind===`swish`&&this.lives<5&&(this.lives++,n.life=!0),this.level>t&&this.level<ev.length&&(n.faster=this.level),n):null}miss(e){!this.over&&this.inFlight&&(super.miss(e),--this.lives<=0&&(this.over=!0))}},nv={swish:5,lucky:3,bank:4,rim:3},rv=1,iv=15,av=[{id:`orange`,name:`Orange`,edge:`#f0143c`,body:`#ff7a00`,heart:`#ffdf3d`},{id:`blue`,name:`Blue`,edge:`#1430f5`,body:`#0c9dff`,heart:`#a8f4ff`},{id:`green`,name:`Green`,edge:`#00884f`,body:`#1fdc4e`,heart:`#e2ff70`},{id:`pink`,name:`Pink`,edge:`#c4007e`,body:`#ff3fa4`,heart:`#ffd0e6`},{id:`ice`,name:`Ice`,edge:`#2f8fe8`,body:`#7fe6ff`,heart:`#ffffff`},{id:`red`,name:`Red`,edge:`#7d0019`,body:`#ff1f2e`,heart:`#ffb08a`},{id:`lime`,name:`Lime`,edge:`#4f9a00`,body:`#b4f000`,heart:`#fbffb0`},{id:`violet`,name:`Violet`,edge:`#3a0a9e`,body:`#a53dff`,heart:`#f3c6ff`},{id:`sunset`,name:`Sunset`,edge:`#7a1fd0`,body:`#ff4778`,heart:`#ffc23d`},{id:`gold`,name:`Gold`,edge:`#d98200`,body:`#ffc21a`,heart:`#fffbe0`},{id:`blackhole`,name:`Black hole`,edge:`#cdb8ff`,body:`#1d1233`,heart:`#030206`,dark:!0}].map((e,t)=>({...e,rank:t+1,needs:null})),ov=e=>av.find(t=>t.id===e)??av[0],sv=e=>av[Math.min(e,av.length)-1],cv=e=>200*(e-1)**2,lv=e=>e.swish*nv.swish+e.lucky*nv.lucky+e.bank*nv.bank+e.rim*nv.rim,uv=[{id:`purple`,name:`Purple`,needs:null,out:[`#8a4df0`,`#ac7bff`,`#cda8ff`],wall:[`#6a1ce6`,`#8f3bff`,`#b061ff`],ground:`#cf9a5f`,zone:`#6a22d8`,wood:!0,line:`#3c109a`,panel:`#3d1090`,shade:`#4a129c`,button:`#ff2f92`,edge:`#b3125f`},{id:`teal`,name:`Teal`,needs:null,out:[`#7fb0ab`,`#a3cbc3`,`#b9d8cd`],wall:[`#a9dcd4`,`#c6ebe2`,`#e2f7ee`],ground:`#343746`,zone:`#3d9be0`,line:`#336b6b`,panel:`#1c5552`,shade:`#2f6663`,button:`#f4511e`,edge:`#a8320c`},{id:`blue`,name:`Blue`,needs:`warm`,out:[`#4b8df0`,`#7fb4ff`,`#b0d3ff`],wall:[`#1f6be8`,`#3f8dff`,`#74b2ff`],ground:`#1b2c5c`,zone:`#ffc93a`,line:`#123c94`,panel:`#123a8a`,shade:`#123f9c`,button:`#ff2f92`,edge:`#b3125f`},{id:`red`,name:`Red`,needs:`handful`,out:[`#ee6a6a`,`#ff9a94`,`#ffc4bd`],wall:[`#d4202f`,`#ec3c46`,`#fb6d6c`],ground:`#3a1c28`,zone:`#ff8d80`,line:`#7d101c`,panel:`#82141f`,shade:`#86121e`,button:`#2f6bff`,edge:`#1a41ad`},{id:`green`,name:`Green`,needs:`hat`,out:[`#4fc08a`,`#86dcae`,`#b9efcf`],wall:[`#12a061`,`#2fc27d`,`#66dba2`],ground:`#173a33`,zone:`#ffcf3a`,line:`#0c5c39`,panel:`#0e5638`,shade:`#0d633d`,button:`#ff2f92`,edge:`#b3125f`},{id:`pink`,name:`Pink`,needs:`quarter`,out:[`#ff86bd`,`#ffadd3`,`#ffd0e5`],wall:[`#ff4b9f`,`#ff76b8`,`#ffa3d0`],ground:`#46204a`,zone:`#8b3dff`,line:`#a01d62`,panel:`#93195a`,shade:`#a31f66`,button:`#6a24e8`,edge:`#4312a0`},{id:`yellow`,name:`Yellow`,needs:`century`,out:[`#ffd75e`,`#ffe48e`,`#fff0bd`],wall:[`#ffbe1a`,`#ffcf45`,`#ffe07d`],ground:`#3b3040`,zone:`#2f8fe0`,line:`#9a6500`,panel:`#6b4300`,shade:`#a86800`,button:`#ff2f92`,edge:`#b3125f`},{id:`black`,name:`Black`,needs:`double`,out:[`#4a4d5a`,`#62667a`,`#80859a`],wall:[`#23252e`,`#30333f`,`#414555`],ground:`#15161c`,zone:`#ff2f92`,line:`#0c0d12`,panel:`#1b1d25`,shade:`#0b0c10`,button:`#ff2f92`,edge:`#b3125f`}],dv=[{id:`match`,name:`As theme`,needs:null,ground:null},{id:`walnut`,name:`Walnut`,needs:null,rank:3,ground:`#70432a`,wood:!0},{id:`maple`,name:`Maple`,needs:null,rank:7,ground:`#ecd2a4`,wood:!0},{id:`painted`,name:`Painted red`,needs:`power3`,ground:`#d3323a`,zone:`#8c1420`},{id:`street`,name:`Street court`,needs:null,rank:10,ground:`#3c3d3f`,zone:`#e8b21c`,photo:{tiles:2,lines:`#f4efe2`}},{id:`planks`,name:`Old planks`,needs:null,rank:13,ground:`#54402f`,photo:{tiles:1.5,lines:`#fff3d8`}},{id:`desert`,name:`Desert`,needs:null,rank:16,ground:`#d59a63`,zone:`#b4432a`,photo:{tiles:1.5,lines:`#fff6e6`}},{id:`pool`,name:`Pool tiles`,needs:`dry`,ground:`#2fb8de`,photo:{tiles:2,lines:`#ffffff`}},{id:`steel`,name:`Steel plate`,needs:`thunder`,ground:`#6d7a7a`,zone:`#ffc21f`,photo:{tiles:2,lines:`#ffffff`}},{id:`logs`,name:`Log slices`,needs:`hundred`,ground:`#c98a45`,photo:{tiles:1.6,lines:`#ffffff`}}],fv=new Map,pv=[{id:`clear`,name:`Clear`,needs:null,tint:null},{id:`blue`,name:`Blue`,needs:null,rank:4,tint:`#2f8dff`},{id:`pink`,name:`Pink`,needs:null,rank:8,tint:`#ff4fa8`},{id:`gold`,name:`Gold`,needs:null,rank:12,tint:`#ffb81f`},{id:`green`,name:`Green`,needs:`power5`,tint:`#1fdc6a`}],mv=[{id:`none`,name:`None`,needs:null,view:[]},{id:`beach`,name:`Beach`,needs:`seaside`,view:[`#6fb1ea`,`#a9dcf0`,`#c9ecf4`,`#17a3a6`,`#d9efe9`,`#dcab66`,`#dcab66`]},{id:`forest`,name:`Forest`,needs:`woodland`,view:[`#e9f3c4`,`#a9c46a`,`#6f8a3c`,`#4f6a2a`,`#5c7a22`,`#5a4a26`]},{id:`roof`,name:`City Roof`,needs:`rooftop`,view:[`#1d1b3a`,`#2a2450`,`#4a2f86`,`#7a4a6a`,`#5a3b34`,`#4a3a34`]},{id:`moon`,name:`Moon`,needs:`liftoff`,view:[`#0b0b16`,`#14122a`,`#1c1838`,`#2a2a34`,`#8a8883`,`#6f6c68`]}],hv=[{id:`clear`,name:`See-through`,needs:null,solid:!1},{id:`theme`,name:`Theme colour`,needs:null,solid:!0}],gv=[{id:`white`,name:`White`,needs:null,colour:`#fffaf5`,frame:`#ff2f92`},{id:`blue`,name:`Blue`,needs:null,win:`rattle`,colour:`#2673f0`,frame:`#ffffff`},{id:`green`,name:`Green`,needs:null,win:`one-of-each`,colour:`#17a566`,frame:`#ffffff`},{id:`purple`,name:`Purple`,needs:null,win:`last-second`,colour:`#6a2bd9`,frame:`#ffd23e`},{id:`red`,name:`Red`,needs:null,win:`quick-start`,colour:`#dc2833`,frame:`#ffffff`},{id:`yellow`,name:`Yellow`,needs:null,win:`big-score`,colour:`#ffc21f`,frame:`#1f2026`},{id:`pink`,name:`Pink`,needs:null,win:`silky`,colour:`#ff62a8`,frame:`#ffffff`},{id:`wood`,name:`Plywood`,needs:null,win:`carpenter`,colour:`#d3a266`,frame:`#ffffff`,finish:`wood`},{id:`black`,name:`Black`,needs:null,win:`ten-straight`,colour:`#22232a`,frame:`#ff7a1c`},{id:`orange`,name:`Orange`,needs:null,win:`rim-run`,colour:`#ff7a1c`,frame:`#ffffff`},{id:`teal`,name:`Teal`,needs:null,win:`two-each`,colour:`#12b3a6`,frame:`#fff3c4`},{id:`gold`,name:`Gold`,needs:null,win:`long-minute`,colour:`#d9a12c`,frame:`#4a1a3a`},{id:`glass`,name:`Real glass`,needs:`slam`,colour:`#d5efee`,frame:`#ffffff`,finish:`glass`}],_v={beach:[`sand.jpg`,`sand-n.jpg`],forest:[`leaves.jpg`,`leaves-n.jpg`,`moss.jpg`,`forest.jpg`,`fern.webp`],roof:[`pebbles.jpg`,`pebbles-n.jpg`,`city.jpg`,`bulb.jpg`],moon:[`dust.jpg`,`moon.jpg`]},vv=globalThis.early??{},yv=e=>(vv[e]||(vv[e]=new Image,vv[e].src=`./places/${e}`),vv[e]);function bv(e){_v[e]?.forEach(yv)}async function xv(e,t=!0){let n=yv(e);try{await n.decode()}catch(t){throw delete vv[e],t}let r=new ir(n);return t&&(r.colorSpace=gt),r.wrapS=r.wrapT=lr,r.anisotropy=8,r.needsUpdate=!0,r}var U={top:2.17,floor:-2.17,depth:2.12,flare:.04,corner:.26,home:2.78,homeZ:-.4},Sv=e=>1-U.flare*Math.min(0,e),Cv=.22,W={x:0,y:.12,z:-1.48},wv=.35,Tv=wv,Ev=.4,ey=.045,ty={x:0,z:-1.96,halfDepth:.045},ny=[[-.24,-.15],[.24,-.15],[.68,.03],[.72,.1],...Array.from({length:25},(e,t)=>{let n=t/24*Math.PI;return[.72*Math.cos(n),.5+.55*Math.sin(n)]}),[-.72,.1],[-.68,.03]],ry={center:{x:0,y:.12,z:-1.88},half:{x:.09,y:.04,z:.06}},iy=.42,ay={tip:.42,root:-.72,z:.45,mid:-.86,stand:.3,home:-.6};function oy(e,t){let n=Math.max(0,e-ay.root),r=Math.max(.5,t-ay.root);return n<r?n*n*(3*r-n)/(2*r**3):(3*n-r)/(2*r)}var sy={foot:.54,deep:.54,shallow:.16},cy={y:-.55,z:-1.5,r:.2},ly={low:-.3,high:.2,over:.36},uy=.12/Cv,dy=9.81/uy,fy=.035/uy,py=1/240,my=.085,hy=()=>(Tv*Tv+my*my)/(2*my),gy=48,_y=Math.PI*2,vy=.0026,yy=.017,by=.03,xy=class{pos=new Float32Array(gy*3);prev=new Float32Array(gy*3);rest=new Float32Array(gy*3);links;g=[0,0,0];lengths;touching=0;grasp=0;energy=0;constructor(){let e=[];for(let t=0;t<5;t++)for(let n=0;n<8;n++){let r=t%2==0?(n+8-1)%8:(n+1)%8;e.push(t*8+n,(t+1)*8+n),e.push(t*8+n,(t+1)*8+r)}this.links=new Uint16Array(e),this.lengths=new Float32Array(e.length/2),this.hang()}hang(){for(let e=0;e<6;e++){let t=e/5,n=(Tv-ey)*(1-t)+.15*Tv/wv*t-.03*Math.sin(Math.PI*t);for(let r=0;r<8;r++){let i=(r+e%2*.5)/8*_y,a=(e*8+r)*3;this.rest[a]=Math.cos(i)*n,this.rest[a+1]=W.y-ey*.6-t*iy,this.rest[a+2]=W.z+Math.sin(i)*n}}this.pos.set(this.rest),this.prev.set(this.rest);let{links:e}=this;for(let t=0;t<this.lengths.length;t++){let n=e[t*2]*3,r=e[t*2+1]*3;this.lengths[t]=Math.hypot(this.rest[n]-this.rest[r],this.rest[n+1]-this.rest[r+1],this.rest[n+2]-this.rest[r+2])}}step(e,t,n,r){let{pos:i,prev:a,rest:o}=this,s=py*py,c=0,l=this.g;l[0]=e,l[1]=t+dy,l[2]=n;for(let e=24;e<gy*3;e+=3)for(let t=0;t<3;t++){let n=i[e+t],r=o[e+t]-n;c+=Math.abs(r);let u=(n-a[e+t])*.985;a[e+t]=n,i[e+t]=n+u+(r*130+l[t]*.55)*s}this.energy=c/gy;for(let e=0;e<3;e++)for(let e=0;e<this.lengths.length;e++){let t=this.links[e*2]*3,n=this.links[e*2+1]*3,r=i[n]-i[t],a=i[n+1]-i[t+1],o=i[n+2]-i[t+2],s=Math.hypot(r,a,o)||1e-6,c=s>this.lengths[e]?.8:.12,l=(s-this.lengths[e])/s*c,u=t<24,d=u?0:.5,f=u?1:.5;i[t]+=r*l*d,i[t+1]+=a*l*d,i[t+2]+=o*l*d,i[n]-=r*l*f,i[n+1]-=a*l*f,i[n+2]-=o*l*f}this.collide(r)}collide(e){let{pos:t}=this,n=Cv+yy;this.touching=this.grasp=0;let r=e.px,i=e.py-(W.y-iy/2),a=e.pz-W.z;if(r*r+i*i+a*a>1.1*1.1)return;let o=0,s=0,c=0;for(let r=24;r<gy*3;r+=3){let i=t[r]-e.px,a=t[r+1]-e.py,l=t[r+2]-e.pz,u=i*i+a*a+l*l;if(u>=n*n)continue;let d=Math.sqrt(u)||1e-6,f=(n-d)/d;t[r]+=i*f,t[r+1]+=a*f,t[r+2]+=l*f,o-=i*f,s-=a*f,c-=l*f,this.touching++}if(!this.touching)return;let l=vy/py,u=o*l,d=s*l,f=c*l,p=Math.hypot(u,d,f),m=Math.hypot(e.vx,e.vy,e.vz),h=Math.min(.16,m*.05);if(p>h){let e=h/p;u*=e,d*=e,f*=e}e.vy<0&&e.vy>-1.2&&(d=Math.min(d,0));let g=e.vx*e.vx+e.vz*e.vz,_=u*e.vx+f*e.vz,v=e.py<W.y&&r*r+a*a<Tv*Tv;this.grasp=v?Math.min(1,this.touching/4)*py/by:0;let y=Math.max(-1,(g>1e-8?Math.min(0,_/g):0)-this.grasp);e.vx+=e.vx*y,e.vy+=d,e.vz+=e.vz*y}},Sy={shell:{restitution:.767,friction:.55},rim:{restitution:.767,friction:.5},board:{restitution:.75,friction:.6},ice:{restitution:.5,friction:.05}},G=py,Cy=.33,wy=14,Ty=ty.z+ty.halfDepth,Ey=20,e2=()=>Ey*(W.z-Ty)**2,t2=()=>Ey*Tv**2,n2=1900,r2=13,i2=2/3*Cv*Cv,a2=.4,o2=.4,s2=.015,c2=2.5,l2=.9,u2=2.5,d2=6,f2=3,p2=.8,m2=.324*Math.PI*.12**2/.62*uy,h2=.25,g2=36,_2=3,v2=4*Math.PI,y2=-.62,b2=7,x2=26,S2=.45,C2=14,w2=4,T2=16,E2=.75,e4=e=>Math.max(0,(e-ay.root)/-ay.root),t4=.1,n4={pull:6,slow:1.5},r4={pull:10,slow:2.5},i4=13,a4=1.6,o4={air:1.15,next:2.1},s4={all:.32,near:1,net:24},c4=6,l4={deep:Cv*.85,drag:3.2},u4=class{pos=new I(0,U.floor+Cv,U.homeZ);vel=new I;spin=new I;rot=new F;net=new xy;field=new I(0,-dy,0);turn=new I;twist=new I;turning=0;onImpact=null;onStep=null;grounded=!1;rollSpeed=0;time=0;prevPos=new I().copy(this.pos);prevRot=new F;rim={pitch:0,roll:0,pitchV:0,rollV:0};reach=0;reachGoal=0;rate=0;swingAt=0;hoopV=0;hoopA=0;lately=new I;still=0;leaning=0;shot=!1;steer=1;accumulator=0;scoop=null;thrust=null;wind=0;get gust(){return this.wind*(.8+.2*Math.sin(this.time*1.3)*Math.sin(this.time*.47+1))}popped=null;jet=new I;pop(){this.popped=0,this.shot=!1,this.scoop=this.thrust=null,this.jet.set(Math.random()<.5?-.6:.6,1,.1)}get limp(){return this.popped===null?0:Math.min(1,this.popped/o4.air)**.8}lose(){let{pos:e,vel:t,spin:n,jet:r,tmp:i}=this,a=this.popped+=G;if(a>o4.next)this.popped=null,this.prevPos.copy(e.set(0,U.top-Cv-.05,U.homeZ)),t.set(0,-1,0),n.set(1,0,0);else if(a<o4.air){let o=75*(1-.55*a/o4.air);r.applyAxisAngle(i.set(.2,.3,1).normalize(),(9+7*Math.sin(a*9))*G),e.y>W.y-.6&&(r.y=-Math.abs(r.y)),e.y<U.floor+.22+.05&&(r.y=Math.abs(r.y)+.2),Math.abs(e.x)>.6&&(r.x=-Math.sign(e.x)*Math.abs(r.x)),r.z=(-.5-e.z)*1.5,r.normalize(),t.addScaledVector(r,o*G).multiplyScalar(1-7*G),n.set(3,9,14)}else t.x*=1-8*G,t.z*=1-8*G,this.grounded&&(t.y=Math.min(0,t.y)),n.multiplyScalar(1-9*G)}lid=!1;breakLid(e){this.lid=!1,this.vel.y=-Math.max(1.5,e*.5)}springy=!1;sunk=0;quiet=!1;open=!1;lost=!1;afloat=!1;water=0;drowned=!1;onLost=null;onWater=null;push=1;n=new I;t=new I;arm=new I;tmp=new I;dq=new F;netBall={px:0,py:0,pz:0,vx:0,vy:0,vz:0};launch(e,t=.06){if(typeof e==`function`){if(this.pos.z<y2&&(this.springy||this.pos.y<U.floor+1)){this.scoop=e,this.thrust=null;return}e=e(this.pos,this.vel)}this.scoop=null,this.shot=!0,this.steer=0,this.thrust={target:e.clone().clampLength(0,wy),left:t}}get launching(){return this.thrust!==null||this.scoop!==null}get supported(){return this.leaning>.5}slideHoop(e,t){this.reachGoal=Math.min(e,Cy),t>0&&(this.rate=2*Math.PI/t)}centreHoop(){this.reach=this.reachGoal=this.swingAt=this.hoopV=this.hoopA=W.x=0}moveHoop(){if(this.reach===0&&this.reachGoal===0)return;if(this.reach+=(this.reachGoal-this.reach)*(G/1.2),this.reachGoal===0&&this.reach<.002){this.centreHoop();return}this.swingAt+=this.rate*G;let e=this.reach*Math.sin(this.swingAt),t=(e-W.x)/G;this.hoopA=(t-this.hoopV)/G,this.hoopV=t,W.x=e}fromHoop(e){let{x:t}=W,n=this.hoopV;this.pos.x-=t,this.vel.x-=n;let r=e();return this.pos.x+=t,this.vel.x+=n,r}setPlank(e){let t=e||this.springy||this.open;this.springy=e,this.popped=null,this.quiet=this.open=this.lost=this.afloat=this.drowned=!1,this.water=ly.low,this.sunk=0;let{pos:n}=this;t&&(n.set(0,U.floor+ay.stand+Cv+.4,e?ay.home:U.homeZ),this.prevPos.copy(n),this.vel.set(0,0,0),this.scoop=this.thrust=null)}shatter(){this.open=!0,this.shot=!1,this.scoop=this.thrust=null,this.vel.multiplyScalar(.35)}throwBack(){this.lost=this.afloat=this.shot=!1,this.scoop=this.thrust=null,this.toss(c4)}toss(e){let{pos:t,vel:n}=this,r=Math.max(-e*e/(2*dy),t.y-(U.floor+ay.stand+Cv)),i=(e+Math.sqrt(Math.max(0,e*e+2*dy*r)))/dy;n.set(-t.x/i,e,(ay.home-t.z)/i)}frozen=0;freeze(e){this.frozen=e,this.scoop=this.thrust=null}kick(e){this.vel.add(e).clampLength(0,wy)}rattle(e,t,n=Math.random){let r=()=>(n()-.5)*2;this.scoop=this.thrust=null,this.shot=!1,this.tmp.copy(e).multiplyScalar(4+t*6),this.tmp.x+=r()*(1+t*3),this.tmp.y+=(1+t*3)*(.6+r()),this.tmp.z+=r()*(1+t*2),this.kick(this.tmp),this.spin.x+=r()*14*t,this.spin.y+=r()*14*t,this.spin.z+=r()*14*t}advance(e){for(this.accumulator+=Math.min(e,.1);this.accumulator>=G;)this.step(),this.accumulator-=G;return this.accumulator/G}swing(){let{turn:e,tmp:t,arm:n}=this;n.crossVectors(e,this.pos),t.crossVectors(e,n).add(n.crossVectors(this.twist,this.pos)),this.vel.addScaledVector(t.multiplyScalar(-this.turning*fy*_2).clampLength(0,g2),G)}step(){let{pos:e,vel:t,spin:n}=this;if(this.prevPos.copy(e),this.prevRot.copy(this.rot),this.frozen>0){this.frozen=Math.max(0,this.frozen-G),t.set(0,0,0),n.set(0,0,0),this.time+=G;return}if(e.y<U.floor-6){t.set(0,0,0),this.time+=G;return}this.popped!==null&&this.lose(),t.addScaledVector(this.field,G),this.turning>0&&this.swing();let r=this.wind>0?this.gust:0;if(r>0&&!this.grounded&&(t.x+=r*(s4.all+s4.near*Math.exp(-((e.y-cy.y)**2+(e.z-cy.z)**2)/.35)*Math.max(0,1-(e.x+1)/1.6))*G),this.shot||this.springy||e.y>W.y-.22)this.steer=0;else{this.steer=Math.min(1,this.steer+G/.1);let{x:e,z:n}=this.field,r=1.5*this.steer*G;t.x+=e*r*Math.min(1,Math.abs(e)/d2),t.z+=n*r*Math.min(1,Math.abs(n)/d2)}if(this.scoop&&(t.z+=(b2-t.z)*Math.min(1,G/.03),t.x*=1-G/.05,e.z>=y2&&this.launch(this.scoop(e,t))),this.thrust){let e=this.thrust,r=Math.min(1,G/Math.max(e.left,G));this.tmp.copy(e.target).sub(t).multiplyScalar(r),t.add(this.tmp),e.left-=G,e.left<=0&&(this.thrust=null,n.set(t.z<0?v2:-v2,0,0))}if(e.y>W.y&&(this.dropped=!0),this.springy&&!this.lost&&!this.shot&&!this.launching&&this.sunk===0){let{pull:n,slow:r}=this.open?r4:n4;t.x-=(e.x*n+t.x*r)*G;let i=ay.home-e.z;t.z+=(i<0?i*n:this.dropped&&e.y<W.y?Math.min(.75,i)*i4:0)*G-t.z*r*G}t.multiplyScalar(1-m2*t.length()*G).clampLength(0,wy),n.multiplyScalar(1-h2*G),e.addScaledVector(t,G);let{rim:i}=this;i.pitchV+=(-i.pitch*n2-i.pitchV*r2)*G,i.rollV+=(-i.roll*n2-i.rollV*r2)*G,i.pitch+=i.pitchV*G,i.roll+=i.rollV*G,this.moveHoop(),this.grounded=!1;let a=0;for(let e=0;e<3;e++){let e=this.fromHoop(this.hitHoop),t=this.hitRoom(),n=this.hitFloor();if(t&&(a=1),!(e||t||n))break}if(this.leaning+=(a-this.leaning)*(G/.05),this.lately.lerp(this.field,G/.25),this.still=this.lately.distanceTo(this.field)>p2?0:Math.min(1,this.still+G/.5),this.grounded){let r=u2*Math.max(0,-this.field.y)/U.home*G,i=this.field.x*(1+1.5*this.steer*Math.min(1,Math.abs(this.field.x)/d2))*G;e.x*i>0&&(t.x-=Math.sign(i)*Math.min(Math.abs(i),Math.abs(e.x)*r)),t.z-=(e.z-U.homeZ)*r;let a=t.length(),o=s2*Math.max(0,-this.field.y)/Math.max(a,.05),s=1-Math.min(.5,(o+c2*Math.exp(-((a/l2)**2))+f2*this.still**2)*G);t.multiplyScalar(s),n.multiplyScalar(s)}this.rollSpeed=this.grounded?t.length():0,this.open||this.stepNet(r);let o=n.length();o>1e-5&&(this.dq.setFromAxisAngle(this.tmp.copy(n).divideScalar(o),o*G),this.rot.premultiply(this.dq).normalize()),this.time+=G,this.onStep?.(this,G)}stepNet(e){let{pos:t,vel:n}=this,r=this.netBall;r.px=t.x-W.x,r.py=t.y,r.pz=t.z,r.vx=n.x-this.hoopV,r.vy=n.y,r.vz=n.z,this.net.step(this.field.x-this.hoopA+e*s4.net*(.75+.25*Math.sin(this.time*5.1)),this.field.y,this.field.z,r),this.spin.multiplyScalar(1-this.net.grasp),n.set(r.vx+this.hoopV,r.vy,r.vz)}hitRoom(){if(this.open)return!1;let e=!1,t=0-Cv;this.pos.z>t&&(this.resolve(`shell`,this.n.set(0,0,-1),this.pos.z-t),e=!0);let n=U.corner,{x:r,y:i,z:a}=this.pos,o=Sv(a)-n,s=Math.max(-o,Math.min(o,r)),c=Math.min(U.top-n,i),l=Math.max(-U.depth+n,a);this.n.set(s-r,c-i,l-a);let u=this.n.length();return u<=n-.22?e:(this.n.divideScalar(u),this.n.z-=U.flare*Math.abs(this.n.x),this.resolve(`shell`,this.n.normalize(),u-(n-Cv)),!0)}hitFloor(){let e=U.floor+Cv-this.pos.y;if(this.springy){let{pos:t}=this,n=U.floor+ay.stand,r=t.x-ay.tip,i=Math.abs(t.z-ay.mid)-ay.z;return!this.lost&&!this.drowned&&r<t4&&i<t4&&Math.abs(t.x)<Sv(t.z)&&(this.sunk>0||t.y>n-.15)?this.sinkIn(n+Cv-t.y):(this.sunk=0,!this.lost&&(this.vel.y<=0&&t.y<n+.22*.8||this.drowned&&e+this.water>0)&&(this.lost=!0,this.shot=!1,this.scoop=this.thrust=null,this.onLost?.()),this.lost&&this.fall(e+this.water,r>i))}return this.open&&(Math.abs(this.pos.x)>Sv(this.pos.z)||this.pos.z>0||this.pos.z<-U.depth)?this.hitTable():e<=0?!1:(this.resolve(`shell`,this.n.set(0,1,0),e),this.grounded=!0,!0)}hitTable(){let e=U.floor-sy.foot+Cv-this.pos.y;return e<=0||e>1?!1:(this.resolve(`shell`,this.n.set(0,1,0),e),!0)}fall(e,t){let{pos:n,vel:r}=this;if(this.pushed===this.time)return!1;this.pushed=this.time;let i=n.z-ay.mid;if((t?n.x-ay.tip:Math.abs(i)-ay.z)<.22&&!this.drowned&&n.y>U.floor+ay.stand-.22){let e=t?1:Math.sign(i)||1;t?r.x=Math.max(r.x,a4):r.z=Math.max(r.z*e,a4)*e}if(e<=0)return!1;this.afloat||(this.afloat=!0,this.onWater?.());let a=l4.drag*G;return r.x-=r.x*a,r.z-=r.z*a,r.y+=dy*G*Math.min(2*Cv,e)/l4.deep-r.y*a,this.spin.multiplyScalar(1-a*.5),!1}sinkIn(e){let{vel:t,pos:n}=this;if(e<=0)return this.sunk=0,!1;if(this.quiet)return this.resolve(`shell`,this.n.set(0,1,0),e),t.x-=(n.x*6+t.x*3)*G,t.z-=((n.z-ay.home)*6+t.z*3)*G,!1;if(this.sunk===0){if(t.y>0)return!1;let e=Math.max(.5,-t.y),r=(e=>Math.sqrt(2*dy*Math.max(.35,W.y-.65-U.floor-ay.stand-Cv))*(.72+.28*Math.min(1.35,e4(e))))(n.x);this.push=(r+(e-r)*S2)/e,this.launching||(this.shot=!1),this.onImpact?.({surface:`shell`,speed:e,normal:new I(0,1,0),point:new I(n.x,U.floor+ay.stand,n.z)})}return this.sunk=e,this.dropped=!1,this.pushed===this.time||(this.pushed=this.time,t.y+=((e=>x2*(1+.9*Math.max(0,1-e4(e))))(n.x)**2*e*(t.y>0?this.push**2:1)+dy)*G,t.x+=(-n.x*C2*.5-t.x*w2)*G,t.z+=((ay.home-n.z)/E2-t.z)*T2*G),!1}pushed=-1;dropped=!1;hitHoop=()=>{if(this.open)return!1;let e=this.hitBoard(),t=this.hitNeck(),n=this.hitRim(),r=this.lid&&this.hitLid(),i=e||t||n||r,{pos:a,vel:o}=this;return i&&this.lid&&a.y>W.y&&Math.hypot(a.x,a.z-W.z)<Tv+.22&&(o.z+=((o.length()<1.5?22:4)+Math.max(0,-this.field.z))*G),i};hitRim(){let e=this.pos.x,t=this.pos.z-W.z,n=Math.hypot(e,t);if(n<1e-6)return!1;let r=e/n*Tv,i=W.z+t/n*Tv,a=i-Ty;this.n.set(this.pos.x-r,this.pos.y-W.y+this.rim.pitch*a+this.rim.roll*r,this.pos.z-i);let o=this.n.length(),s=Cv+ey-o;return s<=0||o<1e-6?!1:(this.hitGivingRim(this.n.divideScalar(o),s,a,r),!0)}hitLid(){let e=hy(),t=this.pos.x,n=this.pos.z-W.z,r=W.z-Ty;this.n.set(t,this.pos.y-(W.y+my-e-this.rim.pitch*r),n);let i=this.n.length(),a=i-e;return Math.abs(a)>=.22||Math.hypot(t,n)/i>Tv/e?!1:(this.n.multiplyScalar(Math.sign(a)/i),this.hitGivingRim(this.n,Cv-Math.abs(a),r,t,`ice`),!0)}hitNeck(){let{center:e,half:t}=ry,n=(e,t,n)=>Math.max(t-n,Math.min(t+n,e));return this.hitSolid(n(this.pos.x,e.x,t.x),n(this.pos.y,e.y,t.y),n(this.pos.z,e.z,t.z),`rim`)}hitBoard(){let{x:e,y:t,z:n}=this.pos;if(n>ty.z+ty.halfDepth+.22)return!1;let r=e,i=t,a=1/0,o=!0;for(let n=0;n<ny.length;n++){let[s,c]=ny[n],[l,u]=ny[(n+1)%ny.length],d=l-s,f=u-c;if(d*(t-c)-f*(e-s)>=0)continue;o=!1;let p=Math.max(0,Math.min(1,((e-s)*d+(t-c)*f)/(d*d+f*f))),m=s+d*p,h=c+f*p,g=(e-m)**2+(t-h)**2;g<a&&(a=g,r=m,i=h)}o&&(r=e,i=t);let s=Math.max(ty.z-ty.halfDepth,Math.min(ty.z+ty.halfDepth,n));return this.hitSolid(r,i,s,`board`)}hitSolid(e,t,n,r){this.n.set(this.pos.x-e,this.pos.y-t,this.pos.z-n);let i=this.n.length();return i>=.22||i<1e-6?!1:(this.resolve(r,this.n.divideScalar(i),Cv-i),!0)}hitGivingRim(e,t,n,r,i=`rim`){let{rim:a,vel:o}=this,s=a.pitchV*n+a.rollV*r,c=e.y*e.y*(n*n/e2()+r*r/t2());o.y+=s;let l=this.resolve(i,e,t,1/(1+c));o.y-=s,a.pitchV+=l*e.y*n/e2(),a.rollV+=l*e.y*r/t2()}resolve(e,t,n,r=1){let{vel:i,spin:a}=this,o=Sy[e];this.pos.addScaledVector(t,n);let s=i.dot(t);if(s>=0)return 0;let c=-s;this.launching||(this.shot=!1);let l=(1+(c<o2?0:o.restitution))*c*r;i.addScaledVector(t,l),this.arm.copy(t).multiplyScalar(-Cv),this.t.crossVectors(a,this.arm).add(i),this.t.addScaledVector(t,-this.t.dot(t));let u=this.t.length();if(u>1e-6){this.t.divideScalar(u);let e=-Math.min(o.friction*l,a2*u);i.addScaledVector(this.t,e),a.addScaledVector(this.tmp.crossVectors(this.arm,this.t),e/i2)}return c>=o2&&this.onImpact&&this.onImpact({surface:e,speed:c,normal:t.clone(),point:this.pos.clone().addScaledVector(t,-Cv)}),l}},d4={low:{side:.3,power:0},medium:{side:.55,power:.15},high:{side:.88,power:.55},magnet:{side:1,power:.8}},f4=W.y+1.6,p4=.06,m4=1.5,h4=1.5;function g4(e,t,n,r){let i=1/120;for(let a=0;a<2.5;a+=i){let o=1-m2*t.length()*i;if(t.addScaledVector(n,i).multiplyScalar(o),e.addScaledVector(t,i),t.y<0&&e.y<=r)return a}return null}var _4=new I;function v4(e,t,n,r,i,a=_4){let o=d4[i],s=Math.max(7,-t.y),c=Math.max(.15,n*.9)**.38;c>1&&(c=1+(c-1)*1.2),c=Math.min(1.4,1+(c-1)*(1-o.power));let l=new I(0,Math.sqrt(2*s*Math.max(.12,f4-e.y)),0),u=new I,d=new I,f=()=>u.copy(e).addScaledVector(d.copy(a).add(l),p4/2)&&d.copy(l);for(let e=0;e<3;e++)f(),g4(u,d,t,1/0),l.y=Math.max(2,l.y+(f4-u.y)*s/l.y);l.y*=c;let p=1+(c-1)*(c>1?m4:h4),m=e.z+(W.z-e.z)*p;for(let e=0;e<3;e++){f();let e=g4(u,d,t,W.y)??.9*c;l.x+=(W.x-u.x)/(e+p4/2),l.z+=(m-u.z)/(e+p4/2)}return l.x=l.x*o.side+r*2.2,l}var y4=[{id:`juice`,name:`Juice Bottle`,needs:`thirst`,hint:`It fills up as you get closer to your next rank.`},{id:`globe`,name:`Snow Globe`,needs:`flurry`,hint:`Shake your phone to make it snow. Spin it with a finger.`},{id:`bottle`,name:`Ship in a Bottle`,needs:`voyage`,place:`beach`,hint:`Tilt your phone to make waves. Spin it with a finger.`},{id:`marbles`,name:`Marble Bottle`,needs:`lost`,hint:`Tilt your phone to roll them, or turn the bottle with a finger.`},{id:`hourglass`,name:`Hourglass`,needs:`time`,hint:`The sand runs for one minute. Turn it over to start again.`},{id:`lava`,name:`Lava Lamp`,needs:`heat`,place:`roof`,hint:`Watch the wax rise and sink. Shake it to break it up.`},{id:`eight`,name:`Mystery 8 Ball`,needs:`lucky`,hint:`Ask it a question, then shake your phone for the answer.`},{id:`jungle`,name:`Jungle Globe`,needs:`expedition`,place:`forest`,hint:`Shake your phone to make the leaves fly. Spin it with a finger.`},{id:`earth`,name:`The Earth`,needs:`homesick`,place:`moon`,hint:`Shake your phone to blow the clouds away. Spin it with a finger.`},{id:`balloon`,name:`Balloon`,needs:`popper`,hint:`Pull the thread, tilt your phone to make it drift, or tap the balloon to pop it.`}],b4=[{name:`Orange`,light:`#ff9a1a`,deep:`#ee5200`},{name:`Strawberry`,light:`#ff5678`,deep:`#c50d34`},{name:`Lime`,light:`#b4ec2f`,deep:`#4c9a10`},{name:`Blueberry`,light:`#5f86ff`,deep:`#2430b4`},{name:`Pineapple`,light:`#ffe23a`,deep:`#e0a400`},{name:`Watermelon`,light:`#ff7a6b`,deep:`#dd2440`},{name:`Kiwi`,light:`#7fd64a`,deep:`#2f7a1c`},{name:`Peach`,light:`#ffb98a`,deep:`#f0703c`},{name:`Grape`,light:`#c07bff`,deep:`#6a1fb8`}],x4=e=>b4[(e-1)%b4.length],S4=-.82,C4=[[-.6,.75],[.6,.75],[-.56,1.2],[.56,1.2]],w4=[`coin`,`coin`,`coin`,`clock`,`clock`,`clock`,`star`,`star`,`star`,`gift`],T4=2.5,E4=[3,6],e3=class{all=[];wait=T4;made=0;random;constructor(e){this.random=e}clear(){this.all.length=0,this.wait=T4}tick(e,t){for(let t=this.all.length-1;t>=0;t--)(this.all[t].left-=e)<=0&&this.all.splice(t,1);if(this.all.length>=(t?2:1)||(this.wait-=e)>0)return;this.wait=(E4[0]+this.random()*(E4[1]-E4[0]))/(t?2:1);let n=C4.filter(([e])=>!this.all.some(t=>Math.sign(t.x)===Math.sign(e))),[r,i]=n[Math.floor(this.random()*n.length)];this.all.push({id:++this.made,kind:w4[Math.floor(this.random()*w4.length)],x:r,y:i,left:8})}touched(e){return this.all.find(t=>Math.hypot(e.x-t.x,e.y-t.y,(e.z- -.82)*.25)<.373)??null}take(e){let t=this.all.indexOf(e);return t>=0&&this.all.splice(t,1),t>=0}},t3=[{id:`time`,name:`+10 seconds`,line:`More time next round`,price:250},{id:`hot`,name:`Hot start`,line:`+2 a basket until you miss`,price:200},{id:`double`,name:`Double coins`,line:`Every basket pays twice`,price:200},{id:`chance`,name:`Second chance`,line:`One miss costs you nothing`,price:150},{id:`rim`,name:`Bigger rim`,line:`A wider hoop next round`,price:500},{id:`magnet`,name:`Magnet ball`,line:`Shots bend to the hoop`,price:600},{id:`gold`,name:`Golden ball`,line:`3 baskets count double`,price:400},{id:`swish`,name:`Swish clock`,line:`Every swish adds 2 seconds`,price:300},{id:`late`,name:`Last chance`,line:`5 more seconds when time runs out`,price:350},{id:`freeze`,name:`Steady hoop`,line:`The hoop stands still`,price:350},{id:`rain`,name:`Prize rain`,line:`Twice as many prizes in the air`,price:250},{id:`board`,name:`Board bonus`,line:`+3 for a shot off the board`,price:150}],n3=4,r3=3,i3=3,a3=100,o3=[`gold`,`swish`,`chance`,`magnet`,`late`],s3=2,c3=15,l3=5,u3=20,d3=60,f3=.1,p3=(e,t,n=f3)=>Math.round(e*(1+(t-1)*n)/10)*10,m3={coin:200,balloon:250,cookie:300},h3=.25,g3={heads:10,more:10,big:15,triple:5},_3=[[`more`,28],[`big`,16],[`triple`,22],[`luck`,22],[`refund`,12]],v3=[`more`,`more`,`big`,`triple`,`empty`,`empty`],y3=[`storm`,`fog`,`slide`,`ice`,`wind`,`small`,`short`],b3={first:5,charge:5,calm:[3,6]},x3=1.5,S3={slow:17,fast:7},C3={hits:[2,3],hard:2.2,open:9,between:.9},w3=3+y3.length,T3=e=>e<3?null:y3[(e-3)%y3.length];function E3(e){if(T3(e)!==`slide`&&e<w3)return null;let t=Math.floor((e-3)/y3.length);return[Math.min(.3,.1+t*.05),Math.max(4,8-t)]}var e6=e=>({short:u3,storm:d3})[T3(e)??`none`]??30,t6=e=>e===1?8:Math.round((15+(e-2)*4+(e-2)*(e-3)*.2)*(n6[T3(e)??`none`]??1)),n6={storm:1.9,fog:.85,slide:.82,ice:.75,wind:.6,small:.38,short:.55},r6=class extends T0{round=1;roundScore=0;coins=0;active=new Set;offers=[];bought=[];prizes;golden=0;star=!1;charge=0;struck=!1;calm=b3.first;saved=!1;grabbed=!1;hot=!1;spareMiss=!1;random;constructor(e=Math.random){super(`power`),this.random=e,this.prizes=new e3(e),this.timeLeft=30}get toGo(){return Math.max(0,this.target-this.roundScore)}get target(){return t6(this.round)}get twist(){return T3(this.round)}get slide(){return this.active.has(`freeze`)?null:E3(this.round)}get result(){return this.round-+!this.resting}pay(e){let t=e+(this.hot?s3:0)+(this.offBoard&&this.active.has(`board`)?i3:0);this.triple&&(this.triple=!1,t*=3),this.golden>0?(this.golden--,t*=2):this.star&&(this.star=!1,t*=2),this.charge>0&&(t*=2);let n=t*c3*(this.active.has(`double`)?2:1);return this.roundScore+=t,this.coins+=n,{points:t,coins:n}}attempt(){let e=super.attempt();return e&&(this.grabbed=this.chipped=!1),e}basket(e){this.offBoard=e.boardHits>0;let t=this.golden>0||this.star||this.charge>0,n=this.triple,r=super.basket(e);return r?(this.charge>0&&this.charged++,r.doubled=t,r.tripled=n,e.kind===`swish`&&this.active.has(`swish`)&&!this.resting&&!r.buzzer&&(r.bonusSeconds=2,this.timeLeft+=2),r):null}offBoard=!1;tick(e){this.over||this.resting||this.overtime||(this.timeLeft<=e&&this.lastChance(e),super.tick(e),!this.overtime&&!this.over?this.prizes.tick(e,this.active.has(`rain`)):this.prizes.clear(),this.twist===`ice`&&(this.thaw=Math.max(0,this.thaw-e),this.bounced=Math.max(0,this.bounced-e)),this.twist===`storm`&&!this.overtime&&!this.over&&this.brew(e))}ice=0;thaw=0;bounced=0;get thick(){return this.round<3+y3.length?C3.hits[0]:C3.hits[1]}chipped=!1;chip(e){return this.ice<=0||(this.chipped=!0,e<C3.hard||this.bounced>0)?null:(this.bounced=C3.between,--this.ice>0?`crack`:(this.thaw=C3.open,`smash`))}refreeze(){return this.twist!==`ice`||this.ice>0||this.thaw>0||this.over||this.resting||this.overtime?!1:(this.ice=this.thick,!0)}get through(){return Math.min(1,Math.max(1-(this.timeLeft??0)/this.length,this.roundScore/this.target))}length=30;get rain(){return this.twist===`storm`?this.resting?0:Math.min(1,.5+1.6*this.through):T3(this.round+1)===`storm`?this.resting?.5:.5*Math.max(0,this.through*1.25-.25):0}get fog(){return this.twist===`fog`?1/(S3.slow+(S3.fast-S3.slow)*this.through):0}shock(){return this.charge<=0||this.over||this.resting?!1:(this.charge=0,!0)}brew(e){if(this.charge>0){this.charge=Math.max(0,this.charge-e);return}if((this.calm-=e)>0)return;let[t,n]=b3.calm;this.calm=t+this.random()*(n-t),this.charge=b3.charge,this.struck=!0}lastChance(e){this.active.delete(`late`)&&(this.timeLeft=5+e,this.saved=!0)}grab(e){if(this.over||this.resting||this.overtime||!this.prizes.take(e))return null;this.grabbed=!0;let t=o3.filter(e=>!this.active.has(e));if(e.kind===`coin`||e.kind===`gift`&&!t.length)return this.coins+=a3,{prize:e,coins:a3};if(e.kind===`clock`)return this.timeLeft+=3,{prize:e,seconds:3};if(e.kind===`star`)return this.star=!0,{prize:e};let n=t[Math.floor(this.random()*t.length)],r=t3.find(e=>e.id===n);return this.active.add(r.id),this.start(r.id),{prize:e,power:r}}start(e){e===`chance`&&(this.spareMiss=!0),e===`gold`&&(this.golden=r3),e===`hot`&&(this.hot=!0,this.heat=Math.max(this.heat,3))}triple=!1;rescued=!1;rescuePrice(e,t=this.round){return p3(m3[e],t,h3)}payRescue(e){let t=this.rescuePrice(e);return this.rescued||t>this.coins?!1:(this.coins-=t,this.paid=t,!0)}paid=0;popped=0;rescue(e){this.rescued=!0;let t=this.random()*100;if(e===`coin`)return t<50?`heads`:`tails`;if(e===`balloon`)return this.popped++,v3[Math.min(v3.length-1,Math.floor(t/100*v3.length))];let n=(_3.find(([,e])=>(t-=e)<0)??_3[0])[0];return n===`refund`&&(this.coins+=this.paid,this.paid=0),n}revive(e){let t=g3[e];return!this.over||!t?!1:(this.over=this.overtime=this.inFlight=!1,this.timeLeft=t,this.charge=0,this.calm=b3.first,e===`big`&&this.active.add(`rim`),e===`triple`&&(this.triple=!0),!0)}miss(e){if(this.chipped&&this.inFlight){this.chipped=this.inFlight=!1,this.settle();return}if(this.spareMiss&&this.inFlight){this.spareMiss=this.inFlight=!1,this.settle();return}this.hot=!1;let t=this.inFlight;super.miss(e),!t||this.over||this.resting||this.grabbed||(this.timeLeft<=2&&this.lastChance(2),this.timeLeft=Math.max(0,this.timeLeft-2),this.timeLeft===0&&(this.over=!0))}settle(){if(this.roundScore<this.target){super.settle();return}this.resting=!0,this.ice=0,this.coins+=Math.floor(this.timeLeft??0)*l3,this.bought=[],this.star=!1,this.charge=0,this.prizes.clear();let e=t3.filter(e=>e.id!==`freeze`||E3(this.round+1)).map(e=>({...e,price:p3(e.price,this.round)}));this.offers=Array.from({length:n3},()=>e.splice(Math.floor(this.random()*e.length),1)[0]),this.offers.sort((e,t)=>e.price-t.price)}buy(e){let t=this.offers.find(t=>t.id===e);return!this.resting||this.bought.length>=2||this.bought.includes(e)||!t||t.price>this.coins?!1:(this.coins-=t.price,this.bought.push(e),!0)}next(){if(this.resting){this.resting=this.overtime=!1,this.round++,this.roundScore=0,this.active.clear();for(let e of this.bought)this.active.add(e);this.timeLeft=e6(this.round)+(this.active.has(`time`)?10:0),this.length=this.timeLeft,this.ice=this.twist===`ice`?this.thick:0,this.thaw=0,this.chipped=!1,this.hot=this.spareMiss=this.saved=!1,this.triple=!1,this.golden=this.charge=0,this.calm=b3.first,this.struck=!1,this.prizes.clear();for(let e of this.active)this.start(e)}}},i6=`pocket-hoops:v1`,a6={settings:{control:`unset`,tilt:1,sensitivity:1,flickSpeed:null,flickSlant:0,flickShots:0,flickReading:0,autoLevel:!0,aimHelp:`medium`,effects:.8,music:.5,slowMotion:!0,placeSound:!0,openAll:!1},totals:{rounds:0,seconds:0,attempts:0,baskets:0,swish:0,rim:0,bank:0,lucky:0,buzzers:0,bestStreak:0,swishRound:0,precisionHits:0,charged:0,beach:0,forest:0,roof:0,moon:0,popped:0},best:{classic:0,power:0,glass:0,smash:0,endless:0,precision:0},xp:null,bank:0,achievements:{},challenges:[],theme:`purple`,floor:`match`,glass:`clear`,board:`white`,ball:`classic`,hoop:`orange`,flame:``,place:`none`,wall:`clear`,coached:!1,seen:null,mode:`classic`,powerGuide:!1,powerTwists:!1,risingGuide:!1,shatterGuide:!1,endlessGuide:!1,endlessLives:!1},o6=[{id:`first`,name:`First Basket`,how:`Get one through the hoop`,goal:1,progress:e=>e.totals.baskets},{id:`warm`,name:`Warm-up`,how:`Play 10 rounds`,goal:10,progress:e=>e.totals.rounds},{id:`handful`,name:`Getting Hot`,how:`Score 150 baskets`,goal:150,progress:e=>e.totals.baskets},{id:`hat`,name:`On a Roll`,how:`Reach a streak of 5`,goal:5,progress:e=>e.totals.bestStreak},{id:`quarter`,name:`Big Night`,how:`Score 35 in one Classic round`,goal:35,progress:e=>e.best.classic},{id:`net`,name:`Nothing But Net`,how:`Score 75 swishes`,goal:75,progress:e=>e.totals.swish},{id:`five`,name:`Eight Straight`,how:`Reach a streak of 8`,goal:8,progress:e=>e.totals.bestStreak},{id:`fortune`,name:`Fortune Cookie`,how:`Score 30 lucky bounces`,goal:30,progress:e=>e.totals.lucky},{id:`glass`,name:`Window Cleaner`,how:`Score 40 off the backboard`,goal:40,progress:e=>e.totals.bank},{id:`century`,name:`Five Hundred Club`,how:`Score 500 baskets`,goal:500,progress:e=>e.totals.baskets},{id:`double`,name:`Clean Dozen`,how:`Reach a streak of 12`,goal:12,progress:e=>e.totals.bestStreak},{id:`half`,name:`Showtime`,how:`Score 60 in one Classic round`,goal:60,progress:e=>e.best.classic},{id:`rim`,name:`Rim Master`,how:`Score 250 off the rim`,goal:250,progress:e=>e.totals.rim},{id:`buzzer`,name:`Buzzer Beater`,how:`Score 5 times after the clock hits zero`,goal:5,progress:e=>e.totals.buzzers},{id:`ten`,name:`Perfect Ten`,how:`Hit all 10 shots in Precision`,goal:10,progress:e=>e.totals.precisionHits},{id:`silk`,name:`Silk`,how:`Score 10 swishes in one round`,goal:10,progress:e=>e.totals.swishRound},{id:`setpieces`,name:`Set Pieces`,how:`Complete 8 challenges`,goal:8,progress:e=>e.challenges.length},{id:`slam`,name:`Grand Slam`,how:`Complete every challenge`,goal:w0.length,progress:e=>e.challenges.length},{id:`unstoppable`,name:`Unstoppable`,how:`Reach a streak of 20`,goal:20,progress:e=>e.totals.bestStreak},{id:`power3`,name:`Plugged In`,how:`Win 3 rounds in one Power Play run`,goal:3,progress:e=>e.best.power},{id:`power5`,name:`High Voltage`,how:`Win 5 rounds in one Power Play run`,goal:5,progress:e=>e.best.power},{id:`power8`,name:`Full Power`,how:`Win 8 rounds in one Power Play run`,goal:8,progress:e=>e.best.power},{id:`regular`,name:`Regular`,how:`Score 1,000 baskets`,goal:1e3,progress:e=>e.totals.baskets},{id:`smooth`,name:`Smooth Operator`,how:`Score 300 swishes`,goal:300,progress:e=>e.totals.swish},{id:`hundred`,name:`Season Ticket`,how:`Play 100 rounds`,goal:100,progress:e=>e.totals.rounds},{id:`dry`,name:`Dry Feet`,how:`Score 40 in one High Tide game`,goal:40,progress:e=>e.best.glass},{id:`thunder`,name:`Thunderstruck`,how:`Score 10 times while lightning lights the rim in Power Play`,goal:10,progress:e=>e.totals.charged},{id:`target`,name:`Sharpshooter`,how:`Score 25 in one Moving Target game`,goal:25,progress:e=>e.best.endless},{id:`thirst`,name:`Thirsty Work`,how:`Play 25 rounds`,goal:25,progress:e=>e.totals.rounds},{id:`lost`,name:`Lost Your Marbles`,how:`Score 120 off the backboard`,goal:120,progress:e=>e.totals.bank},{id:`time`,name:`Time Well Spent`,how:`Play for 90 minutes`,goal:90,progress:e=>Math.floor(e.totals.seconds/60)},{id:`lucky`,name:`Behind the Eight`,how:`Score 88 lucky bounces`,goal:88,progress:e=>e.totals.lucky},{id:`seaside`,name:`Day at the Beach`,how:`Score 750 baskets`,goal:750,progress:e=>e.totals.baskets},{id:`voyage`,name:`Set Sail`,how:`Score 150 baskets at the beach`,goal:150,progress:e=>e.totals.beach},{id:`woodland`,name:`Into the Woods`,how:`Score 1,500 baskets`,goal:1500,progress:e=>e.totals.baskets},{id:`expedition`,name:`Expedition`,how:`Score 40 swishes in the forest`,goal:40,progress:e=>e.totals.forest},{id:`rooftop`,name:`Up on the Roof`,how:`Score 3,000 baskets`,goal:3e3,progress:e=>e.totals.baskets},{id:`heat`,name:`Heating Up`,how:`Reach a streak of 12 on the city roof`,goal:12,progress:e=>e.totals.roof},{id:`liftoff`,name:`Lift-Off`,how:`Score 5,000 baskets`,goal:5e3,progress:e=>e.totals.baskets},{id:`homesick`,name:`Homesick`,how:`Win 5 rounds of one Power Play run on the Moon`,goal:5,progress:e=>e.totals.moon},{id:`popper`,name:`Pop Star`,how:`Pop 5 balloons in Power Play`,goal:5,progress:e=>e.totals.popped},{id:`flurry`,name:`Snow Day`,how:`Earn 8 awards`,goal:8,progress:e=>(e=>Object.keys(e.achievements).filter(e=>e!==`flurry`).length)(e)}],s6=[{id:`classic`,name:`Classic`,pattern:0,a:`#ff7a1c`,b:`#ff7a1c`,seam:`#4a1a3a`,gloss:.12,metal:0,needs:null},{id:`street`,name:`Blacktop`,pattern:0,a:`#24262a`,b:`#24262a`,seam:`#d8a13c`,gloss:.3,metal:0,needs:`first`},{id:`tricolour`,name:`Seventy-Six`,pattern:1,a:`#c2272d`,b:`#24479c`,seam:`#efe9dc`,gloss:.25,metal:0,needs:`five`},{id:`varsity`,name:`Varsity`,pattern:2,a:`#7a2b22`,b:`#ead9b8`,seam:`#241511`,gloss:.15,metal:0,needs:`net`},{id:`terrazzo`,name:`Terrazzo`,pattern:3,a:`#e9e1d3`,b:`#d9581c`,seam:`#55605a`,gloss:.55,metal:0,needs:`glass`},{id:`marble`,name:`Marble`,pattern:4,a:`#1f6b5c`,b:`#dbe6d8`,seam:`#0f2b26`,gloss:.8,metal:0,needs:`half`},{id:`melon`,name:`Watermelon`,pattern:5,a:`#2f6b32`,b:`#a9c96a`,seam:`#1c3b1e`,gloss:.45,metal:0,needs:`silk`},{id:`gold`,name:`Trophy`,pattern:0,a:`#e2ab43`,b:`#e2ab43`,seam:`#5a3a10`,gloss:.75,metal:1,needs:`unstoppable`},{id:`tennis`,name:`Tennis ball`,pattern:9,a:`#c9e02a`,b:`#c9e02a`,seam:`#f4f3ea`,gloss:0,metal:0,needs:null},{id:`camo`,name:`Camouflage`,pattern:6,a:`#66713a`,b:`#c4ad7c`,seam:`#17160f`,gloss:.1,metal:0,needs:null,rank:2},{id:`airless`,name:`3D mesh`,pattern:12,a:`#f1ede4`,b:`#f1ede4`,seam:`#3b3650`,gloss:0,metal:0,needs:null,rank:5},{id:`beach`,name:`Beach ball`,pattern:11,a:`#ffffff`,b:`#ffffff`,seam:`#ffffff`,gloss:1,metal:0,needs:null,rank:6},{id:`zebra`,name:`Zebra`,pattern:8,a:`#17161a`,b:`#f3efe6`,seam:`#e8402c`,gloss:.2,metal:0,needs:null,rank:9},{id:`football`,name:`Football`,pattern:10,a:`#f5f5f2`,b:`#17181c`,seam:`#54555c`,gloss:.7,metal:0,needs:`regular`},{id:`leopard`,name:`Leopard`,pattern:7,a:`#e0a04a`,b:`#a8622a`,seam:`#24140c`,gloss:.2,metal:0,needs:null,rank:15},{id:`pinkcamo`,name:`Pink camo`,pattern:6,a:`#ee4f97`,b:`#ffd3e2`,seam:`#3a0f2c`,gloss:.1,metal:0,needs:`power8`},{id:`baseball`,name:`Baseball`,pattern:14,a:`#f4efe4`,b:`#f4efe4`,seam:`#d4202c`,gloss:.3,metal:0,needs:null,rank:11},{id:`volley`,name:`Volleyball`,pattern:15,a:`#ffcf24`,b:`#1f55c9`,seam:`#122b66`,gloss:.3,metal:0,needs:null,rank:14},{id:`candy`,name:`Candy swirl`,pattern:17,a:`#f7263f`,b:`#fff7f2`,seam:`#fff7f2`,gloss:1.8,metal:0,needs:null,rank:18},{id:`eight`,name:`Eight ball`,pattern:13,a:`#0d0d10`,b:`#f7f3ea`,seam:`#0d0d10`,gloss:2,metal:0,needs:`smooth`},{id:`disco`,name:`Disco ball`,pattern:16,a:`#dfe6f5`,b:`#ffffff`,seam:`#23252e`,gloss:2,metal:0,needs:`target`}],c6=[{id:`orange`,name:`Rim orange`,colour:`#ff5a1f`,metal:0,needs:null},{id:`red`,name:`Pillar red`,colour:`#b81420`,metal:0,needs:`fortune`},{id:`white`,name:`Enamel`,colour:`#eeeae0`,metal:0,needs:`rim`},{id:`yellow`,name:`Signal yellow`,colour:`#f2b50f`,metal:0,needs:`buzzer`},{id:`black`,name:`Blackout`,colour:`#1b1c1e`,metal:0,needs:`setpieces`},{id:`brass`,name:`Brass`,colour:`#d9a441`,metal:1,needs:`ten`},{id:`blue`,name:`Blue`,colour:`#1f6bff`,metal:0,needs:null,win:`sprint`},{id:`pink`,name:`Hot pink`,colour:`#ff2f92`,metal:0,needs:null,win:`five-clean`},{id:`lime`,name:`Lime`,colour:`#8fe01a`,metal:0,needs:null,win:`fifteen`}];function l6(e,t){if(typeof e!=`object`||!e)return typeof t==typeof e?t:e;if(Array.isArray(e))return Array.isArray(t)?t:[...e];let n=typeof t==`object`&&t?t:{},r={};for(let[t,i]of Object.entries(e))r[t]=i===null?n[t]??null:t in n?l6(i,n[t]):structuredClone(i);return Object.keys(e).length===0&&Object.assign(r,n),r}var u6=2,d6=class{data;storage;constructor(e){this.storage=e;let t=null;try{t=JSON.parse(e?.getItem(i6)??`null`)}catch{}this.data=l6(a6,t),this.data.settings.control!==`motion`&&(this.data.settings.control=`unset`),typeof this.data.xp==`number`&&this.data.xp>=0||(this.data.xp=lv(this.data.totals)),uv.some(e=>e.id===this.data.theme)||(this.data.theme=a6.theme),this.data.endlessLives||(this.data.best.endless=0,this.data.endlessLives=!0),this.data.powerTwists||(this.earn(),this.data.best.power=0,this.data.powerTwists=!0),this.data.flame=this.flame();let n=this.data.settings;n.flickReading!==u6&&Object.assign(n,{flickSpeed:null,flickSlant:0,flickShots:0,flickReading:u6}),this.earn(),this.data.seen??=this.earnedWares()}save(){try{this.storage?.setItem(i6,JSON.stringify(this.data))}catch{}}reset(){let{settings:e,coached:t}=this.data;this.data={...structuredClone(a6),xp:0,settings:e,coached:t,flame:av[0].id},this.data.seen=this.earnedWares(),this.save()}unlocked(e){return this.data.settings.openAll||this.has(e)}has(e){return e.win?this.data.challenges.includes(e.win):e.rank?this.standing.rank>=e.rank:e.needs===null||e.needs in this.data.achievements}earnedWares(){return Object.entries({theme:uv,floor:dv,glass:pv,board:gv,ball:s6,hoop:c6,place:mv,flame:av,toy:y4}).flatMap(([e,t])=>t.filter(e=>this.has(e)).map(t=>`${e}-${t.id}`))}get fresh(){let e=new Set(this.data.seen);return this.earnedWares().filter(t=>!e.has(t))}see(e){this.data.seen=[...new Set([...this.data.seen??[],...e])],this.save()}takeOff(){let{data:e}=this,t={theme:uv,floor:dv,glass:pv,board:gv,ball:s6,hoop:c6,place:mv,wall:hv};for(let[n,r]of Object.entries(t)){let t=r.find(t=>t.id===e[n]);t&&this.unlocked(t)||(e[n]=a6[n])}e.flame=this.flame()}flame(){return(av.find(e=>e.id===this.data.flame&&this.unlocked(e))??sv(this.standing.rank)).id}get standing(){var e=this.data.xp??0,t=(e=>Math.floor(Math.sqrt(Math.max(0,e)/200))+1)(e),n=cv(t),r=cv(t+1);return{xp:e,rank:t,title:t>=10?`Legend`:t>=6?`All-Star`:t>=3?`Starter`:`Rookie`,part:(e-n)/(r-n),toNext:r-e}}bestFor(e){return e===`challenge`?0:this.data.best[e]}earn(){let e=[];for(let t of o6)!(t.id in this.data.achievements)&&t.progress(this.data)>=t.goal&&(this.data.achievements[t.id]=Date.now(),e.push(t));return e}deposit(e){if(this.paidIn.has(e))return 0;this.paidIn.add(e);let t=e instanceof r6?e.coins:e.tally.baskets*5;return this.data.bank+=t,this.save(),t}paidIn=new WeakSet;record(e){let t=this.deposit(e),n=this.standing,r=lv(e.tally)+Math.max(0,e.bestStreak-1)*rv+(e.won?iv:0);this.data.xp=n.xp+r;let{totals:i,best:a,challenges:o}=this.data;i.rounds++,i.seconds+=e.elapsed,i.attempts+=e.tally.attempts,i.baskets+=e.tally.baskets,this.data.place===`beach`&&(i.beach+=e.tally.baskets),this.data.place===`forest`&&(i.forest+=e.tally.swish),i.swish+=e.tally.swish,i.rim+=e.tally.rim,i.bank+=e.tally.bank,i.lucky+=e.tally.lucky,i.charged+=e.charged,i.buzzers+=e.buzzerBeaters,this.data.place===`roof`&&(i.roof=Math.max(i.roof,e.bestStreak)),this.data.place===`moon`&&e.mode===`power`&&(i.moon=Math.max(i.moon,e.result)),e instanceof r6&&(i.popped+=e.popped),i.bestStreak=Math.max(i.bestStreak,e.bestStreak),e.mode!==`power`&&(i.swishRound=Math.max(i.swishRound,e.tally.swish)),e.mode===`precision`&&(i.precisionHits=Math.max(i.precisionHits,e.tally.baskets));let s=e.won&&e.challenge!==null&&!o.includes(e.challenge.id);s&&o.push(e.challenge.id);let c=0,l=!1;e.mode!==`challenge`&&(c=a[e.mode],e.result>c&&(a[e.mode]=e.result,l=!0));let u=this.earn();return this.save(),{previousBest:c,isBest:l,unlocked:u,firstWin:s,xp:r,banked:t,before:n,after:this.standing}}},f6=3,p6=.98,m6=class extends T0{cracks=0;last=0;constructor(){super(`smash`)}get broken(){return this.cracks>=5}get stands(){return Math.max(f6,5*p6**this.tally.baskets)}hit(e){return this.over||!this.inFlight||e<this.stands||this.last===this.tally.attempts?null:(this.last=this.tally.attempts,this.cracks++,this.over=this.broken,this.broken?`smash`:`crack`)}},h6=18,g6=2.2,_6=.955,v6=.25,y6={basket:.3,swish:.5},b6=class extends T0{water=0;drowned=!1;constructor(){super(`glass`)}get climb(){return Math.max(g6,h6*_6**this.tally.baskets)}get left(){return(1-this.water)*this.climb}tick(e){super.tick(e),this.over||(this.water=Math.min(1,this.water+e/this.climb),this.reach())}reach(){this.water>=1&&!this.inFlight&&(this.drowned=this.over=!0)}overboard(){return!this.over&&(this.water=Math.min(1,this.water+v6),this.reach(),!this.over)}basket(e){let t=this.water>=1,n=super.basket(e);return n?(this.water=Math.max(0,this.water-(e.kind===`swish`?y6.swish:y6.basket)),t&&(n.saved=!0),n):null}miss(e){super.miss(e),this.reach()}takeBack(){super.takeBack(),this.reach()}},x6=class{active=!1;inHoop=!1;rimHits=0;boardHits=0;ceiling=!1;flicked=!1;invalid=!1;apex=-1;closest=9;crossing=new I;crossed=!1;age=0;prevY=-1;events;constructor(e){this.events=e}reset(){this.active=this.inHoop=this.invalid=!1,this.prevY=-1}launched(){this.active&&this.flicked&&!this.inHoop&&this.age<.25||(this.active&&!this.inHoop&&this.finishMiss(),this.begin(!0))}shaken(){return!this.active||!this.flicked||this.inHoop||this.age>.8?!1:(this.flicked=!1,!0)}begin(e){this.active=!0,this.flicked=e,this.rimHits=this.boardHits=0,this.ceiling=this.crossed=!1,this.apex=-1,this.closest=9,this.age=0,this.events.attempt(e)}impact(e){this.active&&(e.surface===`rim`?this.rimHits++:e.surface===`board`?this.boardHits++:e.normal.y<-.6&&(this.ceiling=!0))}step(e,t){let{pos:n,vel:r}=e,i=n.x-W.x,a=n.z-W.z,o=Math.hypot(i,a),s=this.prevY>W.y,c=n.y>W.y,l=o<Tv;!this.active&&c&&!s&&!(l&&!this.invalid&&this.inHoop)&&this.begin(!1),c&&!s&&l&&(this.invalid=!0),this.invalid&&!l&&c&&(this.invalid=!1),this.invalid&&n.y<W.y-.8&&(this.invalid=!1),this.active&&(this.age+=t,this.apex=Math.max(this.apex,n.y),c&&(this.closest=Math.min(this.closest,Math.hypot(o,(n.y-W.y)*.5))),s&&!c&&(this.crossed=!0,this.crossing.set(i,0,a),l&&!this.invalid&&(this.inHoop=!0)),this.inHoop?c?this.inHoop=!1:n.y<W.y-.209&&(this.inHoop=!1,o<Tv*1.15&&this.finishBasket()):(e.grounded&&n.y<W.y-.8&&this.age>.3&&r.y<1.4||!c&&n.y<W.y-1&&r.y<0&&this.age>.3||e.sunk>0&&this.age>.3||this.age>6)&&this.finishMiss()),this.prevY=n.y}finishBasket(){this.active=!1;let e=this.rimHits>=4||this.ceiling&&this.rimHits+this.boardHits>0?`lucky`:this.boardHits>0?`bank`:this.rimHits>0?`rim`:`swish`;this.events.basket({kind:e,rimHits:this.rimHits,boardHits:this.boardHits,ceiling:this.ceiling,flicked:this.flicked})}finishMiss(){if(this.active=!1,!this.flicked)return;let e=null;if(this.apex<W.y+.4)e=`soft`;else if(this.ceiling)e=`hot`;else if(this.crossed){let{x:t,z:n}=this.crossing;Math.abs(t)>Tv*.6&&Math.abs(t)>Math.abs(n)?e=t<0?`left`:`right`:n>Tv*.5&&(e=`soft`)}this.events.miss({near:this.rimHits>0||this.closest<Tv+Cv,hint:e})}},S6=9.81,C6=dy/S6,w6=Math.PI/180,T6=.13,E6=20,eb=300,tb=3,nb=4,rb=300,ib=5,ab=240,ob=9,sb=150,cb=.4,lb=dy*.03,ub=dy*.8,db=3,fb=10,pb=7,mb=25,hb=1.5,gb=4,_b=.6,vb=.1,yb=new I(0,-Math.cos(0),Math.sin(0)),bb=.85,xb=class{tiltGain=1;nominalFlick=bb;sensitivity=1;usualSlant=0;gravity=new I(0,-Math.SQRT1_2,-Math.SQRT1_2);aim=new I().copy(yb).multiplyScalar(dy);inertial=new I;turn=new I;twist=new I;turning=0;pose=new F;lastPose=new F;poseAge=-1;posed=!1;steady=new I().copy(this.gravity);settled=!1;toToy=new F;level=new F;oldLevel=new F;easing=1;rest=new I;restSince=-1;flightUntil=-1;grip=1;fast=new I().copy(yb).multiplyScalar(dy);hasOrientation=!1;hasMotion=!1;sign=0;signVotes=0;vSide=0;jolt=0;pitch=45;restPitch=45;pitchRate=0;fastest=0;tossing=0;tossedUntil=-1;throwSide=0;hasPitch=!1;returnUntil=-1;quietUntil=0;holdUntil=0;lastPeak=new I;lastPeakAt=-1;reversals=[];shakeUntil=-1;shot=!1;loose=!1;stillSince=0;wasShaking=!1;a=new I;q=new F;euler=new br;tmp=new I;axis=new I;events;constructor(e){this.events=e,this.calibrate()}calibrate(e=!1){this.easing=1,this.restSince=-1,this.toToy.copy(this.levelFor(e)),this.level.copy(this.toToy),this.fast.copy(yb).multiplyScalar(dy),this.aim.copy(this.fast),this.vSide=0,this.restPitch=this.pitch,this.fastest=0,this.returnUntil=-1}levelFor(e){return this.tmp.copy(this.steady).normalize(),e&&Math.abs(this.tmp.x)<Math.sin(pb*w6)&&this.tmp.setX(0).normalize(),this.q.setFromUnitVectors(this.tmp,yb)}relevel(e,t){return this.tmp.copy(this.steady).normalize(),this.restSince<0||e<this.restSince||this.tmp.angleTo(this.rest)>gb*w6||e<this.shakeUntil?(this.rest.copy(this.tmp),this.restSince=e,!1):t||this.easing<1||e-this.restSince<hb||e<this.flightUntil||e<this.quietUntil||this.tmp.applyQuaternion(this.level).angleTo(yb)<mb*w6?!1:(this.oldLevel.copy(this.toToy),this.level.copy(this.levelFor(!0)),this.easing=0,!0)}orientation(e,t,n=0){(function(e,t,n){let r=e*w6,i=t*w6;return n.set(Math.cos(r)*Math.sin(i),-Math.sin(r),-Math.cos(r)*Math.cos(i))})(e,t,this.gravity),this.pose.setFromEuler(this.euler.set(e*w6,t*w6,n*w6,`ZXY`)),this.posed=!0,this.hasOrientation=!0,this.settled||=(this.steady.copy(this.gravity),!0)}motion(e,t,n,r,i){if(!this.hasOrientation&&r){let e=i?1:-1;this.tmp.set(r.x,r.y,r.z).multiplyScalar(e/S6),this.gravity.lerp(this.tmp,this.hasMotion?.12:1).normalize()}if(this.settled||=(this.steady.copy(this.gravity),!0),this.steady.lerp(this.gravity,1-Math.exp(-t/.09)),this.hasMotion=!0,!n)return;if(r&&this.hasOrientation&&Math.abs(this.signVotes)<12){this.tmp.set(r.x-n.x,r.y-n.y,r.z-n.z);let e=this.tmp.dot(this.gravity);Math.abs(e)>5&&(this.signVotes+=e>0?-1:1),this.sign=Math.sign(this.signVotes)}let a=this.sign||(i?-1:1);this.a.set(n.x,n.y,n.z).multiplyScalar(a);let o=this.a.length();this.detectShake(e,o),o>.6&&(this.stillSince=e);let s=e<this.shakeUntil;(this.wasShaking&&!s||e-this.stillSince>.4)&&(this.vSide=0),this.wasShaking&&!s&&(this.reversals.length=0,this.lastPeakAt=-1),this.wasShaking=s,this.trackPitch(t),this.trackTurn(t),this.trackPush(t,o),this.detectThrow(e),this.detectToss(e,o),this.shot=e<this.quietUntil||this.fastest>0,this.loose=!this.shot&&!s,this.shot||o<.5?this.inertial.set(0,0,0):(this.inertial.copy(this.a).applyQuaternion(this.toToy).multiplyScalar(-C6*.8*this.sensitivity),this.inertial.x*=tb,this.inertial.z*=tb,this.inertial.clampLength(0,60))}trackTurn(e){if(this.poseAge>=0&&(this.poseAge+=e),!this.posed)return;this.posed=!1;let t=this.poseAge;if(this.q.copy(this.lastPose).invert().multiply(this.pose),this.lastPose.copy(this.pose),this.poseAge=0,t<=0||t>.1){this.turn.set(0,0,0),this.twist.set(0,0,0);return}let n=(this.q.w<0?-2:2)/t;this.tmp.set(this.q.x,this.q.y,this.q.z).multiplyScalar(n),this.tmp.length()>E6*1.5||(this.axis.copy(this.turn),this.turn.lerp(this.tmp,1-Math.exp(-t/.02)).clampLength(0,E6),this.axis.subVectors(this.turn,this.axis).divideScalar(t),this.twist.lerp(this.axis,1-Math.exp(-t/.02)).clampLength(0,eb))}trackPitch(e){let{y:t,z:n}=this.gravity;if(t*t+n*n<.2){this.pitchRate=0;return}let r=Math.atan2(-t,-n)/w6;this.hasPitch||=(this.pitch=this.restPitch=r,!0);let i=(r-this.pitch+540)%360-180;this.pitch=r,Math.abs(i)>40?(this.restPitch=r,this.pitchRate=0):(this.pitchRate+=(i/Math.max(e,.004)-this.pitchRate)*(1-Math.exp(-e/.02)),Math.abs(this.pitchRate)<60&&(this.restPitch+=this.tipped()*(1-Math.exp(-e/.35))))}tipped(){return(this.pitch-this.restPitch+540)%360-180}detectThrow(e){let t=-this.pitchRate,n=this.tipped(),r=Math.hypot(this.turn.y,this.turn.z)>nb*Math.abs(this.turn.x);if(e<this.returnUntil&&(n<-8?this.quietUntil=Math.max(this.quietUntil,e+.15):e>=this.quietUntil&&(this.returnUntil=-1)),e<this.quietUntil||e<this.shakeUntil||t<sb||r){this.fastest=0;return}if((this.fastest===0||Math.abs(this.vSide)>Math.abs(this.throwSide))&&(this.throwSide=this.vSide),this.fastest=Math.max(this.fastest,t),this.holdUntil=e+.12,this.fastest<rb/this.sensitivity||this.jolt<ib||t>this.fastest*.88||this.recentReversals(e,.5)>=2)return;let i=this.fastest*w6*T6;this.returnUntil=e+1.4,this.fire(e,i,this.throwSide/Math.max(.3,i))}detectToss(e,t){if(e<this.tossedUntil)return;let n=this.jolt<ib?0:this.turn.length()/w6/ab,r=Math.max(n,t/ob)*this.sensitivity;if(r>=1&&r>=this.tossing){this.tossing=r;return}if(this.tossing===0)return;let i=Math.min(1.6,.7+.25*this.tossing);this.tossing=0,this.tossedUntil=e+.6,this.events.toss?.(i)}fire(e,t,n){let r=n-this.usualSlant,i=Math.abs(r)<.18?0:(r-Math.sign(r)*.18)*.7;this.quietUntil=e+.42,this.holdUntil=e+.4,this.flightUntil=e+1.2,this.grip=0,this.vSide=this.fastest=0,this.events.flick(t*this.sensitivity/this.nominalFlick,Math.max(-.8,Math.min(.8,i)),t,n)}trackPush(e,t){let n=this.tmp.copy(this.a).applyQuaternion(this.toToy).x;this.vSide=this.vSide*Math.exp(-e/.3)+(Math.abs(n)>.4?n*e:0),this.jolt=Math.max(t,this.jolt*Math.exp(-e/.15))}recentReversals(e,t){let n=0;for(let r of this.reversals)e-r<t&&n++;return n}detectShake(e,t){if(t<9/this.sensitivity)return;let n=!1,r=t;if(this.lastPeakAt>0&&e-this.lastPeakAt<.35){let i=this.lastPeak.length();this.a.dot(this.lastPeak)/(t*i)<-.4?(this.reversals.push(e),n=!0,r=Math.max(t,i),this.lastPeak.copy(this.a)):t>i&&this.lastPeak.copy(this.a)}else this.lastPeak.copy(this.a);if(this.lastPeakAt=e,this.reversals=this.reversals.filter(t=>e-t<.9),!n)return;let i=e<this.shakeUntil;if(!i&&this.reversals.length<3)return;this.shakeUntil=e+.35,this.quietUntil=this.holdUntil=0,this.flightUntil=this.returnUntil=-1,this.grip=1,this.vSide=this.fastest=0;let a=this.tmp.copy(this.a).applyQuaternion(this.toToy).multiplyScalar(-1).normalize().clone();this.events.shake(a,Math.min(1,r*this.sensitivity/32),!i)}get levelled(){return this.toToy.toArray()}still(){for(let e of[this.inertial,this.turn,this.twist])e.set(0,0,0)}touched(){this.flightUntil=-1}sample(e,t,n){if(this.easing<1&&(this.easing=Math.min(1,this.easing+t/_b),this.toToy.slerpQuaternions(this.oldLevel,this.level,this.easing*this.easing*(3-2*this.easing))),this.tmp.copy(this.gravity).applyQuaternion(this.toToy),this.tiltGain!==1){let e=yb.angleTo(this.tmp);e>1e-4&&e<3&&(this.axis.crossVectors(yb,this.tmp).normalize(),this.q.setFromAxisAngle(this.axis,Math.min(Math.PI,e*this.tiltGain)),this.tmp.copy(yb).applyQuaternion(this.q))}let{x:r,y:i,z:a}=this.tmp,o=Math.abs(r);if(o<Math.sin(fb*w6)){let e=Math.max(0,(Math.asin(o)/w6-db)/7),t=r*e*e*(3-2*e),n=Math.hypot(i,a),s=Math.sqrt(1-t*t)/n;this.tmp.set(t,i*s,a*s)}this.tmp.multiplyScalar(dy),this.fast.lerp(this.tmp,1-Math.exp(-t/.035));let s=e<this.holdUntil,c=e<this.flightUntil;if(this.turning=this.loose&&!c?this.grip:0,!s&&!c){let e=e=>Math.max(-lb,Math.min(lb,e*cb));this.tmp.set(e(this.fast.x),Math.min(this.fast.y,-ub),e(this.fast.z)).setLength(dy),this.aim.lerp(this.tmp,1-Math.exp(-t/.12))}if(c||s&&this.grip<1)return n.copy(this.aim);let l=s?Math.max(0,Math.min(1,(-this.fast.y-ub/2)/(ub/2))):0;return n.lerpVectors(this.fast,this.aim,l).add(this.inertial),this.grip>=1?n:(this.grip=Math.min(1,this.grip+t/vb),n.lerpVectors(this.aim,n,this.grip))}},Sb={x:null,y:null,z:null},Cb=()=>performance.now()/1e3,wb=class e{interpreter;status=`idle`;onReading=null;lastSample=0;inverted=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1;constructor(e){this.interpreter=new xb(e)}static get available(){return window.isSecureContext&&`DeviceMotionEvent`in window&&`DeviceOrientationEvent`in window}async enable(){if(this.status===`active`)return this.status;if(!window.isSecureContext)return this.status=`insecure`;if(window.self!==window.top)return this.status=`embedded`;if(!e.available)return this.status=`unsupported`;let t=[DeviceMotionEvent,DeviceOrientationEvent].map(e=>{let t=e.requestPermission;return t?t.call(e):Promise.resolve(`granted`)});try{if((await Promise.all(t)).some(e=>e!==`granted`))return this.status=`denied`}catch{return this.status=`denied`}window.addEventListener(`devicemotion`,this.onMotion),window.addEventListener(`deviceorientation`,this.onOrientation);let n=Cb();for(;Cb()-n<1.2;){if(this.lastSample)return this.status=`active`;await new Promise(e=>setTimeout(e,40))}return this.disable(),this.status=`silent`}disable(){window.removeEventListener(`devicemotion`,this.onMotion),window.removeEventListener(`deviceorientation`,this.onOrientation),this.status=`idle`,this.lastSample=0}sample(e,t){return Cb()-this.lastSample>.25&&this.interpreter.still(),this.interpreter.sample(Cb(),e,t)}onOrientation=e=>{e.beta!==null&&e.gamma!==null&&(this.onReading?.(Cb(),0,[e.beta,e.gamma,e.alpha]),this.interpreter.orientation(e.beta,e.gamma,e.alpha??0))};onMotion=e=>{let t=e=>e&&e.x!==null&&e.y!==null&&e.z!==null?{x:e.x,y:e.y,z:e.z}:null,n=t(e.acceleration),r=t(e.accelerationIncludingGravity);if(!n&&!r)return;let i=Cb(),a=this.lastSample?Math.min(.05,i-this.lastSample):1/60;this.lastSample=i;let o=e.rotationRate,{x:s,y:c,z:l}=n??Sb,u=r??Sb;this.onReading?.(i,1,[s,c,l,u.x,u.y,u.z,o?.alpha??null,o?.beta??null,o?.gamma??null]),this.interpreter.motion(i,a,n,r,this.inverted)}},Tb=(e,t)=>Number(e.toFixed(t)),Eb=class e{static SECONDS=30;state=`off`;start=0;played=0;setup={};readings=[];ball=[];events=[];arm(){this.state=`armed`}begin(e,t){this.state=`on`,this.start=e,this.played=0,this.setup=t,this.readings=[],this.ball=[],this.events=[]}get left(){return Math.max(0,Math.ceil(e.SECONDS-this.played))}reading(e,t,n){this.state===`on`&&this.readings.push([Tb(e-this.start,4),t,...n.map(e=>e===null?null:Tb(e,3))])}event(e,t,...n){this.state===`on`&&this.events.push([Tb(e-this.start,3),t,...n.map(e=>typeof e==`number`?Tb(e,3):e)])}frame(t,n,r,i){return this.state!==`on`||(this.ball.push([Tb(t-this.start,3),Tb(r.x,3),Tb(r.y,3),Tb(r.z,3),Tb(i.x,2),Tb(i.y,2),Tb(i.z,2)]),this.played+=n,this.played<e.SECONDS)?!1:(this.state=`full`,!0)}toFile(){let{setup:e,readings:t,ball:n,events:r}=this,i=JSON.stringify({about:`Pocket Hoops recording: phone movement and ball path only`,columns:{readings:`time, 0, beta, gamma, alpha | time, 1, acceleration xyz, with gravity xyz, turn rate abc`,ball:`time, x, y, z, pull x, y, z`,events:`time, name, values`},setup:e,events:r,readings:t,ball:n});return new File([i],`pocket-hoops-recording.txt`,{type:`text/plain`})}},e8=class{state=`unknown`;worker=null;asked=!1;changed;constructor(e){this.changed=e}async start(e){try{this.worker=await navigator.serviceWorker.register(e)}catch{return}this.worker.addEventListener(`updatefound`,()=>this.follow()),navigator.serviceWorker.addEventListener(`controllerchange`,()=>{this.asked&&location.reload()}),await this.check()}async check(){let{worker:e}=this;if(e&&this.state!==`checking`){this.state!==`ready`&&this.state!==`loading`&&this.set(`checking`);try{if(!navigator.onLine)throw Error(`offline`);await e.update()}catch{this.set(e.waiting?`ready`:`unknown`);return}this.follow()}}apply(){this.asked=!0,this.worker?.waiting?.postMessage(`take over`)}follow(){let{installing:e,waiting:t}=this.worker;navigator.serviceWorker.controller?e?(this.set(`loading`),e.onstatechange=()=>{(e.state===`installed`||e.state===`redundant`)&&this.follow()}):this.set(t?`ready`:`latest`):this.set(`latest`)}set(e){this.state=e,this.changed(e)}};function t8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _o;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=n8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=n8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function n8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new z(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var r8=`
float lamp(vec2 p, vec2 c, vec2 h, float f) { vec2 d = abs(p - c) - h; return (1.0 - smoothstep(-f, f, d.x)) * (1.0 - smoothstep(-f, f, d.y)); }
float lamps(vec3 r) {
  vec2 a = vec2(atan(r.x, r.z), r.y);
  float window = lamp(a, vec2(-0.95, 0.52), vec2(0.23, 0.17), 0.012) * smoothstep(0.010, 0.022, abs(a.x + 0.95)) * smoothstep(0.008, 0.018, abs(a.y - 0.52));
  return window * 0.62 + lamp(a, vec2(1.35, -0.25), vec2(0.10, 0.30), 0.10) * 0.22;
}`,i8=(e,t=.75,n=0)=>new V({color:e,roughness:t,metalness:n});function K(e,t,n=0,r=0,i=0){let a=new B(e,t);return a.position.set(n,r,i),a.castShadow=a.receiveShadow=!0,a}function a8(e){e.updateMatrixWorld(!0);let t=new Map;e.traverse(e=>{if(!(e instanceof B))return;let n=e.geometry.clone().applyMatrix4(e.matrixWorld),r=n.attributes.position.count;n.attributes.uv||n.setAttribute(`uv`,new z(new Float32Array(r*2),2)),n.index||n.setIndex(Array.from({length:r},(e,t)=>t));let i=e.material;t.set(i,[...t.get(i)??[],n])});let n=new L;for(let[e,r]of t)n.add(K(t8(r),e));return n}function o8(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new fc(r);return i.colorSpace=gt,i.anisotropy=8,i}function s8(e){return()=>(e=e*16807%0x7fffffff)/0x7fffffff}function c8(e,t,n){return o8(1024,256,r=>{let i=s8(n);r.fillStyle=e,r.fillRect(0,0,1024,256);for(let e=0;e<260;e++){r.globalAlpha=.05+i()*.16,r.strokeStyle=i()>.25?t:`#ffe2b4`,r.lineWidth=.6+i()*2.2;let e=i()*256,n=i()*5,a=i()*9;r.beginPath();for(let t=0;t<=1024;t+=32)r.lineTo(t,e+Math.sin(t/1024*Math.PI*2+a)*n);r.stroke()}r.globalAlpha=1})}function l8(e,t=0,n=1){return new pd({side:t,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uEdge:{value:new V({color:e}).color},uStrength:{value:n}},vertexShader:`varying vec3 vN, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
varying vec3 vN, vP; uniform vec3 uEdge; uniform float uStrength; ${r8}
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN);
  if (dot(n, v) < 0.0) n = -n; // gl_FrontFacing cannot tell: three.js turns it round for a back side
  float c = max(0.0, dot(n, v)), f = 0.03 + 0.97 * pow(1.0 - c, 3.6);
  float light = lamps(reflect(-v, n)) * uStrength;
  float rim = f * 0.62 * uStrength;
  gl_FragColor = vec4(sRGBTransferOETF(vec4(uEdge, 1.0)).rgb * rim + vec3(light), clamp(rim * 0.6 + light, 0.0, 1.0));
}`})}function u8(e=0,t=1){return new pd({side:e,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uStrength:{value:t}},vertexShader:`varying vec3 vN, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
varying vec3 vN, vP; uniform float uStrength; ${r8}
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN);
  if (dot(n, v) < 0.0) n = -n;
  float c = max(0.0, dot(n, v)), f = 0.02 + 0.98 * pow(1.0 - c, 5.0);
  vec3 r = reflect(-v, n);
  vec2 a = vec2(atan(r.x, r.z), r.y);
  // The studio: a tall lamp on the left, a narrow one on the right, and the light room above a dark floor.
  float tall = lamp(a, vec2(-1.62, 0.04), vec2(0.17, 0.62), 0.02), slim = lamp(a, vec2(1.72, 0.0), vec2(0.05, 0.7), 0.015);
  float light = (tall * 0.5 + slim * 0.42) * (0.75 + 0.25 * r.y) + lamps(r) * 1.25;
  vec3 room = mix(vec3(0.30, 0.16, 0.62), vec3(0.95, 0.90, 1.0), smoothstep(-0.7, 0.8, r.y));
  // Along the wall the light has a long way through the glass.
  float thick = smoothstep(0.62, 0.16, c) * 0.34;
  float line = smoothstep(0.20, 0.05, c) * 0.42;
  vec3 col = room * (f + line) + vec3(light) + vec3(0.10, 0.05, 0.30) * thick;
  gl_FragColor = vec4(col * uStrength, clamp((f + line) * 0.8 + thick + light * 0.8, 0.0, 1.0) * uStrength);
}`})}var d8=[[6.2,2.1,3.4,5.4,.42],[-4.1,5.2,7.3,6.3,.3],[9.7,-4.4,-5.6,7.9,.17],[-12.3,8.1,9.4,9.6,.11]],f8=`
uniform highp float uTime, uRough;
float waves(vec3 p) { return uRough * (${d8.map(([e,t,n,r,i])=>`${i.toFixed(3)} * sin(dot(p, vec3(${e.toFixed(2)}, ${t.toFixed(2)}, ${n.toFixed(2)})) + uTime * ${r.toFixed(2)})`).join(` + `)}); }
vec3 slope(vec3 p) { return uRough * (${d8.map(([e,t,n,r,i])=>`${i.toFixed(3)} * cos(dot(p, vec3(${e.toFixed(2)}, ${t.toFixed(2)}, ${n.toFixed(2)})) + uTime * ${r.toFixed(2)}) * vec3(${e.toFixed(2)}, ${t.toFixed(2)}, ${n.toFixed(2)})`).join(` + `)}); }`,p8=()=>({uUp:{value:new I(0,1,0)},uHigh:{value:0},uTime:{value:0},uRough:{value:0},uShallow:{value:new R(.012,.29,.46)},uDeep:{value:new R(.003,.045,.2)},uLine:{value:new R(.18,.372,.396)},uDark:{value:new R(.005,.15,.34)},uLight:{value:new R(.03,.42,.56)},uClear:{value:.3}}),m8=(e,t)=>new pd({side:t,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 vL, vN, vP; void main(){ vL = position; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
varying vec3 vL, vN, vP; uniform vec3 uUp, uShallow, uDeep, uLine; uniform float uHigh, uClear; ${f8}
void main() {
  float deep = uHigh + waves(vL) - dot(vL, uUp);
  if (deep < 0.0) discard;
  float c = abs(dot(normalize(vN), normalize(cameraPosition - vP)));
  // Light goes on through shallow water, and the depth is darker.
  vec3 sea = mix(uShallow, uDeep, smoothstep(0.0, 0.6, deep));
  sea += uLine * exp(-deep * 60.0); // the bright line where it meets the glass
  gl_FragColor = vec4(sea, ${t?`0.9`:`mix(0.72, uClear, c)`});
  #include <colorspace_fragment>
}`}),h8=(e,t,n)=>new pd({side:2,transparent:!0,depthWrite:!1,uniforms:{...e,uBottle:{value:n}},vertexShader:`
uniform vec3 uUp; uniform mat4 uBottle; ${f8} varying vec3 vL, vP;
void main() {
  vec3 p = transpose(mat3(uBottle)) * ((modelMatrix * vec4(position, 1.0)).xyz - uBottle[3].xyz); // as the bottle sees it
  p += uUp * waves(p);
  vL = p; vec4 w = uBottle * vec4(p, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`
varying vec3 vL, vP; uniform vec3 uUp, uDark, uLight; uniform mat4 uBottle; ${f8} ${t}
void main() {
  float r = radius(vL.x) - 0.004, edge = r - length(vL.yz);
  if (edge < 0.0) discard;
  vec3 g = slope(vL), n = normalize(mat3(uBottle) * (uUp - (g - uUp * dot(g, uUp))));
  vec3 v = normalize(cameraPosition - vP);
  if (dot(n, v) < 0.0) n = -n;
  float c = max(0.0, dot(n, v)), f = 0.03 + 0.97 * pow(1.0 - c, 5.0);
  vec3 s = reflect(-v, n);
  vec3 sky = mix(vec3(0.22, 0.56, 0.74), vec3(0.85, 0.94, 1.0), smoothstep(-0.1, 0.8, s.y));
  float sun = pow(max(0.0, dot(s, normalize(vec3(-0.45, 0.72, 0.52)))), 90.0);
  vec3 sea = mix(uDark, uLight, 0.5 + waves(vL) / max(uRough, 0.004) * 0.45);
  float foam = smoothstep(0.022, 0.0, edge) * 0.55 + smoothstep(0.55, 1.0, waves(vL) / max(uRough, 0.004)) * smoothstep(0.022, 0.06, uRough) * 0.7;
  vec3 col = mix(mix(sea, sky, f * 0.75), vec3(1.0), foam) + vec3(1.0, 0.97, 0.9) * sun * 0.9;
  gl_FragColor = vec4(col, 0.86);
  #include <colorspace_fragment>
}`}),g8=class{level=new I(0,1,0);swing=new I;rough=.012;clock=0;get upset(){return this.swing.length()}step(e,t,n,r,i=0){this.clock+=e;let a=Math.max(.3,t.length());_8.copy(t).multiplyScalar(-1/a);let o=Math.max(1,Math.ceil(e/.008)),s=e/o;for(let e=0;e<o;e++){this.swing.addScaledVector(v8.subVectors(_8,this.level),62*s),this.swing.addScaledVector(v8.crossVectors(n,this.level),5*s),this.swing.multiplyScalar(Math.exp(-1.5*s)),this.swing.addScaledVector(this.level,-this.swing.dot(this.level));let e=this.swing.length();e>7&&this.swing.multiplyScalar(7/e),this.level.addScaledVector(this.swing,s).normalize()}let c=Math.min(.062,.007+this.upset*.0085+r*.03+i);this.rough+=(c-this.rough)*(1-Math.exp(-e/(c>this.rough?.12:1.1)))}wave(e){let t=0;for(let[n,r,i,a,o]of d8)t+=o*Math.sin(e.x*n+e.y*r+e.z*i+this.clock*a);return t*this.rough}},_8=new I,v8=new I,y8=.47,b8=-.98,x8=.42,S8=.74,C8=.92,w8=.14,T8=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function E8(e){if(e<b8||e>C8)return 0;let t=y8+-.23999999999999996*T8(x8,S8,e),n=-.84-e;return n>0?t-w8+Math.sqrt(Math.max(0,w8*w8-n*n)):t}var ex=`
float radius(float x) {
  if (x < ${b8.toFixed(3)} || x > ${C8.toFixed(3)}) return 0.0;
  float body = mix(${y8.toFixed(3)}, ${.23.toFixed(3)}, smoothstep(${x8.toFixed(3)}, ${S8.toFixed(3)}, x)), e = ${(-.84).toFixed(3)} - x;
  return e > 0.0 ? body - ${w8.toFixed(3)} + sqrt(max(0.0, ${(w8*w8).toFixed(6)} - e * e)) : body;
}`,tx=.034,nx=1800,rx=.86,ix=70,ax=70,ox=[.8,5],sx=e=>ox[0]+ox[1]*e,cx=class{group=new L;up=new I(1,0,0);water=new g8;uniforms=p8();points=[];heights=new Float32Array(nx);surface;amount=0;goal=0;wait=0;height=0;stream;slice=new L;flesh=new V({roughness:.6});rind=new V({roughness:.7});lid=new V({roughness:.55});drops;flying=Array.from({length:ix},()=>({p:new I,v:new I,life:0,size:1}));next=0;bubbles;rising=Array.from({length:ax},()=>({p:new I,size:0,speed:0}));stir=0;random=s8(21);constructor(){for(;this.points.length<nx;){let e=new I(b8+this.random()*1.9,(this.random()*2-1)*y8,(this.random()*2-1)*y8);Math.hypot(e.y,e.z)<E8(e.x)&&this.points.push(e)}let e=Array.from({length:90},(e,t)=>b8+1.9*t/89),t=e=>new Tu(e.map(([e,t])=>new P(e,t)),72).rotateZ(-Math.PI/2),n=t([[0,-.976],...e.map(e=>[Math.max(0,E8(e)-.004),e]),[0,C8]]),r=t([[0,-1.01],[.32999999999999996,-1.014],...e.filter(e=>e>-.96).map(e=>[E8(e)+tx,e-(e<-.84?tx*(1-(e-b8)/w8):0)])]),i=new B(n,m8(this.uniforms,1)),a=new B(n,m8(this.uniforms,0));this.surface=new B(new ed(2.4,2.4,64,64).rotateX(-Math.PI/2),h8(this.uniforms,ex,this.group.matrixWorld)),this.surface.frustumCulled=!1;let o=new L,s=i8(`#fffaf5`,.6),c=K(new yc(.305,.305,.17,60).rotateZ(-Math.PI/2),this.lid,.9400000000000001);o.add(c,K(new yc(.29000000000000004,.302,.02,60).rotateZ(-Math.PI/2),this.lid,1.034));for(let e=0;e<30;e++){let t=e/30*2*Math.PI;o.add(K(new yc(.009,.009,.15,6).rotateZ(-Math.PI/2),this.lid,.9400000000000001,Math.cos(t)*.307,Math.sin(t)*.307))}let l=o8(64,1024,e=>{e.fillStyle=`#fffaf5`,e.fillRect(0,0,64,1024),e.fillStyle=`#ff2f8b`;for(let t=-64;t<1024;t+=64)e.beginPath(),e.moveTo(0,t),e.lineTo(64,t+64),e.lineTo(64,t+96),e.lineTo(0,t+32),e.fill()});l.rotation=Math.PI/2,l.center.set(.5,.5);let u=new il([new I(-.9299999999999999,.13,0),new I(.2,.05,0),new I(1.1,-.01,0),new I(1.3,-.03,0),new I(1.42,-.12,.03),new I(1.47,-.3,.09)]);o.add(K(new ad(u,90,.036,18),new V({map:l,roughness:.55})),K(new id(.038,.012,10,24).rotateY(Math.PI/2),s,1.046,-.005));let d=e=>{let t=Math.floor(e*rx*nx);return t<=0?b8:f[Math.min(1799,t)]},f=this.points.map(e=>e.x).sort((e,t)=>e-t),p=o8(512,1024,e=>{e.strokeStyle=e.fillStyle=`#ffffff`,e.lineCap=`round`,e.textBaseline=`middle`,e.font=`900 74px "Sofia Sans Extra Condensed Variable", sans-serif`;for(let t=1;t<=20;t++){let n=1024*(1-(d(t/20)- -.86)/1.31),r=t%5==0;e.lineWidth=r?11:6,e.beginPath(),e.moveTo(330,n),e.lineTo(r?430:t%2?372:398,n),e.stroke(),r&&(e.textAlign=`right`,e.fillText(String(t*5),308,n+3))}}),m=new B(new yc(.509,.509,1.31,40,1,!0,-.2,1.1).rotateZ(-Math.PI/2),new ns({map:p,transparent:!0,depthWrite:!1,opacity:.94}));m.position.x=-.20500000000000002;let h=(e,t,n)=>K(new yc(e,e,t,48),n);this.slice.add(h(.2,.05,this.rind),h(.186,.054,s),h(.172,.058,this.flesh)),this.stream=new B(new yc(.03,.022,1,14).rotateZ(-Math.PI/2),new ns({transparent:!0,opacity:.9})),this.drops=new rc(new rd(.013,10,8),new V({roughness:.2,transparent:!0,opacity:.9}),ix),this.bubbles=new rc(new rd(.011,10,8),new ns({color:`#ffffff`,transparent:!0,opacity:.5,depthWrite:!1}),ax);for(let e of[this.drops,this.bubbles])e.instanceMatrix.setUsage(xt),e.frustumCulled=!1;let g=new B(r,l8(`#e8f4ff`,1,.5)),_=new B(r,l8(`#f2f8ff`));g.renderOrder=1,i.renderOrder=2,this.surface.renderOrder=3,this.drops.renderOrder=this.stream.renderOrder=4,a.renderOrder=5,this.bubbles.renderOrder=6,_.renderOrder=7,m.renderOrder=8,this.group.add(a8(o),this.slice,g,i,this.stream,this.drops,a,this.bubbles,_,m);for(let e of this.rising)this.bubble(e,!0)}get beside(){return this.surface}serve(e,t,n=!1){this.goal=Math.max(.015,e)*rx,this.amount=n?this.goal:0,this.wait=n?0:.35;let r=this.uniforms,i=new R(t.light),a=new R(t.deep);r.uShallow.value.copy(i).multiplyScalar(.85),r.uDeep.value.copy(a),r.uLine.value.copy(i).lerp(new R(`#ffffff`),.5).multiplyScalar(.35),r.uDark.value.copy(i).lerp(a,.5),r.uLight.value.copy(i),r.uClear.value=.52,this.stream.material.color.copy(i).lerp(a,.3),this.drops.material.color.copy(i),this.rind.color.set(t.deep),this.lid.color.set(t.light),this.flesh.map?.dispose(),this.flesh.map=o8(256,256,e=>{e.fillStyle=`#fff6e2`,e.fillRect(0,0,256,256);for(let n=0;n<9;n++){e.save(),e.translate(128,128),e.rotate(n/9*2*Math.PI);let r=e.createLinearGradient(0,-20,0,-124);r.addColorStop(0,t.light),r.addColorStop(1,t.deep),e.fillStyle=r,e.beginPath(),e.moveTo(0,-12),e.lineTo(36,-100),e.quadraticCurveTo(38,-120,0,-122),e.quadraticCurveTo(-38,-120,-36,-100),e.closePath(),e.fill(),e.restore()}}),this.flesh.needsUpdate=!0}get pouring(){return this.amount<this.goal}fill(e){let{heights:t}=this;return this.points.forEach((n,r)=>{t[r]=n.dot(e)}),t.sort(),t[Math.min(1799,Math.floor(this.amount*nx))]}update(e,t,n,r){let i=this.pouring&&(this.wait-=e)<=0;i&&(this.amount=Math.min(this.goal,this.amount+e*this.goal/sx(this.goal/rx))),this.stir=Math.min(1,this.stir*Math.exp(-e/1.6)+r*e*5),this.water.step(e,t,n,r,i?.02:0),this.group.position.set(-.12,0,0).applyQuaternion(this.group.quaternion),this.group.updateMatrixWorld(),gx.copy(this.group.quaternion).invert();let a=hx.copy(this.water.level).applyQuaternion(gx);this.height=this.fill(a);let o=this.uniforms;if(o.uUp.value.copy(a),o.uHigh.value=this.height,o.uTime.value=this.water.clock,o.uRough.value=this.water.rough,this.surface.position.copy(this.water.level).multiplyScalar(this.height).add(this.group.position),this.surface.quaternion.setFromUnitVectors(ux,this.water.level),this.stream.visible=i,i){let e=a.x>.3?Math.max(b8,this.height/a.x):b8,t=C8-e;this.stream.position.set((C8+e)/2,-.09,.05),this.stream.scale.set(t,1,1)}this.float(e,a),this.splash(e,a,r,i),this.fizz(e,a)}float(e,t){let{slice:n}=this;n.visible=this.amount>.03;let r=Math.max(-.88+.2*Math.hypot(t.y,t.z),Math.min(.44,this.height*t.x)),i=fx.set(r,0,0);px.set(0,t.y,t.z);let a=px.length();a>.05&&i.addScaledVector(px.divideScalar(a),Math.max(-1,Math.min(1,(this.height-r*t.x)/a))*(a>.3?1:a/.3));let o=Math.hypot(i.y,i.z),s=Math.max(0,E8(i.x)-.06-.2*Math.abs(t.x));o>s&&(i.y*=s/o,i.z*=s/o);let c=this.water.wave(mx.copy(i).addScaledVector(lx,.1))-this.water.wave(i);n.position.lerp(i.addScaledVector(t,.012),1-Math.exp(-e*16)),n.quaternion.slerp(_x.setFromUnitVectors(ux,mx.copy(t).addScaledVector(dx,c*5+.16).addScaledVector(lx,.05).normalize()).multiply(vx.setFromAxisAngle(ux,this.water.clock*.12)),1-Math.exp(-e*10))}splash(e,t,n,r){let i=Math.max(0,this.water.upset-2.6)*.35+Math.max(0,n-.25)*2.2+(r?.5:0),a=i*60*e*Math.min(1,this.amount*6);this.random()<a%1&&a++;for(let e=1;e<=Math.min(10,a);e++){let e=this.flying[this.next++%ix];if(r&&t.x>.3)e.p.set(this.height/t.x,-.09,.05);else{let n=this.points[Math.floor(this.random()*nx)];e.p.copy(n).addScaledVector(t,this.height-n.dot(t)+.005)}Math.hypot(e.p.y,e.p.z)>E8(e.p.x)-.02||(e.v.set(this.random()-.5,this.random()-.5,this.random()-.5).multiplyScalar(.9).addScaledVector(t,.6+this.random()*1.2*Math.min(1.3,.5+i)),e.life=2,e.size=.4+this.random()*.9)}this.flying.forEach((n,r)=>{if(n.life>0){n.life-=e,n.v.addScaledVector(t,-5.5*e),n.p.addScaledVector(n.v,e);let r=Math.max(0,E8(n.p.x)-.014),i=Math.hypot(n.p.y,n.p.z);i>r&&(n.p.y*=r/i,n.p.z*=r/i,n.v.multiplyScalar(Math.exp(-e*9))),n.p.x=Math.max(-.96,Math.min(.9,n.p.x)),n.p.dot(t)<this.height-.01&&(n.life=0)}let i=n.life>0?n.size*Math.min(1,n.life*4):0;this.drops.setMatrixAt(r,yx.makeScale(i,i,i).setPosition(n.p))}),this.drops.instanceMatrix.needsUpdate=!0}bubble(e,t=!1){let n=this.points[Math.floor(this.random()*nx)];e.p.copy(n),t||e.p.multiplyScalar(.96),e.size=.35+this.random()**2,e.speed=.16+.3*e.size}fizz(e,t){let n=14+56*this.stir;this.rising.forEach((r,i)=>{r.p.addScaledVector(t,r.speed*e*(1+this.stir));let a=E8(r.p.x)-.02,o=Math.hypot(r.p.y,r.p.z);a>0&&o>a&&(r.p.y*=a/o,r.p.z*=a/o),(r.p.dot(t)>this.height||a<=0)&&this.bubble(r);let s=i<n&&r.p.dot(t)<this.height-.02?r.size:0;this.bubbles.setMatrixAt(i,yx.makeScale(s,s,s).setPosition(r.p))}),this.bubbles.instanceMatrix.needsUpdate=!0}},lx=new I(1,0,0),ux=new I(0,1,0),dx=new I(0,0,1),fx=new I,px=new I,mx=new I,hx=new I,gx=new F,_x=new F,vx=new F,yx=new ur,bx=.036,xx=.47,Sx=.95,Cx=.2,wx=.66,Tx=.036,Ex=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function e5(e){let t=Math.abs(e);if(t>Sx)return 0;let n=bx+.434*Ex(0,wx,t),r=t-Sx+Cx;return r>0?n-Cx+Math.sqrt(Math.max(0,Cx*Cx-r*r)):n}var t5=e=>e.toFixed(4),n5=`
float bulb(float y) {
  float h = abs(y), body = mix(${t5(bx)}, ${t5(xx)}, smoothstep(0.0, ${t5(wx)}, h)), e = h - ${t5(.75)};
  return e > 0.0 ? body - ${t5(Cx)} + sqrt(max(0.0, ${t5(Cx*Cx)} - e * e)) : body;
}`,r5=.6,i5=.58,a5=.52,o5=1200,s5=220,c5=.0012,l5=class{group=new L;end=new I(0,1,0);heaps;points=[];values=new Float32Array(o5);sand;stream;grains;loose=Array.from({length:s5},()=>({p:new I,v:new I,life:0,size:1}));next=0;random=s8(31);ran=0;runs=!1;slides=0;constructor(){let e=this.random;for(;this.points.length<o5;){let t=new I((e()*2-1)*xx,e()*Sx,(e()*2-1)*xx);Math.hypot(t.x,t.z)<e5(t.y)&&this.points.push(t)}let t=(e,t)=>({share:e,n:new I(0,1,0),slope:t<0?a5:-.52,c:new I,high:0,side:t});this.heaps=[t(r5*.62,1),t(r5*.38,-1)];let n=Array.from({length:121},(e,t)=>Sx*(t/60-1)),r=new Tu(n.map(e=>new P(Math.max(1e-4,e5(e)-.003),e)),72),i=()=>({value:[new I,new I]});this.sand=new pd({uniforms:{uEye:{value:new I},uSun:{value:new I},uSky:{value:new I},uN:i(),uC:i(),uHigh:{value:[0,0]},uSlope:{value:[0,0]}},vertexShader:`varying vec3 vL, vG; void main(){ vL = position; vG = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
varying vec3 vL, vG; uniform vec3 uEye, uSun, uSky, uN[2], uC[2]; uniform float uHigh[2], uSlope[2]; uniform mat4 modelViewMatrix, projectionMatrix; ${n5}
float hash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float over(vec3 p, out vec3 n) {
  int i = p.y > 0.0 ? 0 : 1;
  vec3 d = p - uC[i]; d -= uN[i] * dot(d, uN[i]);
  float r = sqrt(dot(d, d) + ${c5});
  n = uN[i] + d * (uSlope[i] / r);
  return dot(p, uN[i]) + uSlope[i] * r - uHigh[i];
}
void main() {
  vec3 dir = normalize(vL - uEye), p = vL, n; float t = 0.0; bool hit = false;
  for (int i = 0; i < 56; i++) {
    p = vL + dir * t;
    if (t > 0.02 && (abs(p.y) > ${t5(Sx)} || length(p.xz) > bulb(p.y))) break;
    float d = over(p, n);
    if (d < 0.0008) { hit = true; break; }
    t += max(d * 0.8, 0.004);
  }
  if (!hit) discard;
  bool pressed = t < 0.004;
  n = normalize(pressed ? vG : n);
  // Every grain catches the light its own way.
  vec3 cell = floor(p * 230.0); float g = hash(cell), g2 = hash(cell + 7.0);
  n = normalize(n + (vec3(g, g2, hash(cell + 19.0)) - 0.5) * 0.75);
  float sun = max(0.0, dot(n, uSun)), sky = 0.5 + 0.5 * dot(n, uSky);
  vec3 col = mix(vec3(0.80, 0.40, 0.075), vec3(1.0, 0.72, 0.27), g * 0.75 + 0.12);
  if (g2 > 0.94) col = mix(col, vec3(0.38, 0.16, 0.04), 0.6);
  col *= 0.34 + 0.22 * sky + 0.62 * sun * (pressed ? 0.75 : 1.0);
  col += vec3(1.0, 0.9, 0.7) * step(0.985, g) * sun * 0.5;
  gl_FragColor = vec4(col, 1.0);
  vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_FragDepth = c.z / c.w * 0.5 + 0.5;
  #include <colorspace_fragment>
}`});let a=new B(r,this.sand);a.onBeforeRender=(e,t,n)=>{let r=this.sand.uniforms,i=g5.copy(this.group.quaternion).invert();r.uEye.value.copy(n.position).sub(this.group.position).applyQuaternion(i),r.uSun.value.set(-2.4,4.2,3.6).normalize().applyQuaternion(i),r.uSky.value.set(0,1,0).applyQuaternion(i)};let o=i8(`#f0a93c`,1);this.stream=new B(new yc(.0125,.016,1,10).translate(0,.5,0),o),this.stream.frustumCulled=!1,this.grains=new rc(new wu(.0072,0),i8(`#f6b94e`,1),s5),this.grains.instanceMatrix.setUsage(xt),this.grains.frustumCulled=!1;let s=[...n.filter(e=>e>=0&&e<.75).map(e=>[e5(e)+Tx,e]),...Array.from({length:15},(e,t)=>{let n=t/14*(Math.PI/2);return[.406+.1*Math.cos(n),.9500000000000001+.1*Math.sin(n)]}),[.2,1.05],[0,1.05]],c=(e=>new Tu(e.map(([e,t])=>new P(e,t)),96))([...s.slice(1).reverse().map(([e,t])=>[e,-t]),...s]),l=[new B(c,u8(1,.5)),new B(r,u8(1,.35)),new B(r,u8(0,.45)),new B(c,u8())];l.forEach((e,t)=>{e.renderOrder=t<2?1+t:3+t}),this.group.add(a,this.stream,this.grains,...l),this.level()}get up(){return this.end.set(0,u5.set(0,1,0).applyQuaternion(this.group.quaternion).y<0?-1:1,0)}get past(){return this.heaps[+(this.up.y>0)].share/r5}over(e,t){return d5.subVectors(t,e.c),d5.addScaledVector(e.n,-d5.dot(e.n)),t.dot(e.n)+e.slope*Math.sqrt(d5.lengthSq()+c5)-e.high}level(){for(let e of this.heaps){if(e.share<1e-4){e.high=-9;continue}let{values:t}=this,{n,c:r,slope:i,side:a}=e;for(let e=0;e<o5;e++){let o=this.points[e],s=o.y*a,c=o.x-r.x,l=s-r.y,u=o.z-r.z,d=c*n.x+l*n.y+u*n.z;t[e]=o.x*n.x+s*n.y+o.z*n.z+i*Math.sqrt(Math.max(0,c*c+l*l+u*u-d*d)+c5)}t.sort();let o=Math.min(1198.999,e.share*o5),s=Math.floor(o);e.high=t[s]+(t[s+1]-t[s])*(o-s)}}update(e,t,n,r){g5.copy(this.group.quaternion).invert();let i=h5.copy(t).applyQuaternion(g5),a=m5.copy(i).multiplyScalar(-1/Math.max(.05,i.length())),o=0;for(let t of this.heaps){let n=Math.acos(Math.max(-1,Math.min(1,t.n.dot(a)))),i=Math.max(0,i5-.45*Math.abs(t.slope))*Math.exp(-r*9),s=Math.max(0,n-i)*(1-Math.exp(-e*8));if(s>1e-5){let e=d5.crossVectors(t.n,a);e.lengthSq()<1e-6&&e.set(1,0,0).addScaledVector(t.n,-t.n.x),t.n.applyAxisAngle(e.normalize(),s).normalize(),t.slope*=Math.exp(-s*2.2)}t.slope*=Math.exp(-e*r*9),t.share>.01&&(o=Math.max(o,s/e*Math.min(1,t.share*5)))}this.slides+=(Math.min(1,o/4)-this.slides)*(1-Math.exp(-e*12));let s=this.heaps[a.y>0?0:1],c=this.heaps[+(a.y>0)];this.runs=Math.abs(a.y)>.4&&s.share>0&&this.over(s,p5.set(0,s.side*.02,0))<.05,this.ran=this.runs?this.ran+e:0;let l=0;if(this.runs){let t=Math.min(s.share,r5/60*e);s.share-=t,c.share+=t,s.share<1e-6&&(c.share+=s.share,s.share=0);let n=1-Math.exp(-e*.45);s.slope+=(-.52-s.slope)*n,s.c.lerp(p5.set(0,0,0),n),l=this.fall(c,a),c.slope+=(a5-c.slope)*n*1.6,c.c.lerp(p5.copy(a).multiplyScalar(-l),Math.min(1,n*4))}this.level(),this.pour(e,a,l,o);let u=this.sand.uniforms;this.heaps.forEach((e,t)=>{u.uN.value[t].copy(e.n),u.uC.value[t].copy(e.c),u.uHigh.value[t]=e.high,u.uSlope.value[t]=e.slope})}fall(e,t){let n=.03;for(;n<1.2&&(p5.copy(t).multiplyScalar(-n),!(Math.abs(p5.y)>.945||Math.hypot(p5.x,p5.z)>e5(p5.y)-.012||this.over(e,p5)<0));n+=.012);return n}pour(e,t,n,r){let{stream:i,random:a}=this,o=Math.min(n,4*this.ran*this.ran+.02);if(i.visible=this.runs,this.runs){i.quaternion.setFromUnitVectors(u5.set(0,1,0),p5.copy(t).negate());let e=.92+.16*a();i.scale.set(e,o,e)}let s=(e,n,r)=>{let i=this.loose[this.next++%s5];i.p.copy(e),i.life=.9,i.size=.6+a()*.8,i.v.set(a()-.5,a()-.5,a()-.5).multiplyScalar(n).addScaledVector(t,r)};if(this.runs){for(let n=0;n<2;n++)a()<e*60&&s(p5.set((a()-.5)*.03,0,(a()-.5)*.03).addScaledVector(t,-a()*o),.06,-1.2);if(o>=n)for(let r=0;r<2;r++)a()<e*50&&s(p5.copy(t).multiplyScalar(-n+.015),.8,.35+a()*.5)}if(r>.6)for(let e of this.heaps)for(let t=0;t<Math.min(6,r*2*e.share*3);t++){let t=this.points[Math.floor(a()*o5)];p5.set(t.x,t.y*e.side,t.z),p5.addScaledVector(e.n,.012-this.over(e,p5)),Math.abs(p5.y)<Sx&&p5.y*e.side>0&&Math.hypot(p5.x,p5.z)<e5(p5.y)-.01&&s(f5.copy(p5),.7,.1)}this.loose.forEach((n,r)=>{if(n.life>0){n.life-=e,n.v.addScaledVector(t,-6*e),n.p.addScaledVector(n.v,e);let r=e5(n.p.y)-.008,i=Math.hypot(n.p.x,n.p.z);Math.abs(n.p.y)>Sx||r<=0?n.life=0:i>r&&(n.p.x*=r/i,n.p.z*=r/i,n.v.multiplyScalar(.6)),this.over(n.p.y>0?this.heaps[0]:this.heaps[1],n.p)<0&&(n.life=0)}let i=n.life>0?n.size:0;this.grains.setMatrixAt(r,_5.makeScale(i,i,i).setPosition(n.p))}),this.grains.instanceMatrix.needsUpdate=!0}},u5=new I(0,1,0),d5=new I,f5=new I,p5=new I,m5=new I,h5=new I,g5=new F,_5=new ur,v5=[`#f0203c`,`#ffb400`,`#12a8f0`,`#22b455`,`#ff4fa0`,`#ff6a13`],y5=1.33,b5=null;function x5(e){let t=new B(function(){if(b5)return b5;let e=[];for(let t=0;t<=56;t++){let n=Math.PI*(1-t/56),r=Math.max(0,-Math.cos(n));e.push(new P(Math.sin(n)*(1-.2*r*r),Math.cos(n)*(1+.22*r*r)))}e[0].set(.055,-1.25),e[1].set(.1,-1.205);let t=[[0,-1.47],[.115,-1.47],[.135,-1.44],[.08,-1.39],[.05,y5*-1],[.085,-1.3],[.075,-1.27]].map(([e,t])=>new P(e,t));return e[e.length-1].x=0,b5=new Tu([...t,...e],56)}(),function(e){return new pd({transparent:!0,uniforms:{uC:{value:new R(e)}},vertexShader:`varying vec3 vN, vP; varying float vY; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vY = position.y; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
varying vec3 vN, vP; varying float vY; uniform vec3 uC; ${r8}
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), sun = normalize(vec3(-0.45, 0.75, 0.55));
  if (dot(n, v) < 0.0) n = -n;
  float c = max(0.0, dot(n, v)), lit = 0.5 + 0.5 * dot(n, sun), through = pow(max(0.0, dot(n, -sun)), 1.6);
  vec3 deep = uC * uC * 0.55 + uC * 0.12;
  vec3 col = mix(deep, uC, smoothstep(0.05, 0.85, lit)) + uC * through * 0.45 + (uC * 0.5 + 0.12) * pow(max(0.0, lit - 0.55) * 2.2, 3.0) * 0.55;
  col = mix(col, deep, 0.55 * pow(1.0 - c, 2.2));
  col = mix(col, deep, smoothstep(-1.10, -1.28, vY) * 0.45); // little stretched at the knot
  vec3 r = reflect(-v, n);
  col += vec3(1.0, 0.98, 0.95) * lamps(r) * 0.8 + 0.07 * pow(1.0 - c, 4.0);
  gl_FragColor = vec4(col, 0.93 + 0.07 * pow(1.0 - c, 1.5));
  #include <colorspace_fragment>
}`})}(e));return t.castShadow=!0,t}var S5=18,C5=class{mesh;bits=Array.from({length:S5},()=>({p:new I,v:new I,q:new F,w:new I,s:0}));left=0;constructor(){let e=new rd(1,14,10,0,1.1,1.1,.75),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=e%15/14-.5,r=Math.floor(e/15)/10-.5,i=1-1.5*r*r+.1*Math.sin(r*13),a=1-1.3*n*n+.12*Math.sin(n*11+1);t.setXYZ(e,Math.sin(n*1.5*i)*.7,r*.8*a,(Math.cos(n*1.5*i)-1)*.9-.25*r*r)}e.computeVertexNormals(),this.mesh=new rc(e,new V({roughness:.45,side:2,transparent:!0}),S5),this.mesh.frustumCulled=this.mesh.visible=!1,this.mesh.castShadow=!0}start(e,t,n){this.left=2.4,this.mesh.visible=!0,this.mesh.material.color.set(n),this.bits.forEach((n,r)=>{let i=1-2*(r+.5)/S5,a=r*2.4,o=Math.sqrt(1-i*i);n.v.set(Math.cos(a)*o,i,Math.sin(a)*o),n.p.copy(e).addScaledVector(n.v,t*.75),n.v.multiplyScalar(4+Math.random()*7).multiplyScalar(.5+t),n.q.random(),n.w.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(26),n.s=t*(.22+Math.random()*.36)}),this.update(0)}stop(){this.left=0,this.mesh.visible=!1}update(e){this.left<=0||((this.left-=e)<=0?this.mesh.visible=!1:(this.bits.forEach((t,n)=>{let r=Math.exp(-e*4.2);t.v.multiplyScalar(r).y-=8*e,t.w.multiplyScalar(Math.exp(-e*1.2)),t.p.addScaledVector(t.v,e);let i=t.w.length();i>.01&&t.q.premultiply(t7.setFromAxisAngle(T5.copy(t.w).divideScalar(i),i*e)),this.mesh.setMatrixAt(n,n7.compose(t.p,t.q,T5.setScalar(t.s)))}),this.mesh.instanceMatrix.needsUpdate=!0))}},w5=class{mesh;count;radius;constructor(e,t,n=`#fff4e2`){this.count=e,this.radius=t;let r=new _o,i=[];for(let t=0;t<e-1;t++)for(let e=0;e<6;e++){let n=t*6+e,r=t*6+(e+1)%6;i.push(n,r,n+6,r,r+6,n+6)}r.setIndex(i);for(let t of[`position`,`normal`])r.setAttribute(t,new z(new Float32Array(e*18),3));this.mesh=new B(r,new V({color:n,roughness:.9,side:2})),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}lay(e){let{position:t,normal:n}=this.mesh.geometry.attributes;for(let r=0;r<this.count;r++){T5.subVectors(e[Math.min(this.count-1,r+1)],e[Math.max(0,r-1)]).normalize(),E5.set(T5.y,-T5.x,0),E5.lengthSq()<1e-6&&E5.set(1,0,0),E5.normalize(),e7.crossVectors(T5,E5);for(let i=0;i<6;i++){let a=Math.cos(i/3*Math.PI),o=Math.sin(i/3*Math.PI),s=E5.x*a+e7.x*o,c=E5.y*a+e7.y*o,l=E5.z*a+e7.z*o,u=e[r],d=r*6+i;n.setXYZ(d,s,c,l),t.setXYZ(d,u.x+s*this.radius,u.y+c*this.radius,u.z+l*this.radius)}}t.needsUpdate=n.needsUpdate=!0}},T5=new I,E5=new I,e7=new I,t7=new F,n7=new ur,r7=.62,i7=36,a7=.075,o7=new I(0,-3.1,0),s7=1/120,c7={tied:1.6,free:7},l7=2,u7=1.6,d7=.55,f7=.35,p7=1.55,m7=2.2,h7=2.1,g7=new I(0,-1.25,0),_7=class{group=new L;beside=new L;pos=new I(0,o7.y+35*a7+r7*y5,0);thread=Array.from({length:i7},()=>new I);gone=null;full=1;was=this.pos.clone();old=this.thread.map(e=>e.clone());axis=new I(0,1,0);swing=new I;ball;string=new w5(i7,.0085);burst=new C5;hue=0;late=0;clock=0;cues=[];held=null;finger=new I;grip=new I;touched=0;moved=0;constructor(){this.ball=x5(v5[0]),this.group.add(this.ball),this.beside.add(this.string.mesh,this.burst.mesh),this.thread.forEach((e,t)=>e.set(0,this.pos.y-r7*y5-t*a7,0)),this.old.forEach((e,t)=>e.copy(this.thread[t])),this.show()}heard(){return this.cues.shift()}take(e,t,n){if(e===`down`){this.held=null,this.finger.set(t,n,0),this.touched=this.clock,this.moved=0;let e=Math.hypot(t-this.pos.x,n-this.pos.y);if(this.gone===null&&this.full===1&&e<r7*1.08){this.held=`ball`,this.grip.set(this.pos.x-t,this.pos.y-n,0);return}let r=.34;this.thread.forEach((e,i)=>{let a=Math.hypot(e.x-t,e.y-n);i<34&&a<r&&(r=a,this.held=i)})}else this.moved+=Math.hypot(t-this.finger.x,n-this.finger.y),this.finger.set(t,n,0),e===`up`&&(this.held===`ball`&&this.moved<.1&&this.clock-this.touched<.4&&this.pop(),this.held=null)}pop(){if(this.gone!==null||this.full<1)return;this.gone=0,this.held=null,this.cues.push(`pop`),this.burst.start(this.pos,r7,v5[this.hue]);let e=Math.random()*6;this.old.forEach((t,n)=>{let r=Math.exp(-n/12);t.x-=Math.sin(n*.8+e)*.022*r,t.z-=Math.cos(n*.8+e)*.022*r,t.y+=.02*r})}reset(){this.gone===null&&this.full===1&&(this.was.copy(this.pos.set(0,o7.y+35*a7+r7*y5,0)),this.thread.forEach((e,t)=>this.old[t].copy(e.set(0,this.pos.y-r7*y5-t*a7,0))))}update(e,t){for(this.burst.update(e),this.late=Math.min(.1,this.late+e);this.late>=s7;)this.late-=s7,this.step(t);this.show()}step(e){let{pos:t,was:n,thread:r,old:i,axis:a,held:o}=this;this.clock+=s7,this.gone!==null&&(this.gone+=s7)>m7&&(this.gone=null,this.full=0,this.hue=(this.hue+1)%v5.length,this.ball.material.uniforms.uC.value.set(v5[this.hue]),this.was.copy(t.copy(g7)),this.axis.set(0,1,0),this.cues.push(`inflate`)),this.full<1&&(this.full=Math.min(1,this.full+s7/h7));let s=this.gone===null,c=s&&this.full===1,l=r7*this.size,u=x7.copy(e).clampLength(0,3);if(c){let e=this.clock;y7.subVectors(t,n).multiplyScalar(1-l7*s7).addScaledVector(u,-8*s7*s7),y7.x+=.22*Math.sin(e*.7)*Math.sin(e*.31+1)*s7*s7,y7.z+=.16*Math.sin(e*.53+2)*s7*s7,o===`ball`&&(b7.copy(this.finger).add(this.grip).sub(t).clampLength(0,1.2),y7.multiplyScalar(.93).addScaledVector(b7,260*s7*s7)),n.copy(t),t.add(y7.clampLength(0,9*s7))}let d=1-u7*s7;for(let e=0;e<i7;e++)y7.subVectors(r[e],i[e]).multiplyScalar(d).addScaledVector(u,(s?c7.tied:c7.free)*s7*s7),i[e].copy(r[e]),r[e].add(y7.clampLength(0,14*s7));for(let e=1;e<35;e++)r[e].addScaledVector(y7.addVectors(r[e-1],r[e+1]).multiplyScalar(.5).sub(r[e]),.12);typeof o==`number`&&(b7.copy(this.finger).sub(o7).clampLength(0,(35-o)*a7*.995).add(o7),this.grip.copy(b7));for(let e=0;e<40;e++){if(r[35].copy(o7),typeof o==`number`){let e=r[o];e.add(y7.subVectors(this.grip,e).multiplyScalar(.5))}s&&(y7.copy(t).addScaledVector(a,-l*y5).sub(r[0]),r[0].addScaledVector(y7,c?.97:1),c&&t.addScaledVector(y7,-.03));for(let e=0;e<35;e++){y7.subVectors(r[e+1],r[e]);let t=y7.length()||1e-6;t<a7&&s||(y7.multiplyScalar(.5*(t-a7)/t),r[e].add(y7),r[e+1].sub(y7))}}c&&(t.x=Math.max(-.55,Math.min(d7,t.x)),t.z=Math.max(-.35,Math.min(f7,t.z)),t.y=Math.min(p7,t.y)),b7.subVectors(t,r[2]).normalize().multiplyScalar(.75).addScaledVector(u,-.25).normalize(),this.swing.addScaledVector(y7.subVectors(b7,a),70*s7).multiplyScalar(1-5*s7),a.addScaledVector(this.swing,s7).normalize()}get size(){let e=this.full;return .1+.9*Math.min(1,1-(1-e)**1.7+.015*Math.sin(e*40)*(1-e))}show(){let{size:e}=this;this.ball.visible=this.gone===null,this.group.position.copy(this.pos),this.group.quaternion.copy(S7.setFromUnitVectors(v7,this.axis)),this.ball.scale.set(r7*e*(.72+.28*e),r7*e,r7*e*(.72+.28*e)),this.string.lay(this.thread)}},v7=new I(0,1,0),y7=new I,b7=new I,x7=new I,S7=new F,C7=.53,w7=.24,T7=-1,E7=.4,e9=.72,t9=.96,n9=.13,r9=.045,i9=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function a9(e){if(e<T7||e>t9)return 0;let t=C7+-.29000000000000004*i9(E7,e9,e),n=-.87-e;return n>0?t-n9+Math.sqrt(Math.max(0,n9*n9-n*n)):t}var o9=.02,s9=34,c9=106,l9=(()=>{let e=[[0,T7]];for(let t=0;t<=160;t++){let n=-.9995+1.959*t/160;e.push([a9(n),n])}e.push([0,t9]);let t=new Float32Array(3604);for(let n=0;n<c9;n++)for(let r=0;r<s9;r++){let i=r*o9,a=-1.06+n*o9,o=9;for(let t=1;t<e.length;t++){let[n,r]=e[t-1],[s,c]=e[t],l=s-n,u=c-r,d=Math.max(0,Math.min(1,((i-n)*l+(a-r)*u)/(l*l+u*u||1)));o=Math.min(o,Math.hypot(i-n-l*d,a-r-u*d))}t[n*s9+r]=i<a9(a)?o:-o}return(e,n)=>{let r=Math.min(32.999,e/o9),i=Math.max(0,Math.min(104.999,(n-T7+.06)/o9)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*s9+a;return(t[l]*(1-s)+t[l+1]*s)*(1-c)+(t[l+s9]*(1-s)+t[l+s9+1]*s)*c}})(),u9=1/300,d9=9,f9=[.07,.2],p9=3,m9=Math.exp(-4*u9),h9=[[`#ff2f5e`,`#ffd23e`],[`#1fb6ff`,`#ffffff`],[`#19c37d`,`#ffe34d`],[`#ff7a1c`,`#ffffff`],[`#7a4bff`,`#ff5dc8`],[`#ffffff`,`#ff3d3d`],[`#00d1c7`,`#2743ff`],[`#ffd23e`,`#ff5a1f`]],g9=class{group=new L;pos=[];vel=[];size=[];roll=[];turn=[];mesh;before=new I;rest=0;hit=0;constructor(){let e=s8(17);for(let t=0;t<44;t++){this.size.push(t<3?.148:.092+e()*.016);let n=t*2.4,r=.12+.2*e();this.pos.push(new I(Math.cos(n)*r,-.8+t*.026,Math.sin(n)*r)),this.vel.push(new I),this.roll.push(new I),this.turn.push(new F(e()-.5,e()-.5,e()-.5,e()-.5).normalize())}let t=new rd(1,30,22),n=new Float32Array(132),r=new Float32Array(132),i=new Float32Array(44);for(let e=0;e<44;e++){let[t,a]=h9[e%h9.length];new R(t).toArray(n,e*3),new R(a).toArray(r,e*3),i[e]=e===1?2:+(e%5==4)}t.setAttribute(`aOne`,new Ss(n,3)),t.setAttribute(`aTwo`,new Ss(r,3)),t.setAttribute(`aKind`,new Ss(i,1)),this.mesh=new rc(t,eS(),44),this.mesh.instanceMatrix.setUsage(xt),this.mesh.frustumCulled=!1;let a=Array.from({length:90},(e,t)=>T7+1.96*t/89),o=e=>new Tu(e.map(([e,t])=>new P(e,t)),96),s=o([[0,-1.11],[.2,-1.11],...((e,t,n)=>Array.from({length:13},(e,t)=>{let r=t/12*(Math.PI/2);return[.4750000000000001+n*Math.sin(r),-1.01-n*Math.cos(r)]}))(.5750000000000001,-1.11,.1),...a.filter(e=>e>-.96).map(e=>[a9(e)+r9-(e<-.87?a9(e)-C7:0),e]),[.285,.98],[.295,.99],[.31,1.01],[.315,1.035],[.315,1.07],[.308,1.092],[.29,1.105],[.265,1.11],[.248,1.1],[w7,1.08]]),c=o([[0,T7],...a.map(e=>[a9(e),e]),[w7,1.08]]),l=o8(256,256,t=>{t.fillStyle=`#c99a62`,t.fillRect(0,0,256,256);for(let n=0;n<900;n++)t.fillStyle=e()>.5?`rgba(92,54,22,.35)`:`rgba(255,226,180,.3)`,t.beginPath(),t.ellipse(e()*256,e()*256,1+e()*5,1+e()*2,e()*3,0,7),t.fill()}),u=K(new yc(.26,.236,.26,48),new V({map:l,roughness:1}),0,1.0899999999999999),d=[new B(s,u8(1,.5)),new B(c,u8(1,.35)),new B(c,u8(0,.45)),new B(s,u8())];d.forEach((e,t)=>{e.renderOrder=t<2?1+t:3+t}),this.group.add(this.mesh,u,...d);for(let e=0;e<700;e++)this.step(b9.set(0,-9,0),x9.set(0,0,0),S9.set(0,0,0));this.hit=0,this.draw()}knock(){let e=this.hit;return this.hit=0,e}update(e,t,n,r){w9.copy(this.group.quaternion).invert();let i=b9.copy(t).multiplyScalar(d9).applyQuaternion(w9),a=x9.copy(n).applyQuaternion(w9),o=S9.subVectors(a,this.before).divideScalar(e).clampLength(0,60);for(this.before.copy(a),this.rest=Math.min(.05,this.rest+e);this.rest>=u9;)this.rest-=u9,this.step(i,a,o);this.draw()}step(e,t,n){let{pos:r,vel:i,roll:a,turn:o}=this,s=Math.exp(-.25*u9),c=Math.exp(-.9*u9);for(let l=0;l<44;l++){let u=r[l],d=i[l];d.addScaledVector(e,u9),d.addScaledVector(_9.crossVectors(t,d),-2*u9).addScaledVector(v9.crossVectors(t,_9.crossVectors(t,u)),-.0033333333333333335).addScaledVector(_9.crossVectors(n,u),-.0033333333333333335),d.multiplyScalar(s).clampLength(0,9),a[l].multiplyScalar(c),d.lengthSq()<.03&&(d.multiplyScalar(m9),a[l].multiplyScalar(m9)),u.addScaledVector(d,u9);let f=a[l].length();f>.01&&o[l].premultiply(T9.setFromAxisAngle(_9.copy(a[l]).divideScalar(f),f*u9)).normalize()}for(let e=0;e<p9;e++)this.meet()}meet(){let{pos:e,size:t}=this;for(let n=0;n<44;n++)for(let r=n+1;r<44;r++){let i=y9.subVectors(e[n],e[r]),a=t[n]+t[r],o=i.lengthSq();if(o>=a*a||o===0)continue;let s=Math.sqrt(o),c=t[r]**3/(t[n]**3+t[r]**3);i.divideScalar(s);let l=Math.max(0,a-s-6e-4)*.4;e[n].addScaledVector(i,l*c),e[r].addScaledVector(i,-l*(1-c)),this.touch(n,r,i,c)}for(let n=0;n<44;n++){let r=e[n];for(let e=0;e<2;e++){let e=Math.hypot(r.x,r.z),i=l9(e,r.y);if(i>=t[n])break;let a=.012,o=l9(e+a,r.y)-l9(Math.abs(e-a),r.y),s=l9(e,r.y+a)-l9(e,r.y-a),c=Math.hypot(o,s)||1;y9.set(e>1e-5?r.x/e*(o/c):0,s/c,e>1e-5?r.z/e*(o/c):0).normalize(),r.addScaledVector(y9,t[n]-i),this.touch(n,-1,y9,1)}}}touch(e,t,n,r){let{vel:i,roll:a,size:o}=this,s=_9.copy(i[e]).add(v9.crossVectors(a[e],n).multiplyScalar(-o[e]));t>=0&&s.sub(i[t]).sub(v9.crossVectors(a[t],n).multiplyScalar(o[t]));let c=s.dot(n);if(c>=0)return;-c>this.hit&&-c>.25&&(this.hit=-c);let l=-c*(1+(c<-.35?.55:0));i[e].addScaledVector(n,l*r),t>=0&&i[t].addScaledVector(n,-l*(1-r)),s.addScaledVector(n,-c);let u=s.length();if(u<1e-5)return;let d=Math.min(f9[+(t<0)]*l,2/7*u)/u;i[e].addScaledVector(s,-d*r),a[e].addScaledVector(v9.crossVectors(n,s),2.5*d*r/o[e]),t>=0&&(i[t].addScaledVector(s,d*(1-r)),a[t].addScaledVector(v9.crossVectors(n,s),2.5*d*(1-r)/o[t]))}draw(){for(let e=0;e<44;e++)this.mesh.setMatrixAt(e,E9.compose(this.pos[e],this.turn[e],C9.setScalar(this.size[e])));this.mesh.instanceMatrix.needsUpdate=!0}},_9=new I,v9=new I,y9=new I,b9=new I,x9=new I,S9=new I,C9=new I,w9=new F,T9=new F,E9=new ur,eS=()=>new pd({vertexShader:`
attribute vec3 aOne, aTwo; attribute float aKind; varying vec3 vL, vD, vN, vV, vOne, vTwo; varying float vKind;
void main() {
  mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0);
  vL = position; vV = w.xyz - cameraPosition; vD = transpose(mat3(m)) * vV; vN = mat3(m) * position;
  vOne = aOne; vTwo = aTwo; vKind = aKind;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`
varying vec3 vL, vD, vN, vV, vOne, vTwo; varying float vKind; ${r8}
void main() {
  vec3 l = normalize(vL), d = normalize(vD), n = normalize(vN), v = normalize(vV), sun = normalize(vec3(-2.4, 4.2, 3.6)), col;
  float lit = max(0.0, dot(n, sun)), sky = 0.5 + 0.5 * n.y;
  if (vKind > 1.5) {
    float seam = min(min(abs(l.x), abs(l.y)), abs(length(l.xz - vec2(sign(l.x) * 1.15, 0.0)) - 0.78));
    col = mix(vec3(0.06, 0.02, 0.05), vec3(1.0, 0.24, 0.02), smoothstep(0.03, 0.05, seam)) * (0.35 + 0.25 * sky + 0.6 * lit);
  } else if (vKind > 0.5) {
    float s = sin(atan(l.z, l.x) * 2.0 + l.y * 5.0 + sin(l.y * 7.0 + l.x * 3.0) * 0.8);
    col = mix(vOne, vTwo, smoothstep(-0.12, 0.12, s)) * (0.35 + 0.25 * sky + 0.6 * lit);
  } else {
    vec3 r = refract(d, l, 0.66); float far = 2.0 * abs(dot(r, l)), left = 1.0; vec3 sum = vec3(0.0);
    for (int i = 0; i < 14; i++) {
      vec3 p = l + r * far * (float(i) + 0.5) / 14.0;
      float a = p.y * 2.2, c = cos(a), s = sin(a); vec2 q = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
      float o = length(q), turn = atan(q.y, q.x), vane = abs(sin(turn * 1.5)) * o * 0.66, reach = 0.72 * sqrt(max(0.0, 1.0 - p.y * p.y * 1.15));
      float k = smoothstep(0.075, 0.03, vane) * smoothstep(reach, reach - 0.1, o) * 0.8;
      vec3 paint = mix(vOne, vTwo, smoothstep(-0.2, 0.2, sin(turn * 1.5 + 0.8) * cos(turn * 0.5)));
      sum += left * k * paint * (0.7 + 0.5 * lit + 0.25 * p.y); left *= 1.0 - k;
    }
    // Clear glass gathers the light on the side away from the lamp.
    float glow = pow(max(0.0, dot(-n, sun) * 0.5 + 0.5), 3.0);
    vec3 clear = mix(vec3(0.10, 0.16, 0.42), vec3(0.62, 1.0, 1.05), 0.22 * sky + glow * 1.05);
    col = sum + left * clear;
  }
  float f = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(n, -v)), 4.0);
  col = mix(col, vec3(0.72, 0.74, 0.95) * (0.35 + 0.65 * sky), f * 0.65);
  vec3 m = reflect(v, n);
  col += lamps(m) * 1.1 + vec3(1.0, 0.97, 0.9) * pow(max(0.0, dot(m, sun)), 160.0) * 0.7;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`}),tS=.74,nS=.105,rS=new I(0,1,0),iS=e=>nS*(1-e**3.4)*(.7+.3*Math.min(1,e/.3)),aS=e=>.075+.075*(2*e-1)**2+(e<.24?.045:e>.84?.018:0),oS=e=>-.075*(1-Math.abs(2*e-1)**5),sS=e=>(e-.5)*tS;function cS(e,t,n,r=.96){let i=[],a=[],o=[];for(let s=0;s<=30;s++){let c=e+(t-e)*s/30,l=iS(c)*r,u=n(c);if(i.push(sS(c),u,l,sS(c),u,-l),a.push(c*2,0,c*2,1),s<30){let e=s*2;o.push(e,e+2,e+1,e+1,e+2,e+3)}}let s=new _o;return s.setAttribute(`position`,new z(new Float32Array(i),3)),s.setAttribute(`uv`,new z(new Float32Array(a),2)),s.setIndex(o),s.computeVertexNormals(),s}var lS=.56,uS=.165,dS=-1.02,fS=.52,pS=.96,mS=1.13,hS=.13,gS=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function _S(e){if(e<dS||e>mS)return 0;let t=lS+-.395*gS(fS,pS,e),n=-.89-e;return n>0?t-hS+Math.sqrt(Math.max(0,hS*hS-n*n)):t}var vS=`
float radius(float x) {
  if (x < ${dS.toFixed(3)} || x > ${mS.toFixed(3)}) return 0.0;
  float body = mix(${lS.toFixed(3)}, ${uS.toFixed(3)}, smoothstep(${fS.toFixed(3)}, ${pS.toFixed(3)}, x)), e = ${(-.89).toFixed(3)} - x;
  return e > 0.0 ? body - ${hS.toFixed(3)} + sqrt(max(0.0, ${(hS*hS).toFixed(6)} - e * e)) : body;
}`,yS=.36,bS=1800,xS=new I(-.21,0,0),SS=.024,CS=110,wS=class{group=new L;ship=a8(function(){let e=new L,t=o8(1024,256,e=>{e.fillStyle=`#7a4420`,e.fillRect(0,0,1024,256);for(let t=0;t<256;t+=13){e.fillStyle=`rgba(${t%26?`255,214,160,.10`:`40,16,4,.12`})`,e.fillRect(0,t,1024,13),e.fillStyle=`rgba(30,12,4,.55)`,e.fillRect(0,t,1024,1.6);for(let n=t*37%190;n<1024;n+=190)e.fillRect(n,t,2,13)}e.fillStyle=`#f4e6c8`,e.fillRect(0,44,1024,34),e.fillStyle=`#ffc61a`,e.fillRect(0,0,1024,12),e.fillRect(0,82,1024,5),e.fillStyle=`#2a1408`;for(let t=150;t<880;t+=74)e.fillRect(t,50,26,22);e.fillStyle=`#a33a22`,e.fillRect(0,176,1024,80)});e.add(K(function(){let e=[],t=[],n=[];for(let r of[1,-1]){let i=e.length/3;for(let a=0;a<=48;a++)for(let o=0;o<=14;o++){let s=a/48,c=o/14,l=aS(s),u=oS(s);if(e.push(sS(s)+(s>.9?(s-.9)*.45*(1-c):0),l+(u-l)*c,r*iS(s)*Math.cos(c*Math.PI/2)**.5),t.push(s,1-c),a<48&&o<14){let e=i+a*15+o,t=e+14+1;r>0?n.push(e,e+1,t,t,e+1,t+1):n.push(e,t,e+1,t,t+1,e+1)}}}let r=new _o;return r.setAttribute(`position`,new z(new Float32Array(e),3)),r.setAttribute(`uv`,new z(new Float32Array(t),2)),r.setIndex(n),r.computeVertexNormals(),r}(),new V({map:t,roughness:.75,side:2})));let n=new V({map:c8(`#d59b5c`,`#7a4a20`,3),roughness:.85});e.add(K(cS(0,.985,e=>aS(e)-(e<.24||e>.84?.02:.028)),n));let r=o8(256,192,e=>{e.fillStyle=`#7a4420`,e.fillRect(0,0,256,192),e.fillStyle=`#ffc61a`,e.fillRect(0,6,256,9),e.fillRect(0,96,256,7);for(let t=0;t<5;t++)e.fillStyle=`#3a1c0a`,e.fillRect(18+t*46,30,36,54),e.fillStyle=`#ffe08a`,e.fillRect(23+t*46,35,11,20),e.fillRect(38+t*46,35,11,20),e.fillRect(23+t*46,59,11,20),e.fillRect(38+t*46,59,11,20)}),i=new ed(iS(0)*2,aS(0)+.02);i.rotateY(-Math.PI/2),e.add(K(i,new V({map:r,roughness:.7,side:2}),sS(0)-5e-4,aS(0)/2-.01));let a=i8(`#8d5a2e`,.8),o=i8(`#4a3a2c`,1),s=new V({color:`#fff3dc`,roughness:1,side:2,emissive:`#b98f5a`,emissiveIntensity:.12}),c=(t,n,r,i=a,o=r)=>{let s=K(new yc(o,r,t.distanceTo(n),r>.003?10:4),i);s.position.copy(t).lerp(n,.5),s.quaternion.setFromUnitVectors(rS,n.clone().sub(t).normalize()),e.add(s)},l=(e,t,n=0)=>new I(e,t,n),u=o8(512,384,e=>{e.fillStyle=`#fff3dc`,e.fillRect(0,0,512,384),e.strokeStyle=`rgba(120,85,45,.25)`,e.lineWidth=2;for(let t=64;t<512;t+=64)e.beginPath(),e.moveTo(t,0),e.lineTo(t,384),e.stroke();e.fillStyle=`#ff7a1c`,e.beginPath(),e.arc(256,196,112,0,7),e.fill(),e.strokeStyle=`#4a1a3a`,e.lineWidth=9,e.save(),e.clip(),e.beginPath(),e.moveTo(256,60),e.lineTo(256,330),e.moveTo(120,196),e.lineTo(400,196),e.stroke();for(let t of[-1,1])e.beginPath(),e.arc(256+t*158,196,112,0,7),e.stroke();e.restore()});[[.19,.56,[[.24,.155,.055],[.2,.125,.045],[.145,.085,.032]]],[.005,.63,[[.28,.18,.062],[.23,.14,.05],[.165,.095,.036]]],[-.19,.5,[[.2,.13,.045],[.16,.105,.037],[.115,.07,.026]]]].forEach(([t,n,r],i)=>{c(l(t,.03),l(t,n),.0085,a,.0035);let d=.145;r.forEach(([n,r,a],o)=>{let f=i===1&&o===0,p=K(function(e,t,n){let r=new ed(e,t,14,10),i=r.attributes.position;for(let r=0;r<i.count;r++){let a=2*i.getX(r)/e,o=.5-i.getY(r)/t,s=1-.1*(1-o)+.12*o;i.setXYZ(r,i.getX(r)*s,i.getY(r)+.1*t*(1-a*a)*o*o,n*(1-a**4*.75)*Math.sin(Math.min(1,o*1.12)*Math.PI*.86))}return r.computeVertexNormals(),r.rotateY(Math.PI/2),r}(n,r,a),f?new V({map:u,roughness:1,side:2,emissive:`#b98f5a`,emissiveIntensity:.12}):s,t+.013,d+r/2);e.add(p),c(l(t+.013,d+r+.002,-n*.53),l(t+.013,d+r+.002,n*.53),.0042),d+=r+.012}),e.add(K(new rd(.0065,10,8),i8(`#ffc61a`,.5),t,n));for(let e of[-1,1])for(let r of[-.035,0,.035]){let i=(t+r*1.4)/tS+.5;c(l(t,n*.82),l(t+r*1.4-.012,aS(i),e*iS(i)*.98),.0011,o)}let f=K(new ed(.085,.034,8,2),new V({color:`#ff2f8b`,roughness:1,side:2}),t+.044,n-.012),p=f.geometry.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e)/.085+.5;p.setZ(e,.009*Math.sin(t*7)*t),p.setY(e,p.getY(e)*(1-t*.75))}f.geometry.computeVertexNormals(),e.add(f)});let d=l(sS(1)+.03,aS(1)-.01),f=l(.455,.235);c(d.clone().add(l(-.05,-.012)),f,.007,a,.003),c(f,l(.19,.5),.0012,o),c(l(.19,.55),l(.005,.45),.0012,o),c(l(.005,.62),l(-.19,.4),.0012,o);for(let[t,n,r]of[[f,l(.235,.455),l(.24,.17)],[l(.4,.21),l(.225,.36),l(.23,.15)]]){let i=[],a=[];for(let e=0;e<=8;e++)for(let a=0;a<=8-e;a++){let o=e/8,s=a/8,c=1-o-s;i.push(t.x*o+n.x*s+r.x*c,t.y*o+n.y*s+r.y*c,.9*o*s*c+.05*c*(o+s))}let o=(e,t)=>e*9-e*(e-1)/2+t;for(let e=0;e<8;e++)for(let t=0;t<8-e;t++)a.push(o(e,t),o(e+1,t),o(e,t+1)),t<8-e-1&&a.push(o(e+1,t),o(e+1,t+1),o(e,t+1));let c=new _o;c.setAttribute(`position`,new z(new Float32Array(i),3)),c.setIndex(a),c.computeVertexNormals(),e.add(K(c,s))}return e.add(K(new gc(.07,.022,.06),a,.095,.062),K(new gc(.075,.05,.095),i8(`#8a4f26`,.8),-.285,aS(.1)+0),K(new gc(.085,.007,.108),i8(`#c23b2a`,.8),-.285,aS(.1)+.028),K(new rd(.011,12,10),new V({color:`#ffe08a`,emissive:`#ffb52e`,emissiveIntensity:1}),sS(0)-.002,aS(0)+.03)),e}());water=new g8;height=0;get upset(){return this.water.upset}get level(){return this.water.level}get rough(){return this.water.rough}points=[];heights=new Float32Array(bS);heading=new I(1,0,0);lean=new I(0,1,0);uniforms=p8();surface;drops;flying=Array.from({length:CS},()=>({p:new I,v:new I,life:0,size:1}));next=0;random=s8(9);constructor(){for(;this.points.length<bS;){let e=new I(dS+this.random()*2.15,(this.random()*2-1)*lS,(this.random()*2-1)*lS);Math.hypot(e.y,e.z)<_S(e.x)&&this.points.push(e)}let e=Array.from({length:90},(e,t)=>dS+2.15*t/89),t=e=>new Tu(e.map(([e,t])=>new P(e,t)),72).rotateZ(-Math.PI/2),n=t([[0,-1.016],...e.map(e=>[Math.max(0,_S(e)-.004),e]),[0,mS]]),r=t([[0,-1.05],[.43000000000000005,-1.054],...e.filter(e=>e>-1).map(e=>[_S(e)+.034,e-(e<-.89?.034*(1-(e-dS)/hS):0)]),[.199,1.15],[.227,1.17],[.237,1.2],[.237,1.25],[.225,1.275],[.17500000000000002,1.28],[uS,1.26]]),i=new B(n,m8(this.uniforms,1)),a=new B(n,m8(this.uniforms,0));this.surface=new B(new ed(2.7,2.7,72,72).rotateX(-Math.PI/2),h8(this.uniforms,vS,this.group.matrixWorld)),this.surface.frustumCulled=!1,this.drops=new rc(new rd(.012,10,8),new V({color:`#8fdcec`,roughness:.15,transparent:!0,opacity:.85}),CS),this.drops.instanceMatrix.setUsage(xt),this.drops.frustumCulled=!1;let o=o8(256,256,e=>{e.fillStyle=`#c99a62`,e.fillRect(0,0,256,256);for(let t=0;t<900;t++)e.fillStyle=this.random()>.5?`rgba(92,54,22,.35)`:`rgba(255,226,180,.3)`,e.beginPath(),e.ellipse(this.random()*256,this.random()*256,1+this.random()*5,1+this.random()*2,this.random()*3,0,7),e.fill()}),s=K(new yc(.17700000000000002,.161,.27,40).rotateZ(-Math.PI/2),new V({map:o,roughness:1}),1.27),c=new B(r,l8(`#bfeee0`,1,.5)),l=new B(r,l8(`#d8fff2`));c.renderOrder=1,i.renderOrder=2,this.surface.renderOrder=3,this.drops.renderOrder=4,a.renderOrder=5,l.renderOrder=6,this.group.add(this.ship,s,c,i,this.drops,a,l),this.group.rotation.set(.1,.42,.05),this.settle()}get beside(){return this.surface}fill(e){let{heights:t}=this;return this.points.forEach((n,r)=>{t[r]=n.dot(e)}),t.sort(),t[Math.floor(yS*bS)]}centre(){this.group.position.set(-.17,0,0).applyQuaternion(this.group.quaternion),this.group.updateMatrixWorld()}settle(){this.centre(),iC.copy(this.group.quaternion).invert(),this.height=this.fill(rC.copy(this.level).applyQuaternion(iC))}update(e,t,n,r){this.water.step(e,t,n,r);let{upset:i}=this;this.centre(),iC.copy(this.group.quaternion).invert();let a=rC.copy(this.level).applyQuaternion(iC);this.height=this.fill(a);let o=this.uniforms;o.uUp.value.copy(a),o.uHigh.value=this.height,o.uTime.value=this.water.clock,o.uRough.value=this.rough,this.surface.position.copy(this.level).multiplyScalar(this.height).add(this.group.position),this.surface.quaternion.setFromUnitVectors(TS,this.level),this.sail(e,a),this.splash(e,a,i,r)}sail(e,t){let n=ES.set(1,0,0).addScaledVector(t,-t.x),r=n.length();this.heading.addScaledVector(t,-this.heading.dot(t)),this.heading.lengthSq()<1e-4&&this.heading.copy(r>.05?n:eC.set(0,0,1).addScaledVector(t,-t.z)),this.heading.normalize(),this.heading.dot(n)<0&&n.negate(),r>.02&&this.heading.lerp(n.normalize(),(1-Math.exp(-e*5))*Math.min(1,r*2)).addScaledVector(t,-this.heading.dot(t)).normalize();let i=nC.copy(xS).addScaledVector(t,this.height-xS.dot(t)),a=tS*.62*Math.abs(this.heading.x)+.05;i.x=Math.max(dS+a,Math.min(.64-a*.55,i.x)),i.addScaledVector(t,this.height-i.dot(t));let o=tC.crossVectors(t,this.heading),s=tS*.34,c=this.water.wave(ES.copy(i).addScaledVector(this.heading,s)),l=this.water.wave(ES.copy(i).addScaledVector(this.heading,-s)),u=this.water.wave(ES.copy(i).addScaledVector(o,.09)),d=this.water.wave(ES.copy(i).addScaledVector(o,-.09)),f=eC.copy(t).addScaledVector(this.heading,-(c-l)/(2*s)).addScaledVector(o,-(u-d)/.18*.55).normalize();this.lean.lerp(f,1-Math.exp(-e*9)).normalize();let p=ES.copy(this.heading).addScaledVector(this.lean,-this.heading.dot(this.lean)).normalize();this.ship.position.copy(i).addScaledVector(t,(c+l+u+d)/4-SS),this.ship.quaternion.setFromRotationMatrix(aC.makeBasis(p,this.lean,tC.crossVectors(p,this.lean)))}splash(e,t,n,r){let i=Math.max(0,n-2.6)*.35+Math.max(0,r-.25)*2.2,a=i*70*e;this.random()<a%1&&a++;for(let e=1;e<=Math.min(12,a);e++){let e=this.points[Math.floor(this.random()*bS)],n=this.flying[this.next++%CS];n.p.copy(e).addScaledVector(t,this.height-e.dot(t)+.005),Math.hypot(n.p.y,n.p.z)>_S(n.p.x)-.02||(n.v.set(this.random()-.5,this.random()-.5,this.random()-.5).multiplyScalar(.9).addScaledVector(t,.8+this.random()*1.5*Math.min(1.3,.5+i)),n.life=2,n.size=.4+this.random()*.9)}this.flying.forEach((n,r)=>{if(n.life>0){n.life-=e,n.v.addScaledVector(t,-5.5*e),n.p.addScaledVector(n.v,e);let r=_S(n.p.x)-.014,i=Math.hypot(n.p.y,n.p.z);if(i>r){let t=Math.max(0,r)/i,a=n.p.y/i,o=n.p.z/i,s=n.v.y*a+n.v.z*o;n.p.y*=t,n.p.z*=t,s>0&&(n.v.y-=s*1.25*a,n.v.z-=s*1.25*o),n.v.multiplyScalar(Math.exp(-e*5))}n.p.x=Math.max(-1,Math.min(1.1099999999999999,n.p.x)),n.p.dot(t)<this.height-.01&&(n.life=0)}let i=n.life>0?n.size*Math.min(1,n.life*4):0;this.drops.setMatrixAt(r,aC.makeScale(i,i,i).setPosition(n.p))}),this.drops.instanceMatrix.needsUpdate=!0}},TS=new I(0,1,0),ES=new I,eC=new I,tC=new I,nC=new I,rC=new I,iC=new F,aC=new ur,oC=.965,sC=4,cC=.12,lC=(e,t)=>-.52+.13*(1-(e*e+t*t)/.74)+(.018*Math.sin(5.1*e+1.3)*Math.cos(4.3*t-.6)+.008*Math.sin(11*e-7*t)),uC=lC(-.17,.16),dC=[[-.17,uC+.19,.16,.24],[-.17,uC+.5,.16,.178],[-.17,uC+.745,.16,.132]];function fC(e){let t=[],n=[],r=[];for(let i=0;i<=26;i++)for(let a=0;a<72;a++){let o=i/26*.86,s=a/72*2*Math.PI,c=o*Math.cos(s),l=o*Math.sin(s);if(t.push(c,i>23?Math.max(e(c,l),-.512):e(c,l),l),n.push(c*.55+.5,l*.55+.5),i<26){let e=(a+1)%72,t=i*72;r.push(t+a,t+e,t+72+a,t+e,t+72+e,t+72+a)}}let i=new _o;return i.setAttribute(`position`,new z(new Float32Array(t),3)),i.setAttribute(`uv`,new z(new Float32Array(n),2)),i.setIndex(r),i.computeVertexNormals(),i}function pC(e){let t=new rd(e,40,28),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t)/e,i=n.getY(t)/e,a=n.getZ(t)/e,o=1+.018*Math.sin(6*r+2*i)*Math.cos(5*a-3*i)+.007*Math.sin(17*r+13*a)*Math.sin(15*i);n.setXYZ(t,n.getX(t)*o,n.getY(t)*o*.96,n.getZ(t)*o)}return t.computeVertexNormals(),t}function mC(e,t,n,r){let i=new L;i.add(K(new yc(e*.035,e*.05,e*.24,10),r,0,e*.08));for(let r=0;r<4;r++){let a=e*(.29-r*.058),o=e*(.36-r*.025),s=e*(.3+r*.185),c=new bc(a,o,18,3),l=c.attributes.position;for(let t=0;t<l.count;t++){let n=Math.atan2(l.getZ(t),l.getX(t)),i=.5-l.getY(t)/o,a=1+.13*i*Math.cos(n*9+r);l.setXYZ(t,l.getX(t)*a,l.getY(t)-.05*e*i*Math.cos(n*9+r)*.5,l.getZ(t)*a)}c.computeVertexNormals(),i.add(K(c,n,0,s));let u=K(new bc(a*.7,o*.68,16),t,0,s+o*.185);i.add(u)}return i}function hC(){let e=new L,t=i8(`#4b4f63`,.5,.3),n=i8(`#ff5a1f`,.5),r=i8(`#fffaf5`),i=o8(256,192,e=>{e.fillStyle=`#fffaf5`,e.fillRect(0,0,256,192),e.strokeStyle=`#ff2f8b`,e.lineWidth=13,e.strokeRect(72,66,112,88)});e.add(K(new yc(.018,.022,.8,14),t,0,.36),K(new gc(.03,.03,.12),t,0,.72,.05));let a=K(new gc(.42,.3,.025),r,0,.8,.1),o=K(new ed(.4,.28),new V({map:i,roughness:.9}),0,.8,.1135),s=K(new id(.095,.012,12,36),n,0,.71,.225);s.rotation.x=Math.PI/2,e.add(a,o,s);let c=i8(`#ffffff`,1);for(let t=0;t<10;t++)for(let n of[-1,1]){let r=t/10*2*Math.PI,i=r+n*.62,a=new I(Math.cos(r)*.092,.705,.225+Math.sin(r)*.092),o=new I(Math.cos(i)*.055,.58,.225+Math.sin(i)*.055),s=K(new yc(.0032,.0032,a.distanceTo(o),5),c);s.position.copy(a).lerp(o,.5),s.quaternion.setFromUnitVectors(_C,o.sub(a).normalize()),e.add(s)}return e}function gC(e){let t=new L,n=i8(`#4a1a3a`,.9);t.add(K(new rd(e,32,22),i8(`#ff7a1c`,.8)));for(let r of[[0,0],[Math.PI/2,0],[0,Math.PI/2]]){let i=K(new id(e*1.001,e*.028,6,40),n);i.rotation.set(r[0],r[1],0),t.add(i)}return t.rotation.set(.4,.5,.2),t}var _C=new I(0,1,0),vC=class{group=new L;up=new I(0,1,0);flakes;inside;pos;vel;size;swirl=new I;water=new I;stir=0;clock=0;constructor(e){this.inside=e;let{flakes:{geometry:t,material:n,count:r,aloft:i,tint:a},foot:{base:o,dark:s,plate:c,ink:l},ground:u}=e;this.pos=new Float32Array(r*3),this.vel=new Float32Array(r*3),this.size=new Float32Array(r);let d=new L;d.add(e.still);let f=c8(o,s,11),p=[[0,-1.27],[1,-1.27],[1.03,-1.24],[1.03,-1.13],[.99,-1.09],[.94,-1.06],[.91,-.9],[.93,-.74],[.96,-.7],[.965,-.6],[.95,-.545],[.91,-.53],[.87,-.56]].map(([e,t])=>new P(e*.9,t));d.add(K(new Tu(p,96),new V({map:f,roughness:.5})));let m=o8(512,128,e=>{e.fillStyle=c,e.fillRect(0,0,512,128),e.strokeStyle=l,e.lineWidth=5,e.strokeRect(12,12,488,104),e.fillStyle=l,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`900 84px "Sofia Sans Extra Condensed Variable", sans-serif`,e.fillText(`POCKET HOOPS`,256,68,440)}),h=new yc(.858,.858,.15,24,1,!0,-.36,.72);if(d.add(K(h,new V({map:m,roughness:.42,metalness:.35}),0,-.9)),this.group.add(a8(d)),this.flakes=new rc(t,n,r),a)for(let e=0;e<r;e++)this.flakes.setColorAt(e,a(e));this.flakes.instanceMatrix.setUsage(xt),this.flakes.frustumCulled=!1;let g=s8(5);for(let e=0;e<r;e++){let t=g()*2*Math.PI,n=Math.sqrt(g())*.84,r=Math.cos(t)*n,a=Math.sin(t)*n;this.pos.set([r,u(r,a)+(e%Math.round(1/i)?0:g()*.9),a],e*3),this.size[e]=.6+g()*.8}let _=new B(new rd(1,64,48),l8(`#dfe9ff`,1,.45)),v=new B(_.geometry,l8(`#eef4ff`));_.renderOrder=1,this.flakes.renderOrder=2,v.renderOrder=5,this.group.add(this.flakes,_,v),e.alive&&this.group.add(e.alive.group)}update(e,t,n,r){let{pos:i,vel:a,size:o,swirl:s,water:c}=this,{ground:l,bumps:u,flakes:{count:d,sink:f,tint:p}}=this.inside;this.clock+=e,yC.copy(this.group.quaternion).invert();let m=bC.copy(t).applyQuaternion(yC),h=xC.copy(n).applyQuaternion(yC);c.lerp(h,1-Math.exp(-e/.9)),s.subVectors(c,h),this.stir=Math.min(1.5,(this.stir+(r*2.6+s.length()*.35)*e)*Math.exp(-e/1.5));let{stir:g}=this,_=this.clock,v=1-Math.exp(-4*e),y=g>cC||s.lengthSq()>.15;for(let t=0,n=0;t<d;t++,n+=3){let r=i[n],c=i[n+1],d=i[n+2],p=o[t],h=l(r,d)+.006;if(c<=h+.002&&!y&&m.y<-.45)continue;let b=t*.7,x=s.y*d-s.z*c+g*(Math.sin(3.7*c+1.9*_+b*.02)+.6*Math.sin(6.1*d-2.7*_)+.25*Math.sin(b+_*3)),S=s.z*r-s.x*d+g*(.55+Math.sin(4.1*r-1.5*_)*.9+.6*Math.sin(5.3*d+2.2*_)+.25*Math.sin(b*1.7+_*2.6)),C=s.x*c-s.y*r+g*(Math.sin(3.3*r+2.1*_)+.6*Math.sin(5.7*c+1.6*_)+.25*Math.cos(b+_*2.9)),w=f/sC*(.55+p*.6),T=.035*Math.sin(b+_*(1+p));a[n]+=(x+m.x*w+T-a[n])*v,a[n+1]+=(S+m.y*w-a[n+1])*v,a[n+2]+=(C+m.z*w+.035*Math.cos(b*1.3+_)-a[n+2])*v,r+=a[n]*e,c+=a[n+1]*e,d+=a[n+2]*e;for(let[e,t,i,o]of u){let s=r-e,l=c-t,u=d-i,f=s*s+l*l+u*u,p=o+.006;if(f>=p*p||f===0)continue;let m=p/Math.sqrt(f);r=e+s*m,c=t+l*m,d=i+u*m;let h=l>p*.72&&!y?0:.5;a[n]*=h,a[n+1]*=h,a[n+2]*=h}let E=Math.sqrt(r*r+c*c+d*d);if(E>oC){let e=1/E,t=(a[n]*r+a[n+1]*c+a[n+2]*d)*e;t>0&&(a[n]-=t*r*e,a[n+1]-=t*c*e,a[n+2]-=t*d*e),r*=oC*e,c*=oC*e,d*=oC*e}let D=l(r,d)+.006;c<D&&(c=D,a[n]*=.4,a[n+2]*=.4,a[n+1]=Math.max(0,a[n+1])),i[n]=r,i[n+1]=c,i[n+2]=d}for(let e=0,t=0;e<d;e++,t+=3){let n=o[e];if(p){let r=i[t],a=i[t+1],o=i[t+2],s=Math.min(1,Math.max(0,a-l(r,o)-.006)*9);TC.setFromEuler(EC.set((Math.sin(e*3.7)*.3+(r+a)*9)*s,e*2.4+a*5,(Math.cos(e*1.9)*.3+(o-a)*8)*s)),SC.compose(CC.set(r,a+.004,o),TC,wC.setScalar(n))}else SC.makeScale(n,n,n).setPosition(i[t],i[t+1],i[t+2]);this.flakes.setMatrixAt(e,SC)}this.flakes.instanceMatrix.needsUpdate=!0,this.inside.alive?.update(e,g)}get flying(){let e=0,{ground:t}=this.inside;for(let n=0;n<this.pos.length;n+=3)this.pos[n+1]>t(this.pos[n],this.pos[n+2])+.03&&e++;return e/this.inside.flakes.count}},yC=new F,bC=new I,xC=new I,SC=new ur,CC=new I,wC=new I,TC=new F,EC=new br,ew=(e,t)=>-.512+.12*(1-(e*e+t*t)/.74)+.02*Math.sin(4.3*e+.4)*Math.cos(5.1*t+1.1)+.007*Math.sin(13*e+5*t),tw=e=>new V({color:e,roughness:.62,side:2});function nw(e){let t=[],n=[];e.forEach((e,r)=>{for(let n of e)t.push(n.x,n.y,n.z);if(!r)return;let i=r*3;n.push(i-3,i,i-2,i-2,i,i+1,i-2,i+1,i-1,i-1,i+1,i+2)});let r=new _o;return r.setAttribute(`position`,new z(new Float32Array(t),3)),r.setIndex(n),r.computeVertexNormals(),r}function rw(e,t,n,r){return nw(Array.from({length:15},(i,a)=>{let o=a/14,s=t*Math.sin(Math.PI*Math.min(1,.06+o*.94)**.72)*(1+.06*Math.sin(a*2.4)),c=e*(o-.16*o*o),l=e*(n*o-r*o*o),u=s*.32;return[new I(c,l+u,-s),new I(c,l,0),new I(c,l+u,s)]}))}function iw(e,t,n){let r=r=>new I(e*(r-.2*r*r),e*(t*r-n*r*r),0),i=[];for(let t=1;t<=17;t++)for(let n of[-1,1]){let a=t/17,o=r(a*.97),s=e*.36*Math.sin(Math.PI*(.13+.8*a))+.012,c=e*.021,l=o.clone().add(new I(s*(.35+.65*a),-s*.42,n*s*(.95-.55*a))),u=o.clone().lerp(l,.45).add(new I(0,s*.07,0));i.push(nw([[o.clone().add(new I(-c*.5,0,0)),o.clone(),o.clone().add(new I(c*.5,0,0))],[u.clone().add(new I(-c,-.004,0)),u,u.clone().add(new I(c,-.004,0))],[l,l.clone(),l.clone()]]))}return i.push(nw(Array.from({length:9},(t,n)=>{let i=r(n/8),a=e*.013*(1.15-n/8);return[i.clone().add(new I(0,0,-a)),i.clone().add(new I(0,a,0)),i.clone().add(new I(0,0,a))]}))),i}function aw(e,t,n,r,i){let a=new L,o=s8(i),s=new il([new I(0,0,0),new I(t*.18,e*.4,0),new I(t*.55,e*.75,0),new I(t,e,0)]),c=new ad(s,60,1,14),l=c.attributes.position,u=new I;for(let e=0;e<l.count;e++){let t=Math.floor(e/15)/60;s.getPointAt(t,u);let n=(.036-.014*t+.02*Math.exp(-t*16))*(1+.13*(t*15%1));l.setXYZ(e,u.x+(l.getX(e)-u.x)*n,u.y+(l.getY(e)-u.y)*n,u.z+(l.getZ(e)-u.z)*n)}c.computeVertexNormals(),a.add(K(c,r));for(let r=0;r<11;r++){let i=r%2,s=iw(e*(.46+.1*o()),i?.72:.34,i?.85:.95);for(let i of s){let s=K(i,n[r%n.length],t,e);s.rotation.y=r/11*2*Math.PI+o()*.3,a.add(s)}}let d=i8(`#6b4423`,.9);for(let n of[.4,2.3,4.4])a.add(K(new rd(.034,16,12),d,t+Math.cos(n)*.042,e-.035,Math.sin(n)*.042));return a}var ow={x:-.2,z:.24},sw=ew(ow.x,ow.z),cw=[[ow.x,sw+.31,ow.z,.165],[ow.x+.01,sw+.56,ow.z+.04,.115],[ow.x+.27,sw+.1,ow.z+.1,.112]];function lw(e,t,n){let r=new L;for(let n=0;n<5;n++){let i=K(new rd(e*.56,14,10),t),a=n/5*2*Math.PI;i.position.set(Math.cos(a)*e*.55,0,Math.sin(a)*e*.55),i.scale.set(1,.26,1),i.rotation.set(-Math.sin(a)*.45,0,Math.cos(a)*.45),r.add(i)}return r.add(K(new rd(e*.24,12,10),n,0,e*.16)),r}var uw=class{group=new L;all=[];last=new I;constructor(){let e=nw([[new I(0,0,.02),new I(0,0,0),new I(0,0,-.02)],[new I(.028,0,.044),new I(.025,0,.004),new I(.026,0,-.034)],[new I(.054,0,.05),new I(.046,0,.012),new I(.04,0,-.036)],[new I(.062,0,.034),new I(.056,0,.022),new I(.03,0,-.026)]]),t=e.clone().scale(-1,1,1),n=new rd(.007,8,8).scale(1,1,3.4),r=new hd({color:`#1c1526`});[`#27b8ff`,`#ff8a1f`,`#27b8ff`,`#ffe03d`,`#ff5fae`,`#ff8a1f`,`#7dff7a`].forEach((i,a)=>{let o=new hd({color:i,side:2,emissive:i,emissiveIntensity:.28}),s=new L,c=new B(t,o),l=new B(e,o);s.add(c,l,new B(n,r)),this.group.add(s),this.all.push({body:s,left:c,right:l,seed:3.1+a*7.7,at:a*5})})}update(e,t){for(let n of this.all){n.at+=e*(.36+Math.min(1.6,t*1.8));let r=n.at,i=n.seed,a=.42+.2*Math.sin(i*3);this.last.copy(n.body.position),n.body.position.set(a*Math.sin(r*.9+i)+.13*Math.sin(r*2.7+i*2),.2+.24*Math.sin(r*.7+i*1.7)+.05*Math.sin(r*5.1+i),a*Math.cos(r*.75+i*1.3)+.12*Math.cos(r*2.3+i)),n.body.position.length()>.84&&n.body.position.setLength(.84);let o=this.last.subVectors(n.body.position,this.last);o.lengthSq()>1e-10&&n.body.rotation.set(-.35,Math.atan2(o.x,o.z),0,`YXZ`);let s=.35+.95*Math.sin(r*34+i);n.right.rotation.z=s,n.left.rotation.z=-s}}},dw=[[`Yes`],[`No`,`doubt`],[`Nothing`,`but net`],[`Take`,`the shot`],[`Count`,`on it`],[`Looking`,`good`],[`Oh`,`yes`],[`Slam`,`dunk`],[`The odds`,`are good`],[`For`,`sure`],[`Ask`,`again`,`later`],[`Too`,`close`,`to call`],[`Shake`,`me`,`harder`],[`It is up`,`to you`],[`Still`,`in the air`],[`No`],[`Not`,`today`],[`Air`,`ball`],[`Off`,`the rim`],[`Do not`,`bet on it`]],fw=.62,pw=Math.asin(.58),mw=-Math.cos(pw),hw=mw+fw*.7947+.02,gw=.12,_w=46,vw=.22,yw=10,bw=new F().setFromAxisAngle(new I(0,1,0),Math.PI),xw=class{group=new L;turnTo=null;answer=-1;calm=-1;die;faces=[];tumble=new I;bubbles;rising=Array.from({length:_w},()=>({p:new I,size:0,life:0}));random=s8(77);clock=0;stir=0;constructor(){let e=new V({color:`#0c0a12`,roughness:.16,metalness:0,envMapIntensity:1.6});this.group.add(K(new rd(1,72,60,0,2*Math.PI,pw,Math.PI-pw).rotateX(-Math.PI/2),e));let t=new td(0,.47,72,14),n=t.attributes.position;for(let e=0;e<n.count;e++)n.setZ(e,Math.sqrt(1.003**2-n.getX(e)**2-n.getY(e)**2));t.computeVertexNormals();let r=o8(512,512,e=>{e.fillStyle=`#f7f4ee`,e.fillRect(0,0,512,512),e.fillStyle=`#0c0a12`,e.textAlign=`center`,e.textBaseline=`alphabetic`,e.font=`900 430px "Sofia Sans Extra Condensed Variable", sans-serif`;let t=e.measureText(`8`);e.fillText(`8`,256,256+(t.actualBoundingBoxAscent-t.actualBoundingBoxDescent)/2)});this.group.add(K(t,new V({map:r,roughness:.22})));let i=K(new id(.568,.034,18,90),i8(`#17131f`,.4),0,0,mw+.004),a=new B(new Tu([[.5599999999999999,mw+.01],[.6,mw+.05],[.8,-.35],[.78,.2],[.5,.6],[0,.74]].map(([e,t])=>new P(e,t)),60).rotateX(Math.PI/2),new pd({side:2,vertexShader:`varying vec3 vL; void main(){ vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vL; void main(){ float d = clamp((vL.z - ${mw.toFixed(3)}) / 0.8, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.012, 0.022, 0.16), vec3(0.002, 0.004, 0.035), d), 1.0);
#include <colorspace_fragment>
}`}));this.die=new B(new wu(fw,0),tT()),this.print(),this.die.position.z=gw,this.die.material.uniforms.uIn.value=this.die.matrix,this.bubbles=new rc(new rd(.02,12,9),new ns({color:`#8fa6ff`,transparent:!0,opacity:.5}),_w),this.bubbles.instanceMatrix.setUsage(xt),this.bubbles.frustumCulled=!1;let o=new B(new rd(.998,48,16,0,2*Math.PI,0,pw).rotateX(-Math.PI/2),l8(`#c9d6ff`,void 0,1)),s=new B(new rd(1.004,64,48,0,2*Math.PI,pw,Math.PI-pw).rotateX(-Math.PI/2),l8(`#8f86c8`,void 0,.85));this.bubbles.renderOrder=3,o.renderOrder=s.renderOrder=5,this.group.add(i,a,this.die,this.bubbles,o,s)}print(){let{geometry:e}=this.die,t=e.attributes.position,n=new Float32Array(t.count*2),r=221.696,i=o8(1280,1024,e=>{e.fillStyle=`#2f4dff`,e.fillRect(0,0,1280,1024),e.fillStyle=`#ffffff`,e.textAlign=`center`,e.textBaseline=`middle`,dw.forEach((t,n)=>{let i=n%5*256,a=Math.floor(n/5)*256+256,o=t.map(e=>e.toUpperCase()),s=e.createRadialGradient(i+128,a-r/3,10,i+128,a-r/3,140.8);s.addColorStop(0,`#3f63ff`),s.addColorStop(1,`#1c2fd0`),e.fillStyle=s,e.fillRect(i,a-256,256,256),e.strokeStyle=`#9db4ff`,e.lineWidth=7,e.beginPath(),e.moveTo(i,a),e.lineTo(i+256,a),e.lineTo(i+128,a-r),e.closePath(),e.stroke(),e.fillStyle=`#ffffff`;for(let t=92;t>20;t-=2){e.font=`850 ${t}px "Sofia Sans Extra Condensed Variable", sans-serif`;let n=t*.86,s=a-22-(o.length===1?18:0)-n*o.length;if(o.every((i,o)=>e.measureText(i).width<(s+n*o+t*.12-(a-r))/r*256-26)){o.forEach((t,r)=>e.fillText(t,i+128,s+n*(r+.5)));break}}})}),a=[new I,new I,new I];for(let e=0;e<20;e++){let r=e%5,i=Math.floor(e/5);a.forEach((n,r)=>n.fromBufferAttribute(t,e*3+r));let o=a[0].clone().add(a[1]).add(a[2]).normalize(),s=a[2].clone().sub(a[0].clone().lerp(a[1],.5)).normalize(),c=s.clone().cross(o),l=a[1].clone().sub(a[0]).dot(c)>0;[[+!l,0],[+!!l,0],[.5,.866]].forEach(([t,a],o)=>{n[(e*3+o)*2]=(r+t)/5,n[(e*3+o)*2+1]=1-(i+1-a)/4});let u=new ur().makeBasis(c,s,o),d=new ur().makeBasis(new I(-1,0,0),new I(0,1,0),new I(0,0,-1));this.faces.push(new F().setFromRotationMatrix(d.multiply(u.transpose())))}e.setAttribute(`uv`,new z(n,2)),this.die.material.uniforms.uMap.value=i}get says(){return this.calm>1.5?dw[this.answer].join(` `):``}update(e,t,n,r){this.clock+=e;let{die:i,tumble:a}=this,o=r>vw||n.length()>yw;this.stir=Math.min(1,this.stir*Math.exp(-e/.7)+(r*5+(n.length()>yw?2:0))*e),ww.copy(this.group.quaternion).invert();let s=Cw.copy(t).applyQuaternion(ww);if(o)this.calm=0,this.answer=-1,a.add(Sw.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(90*e)).clampLength(0,11);else if(this.calm>=0){let t=this.calm;this.calm+=e,t<.35&&this.calm>=.35&&(this.answer=Math.floor(Math.random()*dw.length),this.turnTo=bw)}if(this.answer<0){a.multiplyScalar(Math.exp(-e*.9));let t=a.length();t>.01&&i.quaternion.premultiply(Tw.setFromAxisAngle(Sw.copy(a).divideScalar(t),t*e)).normalize();let n=1-Math.exp(-e*5);i.position.lerp(Sw.set(s.x*.08,s.y*.08,gw),n)}else{a.set(0,0,0);let t=1-Math.exp(-e*Math.min(3.4,this.calm*2.2)),n=.07*Math.exp(-this.calm*.35)+.012;Tw.copy(this.faces[this.answer]),Tw.premultiply(Ew.setFromAxisAngle(Sw.set(0,0,1),Math.sin(this.clock*1.7)*n+Math.max(-.3,Math.min(.3,s.x*.35)))),Tw.premultiply(Ew.setFromAxisAngle(Sw.set(1,0,0),Math.sin(this.clock*1.3)*n*.6)),i.quaternion.slerp(Tw,t),i.position.lerp(Sw.set(-s.x*.03,-.035+.01*Math.sin(this.clock*1.1),hw+.012*Math.sin(this.clock*1.5)),t*.8)}i.updateMatrix(),this.rising.forEach((t,n)=>{if(t.life<=0&&this.random()<this.stir*e*9){let e=this.random()*2*Math.PI,n=Math.sqrt(this.random())*.5;t.p.set(Math.cos(e)*n,Math.sin(e)*n,mw+.04+this.random()*.12),t.life=.8+this.random()*1.6,t.size=.3+this.random()*.9}t.life>0&&(t.life-=e,t.p.x-=s.x*e*.35*t.size,t.p.y-=s.y*e*.35*t.size,Math.hypot(t.p.x,t.p.y)>.5299999999999999&&(t.life=Math.min(t.life,0)));let r=t.life>0?t.size*Math.min(1,t.life*4):0;this.bubbles.setMatrixAt(n,eT.makeScale(r,r,r).setPosition(t.p))}),this.bubbles.instanceMatrix.needsUpdate=!0}},Sw=new I,Cw=new I,ww=new F,Tw=new F,Ew=new F,eT=new ur,tT=()=>new pd({uniforms:{uMap:{value:null},uIn:{value:new ur}},vertexShader:`uniform mat4 uIn; varying vec2 vU; varying float vZ; varying vec3 vN; void main(){ vU = uv; vZ = (uIn * vec4(position, 1.0)).z; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform sampler2D uMap; varying vec2 vU; varying float vZ; varying vec3 vN;
void main() {
  vec3 c = texture2D(uMap, vU).rgb * (0.62 + 0.38 * max(0.0, dot(normalize(vN), normalize(vec3(-0.35, 0.5, 0.9)))));
  float murk = 1.0 - exp(-max(0.0, vZ - ${(mw+.03).toFixed(3)}) * 8.5);
  gl_FragColor = vec4(mix(c, vec3(0.006, 0.012, 0.09), murk), 1.0);
  #include <colorspace_fragment>
}`}),nT=1.5,rT=15,iT=2.5,aT=new I(-.8,.33,.44).normalize(),oT=class{group=new L;up=new I(0,1,0);leans=!0;beside=new L;loaded;gone=0;torn=0;calm=0;clock=0;look;constructor(){this.look=new pd({uniforms:{uLand:{value:null},uSky:{value:null},uSun:{value:new I},uEye:{value:new I},uGone:{value:0},uTorn:{value:0},uTime:{value:0}},vertexShader:`varying vec3 vL; void main(){ vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
varying vec3 vL; uniform sampler2D uLand, uSky; uniform vec3 uSun, uEye; uniform float uGone, uTorn, uTime;
float h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
// A map laid round the ball. Where it closes, the jump must not blur it.
vec4 around(sampler2D map, vec3 p) {
  float a = atan(p.x, p.z) / 6.2831853, b = fract(a);
  vec2 uv = vec2((fwidth(a) < fwidth(b) + 1e-6 ? a : b) + 0.5, asin(clamp(p.y, -1.0, 1.0)) / 3.14159265 + 0.5);
  return texture2D(map, uv);
}
vec3 turned(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
/** Whirls that carry the clouds along: bigger ones first, then what tears them. */
vec3 blown(vec3 p) {
  if (uTorn < 0.001) return p;
  for (int i = 0; i < 3; i++) {
    float k = i == 0 ? 1.7 : i == 1 ? 3.9 : 8.5, w = uTorn * (i == 0 ? 0.55 : i == 1 ? 0.26 : 0.12);
    vec3 q = p * k + float(i) * 7.3, e = vec3(0.09, 0.0, 0.0);
    float o = n(q);
    vec3 slope = vec3(n(q + e.xyy) - o, n(q + e.yxy) - o, n(q + e.yyx) - o) / 0.09;
    p = normalize(p + cross(p, slope) * w);
  }
  return p;
}
float clouds(vec3 p) {
  vec3 q = turned(blown(p), -uTime * 0.012 - uTorn * 0.35);
  float c = 1.0 - pow(1.0 - around(uSky, q).r, 1.7);
  // They come apart from the thin parts to the thick ones, in tatters.
  float hold = pow(uGone, 1.35) * 1.45 - 0.42 * n(p * 5.0 + 3.0) * smoothstep(0.0, 0.2, uGone) * (1.0 - uGone);
  return smoothstep(0.0, 1.0 - 0.45 * uGone, c - hold) * (1.0 - smoothstep(0.86, 1.0, uGone));
}
void main() {
  vec3 N = normalize(vL), V = normalize(uEye - vL);
  float up = dot(N, uSun), day = smoothstep(-0.10, 0.22, up), face = max(0.0, dot(N, V));
  vec3 land = around(uLand, N).rgb; vec4 sky = around(uSky, N);
  float water = smoothstep(0.4, 0.7, sky.b);
  land = mix(land * 1.35, land * 1.15 + vec3(0.0, 0.010, 0.035), water);
  float c = clouds(N), shade = clouds(normalize(N + (uSun - N * up) * 0.016));
  // Sunlight, with the shadow that the clouds throw.
  vec3 light = vec3(1.0, 0.97, 0.92) * max(0.0, up) * 1.35 + 0.05;
  vec3 col = land * light * (1.0 - 0.5 * shade * (1.0 - c));
  // The sun on the sea.
  vec3 H = normalize(uSun + V);
  float wave = 0.85 + 0.3 * n(N * 60.0);
  col += water * (1.0 - c) * vec3(1.0, 0.86, 0.66) * (0.42 * pow(max(0.0, dot(N, H)), 90.0) + 0.13 * pow(max(0.0, dot(N, H)), 14.0)) * wave * day;
  col = mix(col, vec3(0.93, 0.95, 0.98) * (light * (0.80 + 0.28 * (c - shade) + 0.12) ), c * 0.94);
  // Red light where the sun goes down, and then the lights of the cities.
  col *= mix(vec3(1.0), vec3(1.25, 0.82, 0.62), smoothstep(0.24, 0.0, up) * smoothstep(-0.12, 0.02, up));
  float night = 1.0 - smoothstep(-0.16, 0.05, up);
  col += vec3(1.0, 0.68, 0.30) * pow(max(0.0, sky.g - 0.12) * 1.13, 1.1) * 2.4 * night * (1.0 - water * 0.85) * (1.0 - 0.7 * c);
  col += land * vec3(0.05, 0.07, 0.13) * night + vec3(0.002, 0.004, 0.010) * night;
  // Air.
  float rim = pow(1.0 - face, 3.2);
  col = mix(col, vec3(0.28, 0.58, 1.0) * (0.10 + 1.0 * day), rim * (0.25 + 0.6 * day));
  col += vec3(0.05, 0.13, 0.30) * pow(1.0 - face, 1.4) * day * 0.6;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`});let e=new B(new rd(1,128,96),this.look);e.onBeforeRender=(e,t,n)=>{let r=sT.copy(this.group.quaternion).invert(),i=this.look.uniforms;i.uEye.value.copy(n.position).applyQuaternion(r),i.uSun.value.copy(aT).applyQuaternion(r),Object.assign(i.uGone,{value:this.gone}),i.uTorn.value=this.torn,i.uTime.value=this.clock},e.visible=!1,this.group.add(e);let t=new B(new rd(1.16,96,64),new pd({side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:{uSun:{value:aT}},vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vW; uniform vec3 uSun; void main(){
        vec3 d = normalize(vW - cameraPosition), near = cameraPosition - d * dot(cameraPosition, d);
        float r = length(near), high = clamp((r - 1.0) / 0.16, 0.0, 1.0), lit = smoothstep(-0.45, 0.75, dot(near / r, uSun));
        gl_FragColor = vec4(vec3(0.16, 0.42, 1.0) * (0.62 * exp(-high * 7.0) + 0.10 * (1.0 - high)) * (1.0 - high) * lit, 1.0);
        #include <colorspace_fragment>
      }`}));this.beside.add(t),this.loaded=this.load().then(()=>{e.visible=!0},()=>{})}async load(){if(typeof Image>`u`)return;let[e,t]=await Promise.all([`earth`,`earth-sky`].map(async e=>{let t=new Image;t.src=`./toys/${e}.jpg`,await t.decode();let n=new ir(t);return n.wrapS=lr,n.minFilter=c,n.anisotropy=8,n.needsUpdate=!0,n}));e.colorSpace=gt,this.look.uniforms.uLand.value=e,this.look.uniforms.uSky.value=t}update(e,t,n,r){this.clock+=e,r>.05?(this.gone=Math.min(1,this.gone+r*e/nT),this.torn=Math.min(1.6,this.torn+r*e*1.1),this.calm=iT):(this.calm-=e)>0?this.torn=Math.min(1.6,this.torn+(this.torn>.01?.05*e:0)):(this.gone>=1&&(this.torn=Math.min(this.torn,.12)),this.gone=Math.max(0,this.gone-e/rT),this.torn*=Math.exp(-e/6))}},sT=new F,cT=-.62,lT=.98,uT=.37,dT=e=>uT+-.16999999999999998*(e-cT)/1.6,fT=e=>e.toFixed(4),pT=11,mT=.5,hT=class{group=new L;up=new I(0,1,0);beside;blobs=[];look;random=s8(41);clock=0;stir=0;constructor(){let e=this.random;for(let t=0;t<pT;t++){let n=-.5+t/pT*1.35;this.blobs.push({p:new I((e()-.5)*.22,n,(e()-.5)*.22),v:new I,r:[.15,.09,.12,.065,.135,.08,.11,.06,.1,.075,.055][t],warm:e()})}this.look=new pd({transparent:!0,depthWrite:!0,uniforms:{uEye:{value:new I},uSun:{value:new I},uBlobs:{value:this.blobs.map(()=>new ar)},uSoft:{value:.1}},vertexShader:`varying vec3 vL, vG; void main(){ vL = position; vG = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
varying vec3 vL, vG; uniform vec3 uEye, uSun; uniform vec4 uBlobs[${pT}]; uniform float uSoft;
float join(float a, float b) { float h = max(uSoft - abs(a - b), 0.0) / uSoft; return min(a, b) - h * h * uSoft * 0.25; }
float wax(vec3 p) {
  // The wax that always lies on the coil, and what swims above it.
  float d = p.y - ${fT(-.56)} + dot(p.xz, p.xz) * 0.35;
  for (int i = 0; i < ${pT}; i++) d = join(d, length(p - uBlobs[i].xyz) - uBlobs[i].w);
  // Rounded where it nears the glass, which it never touches.
  float wall = length(p.xz) - (${fT(.348)} + ${fT(-.10624999999999998)} * (p.y - ${fT(cT)})), h = max(0.07 - abs(d - wall), 0.0) / 0.07;
  return max(d, wall) + h * h * 0.07 * 0.25;
}
void main() {
  vec3 dir = normalize(vL - uEye), p = vL; float t = 0.0, near = 1.0; bool hit = false;
  for (int i = 0; i < 34; i++) {
    p = vL + dir * t;
    float r = ${fT(uT)} + ${fT(-.10624999999999998)} * (p.y - ${fT(cT)});
    if (t > 0.02 && (length(p.xz) > r || p.y < ${fT(cT)} || p.y > ${fT(lT)})) break;
    float d = wax(p);
    near = min(near, d);
    if (d < 0.002) { hit = true; break; }
    t += max(d * 0.92, 0.006);
  }
  // The bulb is below: all is brightest there.
  float up = clamp((vL.y - ${fT(cT)}) / ${fT(1.6)}, 0.0, 1.0);
  vec3 col = mix(vec3(1.0, 0.10, 0.36), vec3(0.20, 0.012, 0.42), pow(up, 0.75)) * (1.0 - 0.35 * up);
  col += vec3(1.0, 0.35, 0.10) * exp(-near * 16.0) * 0.32 * (1.0 - up * 0.5); // the wax lights up what is around it
  if (hit) {
    vec2 e = vec2(0.004, -0.004);
    vec3 n = t < 0.008 ? normalize(vG) : normalize(e.xyy * wax(p + e.xyy) + e.yyx * wax(p + e.yyx) + e.yxy * wax(p + e.yxy) + e.xxx * wax(p + e.xxx));
    float high = clamp((p.y - ${fT(cT)}) / ${fT(1.6)}, 0.0, 1.0), below = 0.5 - 0.5 * n.y, edge = pow(1.0 - max(0.0, dot(n, -dir)), 2.0);
    col = mix(vec3(1.0, 0.72, 0.10), vec3(1.0, 0.20, 0.02), clamp(high * 0.85 + (1.0 - below) * 0.35, 0.0, 1.0));
    col *= 0.62 + 0.55 * below * (1.15 - high * 0.6) + 0.18 * max(0.0, dot(n, uSun));
    col = mix(col, vec3(1.0, 0.16, 0.22), edge * 0.55);
    col += vec3(1.0, 0.85, 0.6) * pow(max(0.0, dot(reflect(dir, n), uSun)), 40.0) * 0.35;
  }
  gl_FragColor = vec4(col, hit ? 1.0 : 0.93);
  #include <colorspace_fragment>
}`});let t=new B(new Tu(Array.from({length:30},(e,t)=>cT+1.6*t/29).map(e=>new P(dT(e),e)),60),this.look);t.onBeforeRender=(e,t,n)=>{let r=yT.copy(this.group.quaternion).invert();this.look.uniforms.uEye.value.copy(n.position).applyQuaternion(r),this.look.uniforms.uSun.value.set(-2.4,4.2,3.6).normalize().applyQuaternion(r)};let n=new V({color:`#dcd6ee`,roughness:.28,metalness:.85,envMapIntensity:3.2}),r=new L,i=e=>new Tu(e.map(([e,t])=>new P(e,t)),80);r.add(K(i([[0,-1.36],[.5,-1.36],[.515,-1.345],[.51,-1.32],[.3,-.93],[.285,-.89],[.3,-.85],[.412,-.6],[.418,-.56],[.395,-.555],[uT,-.6]]),n)),r.add(K(i([[.19,.95],[.23500000000000001,.945],[.24000000000000002,.97],[.15,1.3],[.135,1.32],[0,1.325]]),n)),r.add(K(new id(.292,.012,10,60).rotateX(Math.PI/2),i8(`#ff5a1f`,.5),0,-.89));let a=new yc(.222,.392,1.6,60,1,!0).translate(0,.18,0),o=new B(a,l8(`#ffc9e6`,1,.4)),s=new B(a,l8(`#ffe3f2`));o.renderOrder=1,t.renderOrder=3,s.renderOrder=5,this.group.add(a8(r),o,t,s),this.beside=new B(new ed(7,7),new pd({transparent:!0,depthWrite:!1,blending:2,uniforms:{uGlow:{value:1}},vertexShader:`varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vQ; uniform float uGlow; void main(){ float d = length(vQ * vec2(1.0, 0.62)); gl_FragColor = vec4(vec3(1.0, 0.16, 0.30) * 0.26 * uGlow * exp(-d * d * 0.85), 1.0); }`})),this.beside.position.set(0,.1,-1.6),this.beside.renderOrder=0;for(let e=0;e<900;e++)this.flow(1/30,_T.set(0,1,0),vT.set(0,0,0),0);this.draw()}update(e,t,n,r){yT.copy(this.group.quaternion).invert(),this.flow(e,_T.copy(t).multiplyScalar(-1).applyQuaternion(yT),vT.copy(n).applyQuaternion(yT),r),this.draw()}flow(e,t,n,r){this.clock+=e,this.stir=Math.min(1,this.stir*Math.exp(-e/4)+r*e*3);let{blobs:i,stir:a,clock:o}=this,s=Math.exp(-e*1.7);i.forEach((r,c)=>{let{p:l,v:u}=r,d=l.y<-.38?.3*(1.25-r.warm):-.034*(r.warm+.35)-(l.y>.6799999999999999?.13*(r.warm+.1):0);r.warm=Math.max(0,Math.min(1,r.warm+d*e*(1.25-r.r*3))),u.addScaledVector(t,(r.warm-mT)*.8*e),u.addScaledVector(gT.crossVectors(n,l),-1.6*e);let f=c*2.1,p=.05+a*3.2;u.x+=Math.sin(o*(.37+a*5)+f+l.y*3)*p*e,u.z+=Math.cos(o*(.31+a*4.3)+f*1.7)*p*e,u.y+=Math.sin(o*(.2+a*6)+f*2.3)*a*2.6*e;for(let t=c+1;t<pT;t++){let n=i[t],a=gT.subVectors(l,n.p),o=a.length(),s=(r.r+n.r)*.86;o>s||o<1e-5||(a.multiplyScalar((s-o)*3.5*e/o),u.addScaledVector(a,n.r/(r.r+n.r)*2),n.v.addScaledVector(a,-r.r/(r.r+n.r)*2))}u.multiplyScalar(s),l.addScaledVector(u,e),l.y=Math.max(-.61,Math.min(lT-r.r*.8,l.y));let m=Math.max(.01,dT(l.y)-r.r*.82),h=Math.hypot(l.x,l.z);h>m&&(l.x*=m/h,l.z*=m/h,u.x*=.8,u.z*=.8)})}draw(){let e=this.look.uniforms;this.blobs.forEach((t,n)=>e.uBlobs.value[n].set(t.p.x,t.p.y,t.p.z,t.r*(1+.05*Math.sin(this.clock*1.1+n*1.9))*(1-.25*this.stir))),e.uSoft.value=.17-.12*this.stir,this.beside.material.uniforms.uGlow.value=1+.05*Math.sin(this.clock*.8)}},gT=new I,_T=new I,vT=new I,yT=new F,bT=26,xT={bottle:new br(.1,.42,.05),juice:new br(0,0,Math.PI/2),earth:new br(.35,-.25,0)},ST=new br,CT={globe:()=>new vC(function(){let e=new V({color:`#dfe6fb`,roughness:1,emissive:`#5f74c8`,emissiveIntensity:.1}),t=new L;t.add(K(fC(lC),e));let n=i8(`#0f7a55`,.95),r=i8(`#5a3a24`,1);for(let[i,a,o]of[[-.6,-.2,.86],[-.33,-.55,1],[.13,-.62,.74],[.66,-.2,.52]]){let s=mC(o,e,n,r);s.position.set(i,lC(i,a)-.02,a),s.rotation.y=i*9,t.add(s)}let i=hC();return i.position.set(.42,lC(.42,-.12)-.04,-.12),i.rotation.y=-.34,t.add(function(e){let t=new L,n=i8(`#1c1a24`,.7),r=i8(`#6a4326`,.95),i=i8(`#23202e`,.95),a=i8(`#ff2f8b`,.95);for(let[n,r,i,a]of dC)t.add(K(pC(a),e,n,r,i));let[o,s,c,l]=dC[2],[u,d,f,p]=dC[1],m=(e,n,r,i,a,o,s)=>{let c=new I(Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s));return e.position.set(n+c.x*a,r+c.y*a*.96,i+c.z*a),t.add(e),c};for(let e of[-.36,.36])m(K(new rd(.0175,14,10),n),o,s,c,l*.98,e,.27);for(let e=-2;e<=2;e++)m(K(new rd(.009,10,8),n),o,s,c,l*.985,e*.19,-.42+Math.abs(e)*.085);let h=K(new bc(.021,.15,14),i8(`#ff8a1f`,.8),o+.01,s+.003,c+l+.055);h.rotation.x=Math.PI/2,t.add(h);for(let e of[.32,-.02,-.36])m(K(new rd(.0165,14,10),n),u,d,f,p*.985,0,e);let g=new L;g.add(K(new yc(.155,.16,.017,36),i),K(new yc(.1,.092,.17,32),i,0,.09),K(new yc(.0955,.0945,.036,32),a,0,.03)),g.position.set(o-.012,s+l*.76,c-.01),g.rotation.set(-.12,0,.13),t.add(g);let _=K(new id(.118,.034,14,40),a,o,s-l*.83,c);_.rotation.set(Math.PI/2+.06,0,0),_.scale.set(1,1,.85);let v=K(new _c(.031,.16,6,14),a,o-.07,s-l*.83-.1,c+.158);v.scale.z=.5,v.rotation.set(-.36,0,-.1),t.add(_,v);let y=(e,n,i)=>{let a=K(new yc(i*.7,i,e.distanceTo(n),8),r);a.position.copy(e).lerp(n,.5),a.quaternion.setFromUnitVectors(_C,n.clone().sub(e).normalize()),t.add(a)},b=new I(u-p*.85,d+.03,f),x=new I(u-.36,d+.21,f+.05);y(b,x,.013),y(x,x.clone().add(new I(-.05,.075,0)),.008),y(x,x.clone().add(new I(.012,.085,.01)),.008),y(x,x.clone().add(new I(-.085,.02,.01)),.008);let S=new I(u+p+.135,d-.045,f+.13);y(new I(u+p*.85,d+.03,f+.03),new I(u+p+.13,d+.07,f+.1),.013);let C=gC(.105);return C.position.copy(S),t.add(C),t}(e),i),{still:t,ground:lC,bumps:dC,flakes:{geometry:new wu(.0105,0),material:new hd({color:`#ffffff`,emissive:`#aab6e8`,emissiveIntensity:.35}),count:900,sink:.95,aloft:.2},foot:{base:`#8a4f26`,dark:`#3b1c0a`,plate:`#e3b04b`,ink:`#5b3a0c`}}}()),jungle:()=>new vC(function(){let e=new L,t=s8(17),n=[tw(`#2f9e3f`),tw(`#47b84a`),tw(`#1f8a4c`)],r=[tw(`#12794a`),tw(`#1d9150`),tw(`#57bf3c`)],i=i8(`#4f9a34`,1),a=i8(`#9a7448`,.95),o=i8(`#ff3f8e`,.7),s=i8(`#ffd22e`,.7),c=i8(`#fff4e6`,.7),l=new V({roughness:1,map:o8(512,512,e=>{e.fillStyle=`#4c8f30`,e.fillRect(0,0,512,512);for(let n=0;n<2600;n++)e.fillStyle=[`rgba(38,98,34,.32)`,`rgba(120,176,58,.30)`,`rgba(98,72,38,.22)`,`rgba(62,132,40,.35)`][n%4],e.beginPath(),e.ellipse(t()*512,t()*512,2+t()*11,1+t()*6,t()*3,0,7),e.fill()})}),u=(t,n,r,i=0,a=.015)=>{t.position.set(n,ew(n,r)-a,r),t.rotation.y=i,e.add(t)};u(function(e){let t=new L,n=new V({roughness:1,map:o8(256,256,e=>{let t=s8(31);e.fillStyle=`#b9ad94`,e.fillRect(0,0,256,256);for(let n=0;n<700;n++)e.fillStyle=t()>.5?`rgba(92,84,66,.16)`:`rgba(255,250,232,.16)`,e.beginPath(),e.arc(t()*256,t()*256,1+t()*9,0,7),e.fill();e.strokeStyle=`rgba(74,66,50,.75)`,e.lineWidth=4;for(let t=0;t<=4;t++){e.beginPath(),e.moveTo(0,t*64),e.lineTo(256,t*64),e.stroke();for(let n=0;n<4;n++)e.beginPath(),e.moveTo(n*64+t%2*32,t*64),e.lineTo(n*64+t%2*32,t*64+64),e.stroke()}})}),r=(r,i,a,o)=>{t.add(K(new gc(r,i,a),n,0,o+i/2));let s=K(new gc(r*1.01,.014,a*1.01),e,0,o+i-.002);t.add(s)};r(.62,.13,.46,0),r(.5,.12,.36,.13),r(.38,.11,.26,.25);for(let e=0;e<7;e++)t.add(K(new gc(.15,.052,.05),n,0,.026+e*.05,.27-e*.026));return t}(i),.36,-.36,-.32,.04);let d=hC();d.scale.setScalar(.86),d.position.set(.375,ew(.36,-.36)+.25,-.38),d.rotation.y=-.32,e.add(d),u(aw(1.02,.13,n,a,3),-.5,-.28,2.6),u(aw(.8,.16,n,a,8),-.18,-.6,.2),u(aw(.62,.1,n,a,12),.74,.02,.6);for(let[e,n,i,a]of[[-.68,.16,.36,7],[-.36,-.46,.44,7],[.1,-.72,.46,6],[.62,.32,.25,7],[.02,-.2,.24,6],[-.42,.56,.17,6]])for(let o=0;o<a;o++)u(K(rw(i*(.8+t()*.4),i*(.15+t()*.05),.95+t()*.5,.95+t()*.25),r[Math.floor(t()*3)]),e,n,o/a*2*Math.PI+t()*.5,.01);for(let[n,i,a,l]of[[.3,.52,.062,o],[.42,.44,.05,s],[-.52,.42,.055,o],[.17,.62,.045,c],[-.12,.66,.04,s],[.56,.12,.05,c]]){let c=lw(a,l,l===s?o:s);u(c,n,i,t()*6,-.075),c.rotation.set(.5,c.rotation.y,0),e.add(K(new yc(.006,.007,.1,6),r[1],n,ew(n,i)+.03,i))}let f=i8(`#8d8676`,1);for(let[e,t,n]of[[.68,.2,.07],[.5,.56,.045],[-.72,-.1,.08],[.05,-.02,.05]]){let r=K(new wu(n,1),f);r.scale.y=.7,u(r,e,t,e*9,-.01)}let p=K(new yc(.062,.07,.42,20),i8(`#7a5230`,1),ow.x,sw+.045,ow.z+.03);p.rotation.set(0,.25,Math.PI/2),e.add(p);for(let t of[-1,1]){let n=K(new yc(.058,.058,.006,20),i8(`#d9ae74`,.9),ow.x+t*.205,sw+.045,ow.z+.03-t*.052);n.rotation.set(0,.25,Math.PI/2),e.add(n)}let m=function(){let e=new L,t=i8(`#1d1b26`,.7),n=i8(`#fff1b8`,.85),r=i8(`#e0263c`,.8),i=i8(`#23a8e6`,.6),a=i8(`#5f86a6`,.8),o=i8(`#0d0b12`,.25),s=i8(`#ffffff`,.4),c=(t,n,r,i,a,o=1,s=1,c=1)=>{let l=K(new rd(t,36,26),n,r,i,a);return l.scale.set(o,s,c),e.add(l),l};c(.165,t,0,.3,0,.94,1.22,.96).rotation.x=-.24,c(.118,t,0,.56,.035),c(.103,n,0,.485,.082,.92,1.18,.72),c(.05,r,0,.375,.15,1.2,.42,.5);for(let n of[-1,1]){c(.15,t,n*.135,.31,-.035,.32,1.12,.72).rotation.set(.28,0,n*.13);let r=new I(n*.83,.2,.52).normalize(),l=new I(0,.56,.035);for(let[t,n,a,c]of[[.038,i,.105,.42],[.019,o,.114,.7],[.006,s,.127,1]]){let i=K(new rd(t,20,14),n);i.position.copy(l).addScaledVector(r,a),t===.006&&(i.position.y+=.009),i.scale.set(1,1,c),i.lookAt(i.position.clone().add(r)),e.add(i)}for(let t=-1;t<=1;t++){let r=K(new yc(.008,.01,.075,8),a,n*.062+t*.018,.098,.075);r.rotation.set(Math.PI/2+.25,0,-t*.3),e.add(r)}e.add(K(new yc(.012,.012,.06,8),a,n*.062,.13,.035))}let l=c(.17,t,0,.12,-.17,.4,1.1,.2);l.rotation.x=.62,c(.05,r,0,.165,-.098,1,.8,.7);let u=function(){let e=[],t=[],n=[],r=new R(`#ffd21f`),i=new R(`#ff7a14`),a=new R(`#1a1420`),o=new R;for(let s=0;s<=22;s++)for(let c=0;c<=20;c++){let l=s/22,u=c/20*2*Math.PI,d=Math.sqrt(Math.max(0,1-l**2.6))*(.9+.22*Math.sin(l*2.4));if(e.push(Math.sin(u)*.036*d,Math.cos(u)*.064*d+.02*Math.sin(l*2.2)-.105*l*l,.29*(l-.12*l*l)),o.copy(i).lerp(r,Math.max(0,Math.min(1,Math.cos(u)*1.8-.25))),(l<.045||l>.8)&&o.copy(a),t.push(o.r,o.g,o.b),s&&c){let e=s*21+c,t=e-20-1;n.push(t-1,t,e-1,t,e,e-1)}}let s=new _o;return s.setAttribute(`position`,new z(new Float32Array(e),3)),s.setAttribute(`color`,new z(new Float32Array(t),3)),s.setIndex(n),s.computeVertexNormals(),K(s,new V({vertexColors:!0,roughness:.38,side:2}))}();return u.position.set(0,.553,.125),e.add(u),e}();m.position.set(ow.x,sw+.005,ow.z),m.rotation.y=.5,e.add(m);let h=gC(.105);h.position.set(ow.x+.27,sw+.1,ow.z+.12),e.add(h);let g=nw([[0,0],[.012,.009],[.026,.012],[.04,.007],[.052,0]].map(([e,t])=>[new I(e-.026,t*.35,-t),new I(e-.026,0,0),new I(e-.026,t*.35,t)])),_=new uw,v=[`#58c23c`,`#2f9e3f`,`#9bd437`,`#ffd22e`,`#ff5fae`,`#ff8a1f`].map(e=>new R(e)),y=a8(e),b=new I;return y.traverse(e=>{if(!(e instanceof B))return;let t=e.geometry.attributes.position;for(let e=0;e<t.count;e++)b.fromBufferAttribute(t,e).length()>.95&&(b.setLength(.95+(b.length()-.95)*.02),t.setXYZ(e,b.x,b.y,b.z))}),y.add(K(fC(ew),l)),{still:y,ground:ew,bumps:cw,flakes:{geometry:g,material:new hd({side:2,emissive:`#ffffff`,emissiveIntensity:.06}),count:420,sink:.62,aloft:.12,tint:e=>v[e%11<7?e%3:3+e%3]},alive:_,foot:{base:`#b98546`,dark:`#5f3a16`,plate:`#1f7a45`,ink:`#ffe9a8`}}}()),juice:()=>new cx,bottle:()=>new wS,hourglass:()=>new l5,eight:()=>new xw,marbles:()=>new g9,lava:()=>new hT,earth:()=>new oT,balloon:()=>new _7},wT={globe:[1.14,1.3,.13,-.13],jungle:[1.14,1.3,.13,-.13],bottle:[1.3,1.3,.24,0],juice:[.84,1.62,.13,-.12],hourglass:[.7,1.4,.12,-.08],eight:[1.14,1.3,.06,-.08],marbles:[.8,1.55,.13,-.05],lava:[.78,1.7,.08,-.12],earth:[1.12,1.3,0,-.04],balloon:[1.14,1.3,0,0]},TT=2.6,ET=.25,eE=class{scene=new bi;camera=new ip(bT,1,.5,30);toy=null;id=null;renderer;made={};spin=new I;held=!1;alone=0;home=new F;homing=!1;dragged=new I;down=new I(0,-1,0);slow=new I(0,-1,0);wall;constructor(e,t){this.renderer=e,this.scene.environment=t,this.scene.environmentIntensity=.3;let n=new lp(`#fff6ea`,2);n.position.set(-2.4,4.2,3.6),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.radius=4,n.shadow.normalBias=.015,Object.assign(n.shadow.camera,{left:-1.5,right:1.5,top:1.5,bottom:-1.5,near:2,far:9});let r=new lp(`#a9b8ff`,.8);r.position.set(2.5,1.5,-2.5),this.scene.add(n,r,new up(`#d8d6ff`,.85)),this.wall=new B(new ed(14,22),new pd({depthWrite:!1,uniforms:{uIn:{value:new R(`#8a3dff`)},uOut:{value:new R(`#3b0f97`)}},vertexShader:`varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vQ; uniform vec3 uIn, uOut; void main(){ float d = length(vQ * vec2(1.0, 0.72) - vec2(0.0, 0.35)); gl_FragColor = vec4(mix(uIn, uOut, smoothstep(0.2, 3.4, d)), 1.0);
#include <colorspace_fragment>
}`})),this.wall.position.z=-3,this.wall.renderOrder=-1,this.scene.add(this.wall)}open(e){this.close();let t=this.made[e]??=CT[e]();this.toy=t,t.group.quaternion.copy(this.home.setFromEuler(xT[e]??ST)),this.homing=!1,this.id=e,this.scene.add(t.group),t.beside&&this.scene.add(t.beside),this.spin.set(0,0,0),this.alone=0}ready(e){return(this.made[e]??=CT[e]()).loaded??Promise.resolve()}close(){this.toy&&=(this.scene.remove(this.toy.group),this.toy.beside&&this.scene.remove(this.toy.beside),this.id=null)}serve(e,t,n=!1){this.toy instanceof cx&&this.toy.serve(e,x4(t),n)}reset(){this.toy&&this.id&&(this.toy.take?this.toy.reset?.():(this.home.setFromEuler(xT[this.id]??ST),this.toy instanceof l5&&this.toy.up.y>0&&this.home.copy(tE),this.homing=!0))}hold(e){this.held=e,this.homing=!1,e&&this.spin.set(0,0,0),this.alone=0}drag(e,t){this.dragged.x+=t*TT,this.dragged.y+=e*TT}touch(e,t,n){this.toy?.take&&(iE.set(t,n,.5).unproject(this.camera).sub(this.camera.position),iE.multiplyScalar(-this.camera.position.z/iE.z).add(this.camera.position),this.toy.take(e,iE.x,iE.y))}update(e,t){let{toy:n}=this;if(!n||e<=0)return;this.down.copy(t).multiplyScalar(1/dy).applyQuaternion(lE),this.slow.lerp(this.down,1-Math.exp(-e*6));let r=this.shaking=Math.min(1.6,Math.max(0,iE.subVectors(this.down,this.slow).length()-.12));if(n.take){this.dragged.set(0,0,0),n.update(e,this.down,this.spin,r);return}n.turnTo&&!this.held&&(this.home.copy(n.turnTo),n.turnTo=null,this.homing=!0);let{quaternion:i}=n.group,a=sE.copy(n.up??rE).applyQuaternion(i);if(this.held)iE.set(this.dragged.x,0,0).addScaledVector(n.up?aE.copy(a).multiplyScalar(a.y<0?-1:1):rE,this.dragged.y),this.spin.lerp(iE.multiplyScalar(1/e),1-Math.exp(-e*30)),this.dragged.set(0,0,0);else if(this.homing){cE.copy(i).invert().premultiply(this.home),cE.w<0&&cE.set(-cE.x,-cE.y,-cE.z,-cE.w);let t=2*Math.acos(Math.min(1,cE.w));t<.004?(this.homing=!1,i.copy(this.home),this.spin.set(0,0,0)):this.spin.lerp(iE.set(cE.x,cE.y,cE.z).normalize().multiplyScalar(Math.min(7,t*5)),1-Math.exp(-e*14))}else if(this.dragged.set(0,0,0),this.alone+=e,this.spin.multiplyScalar(Math.exp(-e/.9)),n.up&&this.alone>ET){let t=this.spin.dot(a),r=n.leans?oE.set(0,Math.max(.25,Math.hypot(a.x,a.y)),a.z).normalize():rE,i=aE.crossVectors(a,r),o=Math.acos(Math.max(-1,Math.min(1,a.dot(r))));i.lengthSq()<1e-6&&i.set(+(a.y<0),0,0),this.spin.addScaledVector(a,-t).lerp(i.normalize().multiplyScalar(Math.min(4.5,o*4)),1-Math.exp(-e*7)).addScaledVector(a,t)}let o=this.spin.length();o>14&&this.spin.multiplyScalar(14/o),o>1e-4&&n.group.quaternion.premultiply(cE.setFromAxisAngle(iE.copy(this.spin).normalize(),Math.min(o,14)*e)).normalize(),n.update(e,this.down,this.spin,r)}paint(e,t,n){let{uIn:r,uOut:i}=this.wall.material.uniforms,a=r.value,o=i.value;a.set(e),.2126*a.r+.7152*a.g+.0722*a.b<.32?o.set(t).multiplyScalar(.42):(a.set(n).multiplyScalar(2.6),o.set(n).multiplyScalar(.8))}get stirred(){return this.toy instanceof wS?Math.max(0,Math.min(1,(this.toy.upset-1.2)/4)):Math.min(1,this.shaking/1.2)}shaking=0;settle(){for(let e=0;e<90;e++)this.update(1/60,nE)}resize(e){let[t,n,r,i]=wT[this.id??`globe`],a=Math.max(t/e,n)/Math.tan(bT*Math.PI/360)+.4;this.camera.aspect=e,this.camera.position.set(0,a*r,a),this.camera.lookAt(0,i,0),this.camera.updateProjectionMatrix()}render(){this.renderer.render(this.scene,this.camera)}},tE=new F(0,0,1,0),nE=yb.clone().multiplyScalar(dy),rE=new I(0,1,0),iE=new I,aE=new I,oE=new I,sE=new I,cE=new F,lE=new F().setFromUnitVectors(yb.clone().normalize(),new I(0,-1,0)),uE=.88,dE=.76,fE=.052;function pE(){let e=new wu(1,5).getAttribute(`position`),t=new Map;for(let n=0;n<e.count;n+=3){let r=[0,1,2].map(t=>new I().fromBufferAttribute(e,n+t).normalize()),i=r[0].clone().add(r[1]).add(r[2]).normalize();for(let e of r){let n=e.toArray().map(e=>Math.round(e*1e4)+0).join();t.has(n)||t.set(n,{centre:e,corners:[]}),t.get(n).corners.push(i)}}for(let{centre:e,corners:n}of t.values()){let t=n[0].clone().sub(e).cross(e).normalize(),r=e.clone().cross(t),i=e=>Math.atan2(e.dot(r),e.dot(t));n.sort((e,t)=>i(e)-i(t))}return[...t.values()]}var mE=[e=>new I(Math.cos(e),Math.sin(e),0),e=>new I(0,Math.sin(e),Math.cos(e)),...[1,-1].map(e=>t=>{let n=Math.sqrt(.73/1.62)*Math.sin(t);return new I(n,Math.sqrt(.73)*Math.cos(t),e*Math.sqrt(.27+.62*n*n)).normalize()})];function hE(e,t){let n=[[-1,uE],[-1,.995],[-.6,1.008],[.6,1.008],[1,.995],[1,uE]],r=t=>{let r=t/96*Math.PI*2,i=e(r),a=e(r+.01).sub(e(r-.01)).cross(i).normalize();return{p:i,side:a,points:n.map(([e,t])=>i.clone().multiplyScalar(t).addScaledVector(a,e*fE/2))}};for(let e=0;e<96;e++){let i=r(e),a=r(e+1);for(let e=0;e<n.length-1;e++){let r=t=>e===0?t.side.clone().negate():e===n.length-2?t.side:t.p;t([i.points[e],i.points[e+1],a.points[e+1],a.points[e]],[r(i),r(i),r(a),r(a)])}t([i.points[0],a.points[0],a.points[5],i.points[5]],[i.p,a.p,a.p,i.p].map(e=>e.clone().negate()))}}var gE=`
precision highp float;
precision highp int;
uniform vec3 uA, uB, uSeam;
uniform int uPattern;
uniform bool uNormal;
in vec2 vUv;
out vec4 outColor;
const float PI = 3.14159265359;
const float PHI = 1.61803398875;

float hash(float n) { return fract(sin(n) * 43758.5453); }
float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { return noise(p) * 0.5 + noise(p * 2.03) * 0.27 + noise(p * 4.1) * 0.15 + noise(p * 8.3) * 0.08; }

// Nearest point of a Fibonacci lattice on the sphere (after Keinert et al., via I. Quilez).
vec2 inverseSF(vec3 p, float n) {
  float m = 1.0 - 1.0 / n;
  float phi = min(atan(p.y, p.x), PI), cosT = p.z;
  float k = max(2.0, floor(log(n * PI * sqrt(5.0) * (1.0 - cosT * cosT)) / log(PHI + 1.0)));
  float Fk = pow(PHI, k) / sqrt(5.0);
  vec2 F = vec2(round(Fk), round(Fk * PHI));
  vec2 ka = 2.0 * F / n;
  vec2 kb = 2.0 * PI * (fract((F + 1.0) * PHI) - (PHI - 1.0));
  mat2 iB = mat2(ka.y, -ka.x, kb.y, -kb.x) / (ka.y * kb.x - ka.x * kb.y);
  vec2 c = floor(iB * vec2(phi, cosT - m));
  float d = 8.0, j = 0.0;
  for (int s = 0; s < 4; s++) {
    vec2 uv = vec2(float(s - 2 * (s / 2)), float(s / 2));
    float z = m - dot(ka, uv + c);
    float ct = clamp(z, -1.0, 1.0) * 2.0 - z;
    float i = floor(n * 0.5 - ct * n * 0.5);
    float ph = 2.0 * PI * fract(i * PHI);
    ct = 1.0 - (2.0 * i + 1.0) / n;
    float st = sqrt(1.0 - ct * ct);
    vec3 q = vec3(cos(ph) * st, sin(ph) * st, ct);
    float dd = dot(q - p, q - p);
    if (dd < d) { d = dd; j = i; }
  }
  return vec2(j, sqrt(d));
}

// Signed fields whose zero sets are the seams: two great circles and a pair of ovals.
vec3 fields(vec3 p) {
  float oval = p.x * p.x - 0.27 - 0.62 * p.y * p.y;
  vec3 g = vec3(2.0 * p.x, -1.24 * p.y, 0.0);
  g -= p * dot(g, p);
  return vec3(p.x, p.y, oval / max(length(g), 0.2));
}

const int CAMO = 6, LEOPARD = 7, ZEBRA = 8, TENNIS = 9, FOOTBALL = 10, BEACH = 11, EIGHT = 13, BASEBALL = 14, VOLLEY = 15, DISCO = 16, CANDY = 17;

// A tennis ball's one winding seam, as a signed distance.
float tennis(vec3 p) {
  const float k = 3.4;
  vec3 g = vec3(-k * p.y, -k * p.x, 1.0);
  g -= p * dot(g, p);
  return (p.z - k * p.x * p.y) / length(g);
}

// A football's 32 faces: how far to the nearest edge, and whether this one is a pentagon.
vec2 football(vec3 p) {
  float best = -1.0, next = -1.0, pent = 0.0;
  for (int i = 0; i < 32; i++) {
    int axis = i % 3;
    float s1 = (i / 3) % 2 == 0 ? 1.0 : -1.0, s2 = (i / 6) % 2 == 0 ? 1.0 : -1.0;
    vec3 c;
    if (i < 12) c = vec3(0.0, s1, s2 * PHI) / 1.902113;
    else if (i < 24) c = vec3(0.0, s1 * PHI, s2 / PHI) / 1.7320508;
    else { int j = i - 24; axis = 0; c = vec3(j % 2 == 0 ? 1.0 : -1.0, (j / 2) % 2 == 0 ? 1.0 : -1.0, j / 4 == 0 ? 1.0 : -1.0) / 1.7320508; }
    if (axis == 1) c = c.zxy; else if (axis == 2) c = c.yzx;
    float d = dot(p, c) / (i < 12 ? 0.9393 : 0.9149);
    if (d > best) { next = best; best = d; pent = i < 12 ? 1.0 : 0.0; } else next = max(next, d);
  }
  return vec2((best - next) * 1.35, pent);
}

// A baseball's red stitches: slanted threads across the seam. One is about 7 degrees long.
float stitches(vec3 p) {
  float d = tennis(p) * 0.62, a = abs(d);
  float along = atan(p.y, p.x) / (2.0 * PI) * 60.0 + a * 11.0;
  float thread = abs(fract(along) - 0.5) / 60.0 * 2.0 * PI * length(p.xy);
  return smoothstep(0.024, 0.014, thread) * smoothstep(0.100, 0.090, a) * smoothstep(0.010, 0.018, a);
}

// Three strips on each of six sides. Gives the distance to the nearest edge, and which strip.
vec2 volley(vec3 p) {
  vec3 a = abs(p); float across, side;
  if (a.x >= a.y && a.x >= a.z) { across = p.y / a.x; side = a.x - max(a.y, a.z); }
  else if (a.y >= a.z) { across = p.z / a.y; side = a.y - max(a.x, a.z); }
  else { across = p.x / a.z; side = a.z - max(a.x, a.y); }
  across = atan(across) / (PI / 4.0) * 1.5 + 1.5;
  float k = clamp(floor(across), 0.0, 2.0), e = across < 0.5 || across > 2.5 ? 1.0 : abs(fract(across + 0.5) - 0.5);
  return vec2(min(e * 0.52, side * 0.7), k);
}

// Little mirrors in rows: the middle of the nearest one, and how far this point is from its edge.
vec4 mirror(vec3 p) {
  const float ROWS = 20.0;
  float t = acos(clamp(p.z, -1.0, 1.0)) / PI * ROWS, row = min(floor(t), ROWS - 1.0), mid = (row + 0.5) / ROWS * PI;
  float n = max(3.0, floor(2.0 * ROWS * sin(mid))), u = (atan(p.y, p.x) / (2.0 * PI) + 0.5) * n, c = (floor(u) + 0.5) / n;
  float ph = (c - 0.5) * 2.0 * PI;
  float e = min(min(fract(t), 1.0 - fract(t)), min(fract(u), 1.0 - fract(u)));
  return vec4(sin(mid) * cos(ph), sin(mid) * sin(ph), cos(mid), e);
}

float gore(vec3 p) { return atan(p.y, p.x) / (2.0 * PI) * 6.0 + 3.0; }

float seamDistance(vec3 p) {
  if (uPattern == TENNIS) return abs(tennis(p)) * 0.62;
  if (uPattern == FOOTBALL) return football(p).x;
  if (uPattern == BEACH) return min(abs(fract(gore(p) + 0.5) - 0.5) * 1.05 * length(p.xy), max(0.0, acos(abs(p.z)) - 0.2));
  vec3 f = abs(fields(p));
  return min(f.x, min(f.y, f.z));
}

float height(vec3 p) {
  float s = seamDistance(p);
  float land = smoothstep(0.020, 0.046, s);
  float d = inverseSF(p, 5200.0).y;
  float pebble = 1.0 - smoothstep(0.004, 0.024, d);
  if (uPattern == 4 || uPattern == 5) pebble *= 0.35;
  if (uPattern == BASEBALL) return stitches(p) * 0.012 + smoothstep(0.0, 0.014, abs(tennis(p)) * 0.62) * 0.008 + fbm(p * 30.0) * 0.004;
  if (uPattern == VOLLEY) return smoothstep(0.0, 0.045, volley(p).x) * 0.022 + pebble * 0.003;
  if (uPattern == EIGHT || uPattern == CANDY) return 0.0;
  if (uPattern == TENNIS) return smoothstep(0.02, 0.05, s) * 0.010 + (noise(p * 85.0) + noise(p * 47.0)) * 0.007;
  if (uPattern == FOOTBALL) return smoothstep(0.0, 0.05, s) * 0.030 + pebble * 0.002;
  if (uPattern == BEACH) return smoothstep(0.0, 0.03, s) * 0.006;
  return land * 0.017 + pebble * 0.0115 * land + fbm(p * 5.0) * 0.004;
}

vec3 albedo(vec3 p) {
  vec3 f = fields(p);
  vec3 col = uA;
  if (uPattern == 1) {
    float k = f.z > 0.0 ? 0.0 : (f.y > 0.0 ? 1.0 : 2.0);
    vec3 cream = vec3(0.86, 0.82, 0.74);
    col = k < 0.5 ? cream : (k < 1.5 ? uA : uB);
    if (f.z > 0.0 && f.y * f.x > 0.0) col = mix(uA, uB, step(0.0, f.y));
  } else if (uPattern == 2) {
    col = f.z > 0.0 ? uB : uA;
  } else if (uPattern == 3) {
    vec3 best = vec3(9.0);
    vec3 q = p * 5.5, c0 = floor(q);
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 c = c0 + vec3(x, y, z);
      vec3 o = vec3(hash3(c), hash3(c + 7.7), hash3(c + 3.3));
      vec3 r = q - c - o;
      r = r * mat3(0.8, 0.6, 0.0, -0.6, 0.8, 0.0, 0.0, 0.0, 1.0) * vec3(1.0, 1.7, 1.2);
      float d = max(max(abs(r.x), abs(r.y)), abs(r.x + r.y + r.z) * 0.6) / (0.14 + 0.26 * hash3(c + 1.1));
      if (d < best.x) best = vec3(d, hash3(c + 5.5), 0.0);
    }
    vec3 chip = best.y < 0.35 ? uB : best.y < 0.6 ? vec3(0.08, 0.17, 0.16) : best.y < 0.8 ? vec3(0.62, 0.40, 0.12) : vec3(0.45, 0.50, 0.48);
    col = mix(chip, uA, smoothstep(0.92, 1.0, best.x));
  } else if (uPattern == 4) {
    float w = fbm(p * 2.2 + 3.0 * vec3(fbm(p * 1.6), fbm(p * 1.6 + 4.0), fbm(p * 1.6 + 9.0)));
    col = mix(uA * 0.55, uA, smoothstep(0.25, 0.62, w));
    col = mix(col, uB, 1.0 - smoothstep(0.0, 0.028, abs(w - 0.52)));
  } else if (uPattern == 5) {
    float a = atan(p.z, p.x);
    float stripe = sin(a * 9.0 + 2.4 * (fbm(p * 7.0) - 0.5) * 3.0);
    col = mix(uB, uA, smoothstep(-0.25, 0.2, stripe));
    col *= 0.85 + 0.3 * fbm(p * 11.0);
  } else if (uPattern == CAMO) {
    vec3 q = p * vec3(1.0, 1.0, 1.7) + 0.12 * vec3(noise(p * 9.0), noise(p * 9.0 + 5.0), noise(p * 9.0 + 9.0));
    float edge = 0.012;
    col = uB;
    col = mix(col, uA, smoothstep(-edge, edge, fbm(q * 2.6 + 3.0) - 0.47));
    col = mix(col, uA * 0.30, smoothstep(-edge, edge, fbm(q * 2.9 + 21.0) - 0.54));
    col = mix(col, uSeam, smoothstep(-edge, edge, fbm(q * 3.6 + 47.0) - 0.61));
  } else if (uPattern == LEOPARD) {
    // Rings with gaps around darker centres, one near each point of a scattered lattice.
    vec3 w = normalize(p + 0.05 * (vec3(noise(p * 7.0), noise(p * 7.0 + 3.0), noise(p * 7.0 + 6.0)) - 0.5));
    vec2 near = inverseSF(w, 150.0);
    float size = 0.075 + 0.030 * hash(near.x);
    float ragged = 0.022 * (noise(p * 26.0) - 0.5);
    float ring = abs(near.y + ragged - size * 0.82) - 0.021;
    float gap = noise(p * 15.0 + near.x) - 0.36;
    float spot = max(ring, -gap * 0.12);
    col = mix(uA, uB, smoothstep(0.004, -0.004, near.y + ragged - size * 0.75));
    col = mix(uSeam, col, smoothstep(-0.004, 0.004, spot));
  } else if (uPattern == ZEBRA) {
    float stripe = sin(p.z * 19.0 + 7.0 * (fbm(p * vec3(2.1, 2.1, 1.2) + 4.0) - 0.5) + 2.5 * abs(p.x)) + 0.5 * (noise(p * vec3(5.0, 5.0, 2.0)) - 0.5);
    col = mix(uB, uA, smoothstep(-0.10, 0.10, stripe + 0.12));
  } else if (uPattern == TENNIS) {
    col = uA * (0.80 + 0.40 * noise(p * vec3(60.0, 75.0, 50.0)));
    return mix(uSeam, col, smoothstep(0.022, 0.032, seamDistance(p)));
  } else if (uPattern == FOOTBALL) {
    col = football(p).y > 0.5 ? uB : uA;
    return mix(uSeam, col, smoothstep(0.004, 0.013, seamDistance(p)));
  } else if (uPattern == BEACH) {
    int k = int(floor(gore(p))) % 6;
    col = k % 2 == 1 ? uA : k == 0 ? vec3(0.85, 0.03, 0.05) : k == 2 ? vec3(0.95, 0.55, 0.01) : vec3(0.01, 0.20, 0.75);
    if (acos(abs(p.z)) < 0.2) col = uA;
    return col * mix(0.80, 1.0, smoothstep(0.0, 0.012, seamDistance(p)));
  } else if (uPattern == EIGHT) {
    float r = acos(clamp(abs(p.x), 0.0, 1.0)); // a white spot on two sides, with the number in it
    vec2 q = vec2(p.x > 0.0 ? p.y : -p.y, p.z);
    float top = abs(length((q - vec2(0.0, 0.115)) * vec2(1.0, 1.05)) - 0.085), low = abs(length((q + vec2(0.0, 0.085)) * vec2(0.92, 1.0)) - 0.110);
    float ink = min(top - 0.034, low - 0.038);
    return mix(uA, mix(uA, uB, smoothstep(-0.004, 0.004, ink)), smoothstep(0.405, 0.395, r));
  } else if (uPattern == BASEBALL) {
    col = uA * (0.93 + 0.10 * fbm(p * 5.0));
    col *= mix(0.62, 1.0, smoothstep(0.002, 0.012, abs(tennis(p)) * 0.62));
    return mix(col, uSeam, stitches(p));
  } else if (uPattern == VOLLEY) {
    vec2 v = volley(p);
    col = v.y == 1.0 ? uB : uA;
    return mix(uSeam, col * (0.95 + 0.08 * fbm(p * 8.0)), smoothstep(0.004, 0.012, v.x));
  } else if (uPattern == DISCO) {
    vec4 m = mirror(p);
    float k = hash3(floor(m.xyz * 91.0) + 3.0), j = hash3(floor(m.xyz * 77.0) + 9.0);
    // What a room full of coloured lamps leaves in each mirror.
    vec3 lamp = j < 0.12 ? vec3(1.0, 0.18, 0.55) : j < 0.24 ? vec3(0.15, 0.55, 1.0) : j < 0.32 ? vec3(1.0, 0.72, 0.12) : j < 0.38 ? vec3(0.2, 0.95, 0.75) : uA;
    col = mix(lamp * 0.32, mix(lamp, uB, 0.35), k * k);
    return mix(uSeam, col, smoothstep(0.05, 0.10, m.w));
  } else if (uPattern == CANDY) {
    float turn = atan(p.y, p.x) / (2.0 * PI) * 5.0 + p.z * 1.6, w = abs(fract(turn) - 0.5);
    return mix(uB, uA, smoothstep(-0.008, 0.008, (w - 0.25) * length(p.xy)));
  }
  // Handling marks and slightly uneven dye.
  float wear = fbm(p * 3.1 + 11.0);
  col *= 0.93 + 0.14 * wear;
  col = mix(col, col * 0.72, smoothstep(0.58, 0.75, fbm(p * 9.0 + 2.0)) * 0.12);
  float d = inverseSF(p, 5200.0).y;
  col *= mix(0.86, 1.05, 1.0 - smoothstep(0.006, 0.026, d));
  return mix(uSeam, col, smoothstep(0.017, 0.024, seamDistance(p)));
}

void main() {
  float phi = vUv.x * 2.0 * PI, theta = (1.0 - vUv.y) * PI;
  vec3 p = vec3(-cos(phi) * sin(theta), cos(theta), sin(phi) * sin(theta)); // three's SphereGeometry
  vec3 s = p.zxy; // keep the lattice poles off the texture poles
  if (!uNormal) { outColor = vec4(albedo(normalize(s)), 1.0); return; }
  vec3 up = abs(s.y) < 0.9 ? vec3(0, 1, 0) : vec3(1, 0, 0);
  vec3 t = normalize(cross(up, s)), b = cross(s, t);
  float e = 0.0035;
  float gx = height(normalize(s + t * e)) - height(normalize(s - t * e));
  float gy = height(normalize(s + b * e)) - height(normalize(s - b * e));
  vec3 n = normalize(s - (t * gx + b * gy) / (2.0 * e) * 1.15);
  if (uPattern == DISCO) { vec4 m = mirror(normalize(s)); n = normalize(m.xyz + 0.16 * (vec3(hash3(floor(m.xyz * 91.0)), hash3(floor(m.xyz * 83.0)), hash3(floor(m.xyz * 71.0))) - 0.5)); }
  outColor = vec4(n.yzx * 0.5 + 0.5, 1.0);
}
`;function _E(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= 0.06 + pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.0);`)},e}var vE=class e{group=new L;material=_E(new V({roughness:.6,normalMapType:1}));mesh;lattice=null;albedo;normals;baker;renderer;squash=0;squashVel=0;normal=new I(0,1,0);align=new F;inverse=new F;constructor(e,t=2048){this.renderer=e,this.albedo=this.target(!0,t),this.normals=this.target(!1,t),this.baker=new md({glslVersion:St,blending:0,depthTest:!1,depthWrite:!1,uniforms:{uA:{value:new R},uB:{value:new R},uSeam:{value:new R},uPattern:{value:0},uNormal:{value:!1}},vertexShader:`in vec3 position; in vec2 uv; out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:gE}),this.material.map=this.albedo.texture,this.material.normalMap=this.normals.texture,this.material.normalScale.set(.35,.35),this.mesh=new B(new rd(Cv,64,40),this.material),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.group.add(this.mesh)}target(e,t){let n=new sr(t,t/2,{depthBuffer:!1,generateMipmaps:!0,minFilter:c,anisotropy:8,wrapS:lr});return e&&(n.texture.colorSpace=gt),n}setDesign(e){let t=e.pattern===bE;if(this.mesh.visible=!t,t&&!this.lattice){let t=_E(new V({vertexColors:!0,roughness:.78}));this.lattice=new B(function(e,t,n){let r=[],i=[],a=[],o={skin:new R(t),seam:new R(n),inside:new R(t).multiplyScalar(.62)},s=(t,n,o)=>{for(let s of[0,1,2,0,2,3])r.push(...t[s].clone().multiplyScalar(e).toArray()),i.push(...n[s].toArray()),a.push(o.r,o.g,o.b)};for(let{centre:e,corners:t}of pE()){let n=t.map(t=>e.clone().lerp(t,dE).normalize());for(let r=0;r<t.length;r++){let i=(r+1)%t.length,[a,c,l,u]=[t[r],t[i],n[i],n[r]];s([u,a,c,l],[u,a,c,l],o.skin);let d=e.clone().sub(l.clone().add(u).multiplyScalar(.5)).normalize(),[f,p]=[l.clone().multiplyScalar(uE),u.clone().multiplyScalar(uE)];s([l,f,p,u],[d,d,d,d],o.inside);let m=[l,c,a,u].map(e=>e.clone().negate());s([f,c.clone().multiplyScalar(uE),a.clone().multiplyScalar(uE),p],m,o.inside)}}for(let e of mE)hE(e,(e,t)=>s(e,t,o.seam));let c=new _o;return c.setAttribute(`position`,new no(r,3)),c.setAttribute(`normal`,new no(i,3)),c.setAttribute(`color`,new no(a,3)),c}(Cv,e.a,e.seam),t),this.lattice.castShadow=this.lattice.receiveShadow=!0,this.group.add(this.lattice)}if(this.lattice&&(this.lattice.visible=t),t)return;let n=this.baker.uniforms;n.uA.value.set(e.a),n.uB.value.set(e.b),n.uSeam.value.set(e.seam),n.uPattern.value=e.pattern,this.material.roughness=e.metal?.36:.92-e.gloss*.3,this.material.metalness=e.metal;let r=new bi,i=new B(new ed(2,2),this.baker);i.frustumCulled=!1,r.add(i);let a=new sp(-1,1,1,-1,0,1),o=this.renderer.getRenderTarget();for(let[e,t]of[[this.albedo,!1],[this.normals,!0]])n.uNormal.value=t,this.renderer.setRenderTarget(e),this.renderer.render(r,a);this.renderer.setRenderTarget(o),i.geometry.dispose()}gild(t,n){this.gilt||(this.gilt=new e(this.renderer,1024),this.gilt.setDesign(n),this.gilt.mesh.scale.setScalar(1.004),this.group.add(this.gilt.mesh)),this.gilt.mesh.visible=t,this.mesh.material=t?yE:this.material,this.lattice&&(this.lattice.material.visible=!t)}gilt=null;dispose(){this.lattice?.geometry.dispose(),this.lattice?.material.dispose(),this.albedo.dispose(),this.normals.dispose(),this.baker.dispose(),this.material.dispose(),this.mesh.geometry.dispose()}hit(e,t){t<.6||(this.normal.copy(e),this.squashVel=-Math.min(9,t*1.05))}limp=0;sag(e){let t=this.limp,n=1-.7*t;this.align.identity(),this.inverse.identity(),this.group.position.copy(e),this.group.position.y-=Cv*(1-n)*t,this.group.quaternion.identity(),this.group.scale.set(1+.1*t,n,1+.1*t)}update(e,t,n){let r=Math.max(1,Math.ceil(n/.004)),i=n/r;for(let e=0;e<r;e++)this.squashVel+=(-this.squash*2600-this.squashVel*46)*i,this.squash+=this.squashVel*i;let a=Math.max(.78,Math.min(1.12,1+this.squash*1.6)),o=1/Math.sqrt(a);this.align.setFromUnitVectors(xE,this.normal),this.inverse.copy(this.align).invert(),this.group.position.copy(e).addScaledVector(this.normal,Math.min(0,a-1)*Cv),this.group.quaternion.copy(this.align),this.group.scale.set(o,a,o),this.limp>0&&this.sag(e),this.mesh.quaternion.copy(this.inverse).multiply(t),this.gilt?.mesh.visible&&(this.gilt.mesh.quaternion.copy(this.mesh.quaternion),this.gilt.material.emissive.copy(this.material.emissive),this.gilt.material.emissiveIntensity=this.material.emissiveIntensity),this.lattice?.visible&&(this.lattice.quaternion.copy(this.mesh.quaternion),this.lattice.material.emissive.copy(this.material.emissive),this.lattice.material.emissiveIntensity=this.material.emissiveIntensity)}},yE=new V({visible:!1}),bE=12,xE=new I(0,1,0),SE=256;function CE(e){let t=document.createElement(`canvas`);t.width=t.height=SE;let n=t.getContext(`2d`);n.translate(SE/2,SE/2),n.textAlign=`center`,n.textBaseline=`middle`,n.lineCap=`round`,e(n);let r=new fc(t);return r.colorSpace=gt,r.anisotropy=4,r}var wE=(e,t,n,r,i,a=SE)=>{e.font=`900 ${r}px "Sofia Sans Extra Condensed Variable", sans-serif`,e.fillStyle=i,e.fillText(t,0,n,a)},TE=(e,t=.6,n=0)=>new V({color:e,roughness:t,metalness:n}),EE=(e,t,n)=>new V({color:e,roughness:t,metalness:n,emissive:`#7a4300`,emissiveIntensity:.55}),eD=(e,t,n=0,r=0,i=0)=>{let a=new B(e,t);return a.position.set(n,r,i),a.castShadow=!0,a},tD=(e,t)=>new yc(e,e,t,48).rotateX(Math.PI/2),nD={coin:function(){let e=new L,t=EE(`#ffbf24`,.45,.25),n=eD(new Tu([[0,-.03],[.8,-.03],[.84,-.045],[.98,-.045],[1,-.03],[1,.03],[.98,.045],[.84,.045],[.8,.03],[0,.03]].map(([e,t])=>new P(e*.17,t)),56).rotateX(Math.PI/2),t),r=CE(e=>{e.fillStyle=`#f7c43c`,e.fillRect(-128,-128,256,256),e.strokeStyle=`#c98a12`,e.lineWidth=9,e.beginPath(),e.arc(-170,0,105,-.9,.9),e.moveTo(0,0),e.stroke(),e.beginPath(),e.arc(170,0,105,Math.PI-.9,Math.PI+.9),e.stroke(),wE(e,`100`,11,136,`#a86a00`),wE(e,`100`,6,136,`#fff6cf`)});return e.add(n,eD(new vc(.136,48),new V({map:r,roughness:.55,metalness:.1,emissive:`#5a3500`,emissiveIntensity:.5}),0,0,.032)),e},clock:function(){let e=new L,t=TE(`#e8263f`,.5),n=TE(`#e3e6ee`,.4,.4),r=CE(e=>{e.fillStyle=`#ffffff`,e.fillRect(-128,-128,256,256),e.strokeStyle=`#1b1430`;for(let t=0;t<12;t++){let n=t/12*2*Math.PI,r=t%3?107:98;e.lineWidth=t%3?6:10,e.beginPath(),e.moveTo(Math.sin(n)*r,-Math.cos(n)*r),e.lineTo(Math.sin(n)*117,-Math.cos(n)*117),e.stroke()}wE(e,`+3`,0,158,`#e8263f`),wE(e,`sec`,72,48,`#1b1430`)});e.add(eD(new id(.1462,.026,16,56),t),eD(tD(.1496,.05),t,0,0,-.012),eD(new vc(.1394,48),new V({map:r,roughness:.75}),0,0,.0165),eD(new yc(.022,.022,.05,20),n,0,.1462+.045),eD(new yc(.036,.036,.026,24),n,0,.2222));for(let t of[-1,1]){let r=eD(new yc(.018,.018,.04,16),n,t*.17*.72,.17*.78);r.rotation.z=-t*.78,e.add(r)}return e},star:function(){let e=new L,t=new vl,n=e=>{let t=(e%2?.6:1.12)*.17,n=e/10*2*Math.PI;return new P(Math.sin(n)*t,Math.cos(n)*t)};for(let e=0;e<10;e++){let r=n(e),i=r.clone().lerp(n((e+9)%10),.24),a=r.clone().lerp(n((e+1)%10),.24);e?t.lineTo(i.x,i.y):t.moveTo(i.x,i.y),t.quadraticCurveTo(r.x,r.y,a.x,a.y)}t.closePath();let r=new Su(t,{depth:.03,bevelEnabled:!0,bevelThickness:.026,bevelSize:.022,bevelSegments:6,curveSegments:8});r.translate(0,0,-.015);let i=CE(e=>{e.clearRect(-128,-128,256,256),wE(e,`×2`,10,190,`#b4530a`),wE(e,`×2`,0,190,`#ffffff`)});e.add(eD(r,EE(`#ffc21a`,.5,0)));let a=eD(new vc(.17*.62,40),new V({map:i,transparent:!0,roughness:.7}),0,-.006,.043);return a.castShadow=!1,e.add(a),e},gift:function(){let e=new L,t=TE(`#14b8a6`,.7),n=TE(`#19cdb9`,.7),r=TE(`#fff3d6`,.65),i=.255;e.add(eD(new gc(i,i*.76,i),t,0,-.0306),eD(new gc(i*1.1,i*.24,i*1.1),n,0,i*.32),eD(new gc(i*.2,i*.77,i*1.015),r,0,-.0306),eD(new gc(i*.2,i*.25,i*1.115),r,0,i*.32),eD(new gc(i*1.015,i*.77,i*.2),r,0,-.0306),eD(new gc(i*1.115,i*.25,i*.2),r,0,i*.32));for(let t of[-1,1]){let n=eD(new id(i*.16,i*.055,12,28),r,t*i*.17,i*.55);n.scale.set(1.15,.8,1.6),n.rotation.z=t*.45,e.add(n)}e.children.forEach(e=>{e.receiveShadow=!0});let a=new L;return e.rotation.set(.32,.6,0),a.add(e),a}},rD=Object.keys(nD),iD=class{group=new L;spare={};shown=[];prepare(){for(let e of rD)this.spare[e]??=[this.make(e),this.make(e)]}make(e){let t=nD[e]();return t.visible=!1,this.group.add(t),t}at(e,t){return t.set(e.x,e.y,S4)}update(e,t){for(let t of e){if(this.shown.some(e=>e.id===t.id))continue;let e=(this.spare[t.kind]??=[]).pop()??this.make(t.kind);e.visible=!0,this.shown.push({id:t.id,kind:t.kind,body:e,age:0,left:8,gone:0})}for(let n=this.shown.length-1;n>=0;n--){let r=this.shown[n],i=e.find(e=>e.id===r.id);if(r.age+=t,i)r.left=i.left,r.body.position.set(i.x,i.y+Math.sin(r.age*2.3)*.022,S4);else if((r.gone+=t)>.16){r.body.visible=!1,this.spare[r.kind].push(r.body),this.shown.splice(n,1);continue}let a=1-Math.exp(-r.age*9)*Math.cos(r.age*15),o=i?a:Math.max(.01,(1+r.gone*2)*(1-r.gone/.16)),s=i&&r.left<2?1-r.left/2:0;r.body.scale.setScalar(o*(1+s*.09*Math.sin(r.age*26))),r.body.rotation.set(.08*Math.sin(r.age*1.7),.42*Math.sin(r.age*1.9),s*.12*Math.sin(r.age*31))}}},aD={more:[`The clock smiles on you`,`10 more seconds`],big:[`A wide door opens`,`15 more seconds and a bigger rim`],triple:[`One shot is worth three`,`5 seconds. The next basket counts triple`],luck:[`Better luck next time`,`No more seconds in this one`],refund:[`What you give comes back`,`Your coins, but not your time`]},oD={more:[`+10 seconds`,``],big:[`+15 seconds`,`and a bigger rim`],triple:[`+5 seconds`,`Next basket counts triple`],empty:[`Empty!`,`No more seconds`]},sD=`"Sofia Sans Extra Condensed Variable", sans-serif`,cD=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new fc(r);return i.anisotropy=4,i},lD=.46,uD=.032;function dD(e,t,n,r){e.fillStyle=n,e.fillRect(0,0,512,512),e.translate(256,256),e.strokeStyle=e.fillStyle=r,e.lineCap=e.lineJoin=`round`;for(let t=0;t<60;t++){let n=t/60*2*Math.PI;e.beginPath(),e.arc(Math.cos(n)*232,Math.sin(n)*232,6.5,0,7),e.fill()}if(e.textAlign=`center`,e.textBaseline=`middle`,e.font=`900 92px ${sD}`,e.fillText(t,0,152),e.translate(0,-42),t===`HEADS`){e.beginPath(),e.arc(0,0,128,0,7),e.fill(),e.strokeStyle=n,e.lineWidth=11,e.beginPath(),e.moveTo(0,-128),e.lineTo(0,128),e.moveTo(-128,0),e.lineTo(128,0),e.stroke();for(let t of[-1,1])e.beginPath(),e.arc(t*172,0,118,t<0?-.86:Math.PI-.86,t<0?.86:Math.PI+.86),e.stroke()}else{e.lineWidth=13,e.beginPath(),e.roundRect(-140,-138,280,176,26),e.stroke(),e.lineWidth=9,e.strokeRect(-48,-66,96,72),e.lineWidth=17,e.beginPath(),e.ellipse(0,34,74,15,0,0,7),e.stroke(),e.lineWidth=6,e.beginPath();for(let t=0;t<=6;t++)for(let n of[-1,1]){let r=-66+t*22,i=Math.max(0,Math.min(6,t+n*2));e.moveTo(r,44),e.lineTo((-66+i*22)*.66,122)}e.stroke()}}var fD=2.25,pD=[.86,.45,.1],mD=[.36,.115,.018],hD=(e,t)=>Math.sin(e*3.1+t*1.7)*.5+Math.sin(e*7.3-t*2.9+1)*.3+Math.sin(e*13.7+t*5.1+2)*.2;function gD(e,t){return t.set(.49*Math.sin(e*2.3),.54-1.24*Math.abs(e)**1.6,0)}var _D=new I,vD=new I;function yD(e,t,n){let r=e/fD,i=Math.abs(r),a=Math.max(0,1-i**2.3)**.8,o=Math.min(1,i/.5),s=o*o*(3-2*o),c=(.13+.31*s)*a+.004,l=(.17+.17*s)*a+.004,u=Math.cos(t),d=Math.sin(t),f=Math.atan2(d,u),p=Math.sign(d),m=Math.exp(-((f/.17)**2)),h=Math.exp(-(((Math.abs(f)-.33)/.16)**2)),g=c*u-m*.24*a+(f<0?.07:0)*h*a+.004*hD(e*1.4,t),_=l*p*Math.abs(d)**.85*(1-.35*Math.max(0,u)**2)+p*.045*h*a+.004*hD(e*2+5,u*2);return gD(r+.002,_D).sub(gD(r-.002,vD)).normalize(),gD(r,vD),n.set(vD.x-_D.y*g,vD.y+_D.x*g,_)}var bD=-.02,xD=0;function SD(e,t,n){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uAcross:t.across,uAlong:t.along,uCut:t.on,uSide:{value:n}}),e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec3 vCookie;
void main() {
  vCookie = position;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec3 vCookie; uniform vec3 uAcross, uAlong; uniform float uCut, uSide;
void main() {
  if (uCut > 0.5) {
    float s = dot(vCookie, uAlong), z = vCookie.z;
    float ragged = 0.022 * sin(s * 17.0 + z * 9.0 + 1.0) + 0.016 * sin(s * 41.0 - z * 23.0) + 0.012 * sin(s * 83.0 + z * 47.0 + 2.0);
    vec3 p = vCookie - vec3(0.0, ${bD.toFixed(2)}, 0.0);
    if ((dot(p, uAcross) + ragged) * uSide < 0.0) discard;
  } else if (uSide < 0.0) discard;`).replace(`#include <opaque_fragment>`,`float lit = dot(normal, normalize(vec3(-0.45, 0.5, 0.75)));
  outgoingLight *= mix(vec3(0.42, 0.22, 0.09), vec3(1.12, 1.08, 1.0), smoothstep(-0.25, 0.92, lit));
  #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`cut`,e}function CD(e,[t,n],r,i){let a={vertexColors:!0,bumpMap:r,bumpScale:.7,side:2,envMapIntensity:1},o=new L;for(let[r,s]of[[t,.42],[n,.9]]){let t=new B(r,SD(new V({...a,roughness:s}),i,e));t.customDepthMaterial=SD(new gd,i,e),o.add(t)}return o}var wD=class e{static MOST=40;static LIFE=.2;points=[];at=new z(new Float32Array(e.MOST*2*3),3);look=new z(new Float32Array(e.MOST*2*2),2);mesh;constructor(){let t=new _o,n=[];for(let t=0;t<e.MOST-1;t++)n.push(2*t,2*t+1,2*t+2,2*t+1,2*t+3,2*t+2);t.setAttribute(`position`,this.at),t.setAttribute(`look`,this.look),t.setIndex(n),this.mesh=new B(t,new pd({transparent:!0,depthTest:!1,depthWrite:!1,side:2,vertexShader:`attribute vec2 look; varying vec2 vL; void main(){ vL = look; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vL; void main(){ float e = 1.0 - abs(vL.x), core = smoothstep(0.42, 0.62, e);
  gl_FragColor = vec4(mix(vec3(0.62, 0.45, 1.0), vec3(1.0), core), max(core, 0.55 * e * e) * smoothstep(0.0, 0.25, vL.y)); }`})),this.mesh.renderOrder=24,this.mesh.frustumCulled=!1}add(t,n,r){r&&(this.points.length=0),this.points.push({x:t,y:n,age:0}),this.points.length>e.MOST&&this.points.shift()}clear(){this.points.length=0}update(t){let{points:n,at:r,look:i}=this;for(let e of n)e.age+=t;for(;n.length&&n[0].age>e.LIFE;)n.shift();let a=n.length;if(this.mesh.visible=a>1,!(a<2)){for(let t=0;t<a;t++){let o=n[t],s=n[Math.max(0,t-1)],c=n[Math.min(a-1,t+1)],l=Math.hypot(c.x-s.x,c.y-s.y)||1,u=t/(a-1),d=1-o.age/e.LIFE,f=.058*d*Math.min(1,u*1.6)*Math.min(1,(1-u)*5+.05),p=-(c.y-s.y)/l*f,m=(c.x-s.x)/l*f;r.setXYZ(2*t,o.x+p,o.y+m,0),r.setXYZ(2*t+1,o.x-p,o.y-m,0),i.setXY(2*t,1,d),i.setXY(2*t+1,-1,d)}r.needsUpdate=i.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,(a-1)*6)}}},TD=new I(0,1,0),ED=new I(1,0,0),eO=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},tO=46,nO=new I(0,.1,-.35),rO=-.42,iO=[4.2,5.7],aO=7.4,oO=[2.9,1.35],sO=1.5,cO=.6,lO=[[-.47,.98],[.42,1.12],[-.36,.06],[.5,.2],[-.52,-.86],[.36,-.72]],uO=.33,dO=class{group=new L;onCue=()=>{};done=!1;shade;coin=function(){let e=new L,t=(e={})=>new V({color:`#ffc02e`,roughness:.36,metalness:.55,envMapIntensity:2.4,emissive:`#7a4300`,emissiveIntensity:.4,...e}),n=[[0,-.6],[.88,-.6],[.91,-1],[.975,-1],[1,-.7],[1,.7],[.975,1],[.91,1],[.88,.6],[0,.6]].map(([e,t])=>new P(e*lD,t*uD));e.add(new B(new Tu(n,96),t()));for(let n of[`HEADS`,`TAILS`]){let r=cD(512,512,e=>dD(e,n,`#d08a10`,`#ffe08a`));r.colorSpace=gt;let i=new B(new vc(lD*.89,72),t({color:`#ffffff`,map:r,bumpMap:cD(512,512,e=>dD(e,n,`#000`,`#fff`)),bumpScale:5}));i.rotation.x=n===`HEADS`?-Math.PI/2:Math.PI/2,i.position.y=(n===`HEADS`?1:-1)*uD*.63,e.add(i)}return e}();cookie=new L;halves;cut={across:{value:new I(1,0,0)},along:{value:new I(0,1,0)},on:{value:0}};parts=[0,1].map(()=>({v:new I,w:new I}));balloons;burst=new C5;chosen=0;streak=new wD;roll;finger=[];crumbs;bits=[];slip;word=new B(new ed(1.9,.95),new ns({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));kind=null;fate=null;t=0;heard=0;dark=0;from=0;idle=0;constructor(){this.shade=new B(new ed(12,12),new ns({color:`#12052e`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.shade.position.z=-1,this.shade.renderOrder=20;let e=cD(256,256,e=>{e.fillStyle=`#808080`,e.fillRect(0,0,256,256);for(let t=0;t<1500;t++)e.fillStyle=`rgba(${Math.random()<.5?`0,0,0`:`255,255,255`},${.05+Math.random()*.2})`,e.beginPath(),e.arc(Math.random()*256,Math.random()*256,.6+Math.random()**3*5,0,7),e.fill()});e.wrapS=e.wrapT=lr;let t=function(){let e=[],t=[],n=[],r=[],i=[],a=new I,o=new I,s=new I,c=new I;for(let l=0;l<=144;l++)for(let u=0;u<=72;u++){let d=u/72*2*Math.PI,f=l/144*2-1,p=fD*.999*Math.sign(f)*Math.abs(f)**1.1;yD(p,d,a),yD(p+.004,d,o).sub(yD(p-.004,d,s));let m=o.clone();yD(p,d+.01,o).sub(yD(p,d-.01,s)),c.crossVectors(m,o).normalize(),c.lengthSq()<.5&&c.set(Math.sign(p),0,0),e.push(a.x,a.y,a.z),t.push(c.x,c.y,c.z),r.push(p*1.3,d*.45);let h=Math.abs(Math.atan2(Math.sin(d),Math.cos(d))),g=Math.exp(-((h/.15)**2)),_=Math.min(1,Math.max(0,.45*Math.exp(-(((h-.3)/.16)**2))+.6*(Math.abs(p)/fD)**7+.08*hD(p*2.2,d*2)+.75*(1-Math.abs(c.z))**1.4)),v=(1-.8*g)*(1-.6*Math.max(0,-Math.cos(d))**1.5*Math.exp(-((p/.75)**2)));if(n.push((pD[0]+(mD[0]-pD[0])*_)*v,(pD[1]+(mD[1]-pD[1])*_)*v,(pD[2]+(mD[2]-pD[2])*_)*v),l<144&&u<72){let e=l*73+u;i.push(e,e+1,e+72+1,e+1,e+72+2,e+72+1)}}let l=a=>{let o=new _o;return o.setAttribute(`position`,new z(new Float32Array(e.map((e,n)=>e-t[n]*a)),3)),o.setAttribute(`normal`,new z(new Float32Array(a?t.map(e=>-e):t),3)),o.setAttribute(`uv`,new z(new Float32Array(r),2)),o.setAttribute(`color`,new z(new Float32Array(a?n.map(e=>Math.min(1,e*.92+.03)):n),3)),o.setIndex(i),o};return[l(0),l(.022)]}();this.halves=[CD(-1,t,e,this.cut),CD(1,t,e,this.cut)],this.roll=new B(new Tu([[.02,-.16],[.02,.16],[.03,.16],[.03,.15],[.042,.15],[.042,.16],[.052,.16],[.052,-.16]].map(([e,t])=>new P(e,t)),28),new V({color:`#f3e6c8`,roughness:.9,side:2})),yD(fD*.64,0,this.roll.position),this.roll.position.add(pO.set(.15,-.05,0)),this.roll.rotation.z=-1.95,this.roll.scale.setScalar(1.25),this.halves[1].add(this.roll),this.cookie.add(...this.halves),this.crumbs=new rc(new wu(1,0),new V({color:`#e0a24c`,roughness:.85,flatShading:!0}),tO),this.crumbs.frustumCulled=!1;let n=new V({color:`#ffffff`,roughness:.95,side:2,envMapIntensity:.3});this.slip=new B(new ed(1.66,.535,48,1),n),this.balloons=lO.map((e,t)=>{let n=new L,r=x5(v5[t]),i=new w5(14,.006/uO);return i.lay(Array.from({length:14},(e,n)=>new I(.05*Math.sin(n*.75+t),-y5-n*.13,.05*Math.cos(n*.6+t)))),n.add(i.mesh,r),n.scale.setScalar(uO),n}),this.word.renderOrder=23,this.group.add(...this.balloons,this.burst.mesh,this.word),this.group.add(this.shade,this.coin,this.cookie,this.crumbs,this.slip,this.streak.mesh);for(let e of[this.coin,this.cookie,this.crumbs,this.slip,this.burst.mesh,...this.balloons])e.traverse(e=>{e instanceof B&&(e.renderOrder=21,e.castShadow=!0,e.material.transparent=!0)});this.slip.renderOrder=22,n.depthTest=!1,this.group.visible=!1}start(e){this.kind=e,this.fate=null,this.t=this.heard=this.idle=0,this.done=!1,this.group.visible=!0,this.coin.visible=e===`coin`,this.cookie.visible=e===`cookie`;for(let t of this.balloons)t.visible=e===`balloon`;this.burst.stop(),this.word.visible=!1,this.crumbs.visible=this.slip.visible=!1,this.cut.on.value=0,this.roll.visible=!0;for(let e of this.halves)e.visible=!0;this.finger=[],this.streak.clear(),this.update(0)}go(e,t=1){if(this.kind&&!this.fate){if(this.up=Math.min(iO[1],Math.max(iO[0],5*t)),this.fate=e,this.t=this.heard=0,this.kind===`coin`)this.from=this.turned,this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)),this.onCue(`toss`);else if(this.kind===`balloon`){this.letter(e);let t=this.balloons[this.chosen];t.visible=!1,this.burst.start(t.position,uO,v5[this.chosen]),this.onCue(`pop`)}else this.write(e),this.halve(this.swipe.x,this.swipe.y,t)}}pick(e,t,n){if(this.kind!==`balloon`||!this.waiting)return!1;let r=1.25;return this.balloons.forEach((i,a)=>{let{position:o}=i,s=n.z/(n.z-o.z),c=Math.hypot(n.x+(o.x-n.x)*s-e,n.y+(o.y-n.y)*s-t)/(uO*s);c<r&&(r=c,this.chosen=a)}),r<1.25}swipe=new P(0,-1);trace(e,t,n,r,i){if(this.kind!==`cookie`||(this.streak.add(e,t,r),r&&(this.finger=[]),this.finger.push({x:e,y:t,at:n}),this.finger=this.finger.filter(e=>n-e.at<.25),!this.waiting))return null;let{position:a}=this.cookie,o=i.z/(i.z-a.z),s=i.x+(a.x-i.x)*o,c=i.y+(a.y+xD-i.y)*o,l=0;for(let e=1;e<this.finger.length;e++){let t=this.finger[e-1],n=this.finger[e];for(let e=0;e<8;e++){let r=(e+.5)/8;((t.x+(n.x-t.x)*r-s)/.78)**2+((t.y+(n.y-t.y)*r-c)/.74)**2<1&&(l+=Math.hypot(n.x-t.x,n.y-t.y)/8)}}if(l<.4)return null;let u=this.finger[0],d=e-u.x,f=t-u.y,p=Math.hypot(d,f);return p<.4?null:(this.swipe.set(d,f).divideScalar(p),Math.min(1.7,Math.max(.8,p/Math.max(.03,n-u.at)/5)))}halve(e,t,n){let r=-t,i=e,a=fO.copy(this.halves[0].quaternion).invert();this.cut.across.value.set(r,i,0).applyQuaternion(a),this.cut.along.value.set(e,t,0).applyQuaternion(a),this.cut.on.value=1,this.roll.visible=!1,this.halves.forEach((e,t)=>{let a=t?1:-1,{v:o,w:s}=this.parts[t],c=Math.abs(r)>.35?Math.sign(r)*a:a;o.set(r*a*.5+c*.22,i*a*.9+1.3,.45).multiplyScalar(.65+.35*n),s.set(.8,c*1.2,-c*2.3*n)}),this.onCue(`slice`),this.onCue(`cookie`),this.scatter(e,t,n)}flyHalves(e){this.halves.forEach((t,n)=>{let{v:r,w:i}=this.parts[n],a=i.length();t.position.y<-4?t.visible=!1:(r.y-=6.5*e,t.position.addScaledVector(r,e),t.quaternion.premultiply(fO.setFromAxisAngle(pO.copy(i).divideScalar(a),a*e)))})}stop(){this.kind=this.fate=null,this.dark=0,this.group.visible=!1,this.done=!1}get showing(){return this.kind!==null}write(e){let[t,n]=aD[e],{material:r}=this.slip,i=!!g3[e];r.map?.dispose(),r.map=cD(1024,330,e=>{e.fillStyle=`#fffaf0`,e.fillRect(0,0,1024,330);for(let t=0;t<500;t++)e.fillStyle=`rgba(150,120,70,${Math.random()*.09})`,e.fillRect(Math.random()*1024,Math.random()*330,2+Math.random()*16,1.5);e.strokeStyle=i?`#1f9d55`:`#d4213d`,e.lineWidth=7,e.setLineDash([2,16]),e.lineCap=`round`,e.beginPath(),e.moveTo(34,30),e.lineTo(990,30),e.moveTo(34,300),e.lineTo(990,300),e.stroke(),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#d4213d`,e.font=`900 128px ${sD}`,e.fillText(t,512,122,940),e.fillStyle=`#2a1650`,e.font=`800 74px ${sD}`,e.fillText(n,512,230,940)}),r.map.colorSpace=gt,r.needsUpdate=!0}update(e){this.kind&&(this.t+=e,this.idle+=e,this.dark=Math.min(1,this.dark+e*3),this.shade.material.opacity=.62*this.dark,this.streak.update(e),this.kind===`coin`?this.moveCoin():this.kind===`balloon`?this.moveBalloons(e):this.moveCookie(e))}cue(e,t,n){this.heard<e&&(this.heard=e,this.onCue(t,n))}turned=Math.PI/2;yaw=0;up=5;get waiting(){return this.kind!==null&&!this.fate&&this.idle>.6}moveCoin(){let{coin:e,t,fate:n}=this,r=U.floor+.012;if(!n){let t=1-eO(this.idle/.45);this.turned=Math.PI/2,this.yaw=Math.sin(this.idle*.9)*.5+(this.idle>1.4?2*Math.PI*eO((this.idle%3.6-1.4)/.9):0),e.quaternion.setFromAxisAngle(ED,Math.PI/2).premultiply(fO.setFromAxisAngle(TD,this.yaw)),e.position.copy(nO).setY(nO.y+.03*Math.sin(this.idle*2.2)+t*2.6);return}let i=n===`heads`?0:Math.PI,a=nO.y-r,o=(this.up+Math.sqrt(this.up**2+2*aO*a))/aO,s=o+2*oO[0]/aO,c=s+2*oO[1]/aO,l=i+14*Math.PI,u=t<o?this.from+(l-1.75*Math.PI-this.from)*(t/o):t<s?l-1.75*Math.PI+1.45*Math.PI*((t-o)/(s-o)):t<c?l-.3*Math.PI*(1-eO((t-s)/(c-s))):l,d=t<o?a+this.up*t-aO*t*t/2-lD*Math.abs(Math.sin(this.from))*(1-t/o):t<s?oO[0]*(t-o)-aO*(t-o)**2/2:t<c?oO[1]*(t-s)-aO*(t-s)**2/2:0;t>=o&&this.cue(1,`coindrop`),t>=s&&this.cue(2,`coindrop`,.45);let f=Math.abs(Math.sin(u));if(e.quaternion.setFromAxisAngle(ED,u).premultiply(fO.setFromAxisAngle(TD,this.yaw*(1-eO(t/.4)))),t>=c){let n=t-c,r=Math.min(1,n/sO);this.cue(3,`wobble`);let i=.34*eO(r*6)*(1-r)**.75,a=9*n+13*n*n;e.quaternion.premultiply(fO.setFromAxisAngle(pO.set(Math.cos(a),0,Math.sin(a)),i)),f=Math.sin(i)}e.position.set(nO.x,r+uD+lD*f+Math.max(0,d),nO.z+(rO-nO.z)*eO(t/o));let p=t-c-sO-.15;if(p>0){let t=eO(p/cO);fO.setFromAxisAngle(ED,i+Math.PI/2),e.quaternion.slerp(fO,t),e.position.lerp(pO.copy(nO).setY(nO.y+.12),t),p>cO&&(this.done=!0)}}moveCookie(e){let{cookie:t,t:n,fate:r,slip:i}=this,a=Math.min(1,this.idle/.55),o=Math.exp(-Math.max(0,this.idle-.5)*6)*Math.sin(Math.max(0,this.idle-.5)*16)*.1;if(!r){let e=this.idle%1.7,n=Math.max(0,1-Math.abs(e-1.25)/.22),r=n*.4;t.position.set(Math.sin(this.idle*61)*.028*r,nO.y-.05+2.6*(1-a*a)-o+Math.sin(this.idle*2)*.02,nO.z),t.scale.setScalar(1.08);for(let e of this.halves)e.position.set(0,0,0),e.rotation.set(.34,-.55+Math.sin(this.idle*.8)*.22,-.12+Math.sin(this.idle*47)*.09*r);n>.5&&this.heard<1&&(this.heard=1,this.onCue(`rattle`,.6)),n===0&&(this.heard=0);return}let s=n;this.flyHalves(e),this.fly(e);let c=eO((s-.12)/.75),l=eO((s-.3)/.75);i.visible=s>.12,s>.3&&this.cue(3,`paper`),i.position.set(0,nO.y+.1+.42*c,nO.z+.24*c),i.scale.setScalar(.22+.78*c),i.rotation.set(-.06-.8*(1-c),Math.sin(this.idle*1.1)*.05,(1-c)*.5-.03),this.curl((1-l)*5+.36),s>1.25&&(this.done=!0)}moveBalloons(e){let{t,fate:n}=this;if(this.balloons.forEach((e,r)=>{let[i,a]=lO[r],o=this.idle+r*1.7,s=1-Math.min(1,Math.max(0,this.idle-r*.07)/.75),c=n?Math.max(0,t-.25-r*.05):0;e.position.set(i+.035*Math.sin(o*.9),a-3.4*s**2.6+.045*Math.sin(o*1.5)+3.4*c**2,nO.z+.03*Math.sin(o)),e.rotation.set(.05*Math.sin(o*1.1),0,.07*Math.sin(o*1.3+.8)),e.position.y>4.5&&(e.visible=!1)}),!n)return;this.burst.update(e);let r=Math.min(1,Math.max(0,(t-.04)/.5)),i=1+2.1*(r-1)**3+1.1*(r-1)**2,a=eO((t-.02)/.34),{word:o}=this,s=lO[this.chosen];o.visible=t>.04,o.position.set(s[0]*(1-a),s[1]+(nO.y+.42-s[1])*a+.02*Math.sin(this.idle*2),nO.z+.24),o.scale.setScalar(Math.max(.01,i)),o.rotation.z=(1-i)*.35*Math.sign(s[0]),t>.95&&(this.done=!0)}letter(e){let[t,n]=oD[e],{material:r}=this.word,i=!!g3[e];r.map?.dispose(),r.map=cD(1024,512,e=>{e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`;let r=(t,n,r,i)=>{e.font=`900 ${r}px ${sD}`;for(let[i,a]of[[`#2a0a6b`,r*.05],[`#2a0a6b`,0]])e.strokeStyle=i,e.lineWidth=r*.13,e.strokeText(t,512,n+a,960);e.fillStyle=i,e.fillText(t,512,n,960)};r(t,n?200:256,240,i?`#ffd23e`:`#ffffff`),n&&r(n,372,104,`#ffffff`)}),r.map.colorSpace=gt,r.needsUpdate=!0}curl(e){let t=this.slip.geometry.attributes.position,n=1.66/e;for(let r=0;r<t.count;r++){let i=(r%49/48-.5)*1.66;t.setX(r,Math.sin(i/n)*n),t.setZ(r,(1-Math.cos(i/n))*n*.9-e*.03)}t.needsUpdate=!0,this.slip.geometry.computeVertexNormals()}scatter(e,t,n){this.crumbs.visible=!0;let r=e=>(Math.random()-.5)*2*e;for(let i=0;i<tO;i++){let a=r(.42),o=r(.9);this.bits[i]={p:new I(e*a,this.cookie.position.y+xD+t*a,nO.z+r(.15)),v:new I(-t*o+e*(.5+Math.random())*n,e*o+t*(.3+Math.random())*n+.7+Math.random()*1.3,r(.5)+.05),q:new F().random(),w:new I(r(9),r(9),r(9)),s:.008+Math.random()**2.5*.034}}}fly(e){this.bits.forEach((t,n)=>{t.v.y-=7*e,t.p.addScaledVector(t.v,e),t.p.z=Math.min(-.05,t.p.z);let r=U.floor+t.s*.7;t.p.y<r&&(t.p.y=r,t.v.y=Math.abs(t.v.y)>.4?-t.v.y*.3:0,t.v.x*=.6,t.v.z*=.6,t.w.multiplyScalar(.5)),t.q.premultiply(fO.setFromAxisAngle(pO.copy(t.w).normalize(),t.w.length()*e)),this.crumbs.setMatrixAt(n,mO.compose(t.p,t.q,pO.set(t.s,t.s*.55,t.s*.9)))}),this.crumbs.instanceMatrix.needsUpdate=!0}},fO=new F,pO=new I,mO=new ur,hO=80,gO=[`#ffd23e`,`#ff3f9a`,`#ffffff`,`#35d6c8`,`#ff7a1c`],_O=class{mesh=new rc(new ed(.055,.085),new hd({side:2}),hO);bits=Array.from({length:hO},()=>({p:new I,v:new I,turn:new I,angle:new br,life:0}));next=0;constructor(){this.mesh.instanceMatrix.setUsage(xt),this.mesh.frustumCulled=!1,this.mesh.visible=!1;for(let e=0;e<hO;e++)this.mesh.setColorAt(e,new R(gO[e%gO.length]))}burst(e,t=W){let n=()=>Math.random()-.5;for(let r=0;r<e;r++){let e=this.bits[this.next++%hO];e.p.set(t.x+n()*.5,t.y+.1,t.z+n()*.5),e.v.set(n()*4.4,(t===W?3:1)+Math.random()*3.4,.6+Math.random()*2.2),e.turn.set(n()*22,n()*22,n()*22),e.life=1.5+Math.random()*.8}}update(e,t){let n=!1;this.bits.forEach((r,i)=>{r.life-=e,r.life>0&&(n=!0,r.v.addScaledVector(t,e*.42).multiplyScalar(Math.exp(-e*1.9)),r.p.addScaledVector(r.v,e),r.p.x=Math.max(-.97,Math.min(.97,r.p.x)),r.p.y=Math.max(U.floor+.05,r.p.y),r.p.z=Math.max(-U.depth+.05,Math.min(-.02,r.p.z)),r.angle.set(r.angle.x+r.turn.x*e,r.angle.y+r.turn.y*e,r.angle.z+r.turn.z*e)),bO.setScalar(Math.max(0,Math.min(1,r.life*3))),this.mesh.setMatrixAt(i,vO.compose(r.p,yO.setFromEuler(r.angle),bO))}),this.mesh.visible=n,this.mesh.instanceMatrix.needsUpdate=!0}},vO=new ur,yO=new F,bO=new I,xO=12,SO=.46,CO=26,wO=48,TO=30,EO=1.6,ek={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205},tk=class{mesh;embers;light=new op(`#fff`,0,2.2,1.4);glow=1;bits=Array.from({length:CO},()=>({p:new I,v:new I,life:0,span:1,size:0,sway:0}));trail=Array.from({length:xO},()=>new I);points=Array.from({length:xO},()=>new I);dir=new P(0,1);since=0;level=0;due=0;next=0;goal=0;constructor(){let e=new vf().load(`./fire/fire.webp`);e.generateMipmaps=!1,e.minFilter=o;let t={uEdge:{value:new R},uBody:{value:new R},uHeart:{value:new R},uDark:{value:0}},n=new pd({...ek,uniforms:{...t,uPoints:{value:this.points},uFilm:{value:e},uFrame:{value:0},uDir:{value:this.dir},uLevel:{value:0}},vertexShader:`varying vec2 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        varying vec2 vP;
        uniform vec3 uPoints[${xO}]; // xy on this plane, z = radius
        uniform vec3 uEdge, uBody, uHeart;
        uniform float uLevel, uDark;
        uniform sampler2D uFilm; uniform float uFrame; uniform vec2 uDir;
        float still_(float f, vec2 uv) { uv = clamp(uv, 0.01, 0.99); return texture2D(uFilm, (vec2(mod(f, 8.0), ${wO/8-1}.0 - floor(f / 8.0)) + uv) / vec2(8.0, ${wO/8}.0)).r; }
        float film(vec2 uv, float later) { float f = mod(floor(uFrame) + later, ${wO}.0); return mix(still_(f, uv), still_(mod(f + 1.0, ${wO}.0), uv), fract(uFrame)); }
        void main() {
          // h: 1 on the flame's spine, 0 at its edge. along: 0 at the ball, 1 at the tip.
          float best = -9.0, along = 0.0, climb = 0.0, run = 0.0;
          for (int i = 0; i < 11; i++) {
            vec2 a = uPoints[i].xy, b = uPoints[i + 1].xy - a, q = vP - a;
            float l2 = max(dot(b, b), 1e-6), l = sqrt(l2), t = clamp(dot(q, b) / l2, 0.0, 1.0);
            float r = mix(uPoints[i].z, uPoints[i + 1].z, t);
            float h = (r - length(q - b * t)) / uPoints[0].z;
            if (r > 0.002 && h > best) { best = h; along = 1.0 - r / uPoints[0].z; climb = run + l * t; }
            run += l;
          }
          vec2 q = (vP - uPoints[0].xy) / ${Cv.toFixed(3)};
          // The film stands the way the flame does.
          vec2 at = vec2(q.x * uDir.y - q.y * uDir.x, dot(q, uDir));
          vec2 uv = vec2(at.x / 3.4 + 0.5, (at.y + 1.5) / 4.6);
          // Two layers of the same film, half a loop apart and one of them mirrored, close the biggest gaps.
          float light = max(film(uv, 0.0), 0.85 * film(vec2(1.0 - uv.x, uv.y * 0.9), ${wO/2}.0));
          vec2 rim = smoothstep(vec2(0.0), vec2(0.06), uv) * smoothstep(vec2(0.0), vec2(0.06), 1.0 - uv);
          light = pow(light, 1.5) * rim.x * rim.y;
          // Towards the edge and the tip only the brightest sheets are left, so it frays by itself.
          float need = 1.05 * (1.0 - smoothstep(-0.25, 0.45, best)) + 0.34 * smoothstep(0.15, 0.95, along);
          float cover = smoothstep(0.0, 0.42, light - need);
          float heat = clamp(light - 0.22 * along, 0.0, 1.0) * (0.35 + 0.65 * cover);
          vec3 c = mix(uEdge, uBody, smoothstep(0.04, 0.44, heat));
          c = mix(c, uHeart, smoothstep(0.46, 0.95, heat));
          c = mix(c, mix(uHeart, vec3(1.0), 0.6), smoothstep(0.92, 1.1, heat) * (1.0 - uDark));
          float halo = 0.22 * uLevel * pow(clamp(1.0 + best / 0.8, 0.0, 1.0), 2.4) * (1.0 - smoothstep(0.05, 0.45, along));
          float a = cover;
          if (a + halo < 0.004) discard;
          gl_FragColor = vec4(mix(uBody, c, step(0.004, cover)), 1.0);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * (a + halo * (1.0 - a) * (1.0 - uDark)), a * mix(0.88, 1.0, uDark) + halo * mix(0.35, 0.9, uDark) * (1.0 - a));
        }`});this.mesh=new B(new ed(1,1),n),this.mesh.renderOrder=5,this.embers=new rc(new ed(1,1),new pd({...ek,uniforms:t,vertexShader:`varying vec2 vQ; varying float vLife; void main(){ vQ = position.xy * 2.0; vLife = instanceMatrix[0][1]; vec3 c = instanceMatrix[3].xyz; gl_Position = projectionMatrix * viewMatrix * vec4(c + position * instanceMatrix[0][0], 1.0); }`,fragmentShader:`
        varying vec2 vQ; varying float vLife;
        uniform vec3 uEdge, uBody, uHeart; uniform float uDark;
        void main() {
          float d = length(vQ);
          float dot_ = 1.0 - smoothstep(0.30, 0.42, d), glow = pow(max(0.0, 1.0 - d), 2.0) * 0.5;
          float fade = smoothstep(0.0, 0.35, vLife);
          gl_FragColor = vec4(mix(mix(uBody, uHeart, smoothstep(0.3, 0.9, vLife)), uEdge, uDark), 1.0);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * (dot_ + glow * (1.0 - dot_)), dot_) * fade;
        }`}),CO),this.embers.renderOrder=5;for(let e of[this.mesh,this.embers])e.frustumCulled=!1,e.visible=!1}get heat(){return this.level}setFlame(e){let t=this.mesh.material.uniforms;t.uEdge.value.set(e.edge),t.uBody.value.set(e.body),t.uHeart.value.set(e.heart),t.uDark.value=+!!e.dark,this.light.color.set(e.dark?`#ffffff`:e.body),this.glow=e.dark?-.96:EO}update(e,t,n,r){this.level+=(this.goal-this.level)*(1-Math.exp(-r*(this.goal>this.level?9:6)));let i=this.level>.02;if(i&&!this.mesh.visible&&this.trail.forEach(t=>t.copy(e)),this.mesh.visible=i,nk.copy(t).normalize().negate(),this.throwEmbers(e,i,r),!i){this.light.intensity=0;return}let a=SO/11;for(this.since+=r;this.since>=a;){this.since-=a;let e=this.trail.pop();this.trail.unshift(e.copy(this.trail[0]))}this.trail[0].copy(e);for(let e=1;e<xO;e++)this.trail[e].addScaledVector(nk,1.5*r);let o=n.position,s=.55+.45*this.level,c=0,l=1/0,u=-1/0,d=1/0,f=-1/0;for(let t=0;t<xO;t++){let n=this.trail[t],r=(e.z-o.z)/(n.z-o.z);t>0&&(c+=n.distanceTo(this.trail[t-1]));let i=t===0?0:Math.min(1,Math.max((t-1+this.since/a)/10,c/(.62+.28*this.level))),p=Cv*(1+.3*s)*Math.max(0,1-i)**.72*r*Math.min(1,this.level*4);this.points[t].set(o.x+(n.x-o.x)*r,o.y+(n.y-o.y)*r,p);let m=p+Cv*1.05;l=Math.min(l,this.points[t].x-m),u=Math.max(u,this.points[t].x+m),d=Math.min(d,this.points[t].y-m),f=Math.max(f,this.points[t].y+m)}this.mesh.position.set((l+u)/2,(d+f)/2,e.z),this.mesh.scale.set(u-l,f-d,1);let p=this.mesh.material.uniforms;p.uLevel.value=this.level;let m=p.uFrame.value*(2*Math.PI)/wO;this.light.intensity=this.glow*this.level*(1+.1*Math.sin(m*5)+.07*Math.sin(m*13)),this.light.position.copy(e).addScaledVector(nk,Cv*.8),p.uFrame.value=(p.uFrame.value+r*TO)%wO;let h=this.points[4],g=this.points[0],_=h.x-g.x,v=h.y-g.y,y=Math.hypot(_,v);if(y>.02){let e=1-Math.exp(-r*18);this.dir.x+=(_/y-this.dir.x)*e,this.dir.y+=(v/y-this.dir.y)*e,this.dir.normalize()}}throwEmbers(e,t,n){let r=()=>Math.random()-.5;for(this.due=t?this.due+n*(9+17*this.level):0;this.due>=1;){this.due--;let t=this.bits[this.next++%CO];t.p.copy(e).addScaledVector(nk,Cv*.6),t.p.x+=r()*Cv*1.7,t.p.y+=r()*Cv,t.p.z+=Cv*.3,t.v.copy(nk).multiplyScalar(.9+Math.random()*1.3),t.v.x+=r()*.8,t.life=t.span=.55+Math.random()*.6,t.size=.035+Math.random()*.045,t.sway=Math.random()*6.3}let i=!1;this.bits.forEach((e,t)=>{e.life-=n;let r=Math.max(0,e.life/e.span);r>0&&(i=!0,e.p.addScaledVector(e.v,n),e.p.x+=Math.sin(e.life*11+e.sway)*.35*n),rk.setScalar(r>0?e.size*(.45+.55*r):0),ak.compose(e.p,ik,rk).elements[1]=r,this.embers.setMatrixAt(t,ak)}),this.embers.visible=i,this.embers.instanceMatrix.needsUpdate=!0}},nk=new I,rk=new I,ik=new F,ak=new ur,ok=.0155,sk=3,ck=1.6;function lk(e,t,n,r){return e.moveTo(-t+r,-n),e.lineTo(t-r,-n).quadraticCurveTo(t,-n,t,-n+r),e.lineTo(t,n-r).quadraticCurveTo(t,n,t-r,n),e.lineTo(-t+r,n).quadraticCurveTo(-t,n,-t,n-r),e.lineTo(-t,-n+r).quadraticCurveTo(-t,-n,-t+r,-n),e}var uk=.16,dk=.24,fk=class{group=new L;paint=new V({roughness:.9});boardPaint=new V({roughness:.95});framePaint=new V({roughness:.95});blockPaint=new V({color:`#5a17c4`,roughness:1});board;block;edge;grain=function(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`),n=23,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;t.fillStyle=`#d9ab70`,t.fillRect(0,0,512,512);let i=[[130,150],[390,330],[250,440]];for(let e=0;e<230;e++){let e=r()*512,n=r()*6,a=r();t.strokeStyle=a<.2?`rgba(120,70,28,${.18+r()*.2})`:a<.6?`rgba(168,112,58,${.2+r()*.2})`:`rgba(246,214,160,${.15+r()*.25})`,t.lineWidth=.6+r()*2.6,t.beginPath();for(let r=0;r<=512;r+=8){let a=e+7*Math.sin(r/95+e/60)+1.5*Math.sin(r/23+n);for(let[e,t]of i){let n=a-t;a+=Math.sign(n||1)*15*Math.exp(-(((r-e)/38)**2)-(n/26)**2)}t.lineTo(r,a)}t.stroke()}for(let[e,n]of i)for(let r=11;r>0;r-=2.5)t.fillStyle=r>8?`#a8713d`:r>4?`#8a5529`:`#5f3717`,t.beginPath(),t.ellipse(e,n,r*1.3,r,.2,0,7),t.fill();let a=new fc(e);return a.wrapS=a.wrapT=lr,a.repeat.set(.625,.625),a.offset.set(.5,.2),a.colorSpace=gt,a.anisotropy=8,a}();ring=new B(void 0,this.paint);cords;knots;net;pivot=new L;glow=0;base=new R;constructor(e){this.net=e;let t=ty.z+ty.halfDepth,n=(e,t,n)=>new Su(e,{depth:t-n*2,bevelSize:n,bevelThickness:n,bevelSegments:6,curveSegments:16}).translate(0,0,n),r=new vl(ny.map(([e,t])=>new P(e*.96,.45+(t-.45)*.96))),i=new B(n(r,ty.halfDepth*2,.024),this.boardPaint);this.board=i,i.position.set(ty.x,0,ty.z-ty.halfDepth);let a=new vl(r.getPoints());a.holes.push(new _l(ny.map(([e,t])=>new P(e*.925,.45+(t-.45)*.925)))),this.edge=new B(n(a,ty.halfDepth*2+.012,.012),new V({color:`#f4f4f6`,roughness:.5})),this.edge.position.copy(i.position);let o=lk(new vl,.37,.3,.02);o.holes.push(lk(new _l,.333,.263,.006));let s=new B(n(o,.01,.003),this.framePaint);s.position.set(ty.x,W.y+.3,t);let c=new B(n(lk(new vl,.13,.12,.03),.03,.008),this.paint);c.position.set(ty.x,W.y-.07,t);let l=new gc(.3,.3,.2),u=l.attributes.position;for(let e=0;e<u.count;e++)u.getZ(e)<0&&u.setXY(e,u.getX(e)*.7,u.getY(e)*.7);l.computeVertexNormals();let d=new B(l,this.blockPaint);this.block=d,d.position.set(ty.x,.45,ty.z-ty.halfDepth-.09);let f=this.ring;f.rotation.x=Math.PI/2;let p=new B(n(lk(new vl,ry.half.x-.01,ry.half.y-.01,.028),ry.half.z*2+.04,.01),this.paint);p.position.set(ry.center.x,ry.center.y,ry.center.z-ry.half.z);let m=new I(0,W.y,t);this.pivot.position.copy(m),p.position.sub(m),this.pivot.add(f,p),this.fit();let h=new V({...function(){let e=11,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff,n=(e,n)=>{let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`),a=i.createImageData(128,128),o=Array.from({length:128},t);for(let n=0;n<128;n++)for(let r=0;r<128;r++){let i=(r+n)%(128/sk)/(128/sk),[s,c,l]=e(Math.sqrt(Math.max(0,1-(2*i-1)**2)),o[(r+n+Math.floor(t()*2))%128]);a.data.set([s,c,l,255],(n*128+r)*4)}i.putImageData(a,0,0);let s=new fc(r);return s.wrapS=s.wrapT=lr,s.repeat.set(1,ck),s.anisotropy=8,n&&(s.colorSpace=gt),s};return{map:n((e,t)=>{let n=.7+.3*e**.6-.05*t;return[255*n,253*n,249*n]},!0),bumpMap:n((e,t)=>{let n=225*e+30*t;return[n,n,n]},!1)}}(),bumpScale:1.2,roughness:1}),g=e.links.length/2;this.cords=new rc(new yc(ok,ok,1,12,1,!0),h,g),this.knots=new rc(new rd(ok*1.3,14,10),h,e.pos.length/3);for(let e of[this.cords,this.knots])e.instanceMatrix.setUsage(xt),e.frustumCulled=!1,e.position.copy(m).negate(),this.pivot.add(e);this.group.add(d,i,this.edge,s,c,this.pivot),this.group.traverse(e=>{e instanceof B&&(e.castShadow=e.receiveShadow=!0)}),s.castShadow=!1}hang(e){e.position.set(0,W.y,W.z).sub(this.pivot.position),this.pivot.add(e)}fit(){this.ring.geometry.dispose(),this.ring.geometry=new id(Tv,ey,22,72),this.ring.position.set(0,W.y,W.z).sub(this.pivot.position)}setBoard(e){let{boardPaint:t}=this,n=e.finish===`glass`,r=e.finish===`wood`;t.color.set(r?`#ffffff`:e.colour),t.map=r?this.grain:null,t.roughness=n?.08:r?.7:.95,t.transparent=n,t.opacity=n?.22:1,t.depthWrite=!n,t.needsUpdate=!0,this.framePaint.color.set(e.frame),this.edge.visible=n,this.board.castShadow=!n,this.block.visible=!n}setDesign(e){this.base.set(e.colour),this.paint.color.copy(this.base),this.paint.metalness=e.metal,this.paint.roughness=e.metal?.42:.9}hit(e){this.glow=Math.max(this.glow,Math.min(1,e/8)*.35)}scored(e){this.glow=e?1:.6}fall(e){let t=ny[0][1],{position:n,rotation:r}=this.group;if(e===null){n.y=n.z=0,r.set(0,0,0);return}let i=this.lands,a=t-U.floor,o=e-i,s=o<0?a-dy/2*Math.max(0,e-uk)**2:o<dk?o/dk*.64*(1-o/dk):0,c=-1.5*Math.max(0,Math.min(1,(o+.1)/.75))**2.2,l=.16*Math.min(1,Math.max(0,e-uk)/(i-uk));mk.set(0,t,ty.z).applyEuler(r.set(c,0,l)),n.set(W.x-mk.x,U.floor+s+.05-mk.y,ty.z-mk.z)}get lands(){return uk+Math.sqrt(2*(ny[0][1]-U.floor)/dy)}update(e,t,n){this.group.position.y===0&&(this.group.position.x=W.x),this.pivot.rotation.set(n.pitch,0,-n.roll),this.glow*=Math.exp(-e*3.4),this.paint.emissive.copy(this.base).multiplyScalar(this.glow*.7),this.paint.color.copy(this.base).lerp(pk,t),this.paint.emissive.lerp(pk,t*.55),this.drawNet()}drawNet(){let{pos:e,links:t}=this.net;for(let n=0;n<t.length/2;n++){mk.fromArray(e,t[n*2]*3),hk.fromArray(e,t[n*2+1]*3),gk.subVectors(hk,mk);let r=gk.length();yk.setFromUnitVectors(vk,gk.divideScalar(r||1)),bk.compose(mk.add(hk).multiplyScalar(.5),yk,_k.set(1,r,1)),this.cords.setMatrixAt(n,bk)}for(let t=0;t<e.length/3;t++)this.knots.setMatrixAt(t,bk.makeTranslation(e[t*3],e[t*3+1],e[t*3+2]));this.cords.instanceMatrix.needsUpdate=!0,this.knots.instanceMatrix.needsUpdate=!0}},pk=new R(`#ffe600`),mk=new I,hk=new I,gk=new I,_k=new I,vk=new I(0,1,0),yk=new F,bk=new ur,xk=112,Sk=240,Ck=.12,wk=.5,Tk=class{cells=new Float32Array(26880);texture=new xs(new Uint8Array(26880),xk,Sk,D,l);any=!1;shape=2;drips=[];constructor(){this.texture.minFilter=this.texture.magFilter=o,this.texture.unpackAlignment=1}fill(e){this.cells.fill(e),this.drips=[],this.any=e>0,this.show()}at(e,t){return this.cells[Math.min(239,Math.floor(t*Sk))*xk+Math.min(111,Math.floor(e*xk))]}update(e,t){if(!this.any&&t<=0)return;let n=t*e,{cells:r}=this,i=0;for(let e=0;e<r.length;e++){let t=Math.max(0,Math.min(1,r[e]+n));r[e]=t,t>i&&(i=t)}this.any=i>0;for(let t of this.drips){let n=t.y-t.speed*e;this.wipe(t.x,t.y,t.x,n,.016),t.y=n,t.left-=t.speed*e}this.drips=this.drips.filter(e=>e.left>0&&e.y>0),this.show()}wipe(e,t,n,r,i=Ck){let a=0,{cells:o,shape:s}=this,c=n-e,l=(r-t)*s,u=c*c+l*l,d=Math.max(0,Math.floor((Math.min(e,n)-i)*xk)),f=Math.min(111,Math.ceil((Math.max(e,n)+i)*xk)),p=Math.max(0,Math.floor((Math.min(t,r)-i/s)*Sk)),m=Math.min(239,Math.ceil((Math.max(t,r)+i/s)*Sk));for(let n=p;n<=m;n++)for(let r=d;r<=f;r++){let d=(r+.5)/xk-e,f=((n+.5)/Sk-t)*s,p=u>0?Math.max(0,Math.min(1,(d*c+f*l)/u)):0,m=Math.hypot(d-c*p,f-l*p)/i;if(m<1){let e=n*xk+r,t=o[e];o[e]=Math.min(t,Math.max(0,(m-1+wk)/wk)),a+=t-o[e]}}return a>4}drip(e,t,n=Math.random){for(let r=0;r<2;r++)this.drips.push({x:e+(n()-.5)*Ck*1.2,y:t,speed:.1+.16*n(),left:.08+.22*n()})}show(){let{data:e}=this.texture.image,{cells:t}=this;for(let n=0;n<t.length;n++)e[n]=t[n]*255;this.texture.needsUpdate=!0}},Ek=.42,eA=.3,tA=150,nA=7,rA=class{at=new Float32Array(1800);along=new Float32Array(2400);geometry=new _o;mesh;n=0;constructor(){let e=[];for(let t=0;t<tA;t++)e.push(4*t,4*t+1,4*t+2,4*t+2,4*t+1,4*t+3);this.geometry.setIndex(e),this.geometry.setAttribute(`position`,new z(this.at,3).setUsage(xt)),this.geometry.setAttribute(`aAlong`,new z(this.along,4).setUsage(xt)),this.mesh=new B(this.geometry,new pd({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,uniforms:{uGlow:{value:1}},vertexShader:`attribute vec4 aAlong; varying vec4 vA; void main() { vA = aAlong; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec4 vA; uniform float uGlow;
        void main() {
          float d = length(vec2(vA.x - clamp(vA.x, 0.0, vA.z), vA.y)), core = smoothstep(0.12, 0.04, d), halo = pow(max(0.0, 1.0 - d), 2.6);
          vec3 c = vec3(0.10, 0.52, 0.75) * halo * 0.75 + vec3(0.85, 0.95, 1.0) * core;
          gl_FragColor = vec4(min(c, 1.0) * vA.w * uGlow, 0.0);
        }`})),this.mesh.frustumCulled=!1}clear(){this.n=0}line(e,t,n,r,i,a,o,s){if(this.n>=tA)return;let{at:c,along:l}=this,u=this.n++,d=Math.hypot(r-e,i-t)||1e-4,f=(r-e)/d*o,p=(i-t)/d*o;for(let m=0;m<4;m++){let h=m>1,g=m%2?1:-1;c.set([(h?r+f:e-f)-p*g,(h?i+p:t-p)+f*g,h?a:n],(u*4+m)*3),l.set([h?d/o+1:-1,g,d/o,s],(u*4+m)*4)}}done(){this.geometry.setDrawRange(0,this.n*6),this.geometry.attributes.position.needsUpdate=this.geometry.attributes.aAlong.needsUpdate=!0,this.mesh.visible=this.n>0}},iA=`
varying vec2 vUv;
uniform sampler2D uSeen, uFog, uFrost; uniform vec2 uSize; uniform float uTime, uStorm, uFlash, uRain, uFoggy, uCold;
float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
vec3 h3(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
float soft(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h3(i).x, h3(i + vec2(1, 0)).x, f.x), mix(h3(i + vec2(0, 1)).x, h3(i + vec2(1, 1)).x, f.x), f.y); }
/** A drop: the way from its middle in radii, and how much of it covers this point. */
void drop(vec2 d, float r, inout vec3 best) {
  float l = length(d) / max(r, 1e-4), a = smoothstep(1.0, 0.86, l);
  if (a > best.z) best = vec3(d / max(r, 1e-4), a);
}
/** Drops that hit the glass, stay for a while and dry up. */
void still(vec2 p, float size, float seed, float share, inout vec3 best) {
  vec2 q = p / size, c = floor(q);
  vec3 h = h3(c + seed);
  float room = smoothstep(0.0, 0.07, share - h.z); // the more it rains, the more of them there are
  if (room <= 0.0) return;
  float t = fract(uTime * (0.05 + 0.07 * h.x) + h.y), turn = floor(uTime * (0.05 + 0.07 * h.x) + h.y);
  vec3 k = h3(c + seed + turn * 7.3);
  vec2 d = q - c - 0.5 - (k.xy - 0.5) * 0.5;
  d.y *= 0.9 - 0.12 * k.z; d.x += 0.05 * sin(d.y * 14.0 + k.x * 6.0);
  drop(d, room * (0.09 + 0.17 * k.z * k.z) * smoothstep(0.0, 0.015, t) * (1.0 - smoothstep(0.6, 1.0, t)), best);
}
/** Drops that run down in fits and starts, and leave beads behind. */
void running(vec2 p, float wide, float seed, float share, inout vec3 best) {
  float col = floor(p.x / wide), a = h1(col + seed), b = h1(col * 1.7 + seed + 4.0);
  float t = uTime * (0.10 + 0.09 * b) + a * 9.0, turn = floor(t), f = fract(t);
  float gone = f + 0.055 * sin(f * 6.283 * 3.0) * smoothstep(0.0, 0.2, f) * smoothstep(1.0, 0.8, f);
  float c = h1(col + turn * 3.1 + seed), y = 1.12 - 1.3 * gone;
  float room = smoothstep(0.0, 0.1, share - c);
  if (room <= 0.0) return;
  float bend = 0.08 * sin(p.y * 17.0 + c * 40.0) + 0.04 * sin(p.y * 41.0 + c * 11.0);
  vec2 d = vec2(p.x / wide - col - 0.5 - (c - 0.36) * 0.34 - bend, (p.y - y) / wide);
  float up = d.y;
  drop(vec2(d.x, d.y * (d.y > 0.0 ? 0.62 : 0.95)), room * (0.18 + 0.06 * b), best);
  if (up > 0.2) {
    float step_ = 0.42, n = floor((p.y / wide) / step_);
    vec3 k = h3(vec2(col + seed, n));
    float left = 1.0 - smoothstep(0.0, 5.5, up);
    drop(vec2(d.x - (k.x - 0.5) * 0.12, p.y / wide - (n + 0.5 + (k.y - 0.5) * 0.4) * step_), (0.05 + 0.09 * k.z) * left * room, best);
  }
}
void main() {
  vec2 p = vec2(vUv.x * uSize.x / uSize.y, vUv.y);
  vec3 b = vec3(0.0);
  if (uRain > 0.0) {
    float mid = smoothstep(0.1, 0.9, uRain), big = smoothstep(0.4, 1.0, uRain);
    still(p, 0.030, 3.0, 0.52 * smoothstep(0.0, 0.6, uRain), b); still(p + 0.013, 0.052, 17.0, 0.49 * mid, b); still(p + 0.031, 0.095, 41.0, 0.41 * big, b);
    running(p, 0.062, 5.0, 0.8 * big, b); running(p + 0.023, 0.088, 29.0, 0.8 * big, b);
  }
  vec3 seen = texture2D(uSeen, vUv).rgb;
  // The night, deepest at the edges. Lightning turns it into day.
  vec2 e = vUv - vec2(0.5, 0.55);
  vec3 night = mix(vec3(1.0), vec3(0.40, 0.46, 0.66) * (1.0 - 0.75 * dot(e, e)), uStorm);
  vec3 dark = seen * night, day = seen * vec3(1.02, 1.08, 1.15) + vec3(0.10, 0.14, 0.20);
  vec3 col = mix(dark, day, uFlash);
  if (b.z > 0.0) {
    // A drop is a tiny lens and shows everything behind it, small and upside down.
    vec2 at = vUv - b.xy * vec2(uSize.y / uSize.x, 1.0) * 0.075;
    float l = length(b.xy);
    vec3 lens = texture2D(uSeen, clamp(at, 0.002, 0.998)).rgb;
    lens = mix(lens * mix(night, vec3(1.0), 0.30), lens + vec3(0.2, 0.24, 0.3), uFlash);
    lens *= 1.0 - 0.55 * smoothstep(0.55, 1.0, l) * smoothstep(-0.7, 0.8, b.y);
    lens += vec3(0.50, 0.60, 0.75) * smoothstep(0.62, 0.95, l) * smoothstep(-0.1, -0.9, b.y) * (0.35 + uFlash);
    lens += vec3(0.95) * smoothstep(0.26, 0.12, distance(b.xy, vec2(-0.32, 0.44)));
    col = mix(col, lens, b.z);
  }
  if (uFoggy > 0.0) {
    // Breath on cold glass: a million tiny drops that blur what is behind them and glow a little.
    float f = texture2D(uFog, vUv).r;
    vec2 q = p * 9.0;
    float cloud = soft(q) * 0.6 + soft(q * 2.7 + 4.0) * 0.4, thick = smoothstep(0.02, 0.98, f * 1.25 + (cloud - 0.5) * 0.5 * smoothstep(0.0, 0.15, f) * (1.4 - f));
    // It is only a film, so a wiped edge has no depth: the mist just thins out into finer and fewer drops.
    float speck = soft(p * 430.0) * 0.55 + soft(p * 190.0 + 7.0) * 0.45;
    thick *= mix(smoothstep(speck - 0.65, speck + 0.5, thick * 1.2), 1.0, smoothstep(0.6, 1.0, thick));
    if (thick > 0.0) {
      vec3 sum = vec3(0.0); float turn = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))) * 6.283;
      for (int i = 0; i < 12; i++) {
        float a = turn + float(i) * 2.39996, r = sqrt((float(i) + 0.5) / 12.0) * 0.045 * thick;
        sum += texture2D(uSeen, clamp(vUv + r * vec2(cos(a) * uSize.y / uSize.x, sin(a)), 0.002, 0.998)).rgb;
      }
      float fine = soft(p * 420.0);
      vec3 mist = mix(sum / 12.0, vec3(0.86, 0.89, 0.95), 0.66 + 0.05 * cloud) + (fine - 0.5) * 0.018;
      col = mix(col, mist, thick * 0.97);
    }
  }
  if (uCold > 0.0) {
    // Frost grows in from the edge of the glass, furthest where its needles are.
    vec2 e = min(vUv, 1.0 - vUv) * vec2(uSize.x / uSize.y, 1.0);
    float g = dot(texture2D(uFrost, p * 1.35 + vec2(0.1, 0.37)).rgb, vec3(0.333)), near_ = -log(exp(-e.x * 26.0) + exp(-e.y * 26.0)) / 26.0;
    // It leaves the score and the pause button at the top and the clock and the coins at the bottom alone.
    vec2 q = vec2(abs(vUv.x - 0.5) * 2.0, vUv.y);
    float words = max(smoothstep(0.62, 0.40, q.x) * smoothstep(0.80, 0.86, q.y), smoothstep(0.16, 0.10, q.y) * smoothstep(0.99, 0.90, q.x));
    words = max(words, smoothstep(0.085, 0.05, distance(vUv * vec2(uSize.x / uSize.y, 1.0), vec2(0.062, 0.955))));
    float ice = smoothstep(0.0, 0.03, uCold * (0.034 + (g - 0.42) * 0.075) - near_) * (1.0 - 0.9 * words);
    if (ice > 0.0) {
      vec3 behind = texture2D(uSeen, clamp(vUv + (g - 0.5) * 0.03, 0.002, 0.998)).rgb;
      col = mix(col, mix(behind, vec3(0.90, 0.96, 1.0), 0.18 + 0.72 * smoothstep(0.35, 0.9, g)), ice * 0.92);
    }
  }
  gl_FragColor = vec4(col, 1.0);
}`,aA=class{rain=0;night=0;frost=0;cold=0;fog=new Tk;charged=!1;wet=0;dark=0;flash=9;time=0;flicker=0;gentle=typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;seen=null;size=new P;u={uSeen:{value:null},uSize:{value:this.size},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uRain:{value:0},uFoggy:{value:0},uFog:{value:this.fog.texture},uCold:{value:0},uFrost:{value:null}};set frostPhoto(e){this.u.uFrost.value=e}pane=new bi;flat=new sp(-1,1,1,-1,0,1);air=new bi;bolt=new rA;arcs=new rA;skin=new rA;struck=null;constructor(){let e=new B(new ed(2,2),new pd({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:iA}));e.frustumCulled=!1,this.pane.add(e),this.air.add(this.bolt.mesh,this.arcs.mesh,this.skin.mesh)}prepare(e,t){e.compile(this.pane,this.flat),e.compile(this.air,t)}strike(){this.flash=0;let{bolt:e}=this,t=()=>Math.random()*2-1;e.clear();let n=(r,i,a,o,s,c,l,u)=>{let d=r,f=i;for(let p=1;p<=s;p++){let m=p/s,h=p===s?0:1,g=r+(a-r)*m+t()*.085*h,_=i+(o-i)*m+t()*.03*h;if(e.line(d,f,W.z,g,_,W.z,c*(1-.35*m),l),u>0&&p>1&&p<s-1&&Math.random()<.42){let e=Math.sign(t())||1,r=.25+Math.random()*.4;n(g,_,g+e*r*.8,_-r,5,c*.5,l*.6,u-1)}d=g,f=_}};n(W.x+t()*.7,U.top+.5,W.x+t()*Tv*.6,W.y+.02,15,.2,1,2),e.done()}render(e,t,n){let r=1-Math.exp(-n*1.4),i=(e,t)=>Math.abs(t-e)<.004?t:e+(t-e)*r;if(this.wet=i(this.wet,this.rain),this.dark=i(this.dark,this.night),this.cold=i(this.cold,this.frost),!this.wet&&!this.dark&&!this.fog.any&&!this.cold){this.flash=9;return}this.time=(this.time+n)%3600,this.flash+=n;let{u:a,flash:s}=this,c=Math.exp(-s*11)+(s>.13?.8*Math.exp(-(s-.13)*5.5):0);a.uFlash.value=Math.min(1,c)*(this.gentle?eA:1),a.uTime.value=this.time,a.uStorm.value=this.dark,a.uRain.value=this.wet,a.uCold.value=this.cold,a.uFoggy.value=+!!this.fog.any,e.getDrawingBufferSize(this.size),this.seen&&this.seen.image.width===this.size.x&&this.seen.image.height===this.size.y||(this.seen?.dispose(),this.seen=new uc(this.size.x,this.size.y),this.seen.minFilter=this.seen.magFilter=o,a.uSeen.value=this.seen),e.copyFramebufferToTexture(this.seen),this.bolt.mesh.visible=s<Ek,this.bolt.mesh.material.uniforms.uGlow.value=Math.min(1,c*1.6),this.crackle(n);let{autoClear:l}=e,{autoUpdate:u}=e.shadowMap;e.autoClear=e.shadowMap.autoUpdate=!1,e.render(this.pane,this.flat),e.render(this.air,t),e.autoClear=l,e.shadowMap.autoUpdate=u}crackle(e){this.charged||(this.arcs.clear(),this.arcs.done()),this.struck||(this.skin.clear(),this.skin.done()),(this.flicker-=e)>0||(this.flicker=.055,this.charged&&this.ring(),this.struck&&this.cage(this.struck.at,this.struck.power))}cage(e,t){let{skin:n}=this,r=()=>Math.random()*2-1,i=Cv*1.03;n.clear();let a=(t,n,a=0)=>{let o=Math.min(1,n),s=i*(n+r()*a);return[e.x+Math.cos(t)*s,e.y+Math.sin(t)*s,e.z+i*Math.sqrt(1-o*o)+.01]};for(let e=0;e<20;e++)n.line(...a(e/20*2*Math.PI,1,.03),...a((e+1)/20*2*Math.PI,1,.03),.13,(.3+.4*Math.random())*t);for(let e=0;e<5;e++){let e=Math.random()*2*Math.PI,i=e+Math.PI+r()*1.1,o=a(e,1);for(let s=1;s<=8;s++){let c=s/8,l=Math.cos(e)*(1-c)+Math.cos(i)*c+r()*.13,u=Math.sin(e)*(1-c)+Math.sin(i)*c+r()*.13,d=a(Math.atan2(u,l),s===8?1:Math.min(1,Math.hypot(l,u)));n.line(...o,...d,.09,t),o=d}}for(let e=0;e<6;e++){let e=Math.random()*2*Math.PI,i=a(e,1);for(let o=1;o<=3;o++){let s=a(e+r()*.25,1+o*.16,.05);n.line(...i,...s,.075,t*(1.1-o*.25)),i=s}}n.done()}ring(){let{arcs:e}=this;e.clear();let t=()=>Math.random()*2-1,n=Tv+ey*.9,r=(e,r)=>[W.x+Math.cos(e)*(n+t()*r),W.y+ey*.9+t()*r,W.z+.03+Math.sin(e)*(n+t()*r)];for(let t=0;t<22;t++)e.line(...r(t/22*2*Math.PI,.004),...r((t+1)/22*2*Math.PI,.004),.17,.5+.25*Math.random());for(let t=0;t<nA;t++){let t=Math.random()*2*Math.PI,n=r(t,.01),i=4+Math.floor(Math.random()*5),a=Math.random()<.5?.16:-.16;for(let o=1;o<=i;o++){let s=r(t+=a,o===i?.01:.08);e.line(...n,...s,.1,.9),n=s}}e.done()}},oA=`
  uniform float uTime; uniform vec3 uHit;
  float swell(vec2 p) {
    float t = uTime, h = 0.017 * sin(p.x * 2.3 + p.y * 1.4 + t * 1.5) + 0.011 * sin(p.x * -3.7 + p.y * 2.9 + t * 2.1) + 0.006 * sin(p.x * 7.1 + p.y * 5.3 - t * 2.9);
    float d = distance(p, uHit.xy), out_ = uHit.z * 1.25;
    return h + 0.085 * sin((d - out_) * 13.0) * exp(-pow((d - out_) * 3.2, 2.0)) * exp(-uHit.z * 1.5);
  }`,sA=`
  uniform sampler2D uNet;
  float net(vec2 p, float t) {
    p /= 6.2832;
    float a = texture2D(uNet, p + t * vec2(0.055, 0.035)).r, b = texture2D(uNet, vec2(0.37, 0.61) + p.yx * vec2(1.0, -1.0) - t * vec2(0.04, 0.06)).r;
    return min(1.0, 1.7 * sqrt(a * b) + 0.25 * a * b);
  }`,cA={transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205},lA=44,uA=26,dA=1.6,fA=.27,pA=.985;function mA(e){return e>-.27?pA-fA*(1-Math.sqrt(-e/fA))**2:e>-1?pA+(Sv(-1)-pA)*(-e-fA)/.73:Sv(e)}var hA=(U.floor-sy.deep+.07).toFixed(3);function gA(e,t,n,r){let i=[];for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,a=r+n+1;i.push(r,a,r+1,r+1,a,a+1)}let a=new _o;return a.setAttribute(`position`,new no(e,3)),a.setAttribute(`uv`,new no(t,2)),a.setIndex(i),a}var _A=class{group=new L;u={uTime:{value:0},uHit:{value:new I(0,0,9)},uNet:{value:function(){let e=new Uint8Array(65536);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=n/256*2*Math.PI-250,i=t/256*2*Math.PI-250,a=r,o=i,s=1;for(let e=1;e<=5;e++){let t=9*(1-.29*e),n=r+Math.cos(t-a)+Math.sin(t+o),c=i+Math.sin(t-o)+Math.cos(t+a);a=n,o=c,s+=1/Math.hypot(r/(Math.sin(a+t)*200),i/(Math.cos(o+t)*200))}e[t*256+n]=255*Math.min(1,Math.abs(1.17-(s/5)**1.4)**8)}let t=new xs(e,256,256,D);return t.wrapS=t.wrapT=lr,t.magFilter=o,t.minFilter=c,t.generateMipmaps=t.needsUpdate=!0,t}()}};drops;constructor(){let e=new B(function(){let e=[],t=[];for(let n=0;n<=48;n++){let r=-U.depth*(n/48)**1.7,i=mA(r);for(let n=0;n<=48;n++){let a=2*n/48-1;e.push(a*i,0,r),t.push(a,r)}}return gA(e,t,48,48)}(),new pd({...cA,uniforms:this.u,vertexShader:`
        ${oA} varying vec3 vW, vH; varying vec2 vP, vS;
        void main() {
          vP = position.xz; vS = uv;
          float h = swell(vP); vec2 e = vec2(0.012, 0.0);
          vH = vec3(h, (swell(vP + e.xy) - h) / e.x, (swell(vP + e.yx) - h) / e.x); // its height, and how steep it is
          vec4 w = modelMatrix * vec4(position.x, h, position.z, 1.0);
          vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        uniform float uTime; uniform vec3 uHit; ${sA} varying vec3 vW, vH; varying vec2 vP, vS;
        void main() {
          float h = vH.x;
          vec2 fine = 0.05 * vec2(cos(vP.x * 19.0 + uTime * 2.3 + vP.y * 8.0), cos(vP.y * 23.0 - uTime * 2.7 + vP.x * 6.0));
          vec3 n = normalize(vec3(-vH.y - fine.x, 1.0, -vH.z - fine.y));
          vec3 v = normalize(cameraPosition - vW), r = reflect(-v, n);
          float f = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(n, v)), 4.0);
          // Bright and shallow at the front, deeper to the back.
          vec3 sea = mix(vec3(0.0, 0.60, 0.80), vec3(0.0, 0.40, 0.78), smoothstep(0.0, ${U.depth.toFixed(2)}, -vP.y));
          sea += vec3(0.10, 0.26, 0.22) * clamp(h * 22.0, -0.8, 1.0);
          sea += vec3(0.55, 0.75, 0.62) * net(vP * 3.4 + 20.0 + n.xz, uTime * 0.55) * 0.55;
          vec3 sky = mix(vec3(0.60, 0.88, 0.98), vec3(1.0), smoothstep(0.1, 0.9, r.y));
          float sun = pow(max(0.0, dot(r, normalize(vec3(-0.35, 0.62, -0.70)))), 160.0);
          float edge = min((1.0 - abs(vS.x)) * 1.1, min(-vP.y + 0.012, vP.y + ${U.depth.toFixed(2)}));
          float d = distance(vP, uHit.xy);
          float froth = smoothstep(0.035, 0.005, edge + h * 0.35) * 0.65 + 0.9 * exp(-d * d * 22.0) * exp(-uHit.z * 1.9) + smoothstep(0.035, 0.07, h) * 0.5;
          vec3 c = mix(mix(sea, sky, f * 0.7), vec3(1.0), clamp(froth, 0.0, 0.95)) + sun * 1.2;
          float a = clamp(0.80 + froth * 0.2 + f * 0.15, 0.0, 1.0);
          gl_FragColor = vec4(c * a, a);
        }`})),t=new B(function(){let e=[];for(let t=0;t<=10;t++){let n=-1+t/10*.73;e.push([-mA(n),n])}for(let t=1;t<=12;t++){let n=-.27*(1-t/12)**2;e.push([-mA(n),n])}let t=-mA(0),n=[...e];for(let e=1;e<30;e++)n.push([t*(1-e/15),0]);n.push(...e.map(([e,t])=>[-e,t]).reverse());let r=[],i=[];for(let e of[0,dA]){let t=0;n.forEach(([a,o],s)=>{s&&(t+=Math.hypot(a-n[s-1][0],o-n[s-1][1])),r.push(a,-e,o),i.push(t,e)})}return gA(r,i,n.length-1,1)}(),new pd({...cA,uniforms:this.u,vertexShader:`${oA} varying vec2 vQ; varying float vY; void main() { vQ = uv; vec3 p = position; if (uv.y == 0.0) p.y += swell(p.xz); vY = (modelMatrix * vec4(p, 1.0)).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`
        uniform float uTime; varying vec2 vQ; varying float vY; ${sA}
        void main() {
          if (vY < ${hA}) discard; // the foot of the case
          float deep = vQ.y;
          vec3 c = mix(vec3(0.02, 0.66, 0.84), vec3(0.01, 0.44, 0.80), smoothstep(0.0, 0.42, deep));
          c = mix(c, vec3(0.02, 0.24, 0.66), smoothstep(0.3, 1.1, deep));
          // Shafts of light from above.
          float x = vQ.x + deep * 0.45, shaft = 0.5 + 0.5 * sin(x * 5.0 + uTime * 0.35) * sin(x * 8.3 - uTime * 0.5);
          c += vec3(0.20, 0.32, 0.26) * shaft * shaft * exp(-deep * 2.0);
          c += vec3(0.4, 0.5, 0.42) * net(vQ * vec2(3.0, 4.5) + 9.0, uTime * 0.5) * 0.35 * exp(-deep * 3.0);
          float line = 1.0 - smoothstep(0.010, 0.026, deep);
          c = mix(c, vec3(0.93, 1.0, 1.0), line * 0.9);
          float a = max(line, mix(0.62, 0.96, smoothstep(0.0, 0.7, deep)));
          gl_FragColor = vec4(c * a, a);
        }`})),n=e=>{let t=Math.sin(e*127.1+3.7)*43758.5453;return t-Math.floor(t)},r=new rc(new ed(1,1),new pd({...cA,uniforms:this.u,vertexShader:`
        attribute vec4 aGo; uniform float uTime; varying vec2 vQ; varying float vA, vY;
        void main() {
          float t = fract(uTime * aGo.z + aGo.y); vQ = position.xy * 2.0; vA = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.94, t);
          vec4 p = viewMatrix * modelMatrix * vec4(aGo.x + 0.02 * sin(uTime * 2.0 + aGo.y * 40.0), -0.9 * (1.0 - t), 0.0, 1.0);
          p.xy += position.xy * aGo.w; vY = (modelMatrix * vec4(0.0, -0.9 * (1.0 - t), 0.0, 1.0)).y; gl_Position = projectionMatrix * p;
        }`,fragmentShader:`varying vec2 vQ; varying float vA, vY; void main() { if (vY < ${hA}) discard; float d = length(vQ), a = (smoothstep(1.0, 0.85, d) * (0.18 + 0.6 * smoothstep(0.45, 0.85, d)) + smoothstep(0.3, 0.1, distance(vQ, vec2(-0.35, 0.4)))) * vA * 0.8; if (d > 1.0) discard; a = min(a, 1.0); gl_FragColor = vec4(vec3(a), a); }`}),uA);r.geometry.setAttribute(`aGo`,new Ss(new Float32Array(Array.from({length:uA},(e,t)=>[(n(t)-.5)*1.55,n(t+40),.14+n(t+80)*.16,.014+n(t+120)*.028]).flat()),4));let i=new B(new ed(2*Sv(-U.depth)-.08,1.5).translate(0,.75,0),new pd({...cA,uniforms:this.u,vertexShader:`varying vec2 vUv, vP; void main() { vUv = uv; vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; varying vec2 vUv, vP; ${sA} void main() { float a = pow(1.0 - vUv.y, 1.6), k = net(vP * 2.6 + 14.0, uTime * 0.45); gl_FragColor = vec4(vec3(0.62, 1.0, 0.98) * a * (0.06 + 0.5 * k), a * 0.05); }`}));i.position.z=-U.depth+.012,this.drops=new rc(new ed(1,1),new pd({...cA,uniforms:this.u,vertexShader:`
        attribute vec4 aGo; uniform vec3 uHit; varying vec2 vQ;
        void main() {
          float t = uHit.z; vQ = position.xy * 2.0;
          vec3 at = vec3(uHit.x + aGo.x * t, 0.02 + aGo.y * t - 6.5 * t * t, uHit.y + aGo.z * t);
          vec4 p = viewMatrix * modelMatrix * vec4(at, 1.0);
          // Drawn out along the way it flies.
          float fast = clamp((aGo.y - 13.0 * t) * 0.22, -0.9, 0.9);
          p.xy += position.xy * vec2(1.0 - 0.25 * abs(fast), 1.0 + abs(fast)) * (at.y > 0.0 && t < 1.1 ? aGo.w * (1.0 - 0.45 * t) : 0.0);
          gl_Position = projectionMatrix * p;
        }`,fragmentShader:`
        varying vec2 vQ;
        void main() {
          float d = length(vQ); if (d > 1.0) discard;
          float a = (1.0 - smoothstep(0.82, 1.0, d)) * 0.92, shine = smoothstep(0.34, 0.2, distance(vQ, vec2(-0.3, 0.36)));
          vec3 c = mix(vec3(0.55, 0.95, 0.98), vec3(0.08, 0.68, 0.88), smoothstep(0.5, -0.7, vQ.y));
          gl_FragColor = vec4(mix(c, vec3(1.0), shine) * a, a);
        }`}),lA),this.drops.geometry.setAttribute(`aGo`,new Ss(new Float32Array(Array.from({length:lA},(e,t)=>{let r=n(t+300)*6.283,i=.2+n(t+330)*.9;return[Math.cos(r)*i,1.8+n(t+360)*3.2,Math.sin(r)*i,.022+n(t+390)**2*.075]}).flat()),4)),i.renderOrder=1,e.renderOrder=2,t.renderOrder=3,r.renderOrder=4,this.drops.renderOrder=5;for(let n of[e,t,r,this.drops])n.frustumCulled=!1;r.position.z=.002,this.group.add(i,e,t,r,this.drops),this.group.visible=!1}splash(e,t){this.u.uHit.value.set(e,t,0)}update(e,t){this.group.visible&&(this.group.position.y=U.floor+t,this.u.uTime.value=(this.u.uTime.value+e)%600,this.u.uHit.value.z=Math.min(9,this.u.uHit.value.z+e),this.drops.visible=this.u.uHit.value.z<1.2)}},vA=new I;function yA(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;vA.copy(t),vA[r]=0,vA.normalize();let l=.5*o/(o+s),u=1-vA.angleTo(e)/c;return Math.sign(vA[n])===1?u*l:s/(o+s)+l+l*(1-u)}var bA=class e extends gc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new I,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=yA(m,c,`z`,`y`,i,n),f[a+1]=1-yA(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-yA(m,c,`z`,`y`,i,n),f[a+1]=1-yA(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-yA(m,c,`x`,`z`,i,e),f[a+1]=yA(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-yA(m,c,`x`,`z`,i,e),f[a+1]=1-yA(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-yA(m,c,`x`,`y`,i,e),f[a+1]=1-yA(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=yA(m,c,`x`,`y`,i,e),f[a+1]=1-yA(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function xA(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new fc(r);return i.colorSpace=gt,i.anisotropy=8,i}var SA=(e,t)=>{e.map?.dispose(),e.map=t,e.needsUpdate=!0},CA=-2.6,wA=`
varying vec3 vN, vP;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }`,TA=`
varying vec3 vN, vP;
uniform vec3 uLine, uSkin, uDye, uBoard; uniform vec4 uBall; uniform float uFloor, uDyed, uHoop, uScratch, uOpen, uFoot; uniform sampler2D uWall, uCourt;
const vec3 HOLE = vec3(${cy.z.toFixed(3)}, ${cy.y.toFixed(3)}, ${cy.r.toFixed(3)});
const float D = ${U.depth.toFixed(3)}, LOW = ${CA.toFixed(3)}, HIGH = 2.13;
const vec3 TINT = vec3(0.50, 0.86, 0.80); // the green of iron in ordinary glass
float lamp(vec2 p, vec2 c, vec2 h, float f) { vec2 d = abs(p - c) - h; return (1.0 - smoothstep(-f, f, d.x)) * (1.0 - smoothstep(-f, f, d.y)); }
/** The room around the case: dim, with a window (two panes) to the left and a narrow lamp to the right. */
vec3 outside(vec3 r) {
  vec2 a = vec2(atan(r.x, r.z), r.y);
  return vec3(0.16) + vec3(1.0, 0.98, 0.95) * (13.0 * lamp(a, vec2(-1.05, -0.19), vec2(0.13, 0.10), 0.02) * smoothstep(0.004, 0.008, abs(a.y + 0.17)) + 9.0 * lamp(a, vec2(1.15, -0.33), vec2(0.07, 0.07), 0.02));
}
vec3 inside(vec3 p, vec3 r) {
  vec3 c = outside(r) * 0.5; float far = 1e3;
  if (r.z < -1e-3) {
    far = (-D - p.z) / r.z; vec3 h = p + r * far;
    c = texture2D(uWall, vec2(h.x / 2.11 + 0.5, (h.y - LOW) / (HIGH - LOW))).rgb;
    vec2 b = vec2(abs(h.x - uHoop), h.y); // the backboard
    float edge = b.y > 0.5 ? length(vec2(b.x / 0.72, (b.y - 0.5) / 0.55)) - 1.0 : max(b.x - 0.72 + max(0.0, 0.1 - b.y) * 1.9, -0.15 - b.y);
    c = mix(uBoard, c, smoothstep(-0.01, 0.01, edge));
  }
  if (r.y < -1e-3) {
    float t = (uFloor - p.y) / r.y;
    if (t > 0.0 && t < far) { far = t; vec3 h = p + r * t; c = texture2D(uCourt, vec2(h.x / 2.7 + 0.5, h.z / D + 1.0), 2.5).rgb; }
  }
  vec3 o = p - uBall.xyz; float b = dot(o, r), k = b * b - dot(o, o) + uBall.w * uBall.w;
  if (k > 0.0) {
    float t = -b - sqrt(k);
    if (t > 0.0 && t < far) { vec3 n = (o + r * t) / uBall.w; c = mix(c, uSkin * (0.35 + 0.75 * max(0.0, dot(n, vec3(-0.12, 0.86, 0.5)))), smoothstep(0.0, 0.004, k)); }
  }
  return c;
}
void main() {
  if (vP.z < -D || vP.y < uFoot) discard;
  // A circle scratched into the left wall, and then the hole it leaves.
  vec2 h = vec2(vP.z, vP.y) - HOLE.xy; float ring = length(h) - HOLE.z, left = step(vP.x, -0.5) * step(0.6, abs(vN.x));
  if (left * uOpen > 0.5 && ring < 0.0) discard;
  float part = fract(0.25 - atan(h.y, h.x) / 6.28318531), rough = 0.0015 * sin(part * 150.0) + 0.0025 * sin(part * 43.0);
  float mark = left * smoothstep(uScratch + 0.0001, uScratch - 0.02, part) * step(0.001, uScratch) * smoothstep(0.017, 0.008, abs(ring + rough));
  mark = max(mark * (1.0 - uOpen), left * uOpen * smoothstep(0.036, 0.026, ring));
  vec3 n = normalize(vN), d = normalize(vP - cameraPosition);
#ifndef OUTSIDE
  n = -n;
#endif
  float cosine = clamp(-dot(d, n), 0.0, 1.0);
  float one = 0.04 + 0.96 * pow(1.0 - cosine, 5.0);
  vec3 r = reflect(d, n);
#ifdef OUTSIDE
  float f = one, fade = smoothstep(0.0, 0.05, 1.0 - n.z); // no visible start to the bend
  vec3 light = outside(r) * fade * (1.0 - 0.9 * smoothstep(0.9, 1.4, vP.y)); // clear of the buttons
#else
  float f = min(0.34, 1.3 * one / (1.0 + one)); // less than real: the sides are to look like panes, not mirrors
  vec3 light = inside(vP, r) * mix(vec3(1.0), TINT, 0.12);
#endif
  light = mix(light, light * uDye * 1.5, 0.75 * uDyed);
  // Looking into the thickness of the bend: a bright line, then the dark rim.
  float rim = 1.0 - cosine;
  float bright = smoothstep(0.80, 0.86, rim) * (1.0 - smoothstep(0.88, 0.93, rim));
  float dark = smoothstep(0.92, 0.99, rim);
#ifndef OUTSIDE
  // The polished edge where the sides meet the back panel.
  float seam = vP.z + D;
  dark = 0.0;
  bright = 1.0 - smoothstep(0.03, 0.05, seam);
#endif
#ifdef OUTSIDE
  float a = f * fade;
#else
  float a = f;
#endif
  vec3 add = light * f, edge = mix(mix(TINT, vec3(1.0), 0.45), uDye * 1.1, uDyed);
#ifndef OUTSIDE
  add += uDye * 0.2 * uDyed; // coloured glass, seen at a slant
#endif
  add = mix(add, edge, bright * 0.7); a = mix(a, 1.0, bright * 0.7);
  add = mix(add, uLine, dark * 0.6); a = mix(a, 1.0, dark * 0.6);
  add = mix(add, vec3(0.93, 1.0, 0.98), mark * 0.9); a = mix(a, 1.0, mark * 0.9);
  a = clamp(max(a, max(add.r, max(add.g, add.b))), 0.0, 1.0); // a lamp hides what is behind it
  vec3 c = add / max(a, 1e-3);
  gl_FragColor = vec4(sRGBTransferOETF(vec4(min(c, vec3(1.0)), 1.0)).rgb * a, a);
}`,EA=1.1,ej=`
varying vec3 vN, vP;
uniform vec4 uBall; uniform vec3 uDye; uniform float uDyed; uniform vec3 uTrack[10]; uniform float uTracked;
float band(float x, float c, float w) { return smoothstep(c - w, c - w + 0.03, x) * (1.0 - smoothstep(c + w - 0.03, c + w, x)); }
void main() {
  vec2 p = vP.xy;
  vec2 e = abs(p - vec2(0.0, -8.0)) - vec2(0.97, 10.11) + 0.27; // the rounded outline
  float inside = 1.0 - smoothstep(-0.05, 0.0, length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) - 0.27);
  float u = p.x + p.y * 0.42 - cameraPosition.x * 0.7 - (cameraPosition.y - 1.8) * 0.9;
  float light = (0.105 * band(u, -0.28, 0.26) + 0.07 * band(u, 0.12, 0.06)) * (0.45 + 0.55 * smoothstep(-2.2, 1.6, p.y));
  // The shade of the ball on the pane, seen only beside the ball itself.
  float gap = max(0.0, -uBall.z - uBall.w) / uBall.w;
  vec3 d = normalize(vP - cameraPosition), o = cameraPosition - uBall.xyz;
  float b = dot(o, d), clear = smoothstep(0.98, 1.02, sqrt(max(0.0, dot(o, o) - b * b)) / uBall.w);
  float shade = 0.42 * exp(-gap * 1.6) * clear * (1.0 - smoothstep(0.75, 1.25 + gap, length(p - uBall.xy - vec2(0.02, -0.04)) / uBall.w));
  float mist = 0.0;
  if (uTracked > 0.0) for (int i = 1; i < 10; i++) {
    vec3 s = uTrack[i - 1], t = uTrack[i];
    if (min(s.z, t.z) <= 0.0) continue;
    vec2 a = p - s.xy, l = t.xy - s.xy;
    float k = clamp(dot(a, l) / max(dot(l, l), 1e-5), 0.0, 1.0);
    mist = max(mist, mix(s.z, t.z, k) * (1.0 - smoothstep(0.03, 0.10, length(a - l * k))));
  }
  float white = (light + 0.20 * mist) * inside;
  gl_FragColor = vec4(white * mix(vec3(1.0), uDye * 1.3, 0.7 * uDyed), clamp(white + shade * inside, 0.0, 1.0));
}`,tj=2.13,nj=class{group=new L;floor=new L;setSea(e){this.sea??=xA(64,64,e=>{e.fillStyle=`#12a9cf`,e.fillRect(0,0,64,64);for(let t=0;t<26;t++)e.fillStyle=t%3?`#0f8fc4`:`#7ff0ee`,e.beginPath(),e.arc(t*37%64,t*23%64,3+t%4,0,7),e.fill()}),e!==null&&(this.floorMesh.visible=!e,this.glass.uCourt.value=e?this.sea:this.floorMesh.material.map)}sea=null;raised=0;under=!0;marker=new L;ring;spot;out;back;floorMesh;glass={uLine:{value:new R},uDye:{value:new R},uDyed:{value:0},uScratch:{value:0},uFoot:{value:-99},uOpen:{value:0},uHoop:{value:0},uBall:{value:new ar(0,0,0,Cv)},uSkin:{value:new R(`#e8742c`)},uBoard:{value:new R(`#dcd4d6`)},uTrack:{value:Array.from({length:10},()=>new I)},uTracked:{value:0},uFloor:{value:U.floor},uWall:{value:null},uCourt:{value:null}};setPlace(e,t){this.out.visible=!e,this.back.visible=!e||t,this.pane.visible=!this.back.visible,this.far=e&&!t?xA(4,256,t=>{let n=t.createLinearGradient(0,0,0,256);e.forEach((t,r)=>n.addColorStop(r/(e.length-1),t)),t.fillStyle=n,t.fillRect(0,0,4,256)}):null,this.glass.uWall.value=this.far??this.back.material.map}setFoot(e){this.glass.uFoot.value=e}far=null;pane;setHole(e,t){this.glass.uScratch.value=e*1.03,this.glass.uOpen.value=+!!t}collapse(e,t=0){for(let t of this.panes)t.visible=!e;e&&(this.pane.visible=!1);let n=-Math.PI/2*t,r=U.floor-.03*t;this.back.rotation.x=n,this.back.position.set(0,e?r-U.floor*Math.cos(n):0,-U.depth-(e?U.floor*Math.sin(n):0))}panes=[];setGlass(e){this.glass.uDyed.value=+!!e.tint,e.tint&&this.glass.uDye.value.set(e.tint)}setTheme(e,t){let n=(e,t,n)=>xA(64,1024,r=>{let i=r.createLinearGradient(0,t,0,n);e.forEach((t,n)=>i.addColorStop(n/(e.length-1),t)),r.fillStyle=i,r.fillRect(0,0,64,1024)});SA(this.out.material,n(e.out,300,760)),SA(this.back.material,n(e.wall,0,900)),this.glass.uLine.value.set(e.line),this.glass.uWall.value=this.far??this.back.material.map,this.lay(t,e)}lay(e,t){this.laid=e;let n=function(e,t){if(!e.photo)return null;let n=fv.get(e.id);if(n?.complete&&n.naturalWidth)return n;let r=n??new Image;return r.addEventListener(`load`,t,{once:!0}),n||(fv.set(e.id,r),r.src=`./floors/${e.id}.jpg`),null}(e,()=>{this.laid===e&&this.lay(e,t)}),r=e.ground?e:{...t,photo:void 0};SA(this.floorMesh.material,this.markings(r.ground,r.zone??t.zone,r.wood,n,e.photo)),this.floorMesh.visible&&(this.glass.uCourt.value=this.floorMesh.material.map)}laid=null;constructor(){this.group.add(this.walls(),this.floor),this.floor.add(this.court()),this.ring=new B(new td(Cv*.98,Cv*1.2,48),new ns({color:`#ffffff`,transparent:!0,depthWrite:!1})),this.spot=new B(new vc(Cv*.98,40),new ns({color:`#0c0d14`,transparent:!0,depthWrite:!1})),this.marker.rotation.x=-Math.PI/2,this.marker.add(this.ring,this.spot),this.floor.add(this.marker)}walls(){let e=new L,t=U.depth,n=Sv(-t),r=tj,i=CA,a=new B(new ed(14,14),new ns({toneMapped:!1}));this.out=a,a.position.z=-6,e.add(a);let o=new vl,s=n-.03;o.moveTo(-s,i),o.lineTo(s,i),o.lineTo(s,1.8599999999999999),o.quadraticCurveTo(s,r,s-.27,r),o.lineTo(-s+.27,r),o.quadraticCurveTo(-s,r,-s,1.8599999999999999),o.closePath();let c=new nd(o,16),l=c.attributes.position,u=c.attributes.uv;for(let e=0;e<l.count;e++)u.setXY(e,l.getX(e)/(2*s)+.5,(l.getY(e)-i)/4.73);let d=new B(c,new hd);this.back=d,d.position.z=-t,d.receiveShadow=!0,e.add(d),this.pane=new B(c,new ns({transparent:!0,depthWrite:!1,map:xA(256,512,e=>{e.fillStyle=`rgba(255,255,255,.03)`,e.fillRect(0,0,256,512);for(let[t,n]of[[70,60],[150,16]])e.fillStyle=`rgba(255,255,255,.08)`,e.beginPath(),e.moveTo(t,0),e.lineTo(t+n,0),e.lineTo(t+n+130,512),e.lineTo(t+130,512),e.fill()})})),this.pane.position.z=-t,this.pane.visible=!1,e.add(this.pane);let f=t+.54,p=new bA(2,5.23,f,16,.27),m=p.attributes.position;for(let e=0;e<m.count;e++)m.setX(e,m.getX(e)*(1+(n-1)*((f/2-m.getZ(e))/t))*.99);let h=p.attributes.normal,g=p.index?Array.from(p.index.array):Array.from({length:m.count},(e,t)=>t),_=[];for(let e=0;e<g.length;e+=3){let n=g.slice(e,e+3);n.every(e=>h.getZ(e)>.9999||m.getZ(e)<f/2-t)||_.push(...n)}p.setIndex(_),p.clearGroups();for(let t of[1,0]){let n=new B(p,new pd({side:t,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,defines:t===0?{OUTSIDE:``}:{},uniforms:this.glass,vertexShader:wA,fragmentShader:TA}));n.position.set(0,-.4850000000000001,-f/2),n.renderOrder=t===0?6:1,e.add(n),this.panes.push(n)}let v=new B(new ed(1.97,5.23),new pd({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:this.glass,vertexShader:wA,fragmentShader:ej}));return v.position.set(0,-.4850000000000001,0),v.renderOrder=7,e.add(v),this.panes.push(v),e}markings(e,t,n=!1,r=null,i){let a=U.depth;return xA(2048,2048,o=>{let s=.0415,c=e=>(e/2.7+.5)*2048,l=e=>(e/a+1)*2048,u=-a+.1,d=e=>u+e*s,f=(e,t,n,r)=>{o.beginPath(),o.ellipse(c(0),l(e),t/2.7*2048,t/a*2048,0,n,r)},p=(e,t,n)=>{o.beginPath(),o.rect(c(-e),l(t),c(e)-c(-e),l(n)-l(t))};if(o.fillStyle=e,o.fillRect(0,0,2048,2048),n&&function(e){let t=7,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=2048/46;for(let t=0;t<46;t++)for(let i=-n()*700;i<2048;){let a=420+n()*520,o=t*r,s=n();e.fillStyle=s>.5?`rgba(255,226,178,${(s-.5)*.44})`:`rgba(110,56,18,${(.5-s)*.4})`,e.fillRect(o,i,r,a);for(let t=0;t<7;t++)e.fillStyle=`rgba(105,55,20,${.05+n()*.08})`,e.fillRect(o+n()*r,i+n()*a*.5,1.5+n()*2.5,a*(.3+n()*.5));e.fillStyle=`rgba(84,42,14,.42)`,e.fillRect(o,i,2.5,a),e.fillRect(o,i,r,3.5),i+=a}}(o),r&&i){let e=2048/i.tiles,t=e*2.7/a;for(let n=0;n*t<2048;n++)for(let a=0;a<i.tiles;a++)o.drawImage(r,a*e,n*t,e,t)}let m=t=>{i&&t===e||(o.save(),i&&(o.globalAlpha=.86,o.globalCompositeOperation=`hard-light`),o.fillStyle=t,o.fill(),o.restore())};o.strokeStyle=i?i.lines:`#ffffff`,o.lineWidth=15,i&&(o.globalAlpha=.93);let h=Math.acos(22/23.75);(()=>{o.beginPath(),o.moveTo(c(22*s),l(u));for(let e=0;e<=60;e++){let t=h+(Math.PI-2*h)*e/60;o.lineTo(c(Math.cos(t)*23.75*s),l(d(5.25+Math.sin(t)*23.75)))}o.lineTo(c(-22*s),l(u)),o.closePath()})(),!n&&!i&&m(t),o.stroke();let g=d(19),_=6*s;p(.332,u,g),m(n||i?t:e),!n&&!i&&(f(g,_,Math.PI,2*Math.PI),m(t),f(g,_,0,Math.PI),m(e)),p(.332,u,g),o.stroke(),f(g,_,0,7),o.stroke(),f(d(5.25),4*s,0,Math.PI),o.stroke(),f(d(46),_,0,7),m(t),o.stroke(),o.beginPath(),o.moveTo(c(-25*s),l(d(46))),o.lineTo(c(25*s),l(d(46))),o.stroke(),p(24.6*s,u,1),o.stroke()})}court(){let e=new L,t=U.depth,n=Sv(-t)-.02,r=new vl;r.moveTo(-.985,.27),r.quadraticCurveTo(-.985,0,-.715,0),r.lineTo(.715,0),r.quadraticCurveTo(.985,0,.985,.27),r.lineTo(n,t),r.lineTo(-n,t),r.closePath();let i=new nd(r,16).rotateX(-Math.PI/2),a=i.attributes.position,o=i.attributes.uv;for(let e=0;e<a.count;e++)o.setXY(e,a.getX(e)/2.7+.5,-a.getZ(e)/t);let s=new B(i,new hd);return this.floorMesh=s,s.receiveShadow=!0,e.add(s),e}track(e,t){let n=this.glass.uTrack.value;for(let e of n)e.z=Math.max(0,e.z-t/EA);let r=e.z>-Cv-.015,[i,a]=n;if(r&&(i.z<=0||!this.touching||Math.hypot(i.x-a.x,i.y-a.y)>.11)){let t=n.pop();this.touching?n.unshift(t):n.unshift(t.set(e.x,e.y,0))}r&&n[0].set(e.x,e.y,+!!this.touching),this.touching=r,this.glass.uTracked.value=+!!n.some(e=>e.z>0)}touching=!1;setBoard(e){this.glass.uBoard.value.set(e.colour).multiplyScalar(e.finish===`glass`?.35:.86)}setBall(e){this.glass.uSkin.value.set(e)}update(e,t,n){this.track(e,n),this.floor.position.y=this.glass.uFloor.value=U.floor,this.glass.uHoop.value=W.x,this.marker.visible=this.under,this.glass.uBall.value.set(e.x,e.y,e.z,Cv),this.marker.position.set(e.x,this.raised+.012,e.z);let r=Math.max(0,Math.min(1,(e.y-U.floor-this.raised-Cv)/1.2));this.ring.material.opacity=.25+.7*r,this.ring.material.color.set(`#ffffff`).lerp(rj,t),this.spot.material.opacity=.5-.32*r}},rj=new R(`#ffe600`),ij=.22,aj=.19,oj=.11,sj=.27,cj=class{group=new L;lower=new L;table;ground=new ns({toneMapped:!1});constructor(){this.group.add(this.lower);let e=new B(function(e,t,n){let r=new vl,i=Sv(-U.depth)-.01+e,a=U.depth+e,o=sj;return r.moveTo(-i,a),r.lineTo(-1.04,o),r.quadraticCurveTo(-1.04,-.05,-1.04+o+e,-.05),r.lineTo(1.04-o-e,-.05),r.quadraticCurveTo(1.04,-.05,1.04,o),r.lineTo(i,a),r.closePath(),new Su(r,{depth:t,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:4,curveSegments:16}).rotateX(-Math.PI/2)}(.05,.1,.025),new V({color:`#241a38`,roughness:.42,envMapIntensity:1.6}));e.position.y=.01,e.castShadow=e.receiveShadow=!0,this.table=new B(new ed(14,7.5).rotateX(-Math.PI/2),this.ground),this.table.position.z=-2.2;let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.filter=`blur(14px)`,n.fillStyle=`rgba(26,14,12,.75)`,n.fillRect(44,44,168,168);let r=new fc(t),i=new B(new ed(3.32,3.6).rotateX(-Math.PI/2),new ns({map:r,transparent:!0,depthWrite:!1}));i.position.set(.05,.004,-U.depth/2+.06),this.lower.add(e,this.table,i),this.group.visible=!1}setColours(e,t){let n=document.createElement(`canvas`);n.width=4,n.height=128;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,0,128);i.addColorStop(.35,t),i.addColorStop(1,e),r.fillStyle=i,r.fillRect(0,0,4,128);let a=new fc(n);a.colorSpace=gt,this.ground.map?.dispose(),this.ground.map=a,this.ground.needsUpdate=!0}update(){this.lower.position.y=U.floor-sy.foot}},lj=768,uj=1.5;function dj(){let e=document.createElement(`canvas`);e.width=e.height=lj;let t=e.getContext(`2d`),n=lj/2,r=Math.random,i=11+Math.floor(r()*4),a=Array.from({length:i},(e,t)=>{let a=(t+(r()-.5)*.7)/i*Math.PI*2,o=n*(.42+.56*r()),s=[[n,n]];for(let e=14;e<o;e+=18+r()*34)a+=(r()-.5)*.1,s.push([n+Math.cos(a)*e,n+Math.sin(a)*e]);return{pts:s,reach:o,a}}),o=a.map(e=>({pts:e.pts,w:3.2}));for(let e of a)if(r()<.6&&e.pts.length>4){let t=2+Math.floor(r()*(e.pts.length-3)),[n,i]=e.pts[t],a=e.a+(r()<.5?-1:1)*(.35+r()*.4),s=30+r()*90;o.push({pts:[[n,i],[n+Math.cos(a)*s*.5,i+Math.sin(a)*s*.5],[n+Math.cos(a+.12)*s,i+Math.sin(a+.12)*s]],w:2})}let s=(e,t)=>e.pts.reduce((e,r)=>Math.abs(Math.hypot(r[0]-n,r[1]-n)-t)<Math.abs(Math.hypot(e[0]-n,e[1]-n)-t)?r:e);for(let e of[34,78,138,205])a.forEach((t,n)=>{let c=a[(n+1)%i];t.reach>e&&c.reach>e&&r()<1.05-e/260&&o.push({pts:[s(t,e),s(c,e+(r()-.5)*24)],w:1.8})});t.lineCap=t.lineJoin=`round`;for(let[e,r,i]of[[2.2,`rgba(18,14,44,.5)`,1.2],[0,`rgba(255,255,255,.95)`,0]]){t.strokeStyle=r;for(let{pts:r,w:a}of o)for(let o=1;o<r.length;o++){let s=Math.hypot(r[o][0]-n,r[o][1]-n)/n;t.lineWidth=Math.max(.8,a*(1.15-s))+i,t.beginPath(),t.moveTo(r[o-1][0]+e,r[o-1][1]+e),t.lineTo(r[o][0]+e,r[o][1]+e),t.stroke()}}let c=t.createRadialGradient(n,n,0,n,n,46);c.addColorStop(0,`rgba(255,255,255,.95)`),c.addColorStop(.35,`rgba(255,255,255,.5)`),c.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=c,t.fillRect(0,0,lj,lj);let l=new fc(e);return l.colorSpace=gt,l.anisotropy=8,l}var fj=9,pj=19,mj=2.17,hj=class{group=new L;marks=[];shards;stars=Array.from({length:3},dj);next=0;constructor(){this.shards=new B(this.pane(),new pd({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uHit:{value:new I},uPull:{value:new I(0,-18,0)},uTint:{value:new R(`#dff3ff`)}},vertexShader:`
        attribute vec3 aMid, aWay; attribute vec4 aSpin; attribute float aEdge;
        uniform float uTime; uniform vec3 uHit, uPull; varying float vEdge, vGlint, vGone;
        vec3 turn(vec3 p, vec3 k, float a) { return p * cos(a) + cross(k, p) * sin(a) + k * dot(k, p) * (1.0 - cos(a)); }
        void main() {
          vec2 away = aMid.xy - uHit.xy; float d = length(away);
          float t = max(0.0, uTime - d * 0.045); // the break runs outwards from the blow
          vec3 k = normalize(aSpin.xyz); float a = aSpin.w * t;
          vec3 v = aWay + vec3(normalize(away + 1e-4) * 2.6 / (0.5 + d), 0.0);
          vec3 p = aMid + turn(position, k, a) + v * t + 0.5 * uPull * t * t * 0.6;
          vec3 n = turn(vec3(0.0, 0.0, 1.0), k, a);
          vGlint = t > 0.0 ? pow(abs(dot(n, normalize(vec3(-0.35, 0.55, 0.75)))), 14.0) : 0.0;
          vEdge = aEdge; vGone = 1.0 - smoothstep(1.3, 1.9, uTime);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform vec3 uTint; varying float vEdge, vGlint, vGone;
        void main() { float e = smoothstep(0.80, 0.97, vEdge); gl_FragColor = vec4(mix(uTint, vec3(1.0), max(e, vGlint)), (0.16 + 0.6 * e + 0.6 * vGlint) * vGone); }`})),this.shards.renderOrder=9,this.shards.frustumCulled=!1,this.shards.visible=!1,this.group.add(this.shards)}add(e,t){let n=new B(new ed(uj,uj),new ns({map:this.stars[this.next++%this.stars.length],transparent:!0,depthWrite:!1,side:2,toneMapped:!1}));if(n.renderOrder=8,Math.abs(t.x)>.7){let t=Math.sign(e.x)||1;n.position.set(t*Sv(e.z)*.98,e.y,Math.max(-U.depth+.3,e.z)),n.rotation.y=-t*Math.PI/2}else n.position.set(Math.max(-.8,Math.min(.8,e.x)),t.y<-.7?U.top-.22:e.y,.004);n.rotateZ(Math.random()*6),n.scale.setScalar(.3),this.marks.push(n),this.group.add(n)}smash(e){this.shards.geometry.dispose(),this.shards.geometry=this.pane();let t=this.shards.material.uniforms;t.uTime.value=0,t.uHit.value.copy(e),this.shards.visible=!0,this.wipe()}reset(){this.wipe(),this.shards.visible=!1}wipe(){for(let e of this.marks.splice(0))this.drop(e)}drop(e){this.group.remove(e),e.geometry.dispose(),e.material.dispose()}pane(){let e=()=>Math.random()-.5,t=U.floor,n=Array.from({length:20},(n,r)=>Array.from({length:10},(n,i)=>[(i+(i%fj?e()*.8:0))/fj*2-1,t+(r+(r%pj?e()*.8:0))/pj*(mj-t)])),r=[],i=[],a=[],o=[],s=[],c=[],l=(t,n,l)=>{let u=(t[0]+n[0]+l[0])/3,d=(t[1]+n[1]+l[1])/3,f=[e()*1.6,e()*1.6+.6,.4+Math.random()*2.2],p=[e(),e(),e()*.4,3+Math.random()*9],m=r.length/3;for(let[e,c,m]of[[u,d,0],[t[0],t[1],1],[n[0],n[1],1],[l[0],l[1],1]])r.push(e-u,c-d,0),i.push(u,d,0),a.push(...f),o.push(...p),s.push(m);c.push(m,m+1,m+2,m,m+2,m+3,m,m+3,m+1)};for(let e=0;e<pj;e++)for(let t=0;t<fj;t++){let[r,i,a,o]=[n[e][t],n[e][t+1],n[e+1][t+1],n[e+1][t]];(t+e)%2?(l(r,i,a),l(r,a,o)):(l(r,i,o),l(i,a,o))}let u=new _o;for(let[e,t,n]of[[`position`,r,3],[`aMid`,i,3],[`aWay`,a,3],[`aSpin`,o,4],[`aEdge`,s,1]])u.setAttribute(e,new z(new Float32Array(t),n));return u.setIndex(c),u}update(e,t){for(let t of this.marks)t.scale.setScalar(t.scale.x+(1-t.scale.x)*(1-Math.exp(-e*26)));if(!this.shards.visible)return;let n=this.shards.material.uniforms;n.uTime.value+=e,n.uPull.value.lerp(t,.1),n.uTime.value>2&&(this.shards.visible=!1)}},gj=34,_j=21,vj=class{lid;pieces;group=new L;frost=new vf().load(`./frost.jpg`);u={uHole:{value:1},uCracks:{value:0},uFrost:{value:this.frost},uStar:{value:null}};at=Array.from({length:gj},()=>({p:new I,v:new I,q:new F,axis:new I,turn:0,size:0}));left=0;icicles;constructor(){this.frost.wrapS=this.frost.wrapT=lr;let e=new V({color:`#d6efff`,roughness:.16,metalness:0,transparent:!0,opacity:.96,envMapIntensity:1.2});e.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFlat;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFlat = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vFlat; uniform float uHole, uCracks; uniform sampler2D uFrost, uStar;`).replace(`#include <color_fragment>`,`#include <color_fragment>
          float grain = texture2D(uFrost, vFlat * vec2(0.30, 0.45) + 0.3).g, far = length(vFlat);
          float reach = far + (grain - 0.5) * 0.35 - uHole * 1.2; // it freezes from the rim inwards, in needles
          if (reach < 0.0) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.50, 0.78, 0.98), vec3(0.95, 0.99, 1.0), smoothstep(0.2, 0.8, grain) * 0.85);
          diffuseColor.a *= (0.88 + 0.12 * smoothstep(0.35, 0.95, far)) * smoothstep(0.0, 0.08, reach);
          float cut = texture2D(uStar, vFlat * 0.42 + 0.5).a * min(1.0, uCracks) + texture2D(uStar, vec2(-vFlat.y, vFlat.x) * 0.36 + vec2(0.42, 0.56)).a * clamp(uCracks - 1.0, 0.0, 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.22, 0.45), min(1.0, cut * 1.6)); diffuseColor.a = max(diffuseColor.a, min(1.0, cut));`)},this.lid=new B(new rd,e),this.lid.castShadow=this.lid.receiveShadow=!0,this.lid.visible=!1,this.pieces=new rc(new Eu(1),new V({color:`#bfe6ff`,roughness:.12,transparent:!0,opacity:.88,flatShading:!0,envMapIntensity:1.4}),gj),this.pieces.frustumCulled=!1,this.pieces.visible=!1,this.group.add(this.pieces);let t=new bc(1,1,9).rotateX(Math.PI).translate(0,-.5,0);this.icicles=new rc(t,new V({color:`#d9f0ff`,roughness:.12,transparent:!0,opacity:.9,envMapIntensity:1.4}),_j),this.icicles.castShadow=!0,this.icicles.frustumCulled=!1,this.icicles.visible=!1,this.fit()}fit(){let e=hy(),{lid:t}=this;this.grown=-1,t.geometry.dispose(),t.geometry=new rd(e,48,10,0,2*Math.PI,0,Math.asin(Tv/e)),t.geometry.translate(0,my-e,0);let{position:n}=t.geometry.attributes,r=new Float32Array(n.count*2);for(let e=0;e<n.count;e++)r[2*e]=n.getX(e)/Tv,r[2*e+1]=n.getZ(e)/Tv;t.geometry.setAttribute(`uv`,new z(r,2))}grown=-1;set(e,t){if(e!==this.grown){this.grown=e,this.icicles.visible=e>0;for(let t=0;e>0&&t<_j;t++){let n=(t+.6*Math.sin(t*7.3))/_j*2*Math.PI,r=(.05+.11*Math.sin(t*12.99)**2)*e;this.icicles.setMatrixAt(t,Sj.compose(bj.set(Math.cos(n)*Tv,-ey*.7,Math.sin(n)*Tv),yj.identity(),xj.set(.013+.05*r,r,.013+.05*r)))}this.icicles.instanceMatrix.needsUpdate=!0}this.lid.visible=e>0,e>0&&(this.u.uStar.value??=dj()),this.u.uHole.value=1-e,this.u.uCracks.value=t}smash(){let e=()=>Math.random()*2-1;this.left=1.6;for(let t of this.at){let n=Math.random()*2*Math.PI,r=Math.sqrt(Math.random())*Tv;t.p.set(W.x+Math.cos(n)*r,W.y+.04,W.z+Math.sin(n)*r),t.v.set(Math.cos(n)*(.5+r*3)+e()*.5,.8+Math.random()*2.4,Math.sin(n)*(.4+r*2)+.7),t.axis.set(e(),e(),e()).normalize(),t.turn=4+Math.random()*12,t.size=.024+.06*Math.random()**2}}update(e,t){if(this.pieces.visible=this.left>0,this.left<=0)return;this.left-=e;let n=Math.min(1,this.left/.35);this.at.forEach((r,i)=>{r.v.addScaledVector(t,e*.7),r.p.addScaledVector(r.v,e),r.q.premultiply(yj.setFromAxisAngle(r.axis,r.turn*e)),this.pieces.setMatrixAt(i,Sj.compose(r.p,r.q,bj.set(1.4,.8,1).multiplyScalar(r.size*n)))}),this.pieces.instanceMatrix.needsUpdate=!0}},yj=new F,bj=new I,xj=new I,Sj=new ur,Cj=512,wj=new Float64Array(Cj*Cj);function Tj(e,t){let n=(e+Cj/2)*Cj+t+Cj/2,r=Math.abs(e)<Cj/2&&Math.abs(t)<Cj/2;if(r&&wj[n])return wj[n];let i=Math.sin(e*127.1+t*311.7)*43758.5453,a=i-Math.floor(i);return r&&(wj[n]=a),a}function Ej(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*i*(i*(i*6-15)+10),s=a*a*a*(a*(a*6-15)+10);return(Tj(n,r)*(1-o)+Tj(n+1,r)*o)*(1-s)+(Tj(n,r+1)*(1-o)+Tj(n+1,r+1)*o)*s}function eM(e,t){let n=t<-U.depth/2?.01:.27,r=.075+Sv(Math.max(-U.depth,t)),i=U.depth/2+.075,a=Math.abs(e)-r+n,o=Math.abs(t+U.depth/2)-i+n;return Math.hypot(Math.max(a,0),Math.max(o,0))+Math.min(Math.max(a,o),0)-n}function tM(e,t){let n=eM(e,t);if(n<-.07)return-.25;let r=Math.max(0,n),i=.06+.09*Ej(e*2.1+7,t*2.1)+.012*Ej(e*11,t*11),a=1-Math.exp(-r/.2);return i*(1-a)+function(e,t){let n=e+.5*Ej(e*.9+3,t*.9),r=t+.55*Ej(e*.8,t*.8+9),i=e=>Math.max(0,1-Math.sqrt((2*e-1)**2+.003));return .155*i(Ej(n*1.15+11.3,r*1.9+2.1))**1.7+.04*i(Ej(n*2.6+5,r*4.3))**1.6+.05*Ej(e*1.1,t*1.1)}(e,t)*a}var nM=class{group=new L;loaded;ground=new L;floor=new hd({color:new R(.97,1.18,1.22),vertexColors:!0,transparent:!0});sea;sheet;constructor(){this.sea=new pd({uniforms:{uTime:{value:0},uShore:{value:0}},vertexShader:`varying vec2 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        uniform float uTime, uShore; varying vec2 vP;
        float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        float soft(vec2 p) { return 0.6 * n(p) + 0.4 * n(p * 2.1 + 5.0); }
        void main() {
          float y = vP.y - uShore, t = uTime;
          vec3 c = vec3(0.94, 0.98, 0.98);
          if (y > 0.8) { // sky
            c = mix(vec3(0.62, 0.86, 0.95), vec3(0.16, 0.47, 0.83), smoothstep(0.9, 5.6, y));
            if (y > 1.1) c = mix(c, vec3(1.0), 0.5 * smoothstep(0.5, 0.85, soft(vec2(vP.x * 0.35 + t * 0.012, y * 0.75))) * smoothstep(1.1, 2.0, y));
          }
          if (y < 1.12 && y > -0.2) {
            vec3 sea = mix(vec3(0.16, 0.70, 0.66), vec3(0.005, 0.40, 0.46), smoothstep(0.15, 0.95, y));
            sea *= 0.86 + 0.3 * n(vec2(vP.x * 0.5 - t * 0.06, y * 5.0 + t * 0.12));
            c = mix(sea, c, smoothstep(0.86, 1.12, y));
            // Two lines of surf, the nearer one coming and going.
            float top = 0.36 + 0.07 * sin(t * 0.55) + 0.22 * (soft(vec2(vP.x * 0.8 + t * 0.05, t * 0.11)) - 0.5);
            float foam = smoothstep(top + 0.13, top - 0.12, y) * (0.72 + 0.4 * n(vec2(vP.x * 1.3, y * 4.0 - t * 0.25)));
            foam = max(foam, 0.32 * exp(-pow((y - 0.68 - 0.03 * sin(t * 0.4 + 2.0)) / 0.05, 2.0)) * smoothstep(0.35, 0.7, n(vec2(vP.x * 0.6 - t * 0.04, 3.0))));
            c = mix(c, vec3(0.94, 0.98, 0.98), clamp(foam, 0.0, 1.0));
          }
          c = mix(vec3(0.78, 0.51, 0.25), c, smoothstep(-0.16, 0.12, y - 0.028 * sin(t * 0.55)));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`});let e=new B(new ed(9,14),this.sea);e.position.set(0,-1,-6),this.group.add(e);let t=new ed(5.6,6.4,130,160).rotateX(-Math.PI/2).translate(0,0,-2),n=t.attributes.position,r=t.attributes.uv,i=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getZ(e),a=tM(t,i),o=eM(t,i)<0?a:0,s=Math.abs(t)>1&&i>-U.depth-.02;n.setY(e,a),r.setXY(e,(t-(s?Math.sign(t)*o:0))/1.1,(-i+(s?0:o*(i>-1?-1:1)))/1.1)}t.computeVertexNormals();let a=new I(-.72,.5,-.38).normalize(),o=new I,s=new I(0,1,0),c=new R(`#fff6e4`),l=new R(`#c08a5c`),u=new R;for(let e=0;e<n.count;e++){let r=eM(n.getX(e),n.getZ(e)),d=Math.max(0,r),f=Math.min(1,Math.max(0,1-r/.04));o.fromBufferAttribute(t.attributes.normal,e).lerp(s,f).normalize(),t.attributes.normal.setXYZ(e,o.x,o.y,o.z);let p=Math.min(1,Math.max(0,.5+1.55*(o.dot(a)-a.y)));u.copy(l).lerp(c,p*p*(3-2*p)).multiplyScalar(1.75*(1-.3*Math.exp(-d/.035))),i.set([u.r,u.g,u.b],e*3)}t.setAttribute(`color`,new z(i,3)),this.floor.normalScale.set(1.7,1.7),this.floor.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;
float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`).replace(`#include <map_fragment>`,`diffuseColor *= texture2D(map, vMapUv, 6.0 * smoothstep(2.3, 3.8, -vAt.z));
diffuseColor.a = 1.0 - smoothstep(3.7, 5.1, -vAt.z);`).replace(`#include <opaque_fragment>`,`vec2 cell = floor(vMapUv * 190.0), in1 = fract(vMapUv * 190.0) - 0.5;
          float glint = step(0.982, grain(cell)) * smoothstep(0.42, 0.1, length(in1)) * (0.5 + 0.5 * sin(grain(cell + 3.0) * 40.0 + cameraPosition.x * 9.0));
          outgoingLight += vec3(1.0, 0.93, 0.8) * glint * 0.75 * vColor.rgb * (1.0 - smoothstep(2.2, 3.4, -vAt.z));
          #include <opaque_fragment>`)};let d=new B(t,this.floor);d.renderOrder=-5,d.visible=!1,this.sheet=d;let f=t.index.array,p=[];for(let e=0;e<f.length;e+=3)[0,1,2].some(t=>eM(n.getX(f[e+t]),n.getZ(f[e+t]))>-.12)&&p.push(f[e],f[e+1],f[e+2]);t.setIndex(p),this.ground.add(d);let m=new rc(new wu(1,0),new hd,1100),h=new fi,g=[`#e2b271`,`#d19a55`,`#f3d7a4`,`#b97b40`,`#fff0d2`],_=7,v=()=>(_=_*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<1100;e++){let t=0,n=0,r=0;do t=-1.4+2.8*v(),n=.3-2.8*v(),r=eM(t,n);while(r<-.05||v()>Math.exp(-Math.max(0,r)/.05)+.03);let i=.0035+.0035*v()**2;h.position.set(t,tM(t,n)+i*.4,n),h.rotation.set(v()*6,v()*6,v()*6),h.scale.set(i*(.8+.5*v()),i*(.6+.4*v()),i),h.updateMatrix(),m.setMatrixAt(e,h.matrix),m.setColorAt(e,u.set(g[Math.floor(v()*g.length)]))}this.ground.add(m),this.group.add(this.ground),this.loaded=this.load()}async load(){let[e,t]=await Promise.all([xv(`sand.jpg`),xv(`sand-n.jpg`,!1)]);this.floor.map=e,this.floor.normalMap=t,this.floor.needsUpdate=!0,this.sheet.visible=!0}update(e,t){this.group.visible&&(this.sea.uniforms.uTime.value+=e,this.sea.uniforms.uShore.value=this.ground.position.y=U.floor-t)}},rM=(e,t)=>{let n=Ej(e*1.5+4.2,t*1.7+1.5),r=Math.min(1,Math.max(0,(n-.4)/.42));return r*r*(3-2*r)*(.75+.25*Ej(e*4+9,t*4))};function iM(e,t){let n=eM(e,t);if(n<-.03)return-.25;let r=1-Math.exp(-Math.max(0,n)/.22);return(.05+.08*Ej(e*2.4+3,t*2.4))*(1-r)+(rM(e,t)*Math.min(1,Math.max(.35,(4.4+t)/1.6))*(.17+.07*Ej(e*5,t*5)+.025*Ej(e*14,t*14))+.05*Ej(e*3,t*3))*r}var aM=[[-1.42,-2.95,1.05,.3],[1.5,-2.85,1.15,2.1],[-.95,-3.7,.8,4],[1.1,-3.75,.85,5.2],[-1.95,-1.9,1,1.4],[2,-1.7,1,3.3]],oM=class{group=new L;loaded;ground=new L;floor=new hd({vertexColors:!0,transparent:!0});far=new ns({toneMapped:!1});sheet;ferns=[];motes;moss={value:null};constructor(){let e=new B(new ed(9,14),this.far);e.position.set(0,1.72,-6),this.ground.add(e);let t=new ed(5.6,6.4,130,160).rotateX(-Math.PI/2).translate(0,0,-2),n=t.attributes.position,r=t.attributes.uv,i=new Float32Array(n.count*3),a=new Float32Array(n.count);for(let e=0;e<n.count;e++){let t=n.getX(e),o=n.getZ(e),s=iM(t,o),c=eM(t,o),l=c<0?s:0,u=Math.abs(t)>1&&o>-U.depth-.02;n.setY(e,s),r.setXY(e,(t-(u?Math.sign(t)*l:0))/1.9,(-o+(u?0:l*(o>-1?-1:1)))/1.9);let d=rM(t,o);a[e]=d;let f=c<0?.8:(.6+.5*Math.min(1,d*1.4))*(.55+.75*Ej(t*7+1,o*7))*(1-.35*Math.exp(-c/.05))*(.72+.6*Ej(t*.9+2,o*.7+5));i.set([f*1.04,f,f*.9],e*3)}t.setAttribute(`color`,new z(i,3)),t.setAttribute(`aMoss`,new z(a,1)),t.computeVertexNormals();let o=t.index.array,s=[];for(let e=0;e<o.length;e+=3)[0,1,2].some(t=>eM(n.getX(o[e+t]),n.getZ(o[e+t]))>-.12)&&s.push(o[e],o[e+1],o[e+2]);t.setIndex(s),this.floor.normalScale.set(1.2,1.2),this.floor.onBeforeCompile=e=>{e.uniforms.uMoss=this.moss,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aMoss; varying float vMoss, vFar;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMoss = aMoss; vFar = -position.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uMoss; varying float vMoss, vFar; float mossy;`).replace(`#include <map_fragment>`,`float soft = 6.0 * smoothstep(2.4, 4.0, vFar);
          vec3 litter = texture2D(map, vMapUv).rgb, moss = texture2D(uMoss, vMapUv * 1.7).rgb;
          // Out of focus the same way in all directions, where a slanting picture would only smear.
          if (soft > 0.0) { float k = min(1.0, soft); litter = mix(litter, textureLod(map, vMapUv, 3.0 + soft).rgb, k); moss = mix(moss, textureLod(uMoss, vMapUv * 1.7, 3.0 + soft).rgb, k); }
          // Moss creeps in between the leaves along its edge.
          mossy = smoothstep(0.34, 0.52, vMoss + 0.35 * (moss.g - litter.g));
          diffuseColor.rgb *= mix(litter, moss * vec3(0.95, 0.92, 1.0), mossy);
          diffuseColor.a = 1.0 - smoothstep(3.6, 5.0, vFar);`).replace(`#include <normal_fragment_maps>`,`vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0; mapN.xy *= normalScale * (1.0 - mossy); normal = normalize(tbn * mapN);`)};let c=new B(t,this.floor);c.renderOrder=-5,c.visible=!1,this.sheet=c,this.ground.add(c);let l=new Float32Array(81e3),u=new Float32Array(81e3),d=new Float32Array(81e3),f=11,p=()=>(f=f*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<9e3;){let t=-1.75+3.5*p(),n=.45-3.6*p(),r=rM(t,n);if(eM(t,n)<.01||r<.3+.35*p())continue;let i=iM(t,n)-.004,a=p()*6.3,o=.006+.005*p(),s=.022+.034*p()**2,c=Math.cos(a)*o,f=Math.sin(a)*o,m=.6+.8*p();l.set([t-c,i,n-f,t+c,i,n+f,t+(p()-.5)*s*1.2,i+s,n+(p()-.5)*s*1.2],e*9),u.set([.05*m,.09*m,.012,.05*m,.09*m,.012,.3*m,.4*m,.05*m],e*9),d.set([0,1,.2,0,1,.2,0,1,.2],e++*9)}let m=new _o;m.setAttribute(`position`,new z(l,3)),m.setAttribute(`color`,new z(u,3)),m.setAttribute(`normal`,new z(d,3)),this.ground.add(new B(m,new ns({vertexColors:!0,side:2,toneMapped:!1})));let h=new Float32Array(104),g=new ed(1,1),_=new Float32Array(312),v=new Float32Array(416),y=[];for(let e=0;e<26;e++){let t=t=>{let n=Math.sin(e*91.7+t*47.3)*4375.5;return n-Math.floor(n)};h.set([t(1),t(2),t(3),t(4)],e*4);for(let t=0;t<4;t++)_.set([g.attributes.position.getX(t),g.attributes.position.getY(t),0],(e*4+t)*3),v.set(h.subarray(e*4,e*4+4),(e*4+t)*4);y.push(e*4,e*4+2,e*4+1,e*4+2,e*4+3,e*4+1)}let b=new _o;b.setIndex(y),b.setAttribute(`position`,new z(_,3)),b.setAttribute(`aWho`,new z(v,4)),this.motes=new B(b,new pd({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`attribute vec4 aWho; uniform float uTime; varying vec2 vQ; varying float vA;
        void main() { float t = uTime * (0.012 + 0.02 * aWho.w) + aWho.y, up = fract(t);
          vec3 c = vec3((aWho.x - 0.5) * 4.6 + 0.25 * sin(uTime * 0.3 + aWho.z * 20.0), 0.3 + 4.6 * up, -2.6 - 2.2 * aWho.z);
          vQ = position.xy * 2.0; vA = sin(3.1416 * up) * (0.6 + 0.4 * sin(uTime * 0.9 + aWho.w * 30.0));
          vec4 p = modelViewMatrix * vec4(c, 1.0); p.xy += position.xy * (0.035 + 0.075 * aWho.w); gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec2 vQ; varying float vA; void main() { gl_FragColor = vec4(1.0, 0.97, 0.72, 0.5 * vA * smoothstep(1.0, 0.7, length(vQ))); }`})),this.motes.frustumCulled=!1,this.motes.renderOrder=-4,this.ground.add(this.motes),this.group.add(this.ground),this.loaded=this.load()}async load(){let[e,t,n,r,i,a]=await Promise.all([xv(`leaves.jpg`),xv(`leaves-n.jpg`,!1),xv(`moss.jpg`),xv(`forest.jpg`),xv(`fern.webp`),fetch(`./places/fern.bin`).then(e=>e.arrayBuffer())]);this.floor.map=e,this.floor.normalMap=t,this.moss.value=n,this.floor.needsUpdate=!0,this.sheet.visible=!0,this.far.map=r,this.far.needsUpdate=!0;let[o,s]=new Uint32Array(a,0,2),c=new _o;c.setAttribute(`position`,new z(new Int16Array(a,8,o*3),3,!0)),c.setAttribute(`uv`,new z(new Uint16Array(a,8+o*6,o*2),2,!0)),c.setIndex(new z(new Uint16Array(a,8+o*10,s),1)),c.setAttribute(`normal`,new z(new Int8Array(a,8+o*10+s*2,o*3),3,!0)),i.flipY=!1;let l=new hd({map:i,alphaTest:.4,side:2,color:`#f6ffd0`,emissive:`#1c3a08`});for(let[e,t,n,r]of aM){let i=new B(c,l);i.position.set(e,iM(e,t)-.02,t),i.rotation.y=r,i.scale.setScalar(n),this.ferns.push(i),this.ground.add(i)}}update(e,t){this.ground.position.y=U.floor-t;let n=this.motes.material.uniforms.uTime.value+=e;this.ferns.forEach((e,t)=>{e.rotation.z=.025*Math.sin(n*.8+t*1.9),e.rotation.x=.02*Math.sin(n*.63+t)})}},sM=[[-.62,-1.95,.42,.085],[.95,-2.55,.55,.12],[1.42,-.8,.2,.03],[-1.2,-.5,.1,.018],[-.2,-2.1,.17,.022],[.62,-1.75,.09,.014],[-.75,-1.72,.07,.012],[-.4,-3.3,.45,.06]];function cM(e,t){let n=eM(e,t);if(n<-.07)return-.25;let r=1-Math.exp(-Math.max(0,n)/.16),i=.09*Ej(e*.9+4,t*.9+1)+.034*Ej(e*2.9,t*2.9+8)+.016*Ej(e*7.3+2,t*7.3)+.007*Ej(e*15,t*15);for(let[n,r,a,o]of sM){let s=Math.atan2(t-r,e-n),c=Math.hypot(e-n,t-r)/(a*(.8+.4*Ej(Math.cos(s)*1.4+n*9,Math.sin(s)*1.4+r*9)));c<2.5&&(i+=o*(.3*Math.exp(-(((c-1.05)/.42)**2))-Math.exp(-((c/.72)**4))))}return(.035+.05*Ej(e*2.3+7,t*2.3)+.01*Ej(e*12,t*12))*(1-r)+i*r}var lM=new I(-.78,.5,.38).normalize(),uM=class{group=new L;loaded;ground=new L;floor=new hd({color:new R(.92,.965,.89),vertexColors:!0,transparent:!0});far=new ns({toneMapped:!1});sheet;constructor(){let e=new B(new ed(9,14),this.far);e.position.set(0,1.72,-6),this.ground.add(e);let t=new ed(5.6,5.6,150,150).rotateX(-Math.PI/2).translate(0,0,-1.6),n=t.attributes.position,r=t.attributes.uv,i=new Float32Array(n.count*3),a=new I,o=new R,s=new Float32Array(n.count);for(let e=0;e<n.count;e++)n.setY(e,s[e]=cM(n.getX(e),n.getZ(e)));let c=(e,t)=>{let n=eM(e,t);a.set(cM(e-.03,t)-cM(e+.03,t),.06,cM(e,t-.03)-cM(e,t+.03)).normalize();let r=n<.03?.55:Math.max(0,a.dot(lM))/lM.y;return(.07+.9*Math.min(1.5,r)**1.7)*(n<0?.6:1-.5*Math.exp(-n/.04))};for(let e=0;e<n.count;e++){let t=n.getX(e),a=n.getZ(e),l=eM(t,a)<0?s[e]:0,u=Math.abs(t)>1&&a>-U.depth-.02;r.setXY(e,(t-(u?Math.sign(t)*l:0))/.9,(-a+(u?0:l*(a>-1?-1:1)))/.9);let d=c(t,a);o.setRGB(d,d*.99,d*.985).toArray(i,e*3)}t.setAttribute(`color`,new z(i,3)),t.computeVertexNormals();let l=t.index.array,u=[];for(let e=0;e<l.length;e+=3)[0,1,2].some(t=>eM(n.getX(l[e+t]),n.getZ(l[e+t]))>-.12)&&u.push(l[e],l[e+1],l[e+2]);t.setIndex(u),this.floor.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vFar;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFar = -position.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFar;`).replace(`#include <map_fragment>`,`float soft = smoothstep(2.3, 4.0, vFar);
          vec3 grain = mix(texture2D(map, vMapUv).rgb, textureLod(map, vMapUv, 2.0 + 5.0 * soft).rgb, min(1.0, soft * 3.0));
          diffuseColor.rgb *= grain;
          diffuseColor.a = 1.0 - smoothstep(2.9, 4.2, vFar);`)},this.sheet=new B(t,this.floor),this.sheet.renderOrder=-5,this.sheet.visible=!1,this.ground.add(this.sheet),this.ground.add(...this.stones()),this.group.add(this.ground),this.loaded=this.load()}stones(){let e=new wu(1,3),t=e.attributes.position,n=new I;for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e);let r=.72+.4*Ej(n.x*1.7+5+n.z,n.y*1.7+n.z*1.3)+.13*Ej(n.x*5+n.y*2,n.z*5+3);for(let[e,t,i,a]of[[.6,.7,.4,.62],[-.7,.4,.6,.66],[.1,.9,-.5,.6],[.9,-.1,-.4,.68],[-.5,.1,-.86,.66]])r=Math.min(r,a/Math.max(.05,n.x*e+n.y*t+n.z*i));n.multiplyScalar(r),t.setXYZ(e,n.x,n.y,n.z)}e.computeVertexNormals();let r=new rc(e,new pd({uniforms:{uSun:{value:lM}},vertexShader:`varying vec3 vN, vAt; varying float vUp; void main() { mat3 m = mat3(instanceMatrix); vN = normalize(m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vAt = position * 5.0 + instanceMatrix[3].xyz * 9.0; vec4 w = instanceMatrix * vec4(position, 1.0); vUp = position.y; gl_Position = projectionMatrix * modelViewMatrix * w; }`,fragmentShader:`uniform vec3 uSun; varying vec3 vN, vAt; varying float vUp;
        float h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
        void main() {
          vec3 b = vec3(n(vAt * 1.7), n(vAt * 1.7 + 31.0), n(vAt * 1.7 + 57.0)) - 0.5 + 0.6 * (vec3(n(vAt * 5.0), n(vAt * 5.0 + 31.0), n(vAt * 5.0 + 57.0)) - 0.5);
          float lit = max(0.0, dot(normalize(vN + 0.42 * b), uSun));
          vec3 c = vec3(0.60, 0.59, 0.575) * (0.86 + 0.28 * n(vAt * 2.6)) * (0.13 + 1.05 * lit);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}),190),i=new rc(new ed(1,1).rotateX(-Math.PI/2),new pd({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`varying vec2 vQ; void main() { vQ = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vQ; void main() { float w = vQ.x < 0.0 ? 1.0 : 1.0 - 0.45 * vQ.x; float d = length(vec2(vQ.x, vQ.y / w)); gl_FragColor = vec4(0.012, 0.011, 0.012, 0.62 * smoothstep(1.0, 0.3, d)); }`}),190),a=new fi,o=Math.atan2(lM.z,-lM.x),s=new I(0,1,0),c=new I,l=9,u=()=>(l=l*16807%0x7fffffff)/0x7fffffff,d=[[-1.33,-.75,.085],[1.28,-1.5,.12],[-.62,-2,.1],[.95,-2,.06],[1.24,.02,.05]];for(let e=0;e<190;e++){let[t,n,l]=d[e]??[0,0,0];if(!l){l=.011+.034*u()**3;do t=-2.1+4.2*u(),n=.4-3.3*u();while(eM(t,n)<l*1.1+.01||u()>.35+Math.exp(-eM(t,n)/.2))}let f=cM(t,n),p=Math.max(.02,l);a.position.set(t,f+l*.42,n),a.rotation.set((u()-.5)*.7,u()*6,(u()-.5)*.7),a.scale.set(l*(1+.45*u()),l*(.75+.3*u()),l*(.9+.3*u())),a.updateMatrix(),r.setMatrixAt(e,a.matrix);let m=1.7*l,h=t+Math.cos(o)*m*.5,g=n-Math.sin(o)*m*.5;c.set(cM(h-p,g)-cM(h+p,g),2*p,cM(h,g-p)-cM(h,g+p)).normalize(),a.position.set(h,cM(h,g)+.004,g),a.quaternion.setFromUnitVectors(s,c),a.rotateY(o),a.scale.set(m*1.9,1,l*1.9),a.updateMatrix(),i.setMatrixAt(e,a.matrix)}return i.renderOrder=-4.5,r.frustumCulled=i.frustumCulled=!1,[i,r]}async load(){let[e,t]=await Promise.all([xv(`dust.jpg`),xv(`moon.jpg`)]);this.floor.map=e,this.floor.needsUpdate=!0,this.far.map=t,this.far.needsUpdate=!0,this.sheet.visible=!0}update(e,t){this.ground.position.y=U.floor-t}};function dM(e,t){return eM(e,t)<-.05?-.25:.012*Ej(e*2.3+5,t*2.3)-.012}var fM=[{from:-2.6,to:2.7,high:3.25,tilt:.5,sag:.95,z:-3.3,bulbs:8},{from:-2.9,to:2.4,high:1.95,tilt:-.5,sag:.55,z:-3.75,bulbs:10}],pM=(e,t)=>[e.from+(e.to-e.from)*t,e.high+e.tilt*(t-.5)-e.sag*4*t*(1-t),e.z],mM=class{group=new L;loaded;ground=new L;floor=new hd({vertexColors:!0,transparent:!0});far=new ns({toneMapped:!1});sheet;lights;bulbs;constructor(){let e=new B(new ed(9,14),this.far);e.position.set(0,1.72,-6),this.ground.add(e);let t=new B(new ed(8,1.3),new pd({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vP; void main() {
        float y = vP.y + 0.65, cap = smoothstep(0.66, 0.73, y);
        vec3 c = mix(vec3(0.05, 0.035, 0.06), vec3(0.16, 0.09, 0.085), smoothstep(0.0, 0.7, y)) * (0.8 + 0.25 * sin(vP.x * 1.9 + 0.6));
        c = mix(c, vec3(0.34, 0.19, 0.15), cap);
        // Each bulb of the lower string lights a bit of it.
        c += vec3(0.30, 0.13, 0.035) * (0.55 + 0.45 * cos((vP.x + 2.635) * 11.855)) * smoothstep(0.25, 0.8, y);
        gl_FragColor = vec4(c, 1.0 - smoothstep(0.80, 0.88, y));
        #include <colorspace_fragment>
      }`}));t.position.set(0,.6,-4.4),t.renderOrder=-7,this.ground.add(t);let n=new ed(5.6,6.4,100,120).rotateX(-Math.PI/2).translate(0,0,-2),r=n.attributes.position,i=n.attributes.uv,a=new Float32Array(r.count*3),o=new R(`#ffdcb4`),s=new R(`#9a96ff`),c=new R,l=(e,t)=>{let n=.35+.65*Ej(e*.9+7,t*.8+3),r=eM(e,t);return c.copy(s).multiplyScalar(.55).lerp(o,n).multiplyScalar((.75+.65*n)*(r<0?.7:1-.45*Math.exp(-r/.05)))};for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getZ(e),o=dM(t,n),s=eM(t,n)<0?o:0,c=Math.abs(t)>1&&n>-U.depth-.02;r.setY(e,o),i.setXY(e,(t-(c?Math.sign(t)*s:0))/1.5,(-n+(c?0:s*(n>-1?-1:1)))/1.5),l(t,n).toArray(a,e*3)}n.setAttribute(`color`,new z(a,3)),n.computeVertexNormals();let u=n.index.array,d=[];for(let e=0;e<u.length;e+=3)[0,1,2].some(t=>eM(r.getX(u[e+t]),r.getZ(u[e+t]))>-.12)&&d.push(u[e],u[e+1],u[e+2]);n.setIndex(d),this.floor.normalScale.set(1.5,1.5),this.floor.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vFar;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFar = -position.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFar;`).replace(`#include <map_fragment>`,`float soft = smoothstep(2.4, 3.8, vFar);
          vec3 stone = mix(texture2D(map, vMapUv).rgb, textureLod(map, vMapUv, 3.0 + 4.0 * soft).rgb, min(1.0, soft * 4.0));
          diffuseColor.rgb *= mix(vec3(dot(stone, vec3(0.33))), stone, 0.45);
          diffuseColor.a = 1.0 - smoothstep(4.0, 4.6, vFar);`).replace(`#include <normal_fragment_maps>`,`vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0; mapN.xy *= normalScale * (1.0 - min(1.0, soft * 3.0)); normal = normalize(tbn * mapN);`)},this.sheet=new B(n,this.floor),this.sheet.renderOrder=-5,this.sheet.visible=!1,this.ground.add(this.sheet);let f=new rc(new wu(1,1),new hd,620),p=new fi,m=new R,h=[`#8c8a8c`,`#a5a09a`,`#6b6d75`,`#c9c4bb`,`#7d7068`],g=5,_=()=>(g=g*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<620;e++){let t=0,n=0,r=0;do t=-1.7+3.4*_(),n=.4-3.1*_(),r=eM(t,n);while(r<.012||_()>Math.exp(-(r-.012)/.1)+.12);let i=.014+.016*_();p.position.set(t,dM(t,n)+i*.25,n),p.rotation.set((_()-.5)*.9,_()*6,(_()-.5)*.9),p.scale.set(i*(1+.5*_()),i*(.55+.2*_()),i),p.updateMatrix(),f.setMatrixAt(e,p.matrix),m.set(h[Math.floor(_()*h.length)]),f.setColorAt(e,m.multiply(l(t,n)).multiplyScalar(.8))}this.ground.add(f);let v=[],y=[],b=[],x=[],S=[],C=[],w=[],T=[0,1,2,0,2,3];for(let e of fM){for(let t=0;t<e.bulbs;t++){let n=v.length/3;for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.push(...pM(e,(t+.5)/e.bulbs)),y.push(n,r),b.push(.86+.14*Ej(t*3.7,e.z*5),e.z<-3.5?.034:.016);w.push(...T.map(e=>n+e))}let t=x.length/3;for(let n=0;n<=48;n++){let[r,i,a]=pM(e,n/48);x.push(r,i-.024,a-.01,r,i+.024,a-.01),S.push(0,-1,0,1),n<48&&C.push(...[0,2,3,0,3,1].map(e=>t+n*2+e))}}let E=`uniform float uTime; vec3 sway(vec3 p) { return p + vec3(0.0, 0.012 * sin(uTime * 0.9 + p.x * 2.0), 0.0); }`,D={value:0},O=(e,t,n)=>{let r=new _o;return r.setIndex(n),r.setAttribute(`position`,new z(new Float32Array(e),3)),r.setAttribute(`aQ`,new z(new Float32Array(t),2)),r},ee=new B(O(x,S,C),new pd({transparent:!0,depthWrite:!1,uniforms:{uTime:D},vertexShader:`attribute vec2 aQ; ${E} varying float vV; void main() { vV = aQ.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(sway(position), 1.0); }`,fragmentShader:`varying float vV; void main() { gl_FragColor = vec4(0.06, 0.04, 0.07, 0.85 * smoothstep(1.0, 0.25, abs(vV))); }`}));this.lights=new pd({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uTime:D,uBulb:{value:null}},vertexShader:`attribute vec2 aQ, aOwn; ${E} varying vec2 vQ, vOwn;
        void main() { vQ = aQ; vOwn = aOwn;
          float a = 0.07 * sin(uTime * 1.1 + position.x * 3.1) + 0.05 * sin(position.x * 9.0);
          vec2 d = vec2(aQ.x * 0.5, aQ.y * 0.5 - 0.24); // from where it is held
          vec4 p = modelViewMatrix * vec4(sway(position), 1.0); p.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * d; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D uBulb; varying vec2 vQ, vOwn;
        vec4 bulb(vec2 p) { // colour and, in the other half of the picture, what it covers
          vec2 uv = p * vec2(4.0, 2.0) * 0.5 + 0.5; uv.y -= 0.085;
          if (uv.x < 0.01 || uv.x > 0.99 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
          return vec4(texture2D(uBulb, vec2(uv.x * 0.5, uv.y)).rgb, texture2D(uBulb, vec2(uv.x * 0.5 + 0.5, uv.y)).r); }
        void main() {
          vec4 c = bulb(vQ);
          for (int i = 0; i < 10; i++) { float a = float(i) * 2.4, r = vOwn.y * sqrt((float(i) + 1.0) / 10.0); c += bulb(vQ + r * vec2(cos(a), sin(a))); }
          c /= 11.0;
          float d = length(vQ - vec2(0.0, -0.22)), halo = pow(max(0.0, 1.0 - d / 0.78), 2.4);
          gl_FragColor = vec4((c.rgb * 1.12 + vec3(1.0, 0.50, 0.17) * 0.42 * halo) * vOwn.x, c.a); }`});let k=O(v,y,w);k.setAttribute(`aOwn`,new z(new Float32Array(b),2)),this.bulbs=new B(k,this.lights),this.bulbs.visible=!1,ee.frustumCulled=this.bulbs.frustumCulled=!1,ee.renderOrder=-4.5,this.bulbs.renderOrder=-4,this.ground.add(ee,this.bulbs),this.group.add(this.ground),this.loaded=this.load()}async load(){let[e,t,n,r]=await Promise.all([xv(`pebbles.jpg`),xv(`pebbles-n.jpg`,!1),xv(`city.jpg`),xv(`bulb.jpg`,!1)]);this.floor.map=e,this.floor.normalMap=t,this.floor.needsUpdate=!0,this.far.map=n,this.far.needsUpdate=!0,this.lights.uniforms.uBulb.value=r,this.sheet.visible=this.bulbs.visible=!0}update(e,t){this.ground.position.y=U.floor-t,this.lights.uniforms.uTime.value+=e}},hM=[[.29,-.205,.125],[.39,0,.135],[.29,.205,.125]],gM=1,_M=`#3a1436`,vM=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25};function yM(e,t,n){let r=.15+.05*Math.min(1,Math.max(0,-e/1.7)),i=vM(e>0?Math.hypot(e,t,n)-.15:Math.hypot(Math.max(0,-1.7-e),t,n)-r,(Math.hypot((e-.1)/.27,t/.29,n/.2)-1)*.2,.13);for(let[r,a,o]of hM)i=vM(i,Math.hypot((e-r)*.92,t-a,(n+.005)*1.02)-o,.035);return i}var bM=[[.1,0,-.175,.1,.115,.045],[.045,-.085,-.163,.075,.075,.045],[.045,.085,-.163,.075,.075,.045],...hM.map(([e,t,n])=>[e+.02,t*1.02,-n*.93,.066,.056,.032])],xM=`
uniform float uBend, uInk, uLong; varying vec3 vP, vN, vW; varying float vOpen;
#ifdef COAT
attribute float open;
#endif
void main() {
  vec3 at = position;
#ifdef COAT
  at.x -= uLong * max(0.0, -0.6 - at.x) / 1.1; // the leg, as long as it has to be
#endif
  vP = at; vOpen = 1.0;
#ifdef COAT
  vOpen = open;
#endif
  vec4 w = modelMatrix * vec4(at, 1.0); vec3 n = normalize(mat3(modelMatrix) * (normal / vec3(dot(modelMatrix[0].xyz, modelMatrix[0].xyz), dot(modelMatrix[1].xyz, modelMatrix[1].xyz), dot(modelMatrix[2].xyz, modelMatrix[2].xyz))));
#ifdef COAT
  float arm = max(0.0, -0.1 - position.x);
  w.xyz += mat3(modelMatrix) * vec3(0.0, 0.0, uBend * arm * arm / (0.25 + arm)); // the wrist
#endif
  w.xyz += n * uInk; vN = n; vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,SM=`
uniform vec3 uTone; varying vec3 vP, vN, vW; varying float vOpen;
float edge(float at, float v) { float w = fwidth(v) + 1e-4; return smoothstep(at - w, at + w, v); }
void main() {
  vec3 c = uTone;
#ifdef COAT
  // Three dark bands round an orange leg, pointed at their ends, and a white sock with a wavy top.
  float a = atan(vP.y, vP.z), band = abs(fract((vP.x + 0.02 * cos(a * 2.0)) / 0.3) - 0.5);
  c = mix(vec3(1.0, 0.52, 0.11), vec3(0.80, 0.25, 0.04), 1.0 - edge(0.17, band));
  c = mix(c, vec3(1.0, 0.96, 0.90), edge(-0.16, vP.x + 0.03 * sin(a * 6.0)));
#endif
  vec3 n = normalize(vN), sun = normalize(vec3(-0.25, 0.8, 0.55));
  c *= mix(vec3(0.76, 0.66, 0.84), vec3(1.0), edge(-0.05, dot(n, sun)));
#ifdef COAT
  c = mix(vec3(0.042, 0.007, 0.037), c, edge(0.42, vOpen)); // ink in the folds between the toes
#endif
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,CM={value:0},wM={value:0},TM=(e,t=!1)=>new pd({uniforms:{uBend:CM,uLong:wM,uInk:{value:0},uTone:{value:e}},defines:t?{COAT:1}:{},vertexShader:xM,fragmentShader:SM}),EM=(e,t=!1)=>new pd({side:1,uniforms:{uBend:CM,uLong:wM,uInk:{value:e}},defines:t?{COAT:1}:{},vertexShader:xM,fragmentShader:`void main() { gl_FragColor = vec4(0.227, 0.078, 0.212, 1.0); }`}),eN=class{group=new L;point=new I;claw;constructor(){let e=function(){let{at:e,pos:t,nor:n}=function(e){let t=[-1.78,-.42,-.36],[n,r,i]=[99,35,30],a=(e,t,i)=>e+n*(t+r*i),o=new Float32Array(n*r*i),s=new Int32Array(n*r*i).fill(-1);for(let s=0;s<i;s++)for(let i=0;i<r;i++)for(let r=0;r<n;r++)o[a(r,i,s)]=yM(t[0]+r*e,t[1]+i*e,t[2]+s*e);let c=[],l=[],u=[];for(let u=0;u<i-1;u++)for(let i=0;i<r-1;i++)for(let r=0;r<n-1;r++){let n=0,d=0,f=0,p=0,m=(e,t)=>{let s=o[a(r+e[0],i+e[1],u+e[2])],c=o[a(r+t[0],i+t[1],u+t[2])];if(s<0==c<0)return;let l=s/(s-c);n+=e[0]+(t[0]-e[0])*l,d+=e[1]+(t[1]-e[1])*l,f+=e[2]+(t[2]-e[2])*l,p++};for(let e of[0,1])for(let t of[0,1])m([0,e,t],[1,e,t]),m([e,0,t],[e,1,t]),m([e,t,0],[e,t,1]);if(!p)continue;let h=t[0]+(r+n/p)*e,g=t[1]+(i+d/p)*e,_=t[2]+(u+f/p)*e,v=.004,y=new I(yM(h+v,g,_)-yM(h-v,g,_),yM(h,g+v,_)-yM(h,g-v,_),yM(h,g,_+v)-yM(h,g,_-v)).normalize();s[a(r,i,u)]=c.length/3,c.push(h,g,_),l.push(y.x,y.y,y.z)}let d=(e,t,n,r,i)=>{Math.min(e,t,n,r)<0||(i?u.push(e,n,t,e,r,n):u.push(e,t,n,e,n,r))};for(let e=1;e<i-1;e++)for(let t=1;t<r-1;t++)for(let r=1;r<n-1;r++){let n=o[a(r,t,e)]<0,i=(n,i,o)=>s[a(r-n,t-i,e-o)];n!==o[a(r+1,t,e)]<0&&d(i(0,0,0),i(0,1,0),i(0,1,1),i(0,0,1),!n),n!==o[a(r,t+1,e)]<0&&d(i(0,0,0),i(0,0,1),i(1,0,1),i(1,0,0),!n),n!==o[a(r,t,e+1)]<0&&d(i(0,0,0),i(1,0,0),i(1,1,0),i(0,1,0),!n)}return{at:u,pos:c,nor:l}}(.024),r=new _o;return r.setIndex(e),r.setAttribute(`position`,new z(new Float32Array(t),3)),r.setAttribute(`normal`,new z(new Float32Array(n),3)),r.setAttribute(`open`,new z(new Float32Array(t.length/3).map((e,r)=>{let[i,a,o]=[t[3*r],t[3*r+1],t[3*r+2]];return i<.18?1:Math.min(1,Math.max(0,yM(i+n[3*r]*.05,a+n[3*r+1]*.05,o+n[3*r+2]*.05)/.05))}),1)),r}(),t=EM(.017,!0),n=EM(.011),r=(e,t,n)=>{let r=new L;return r.add(new B(e,t),new B(e,n)),r},i=r(e,TM(new I,!0),t);this.group.add(i);let a=new B(e,new ns({color:_M,colorWrite:!1,depthWrite:!1}));a.castShadow=!0,this.group.add(a);let o=TM(new I(1,.3,.42)),s=new rd(1,28,20),c=TM(new I(1,.98,.9));for(let[e,t,n,r,i,a]of bM){let c=new B(s,o);c.position.set(e,t,n),c.scale.set(r,i,a),this.group.add(c)}let[l,u,d]=hM[gM];this.claw=r(function(e){let t=new il([new I(-.05,0,.02),new I(.05*e,0,.015),new I(.12*e,0,-.03),new I(.15*e,0,-.1*e)]),n=new ad(t,16,.042,12),r=n.attributes.position,i=new I;for(let e=0;e<r.count;e++){let n=Math.floor(e/13)/16,a=(1-n)**.7;t.getPointAt(n,i),r.setXYZ(e,i.x+(r.getX(e)-i.x)*a,i.y+(r.getY(e)-i.y)*a,i.z+(r.getZ(e)-i.z)*a)}return n.computeVertexNormals(),n}(1.35),c,n),this.claw.position.set(l+d,u,0),this.group.add(this.claw),this.point.set(l+d+.2025,u,-.135),this.group.traverse(e=>{e.frustumCulled=!1})}unsheathe(e){let[t,,n]=hM[gM];this.claw.position.x=t+n-(1-e)*.24,this.claw.visible=e>.02,this.claw.scale.setScalar(.4+.6*e)}bend(e){CM.value=e}reach(e){wM.value=e}},tN=.7,nN=2,rN=2.2,iN=2.5500000000000003,aN=3.0500000000000003,oN=Cv+.05,sN=1.35,cN=1.7,lN=3.15,uN=3.55,dN=3.8,fN=5.55,pN=.72,mN=9,hN=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},gN=new I,_N=new I,vN=new I,yN=new I,bN=new I,xN=new F,SN=new br,CN=new ur,wN=new I,TN=class{group=new L;leaves;paw=new eN;piece;time=-1;fallen=0;cues=[];cut=0;open=!1;look=0;wind=0;blown=0;fly=[];constructor(){let e=new ns({color:`#ffffff`,transparent:!0,opacity:.13,depthWrite:!1}),t=new ns({color:`#f1fffb`,side:2});this.piece=new B(new yc(cy.r*.97,cy.r*.97,.022,48),[t,e,e]),this.piece.renderOrder=5,this.group.add(this.paw.group,this.piece),this.paw.group.scale.setScalar(pN),this.group.visible=!1;let n=new vl;n.moveTo(-.5,0),n.quadraticCurveTo(-.1,.36,.42,.02),n.lineTo(.62,.03),n.lineTo(.62,-.02),n.lineTo(.42,-.02),n.quadraticCurveTo(-.1,-.32,-.5,0);let r=new nd(n,8),i=r.attributes.position;for(let e=0;e<i.count;e++)i.setZ(e,.5*i.getY(e)**2+.12*i.getX(e)**2);r.computeVertexNormals(),this.leaves=new rc(r,new hd({side:2}),mN);let a=[`#e0852b`,`#c9a227`,`#7fa83a`,`#d2592a`,`#a8b23c`];for(let e=0;e<mN;e++)this.leaves.setColorAt(e,new R(a[e%a.length])),this.fly.push({t:1,long:1,y:0,z:0,turn:0,size:0});this.leaves.castShadow=!0,this.leaves.frustumCulled=!1,this.leaves.visible=!1}get playing(){return this.time>=0||this.hunt>=0}hunt=-1;prey=new I;claw=new I;pounce(){this.open&&!this.playing&&(this.hunt=0,this.cues=[`meow`],this.group.visible=this.paw.group.visible=!0,this.piece.visible=!1)}stalk(e,t){let n=this.hunt,r=this.hunt=n+e,{paw:i,prey:a}=this;r<nN&&a.lerp(gN.copy(t).setY(Math.min(t.y,cy.y)),n===0?1:1-Math.exp(-e*7));let o=_N.set(-Sv(cy.z),cy.y,cy.z),s=hN(.25,tN,r)*(1-hN(2.6700000000000004,aN,r)),c=hN(nN,rN,r)*(1-hN(iN,aN,r)),l=hN(.49999999999999994,tN,r)*(1-hN(1.95,2.05,r)),u=hN(1.68,1.96,r)*(1-hN(nN,2.08,r)),d=vN.subVectors(a,o),f=d.length(),p=-.5+(Math.min(.8,f-.45)+.5-.2*u+.05*Math.sin(r*5)*l)*s;d.divideScalar(f),d.y+=(.12+.08*Math.sin(r*8.5))*l,d.z+=.1*Math.sin(r*6.3)*l,d.normalize(),this.claw.copy(o).addScaledVector(d,p+(f-p)*c);let m=yN.set(0,1,0).cross(d).normalize(),h=bN.crossVectors(d,m);i.group.quaternion.setFromRotationMatrix(CN.makeBasis(d,m,h)),i.unsheathe(hN(tN,1.1,r)),i.bend(0),i.reach(3.4),i.group.position.copy(this.claw).sub(_N.copy(i.point).multiplyScalar(pN).applyQuaternion(i.group.quaternion)),n<rN&&r>=rN&&this.cues.push(this.claw.distanceTo(t)<oN?`hit`:`miss`),r>aN&&(this.hunt=-1,this.group.visible=!1)}start(){this.paw.reach(0),this.time=0,this.cut=0,this.open=!1,this.fallen=0,this.cues=[`meow`],this.group.visible=this.paw.group.visible=!0}stop(){this.time=this.hunt=-1,this.cut=0,this.open=!1,this.group.visible=!1,this.cues=[]}heard(){return this.cues.shift()}update(e,t){let n=this.time;this.hunt>=0&&e>0&&this.stalk(e,t),n>=0&&this.play(this.time=n+e,n,e),this.look+=(+(n>=0&&this.time<5.25)-this.look)*(1-Math.exp(-e*3)),!this.playing&&this.look<.002&&(this.look=0),this.blow(e)}play(e,t,n){((n,r)=>{t<n&&e>=n&&this.cues.push(r)})(sN,`scratch`),this.cut=Math.min(1,Math.max(0,(e-sN)/cN));let r=-Sv(cy.z)*.99,{paw:i,piece:a}=this,o=Math.PI/2-this.cut*2*Math.PI,s=hN(3.05,3.25,e),c=hN(3.25,uN,e)*(1-hN(3.5999999999999996,3.9,e)),l=hN(dN,4.1,e)*(1-hN(5,5.25,e)),u=cy.r*(1-.35*s)*(1-hN(uN,dN,e)),d=1-hN(.4,1.3,e)+hN(5.1499999999999995,fN,e),f=gN.set(r-.012-.26*c+.5*l-1.5*d,cy.y+Math.sin(o)*u+.12*d,cy.z+Math.cos(o)*u),p=hN(sN,1.55,e)*(1-hN(3.05-.1,3.05,e)),m=Math.sin((e-dN)*13)*l;if(SN.set(-2.35+.05*Math.sin(e*21)*p-.5*l,(.1-.1*Math.cos(o)*p)*(1-l),-.2+.16*Math.sin(o)*p-.3*c+(.3+.22*m)*l,`YZX`),i.group.quaternion.setFromEuler(SN),i.unsheathe(hN(1,sN,e)*(1-hN(3.5999999999999996,dN,e))),i.bend(.1+.2*c+.06*Math.sin(o)*p),i.group.position.copy(f).sub(_N.copy(i.point).multiplyScalar(pN).applyQuaternion(i.group.quaternion)),e>=lN&&!this.open&&(this.open=!0),a.visible=this.open,e<uN)a.position.set(r-.26*c,cy.y-.04*c,cy.z),a.rotation.set(0,0,Math.PI/2-.5*c);else{let e=U.floor-sy.deep+.014;this.fallen+=11*n,a.position.y-=this.fallen*n,a.position.x-=.14*n,a.rotation.z=Math.max(0,a.rotation.z-n*2.6),a.position.y<e&&(this.fallen>1&&this.cues.push(`clink`),a.position.y=e,this.fallen=this.fallen>1?-this.fallen*.16:0)}e>fN&&!this.fallen&&(this.time=-1,this.group.visible=!1)}blow(e){this.leaves.visible=this.wind>0||this.fly.some(e=>e.t<1),this.leaves.visible&&(this.blown-=e,this.fly.forEach((t,n)=>{t.t>=1&&this.wind>.3&&this.blown<=0&&(this.blown=.5+Math.random()*.9,Object.assign(t,{t:0,long:2.6+Math.random()*1.6,y:.5*(Math.random()-.35),z:.9*(Math.random()-.45),turn:Math.random()*6,size:.095+Math.random()*.05})),t.t<1&&(t.t=Math.min(1,t.t+e/t.long));let r=t.t,i=t.turn,a=-1+1.95*r;gN.set(a,cy.y+t.y*r*2+.09*Math.sin(r*11+i)-.75*r*r,cy.z+t.z*r+.08*Math.cos(r*8+i)),xN.setFromEuler(SN.set(i+r*9,i*2+r*6,r*13+i,`XYZ`));let o=t.t<1?t.size*hN(0,.08,r)*(1-hN(.86,1,r)):0;this.leaves.setMatrixAt(n,CN.compose(gN,xN,wN.setScalar(o)))}),this.leaves.instanceMatrix.needsUpdate=!0)}},EN=.05,eP=56,tP=-Sv(ay.mid)+.005,nP=ay.tip-tP,rP=.14,iP=31,aP=6.5,oP=class{group=new L;edge=new V({roughness:.5});board;rest;dent=0;speed=0;at=0;flat=!0;under=0;constructor(){let e=new gc(nP,EN,2*ay.z,eP,1,2).translate(tP+nP/2,-.025,0),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e)-(ay.tip-rP);n>0&&t.setZ(e,t.getZ(e)*(ay.z-rP+Math.sqrt(Math.max(0,rP**2-n**2)))/ay.z)}e.clearGroups();let[n,r]=[24,672];e.addGroup(0,n,0),e.addGroup(n,r,1),e.addGroup(n+r,e.index.count-n-r,0),this.rest=new Float32Array(t.array);let i=new V({map:function(){let e=document.createElement(`canvas`),t=e.width=1024,n=e.height=580,r=e.getContext(`2d`);r.fillStyle=`#e9f3f6`,r.fillRect(0,0,t,n),r.fillStyle=`#8fd0e2`,r.fillRect(0,46,t,n-92),r.fillStyle=`#ffffff`;for(let e of[.8,.86,.92])r.fillRect(t*e,46,t*.022,n-92);let i=11,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<26e3;e++){r.fillStyle=a()<.5?`rgba(20,70,95,${a()*.2})`:`rgba(255,255,255,${a()*.3})`;let e=1+a()*1.6;r.fillRect(a()*t,46+a()*(n-92),e,e)}let o=new fc(e);return o.colorSpace=gt,o.anisotropy=8,o}(),roughness:.9});this.board=new B(e,[this.edge,i]);let a=new V({color:`#d5dae3`,roughness:.3,metalness:.75,envMapIntensity:2.4}),o=ay.stand+sy.deep,s=new B(t8([new yc(.045,.045,2*ay.z+.1,20).rotateX(Math.PI/2).translate(ay.root,-.095,0),...[-1,1].map(e=>new yc(.03,.03,o,14).translate(ay.root,-.095-o/2,e*(ay.z-.02))),...[.018,-.068].map(e=>new gc(.13,.036,2*ay.z+.06).translate(tP+.065,e,0))]),a);this.group.add(this.board,s);for(let e of this.group.children)e.castShadow=e.receiveShadow=!0;this.group.position.z=ay.mid,this.group.visible=!1}setColour(e){this.edge.color.set(e)}dip(e){return this.dent*oy(e,this.at)}update(e,t,n,r){if(!this.group.visible)return;if(this.under=r?Math.min(1,this.under+n*.45):0,this.group.position.y=U.floor+ay.stand-this.under,t>0)this.speed=n>0?Math.max(-4,Math.min(4,(t-this.dent)/n)):0,this.dent=t,this.at=e;else{let e=Math.max(1,Math.ceil(n/.004)),t=n/e;for(let n=0;n<e;n++)this.speed-=(this.dent*iP**2+this.speed*2*aP)*t,this.dent+=this.speed*t}let i=Math.abs(this.dent)<8e-4&&Math.abs(this.speed)<.02;if(i&&this.flat)return;this.flat=i;let{geometry:a}=this.board,o=a.attributes.position,{rest:s}=this;for(let e=0;e<o.count;e++)o.setY(e,s[3*e+1]-(i?0:this.dent*oy(s[3*e],this.at)));o.needsUpdate=!0,a.computeVertexNormals()}},sP=`
float studioPanel(vec3 d, vec3 c, vec3 u, vec3 v, vec2 hs, float f) {
  float z = dot(d, c);
  if (z <= 0.02) return 0.0;
  vec2 q = abs(vec2(dot(d, u), dot(d, v)) / z) - hs + 0.09;
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.09;
  return 1.0 - smoothstep(-f, f, sd);
}
vec3 studio(vec3 d, float f) {
  vec3 wall = mix(vec3(0.42, 0.34, 0.55), vec3(0.80, 0.72, 0.95), smoothstep(-0.7, 0.9, d.y));
  wall *= 0.75 + 0.25 * d.z;
  // Key: a big softbox, high on the left, in front.
  vec3 c = normalize(vec3(-0.80, 0.66, 0.30));
  vec3 u = normalize(cross(vec3(0.0, 1.0, 0.0), c));
  vec3 v = cross(c, u);
  float key = studioPanel(d, c, u, v, vec2(0.34, 0.46), f);
  // A soft gradient across the diffuser, so the highlight is not a flat sticker.
  float fall = 0.25 + 0.75 * smoothstep(-0.55, 0.45, dot(d, v) / max(dot(d, c), 0.1));
  vec3 col = wall + vec3(1.0, 0.95, 0.88) * 9.0 * key * fall;
  // Strip light, right and slightly behind.
  c = normalize(vec3(0.94, 0.12, -0.10));
  u = normalize(cross(vec3(0.0, 1.0, 0.0), c));
  v = cross(c, u);
  col += vec3(0.86, 0.95, 1.0) * 5.0 * studioPanel(d, c, u, v, vec2(0.10, 0.85), f);
  // Overhead panel.
  c = vec3(0.0, 1.0, 0.0);
  col += vec3(1.0, 0.98, 0.95) * 2.6 * studioPanel(d, c, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vec2(0.62, 0.16), f * 2.2);
  // Warm bounce from the floor.
  col += vec3(0.6, 0.3, 0.1) * smoothstep(-0.2, -1.0, d.y);
  return col;
}
`,cP={...s6.find(e=>e.id===`gold`),a:`#ffc21f`,b:`#ffc21f`,seam:`#8a4b00`,metal:.25},lP=new I,uP=Math.tan(Math.PI/10),dP=new I(0,0,40),fP=.33,pP={cat:1.3,wind:.4},mP=class{renderer;ball;hoop;room=new nj;confetti=new _O;fire=new tk;ice=new vj;weather=new aA;prizes=new iD;rail=new L;plank_=null;cat_=null;rescue_=null;cracks_=null;water_=null;places={};tank=new cj;outside=0;outsideGoal=0;world;scene=new bi;camera=new ip;width=1;height=1;base=U.floor;clear=0;get roomy(){return Math.max(1,(tj-this.base)/(1-(this.clear+6)/this.height)/(U.top-this.base))}lift=0;liftGoal=0;slide=0;slideGoal=0;maxRatio;sharpest;ratio;slowFrames=0;fastFrames=0;lined=0;shake=new I;shakeVel=new I;tilt=new P;ballPos=new I;ballRot=new F;constructor(e,t,n){this.world=t,this.renderer=new S0({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`,stencil:!1}),this.renderer.debug.checkShaderErrors=!1,this.renderer.toneMapping=7,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.maxRatio=n??Math.min(2,window.devicePixelRatio||1),this.ratio=this.sharpest=this.maxRatio,this.scene.background=new R(`#6418de`),this.scene.environment=function(e){let t=new bi,n=new pd({side:1,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`${sP} varying vec3 vDir; void main(){ gl_FragColor = vec4(studio(normalize(vDir), 0.05), 1.0); }`}),r=new B(new rd(10,48,24),n);t.add(r);let i=new nh(e),a=i.fromScene(t,0,.1,100).texture;return i.dispose(),r.geometry.dispose(),n.dispose(),a}(this.renderer),this.scene.environmentIntensity=.22;let r=new lp(`#ffffff`,1.9);r.position.set(-.7,5.2,2.9),r.target.position.set(0,0,-1.1),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.radius=5,r.shadow.normalBias=.03,Object.assign(r.shadow.camera,{left:-1.9,right:1.9,top:2.8,bottom:-2.8,near:.5,far:11}),this.scene.add(r,r.target,new up(`#f4eaff`,1.45)),this.ball=new vE(this.renderer),this.hoop=new fk(t.net),this.scene.add(this.room.group,this.ball.group,this.hoop.group,this.confetti.mesh,this.fire.mesh,this.fire.embers,this.fire.light,this.ice.group,this.tank.group,this.prizes.group),this.hoop.hang(this.ice.lid),this.hoop.hang(this.ice.icicles),this.weather.frostPhoto=this.ice.frost,this.ball.material.emissiveIntensity=0;let i=new V({color:`#d9dbe3`,roughness:.45,metalness:.35});for(let e of[.3,.62]){let t=new B(new gc(2.12,.05,.05),i);t.position.set(0,e,-U.depth+.045),t.castShadow=t.receiveShadow=!0,this.rail.add(t)}this.rail.visible=!1,this.scene.add(this.rail)}add(e,...t){return this.scene.add(e.group,...t),e}get plank(){return this.plank_||(this.plank_=this.add(new oP),this.plank_.setColour(this.button)),this.plank_}get water(){return this.water_??=this.add(new _A)}get cracks(){return this.cracks_??=this.add(new hj)}get cat(){return this.cat_||(this.cat_=new TN,this.add(this.cat_,this.cat_.leaves)),this.cat_}get catHere(){return this.cat_}get rescue(){return this.rescue_||(this.rescue_=this.add(new dO),this.rescue_.onCue=(e,t)=>this.onRescueCue(e,t)),this.rescue_}get rescueHere(){return this.rescue_}onRescueCue=()=>{};prepare(...e){return Promise.all(e.map(e=>this.renderer.compileAsync(e,this.camera,this.scene)))}async ready(){let e=[this.arriving,this.prepare(...this.scene.children.filter(e=>e.visible))];await Promise.race([Promise.all(e),new Promise(e=>setTimeout(e,1800))]).catch(()=>{})}touch=null;async warmUp(e){let t=[()=>[this.water.group],()=>[this.plank.group],()=>[this.tank.group],()=>[this.cracks.group],()=>[this.cat.group],()=>[this.cat.leaves],()=>this.rescue.group.children,()=>(this.room.setSea(null),[])],n=async()=>{do await new Promise(e=>setTimeout(e,220));while(!e())};for(let e of t){await n();let t=e();await this.prepare(...t);for(let e of[...t])await n(),await new Promise(t=>{this.touch={part:e,done:t}})}await n(),this.preparePower()}drawTouched(){if(!this.touch)return;let{part:e,done:t}=this.touch,{renderer:n}=this,r=[];this.touch=null;let i=(e,t)=>{r.push([e,e.visible,e.frustumCulled]),e.visible=t,t&&(e.frustumCulled=!1)};if(e.traverse(e=>i(e,!0)),e.parent&&e.parent!==this.scene&&!e.parent.visible){for(let t of e.parent.children)t!==e&&i(t,!1);i(e.parent,!0)}n.setScissor(0,0,1,1),n.setScissorTest(!0),n.render(this.scene,this.camera),n.setScissorTest(!1);for(let[e,t,n]of r)e.visible=t,e.frustumCulled=n;t()}dress(e){this.setBall(e.ball),this.setHoop(e.hoop),this.setTheme(e.theme,e.floor),this.room.setGlass(pv.find(t=>t.id===e.glass)??pv[0]),this.setFlame(ov(e.flame)),this.setBoard(e.board),this.solid=hv.find(t=>t.id===e.wall)?.solid??!1,this.setPlace(e.place)}setPlace(e){if(e===this.place){this.showPlace(this.shown);return}if(this.place=e,this.arriving=null,!mv.find(t=>t.id===e)?.view.length){this.showPlace(`none`);return}if(this.arrived.has(e)){this.showPlace(e);return}let t=this.places[e];t||(t=this.places[e]=this.add(e===`forest`?new oM:e===`roof`?new mM:e===`moon`?new uM:new nM),t.group.visible=!1),this.arriving=t.loaded.then(()=>this.prepare(t.group)).then(()=>{this.arrived.add(e),this.place===e&&this.showPlace(e)},()=>{this.scene.remove(t.group),delete this.places[e],this.place===e&&(this.place=``)})}showPlace(e){let t=mv.find(t=>t.id===e)?.view??[],n=t.length>0;this.shown=e;for(let[t,n]of Object.entries(this.places))n.group.visible=t===e;this.tank.table.visible=!n,this.room.setPlace(n?t:null,this.solid)}place=`none`;shown=`none`;solid=!1;arriving=null;arrived=new Set;setBoard(e){let t=gv.find(t=>t.id===e)??gv[0];this.hoop.setBoard(t),this.room.setBoard(t)}setBall(e){let t=s6.find(t=>t.id===e)??s6[0];this.ball.setDesign(t),this.room.setBall(t.a)}setHoop(e){this.hoop.setDesign(c6.find(t=>t.id===e)??c6[0])}gild(e){e!==this.gilded&&this.ball.gild(this.gilded=e,cP)}powerReady=!1;gilded=!1;showPrizes(e,t){this.prizes.update(e,t)}preparePower(){if(this.powerReady)return;this.powerReady=!0,this.gilded=null,this.gild(!1),this.prizes.prepare();let{cat:e,rescue:t}=this;this.weather.prepare(this.renderer,this.camera),this.ball.gild(!0,s6[0]),e.leaves.visible=!0;for(let n of[...this.prizes.group.children,e.group,t.group,...t.group.children])n.visible=!0;this.renderer.compile(this.scene,this.camera);for(let e of this.prizes.group.children)e.visible=!1;t.stop(),e.stop(),e.leaves.visible=!1,this.gilded=null,this.gild(!1)}splash(e){this.water_?.splash(e.x,e.z),this.fire.goal=0}setRail(e){this.rail.visible=e}setCase(e){let t=e===`water`;(t||this.plank_)&&(this.plank.group.visible=this.water.group.visible=t),e===`court`?this.cracks.reset():this.cracks_?.reset(),this.outsideGoal=+!!e,e&&(this.tank.group.visible=!0,sy.foot=t?sy.deep:sy.shallow),this.room.setSea(t),this.fallen=null,this.room.collapse(!1),this.hoop.fall(null)}smash(e){this.cracks.smash(e),this.fallen=0,this.shakeVel.y-=3}fallen=null;onCrash=()=>{};comeDown(e){if(this.fallen===null)return;let t=this.fallen,n=this.fallen+=e,r=this.hoop.lands;t<r&&n>=r&&(this.shakeVel.y-=5,this.onCrash()),this.hoop.fall(n),this.room.collapse(!0,Math.min(1,Math.max(0,n-.1)/.95)**2)}setFlame(e){this.fire.setFlame(e),this.ball.material.emissive.set(e.body)}setTheme(e,t){let n=uv.find(t=>t.id===e)??uv[0],r=dv.find(e=>e.id===t)??dv[0];`${n.id} ${r.id}`!==this.theme&&(this.theme=`${n.id} ${r.id}`,this.room.setTheme(n,r),this.button=n.button,this.plank_?.setColour(n.button),this.tank.setColours(n.out[1],n.out[2]),function(e){let t=document.documentElement.style;for(let[n,r]of Object.entries({deep:e.panel,shade:e.shade,button:e.button,edge:e.edge,ink:e.out[2]}))t.setProperty(`--${n}`,r);document.querySelector(`meta[name=theme-color]`)?.setAttribute(`content`,e.wall[0])}(n))}theme=``;button=`#ffffff`;portraits(e){let{pictures:t}=this,n=s6.filter(n=>e.includes(n.id)&&!(n.id in t));if(!n.length)return t;let{renderer:r}=this,i=new vE(r,512),a=new bi;a.background=new R(`#3d1090`),a.environment=this.scene.environment,a.environmentIntensity=this.scene.environmentIntensity;let o=new lp(`#ffffff`,1.9);o.position.set(-1.2,2.6,2.4),a.add(i.group,o,new up(`#f4eaff`,1.45));let s=new sp(-Cv,Cv,Cv,-Cv,0,4);s.position.z=2;let c=new F().setFromEuler(new br(.35,.5,.25)),l=document.createElement(`canvas`);l.width=l.height=168;let u=l.getContext(`2d`),d=r.getPixelRatio(),f=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!1,r.setPixelRatio(1),r.setSize(168,168,!1);for(let e of n)i.setDesign(e),i.update(lP,c,0),r.render(a,s),u.drawImage(r.domElement,0,0,168,168),t[e.id]=l.toDataURL(`image/jpeg`,.9);return r.shadowMap.autoUpdate=f,r.setPixelRatio(d),i.dispose(),this.resize(this.width,this.height),t}pictures={};toyroom=null;get toys(){let e=this.toyroom??=new eE(this.renderer,this.scene.environment),{wall:t,panel:n}=uv.find(e=>e.id===this.theme.split(` `)[0])??uv[0];return e.paint(t[1],t[0],n),e.resize(this.width/this.height),e}toyPictures(e){let{toys:t,renderer:n}=this,r=document.createElement(`canvas`);r.width=320,r.height=340;let i={},a=n.getPixelRatio();n.setPixelRatio(1),n.setSize(320,340,!1);for(let{id:a}of y4)e.includes(a)&&(t.open(a),t.serve(.7,1,!0),t.settle(),t.resize(320/340),t.render(),r.getContext(`2d`).drawImage(n.domElement,0,0),i[a]=r.toDataURL(`image/jpeg`,.88));return t.close(),n.setPixelRatio(a),this.resize(this.width,this.height),i}cover(e,t=!1,n=!1){let r=e/this.height*(U.top-this.base)*this.roomy;this.liftGoal=Math.max(0,Math.min(r,-.85-this.base)),this.slideGoal=n?r-this.liftGoal:0,t&&(this.lift=this.liftGoal,this.slide=this.slideGoal)}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),function(e){U.floor=U.top-2*Math.max(1.55,Math.min(2.3,e))}(this.height/this.width),this.base=U.floor,this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(this.width,this.height,!1),this.toyroom?.resize(this.width/this.height)}impact(e,t,n){this.ball.hit(t,n);let r=Math.min(1,n/11);this.shakeVel.addScaledVector(t,-r*(e===`shell`?1.6:.8)),e===`rim`&&this.hoop.hit(n)}jolt=0;scored(e,t){this.hoop.scored(e),this.confetti.burst(e||t?46:20)}render(e,t){let{world:n}=this,r=1-Math.exp(-e*7);this.lift+=(this.liftGoal-this.lift)*r,this.slide+=(this.slideGoal-this.slide)*r,U.floor=this.base+this.lift,this.ballPos.lerpVectors(n.prevPos,n.pos,t),this.ballRot.slerpQuaternions(n.prevRot,n.rot,t);let{frozen:i}=n;this.jolt=i>0?1:Math.max(0,this.jolt-e*3.5),i>0&&(this.ballPos.x+=(Math.random()-.5)*.014,this.ballPos.y+=(Math.random()-.5)*.014),this.weather.struck=this.jolt>0?{at:this.ballPos,power:this.jolt}:null,this.ball.limp=n.limp,this.ball.update(this.ballPos,this.ballRot,e);let a=this.ballPos,o=a.y>W.y+.05&&Math.hypot(a.x-W.x,a.z-W.z)<Tv-.077;this.lined+=(+!!o-this.lined)*(1-Math.exp(-e*22)),this.comeDown(e),this.hoop.update(e,this.lined,n.rim);let{room:s}=this;s.raised=n.springy&&this.plank_&&a.x<ay.tip&&Math.abs(a.z-ay.mid)<ay.z?ay.stand+.03-this.plank_.dip(a.x):n.springy?n.water:0,s.under=!n.lost&&!n.open,this.water_?.update(e,n.water),s.update(this.rescue_?.showing?dP:a,this.lined,e),this.plank_?.update(a.x,n.sunk,e,n.drowned),this.cracks_?.update(e,n.field),this.ice.update(e,n.field),this.confetti.update(e,n.field),this.tilt.x+=(n.field.x/dy-this.tilt.x)*r,this.tilt.y+=(n.field.z/dy-this.tilt.y)*r,this.shakeVel.addScaledVector(this.shake,-420*e).multiplyScalar(Math.exp(-e*17)),this.shake.addScaledVector(this.shakeVel,e),this.outside+=(this.outsideGoal-this.outside)*(1-Math.exp(-e*5)),Math.abs(this.outsideGoal-this.outside)<.002&&(this.outside=this.outsideGoal),this.cat_?.update(e,n.pos),s.setHole(this.cat_?.cut??0,this.cat_?.open??!1),this.tank.group.visible=this.outside>0,this.tank.update(),this.places[this.shown]?.update(e,sy.foot*this.outside),s.setFoot(this.outside>0?U.floor-sy.foot*this.outside+.05:-99),this.placeCamera(),this.rubFog(a),this.fire.update(a,n.field,this.camera,e),this.ball.group.visible=!this.rescue_?.showing,this.rescue_?.update(e),this.ball.material.emissiveIntensity=this.fire.heat*.9,this.drawTouched(),this.renderer.render(this.scene,this.camera),this.weather.render(this.renderer,this.camera,e)}rubFog(e){let{fog:t}=this.weather;if(!t.any||e.z<-.25)return;t.shape=this.height/this.width;let{low:n,high:r}=this.view,i=e.x/(r*this.width/this.height)+.5,a=(e.y-n)/r;t.wipe(i,a,i,a,.05)}swipe(e,t,n,r){let{low:i,high:a}=this.view;return this.rescue.trace((e-.5)*(a*this.width/this.height),i+t*a,n,r,this.camera.position)}pick(e,t){let{low:n,high:r}=this.view;return this.rescue.pick((e-.5)*(r*this.width/this.height),n+t*r,this.camera.position)}view={low:U.floor,high:U.top-U.floor};placeCamera(){let e=this.cat_?.look??0,t=this.cat_?.wind??0,n=this.outside,r=1+(sy.foot===sy.deep?aj:oj)*n,i=this.base-(sy.foot+ij)*n,a=Math.max((U.top-this.base)*r,(tj-i)/(1-(this.clear+6)/this.height))/2;this.view.low=i,this.view.high=2*a;let o=a*this.width/this.height,s=a/uP,c=this.tilt.x*1.1+this.shake.x+pP.cat*e+pP.wind*t*(1-e),l=1.8+this.tilt.y*.8+this.shake.y,u=.5/s,d=this.camera;d.position.set(c,l,s),d.updateMatrixWorld();let f=1+this.slide*fP,p=i-this.slide-(f-1)*(this.lift+this.slide);d.projectionMatrix.makePerspective((-o*f-c)*u,(o*f-c)*u,(p+2*a*f-l)*u,(p-l)*u,.5,20),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}adapt(e){e>.2||(this.slowFrames=e>1/48?this.slowFrames+1:Math.max(0,this.slowFrames-.5),this.fastFrames=e<1/57?this.fastFrames+1:0,this.slowFrames>45&&this.ratio<=1.25&&this.sharpest>1.25?(this.ratio=this.maxRatio=this.sharpest,this.sharpest=0,this.resize(this.width,this.height)):this.slowFrames>45&&this.ratio>1.25&&this.sharpest?(this.ratio=Math.max(1.25,this.ratio-.25),this.slowFrames=0,this.maxRatio=this.ratio+.25,this.resize(this.width,this.height)):this.fastFrames>900&&this.ratio+.25<this.maxRatio&&(this.ratio+=.25,this.fastFrames=0,this.resize(this.width,this.height)))}},hP={bounce:[`bounce-1`,`bounce-2`,`bounce-3`],rim:[`rim-1`,`rim-2`,`rim-3`],board:[`board-1`],glass:[`glass-1`,`glass-2`],horn:[`horn`],net:[`net-1`,`net-2`],tick:[`tick`],clapping:[`clapping-1`,`clapping-2`],chime:[`chime-79`,`chime-84`,`chime-91`,`chime-96`],ignite:[`ignite`],whistle:[`whistle`],tada:[`tada`],shock:[`shock`],ice:[`ice-1`,`ice-2`,`ice-3`],shatter:[`shatter`],wipe:[`wipe-1`,`wipe-2`,`wipe-3`],plank:[`plank-1`,`plank-2`,`plank-3`],crack:[`crack-1`,`crack-2`],smash:[`smash`],splash:[`splash-1`,`splash-2`],coin:[`coin-1`,`coin-2`],sleigh:[`sleigh-1`,`sleigh-2`,`sleigh-3`],rustle:[`rustle-1`,`rustle-2`,`rustle-3`],pour:[`pour`],fizz:[`fizz`],thunder:[`thunder-1`,`thunder-2`,`thunder-3`],toss:[`toss`],coindrop:[`coindrop`],wobble:[`wobble`],cookie:[`cookie`],slice:[`slice`],paper:[`paper`],meow:[`meow`],scratch:[`scratch`],clink:[`clink`],pop:[`pop-1`,`pop-2`],inflate:[`inflate`],deflate:[`deflate`],marble:[`marble-1`,`marble-2`,`marble-3`,`marble-4`,`marble-5`],slosh:[`slosh-1`,`slosh-2`,`slosh-3`]},gP={globe:{file:`musicbox`,level:.55,loop:0},bottle:{file:`waves`,level:1,loop:36},rain:{file:`rain`,level:.42,loop:36},breeze:{file:`breeze`,level:.4,loop:20},beach:{file:`beach`,level:.32,loop:44},forest:{file:`forest`,level:.32,loop:44},roof:{file:`roof`,level:.3,loop:44},sea:{file:`waves`,level:.4,loop:36},jungle:{file:`jungle`,level:.8,loop:40},hourglass:{file:`sand`,level:.5,loop:14},lava:{file:`lava`,level:.32,loop:24},earth:{file:`breeze`,level:.9,loop:20}},_P={file:`menu`,level:.9,loop:63.2967};function vP(e,t){return e===`shell`?t.y>.7?`floor`:t.z>.7?`back`:`glass`:e}var yP=[79,84,91,96],bP=[72,74,76,79,81,84,86,88,91,93,96],xP=class{ctx=null;fx;clips={};effects=.8;last={};turn=0;unlock(){if(this.ctx)this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{});else try{this.build(new AudioContext({latencyHint:`interactive`}))}catch{this.ctx=null}}suspend(){this.ctx?.suspend().catch(()=>{})}resume(){this.ctx?.resume().catch(()=>{})}setVolumes(e,t){this.effects=e,this.loud=t,this.ctx&&(this.piano?.gain.gain.setTargetAtTime(_P.level*t,this.ctx.currentTime,.05),this.tune(),this.fx.gain.setTargetAtTime(e,this.ctx.currentTime,.05))}get loaded(){return Object.keys(this.clips)}build(e){this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-8,t.ratio.value=6,t.attack.value=.002,t.release.value=.12,t.connect(e.destination),this.fx=e.createGain(),this.fx.gain.value=this.effects,this.fx.connect(t);for(let[t,n]of Object.entries(hP))Promise.all(n.map(async t=>e.decodeAudioData(await(await fetch(`./sounds/${t}.mp3`)).arrayBuffer()))).then(e=>{this.clips[t]=e}).catch(()=>{});this.limiter=t,this.tune()}music(e){this.wanted=e,this.tune()}async tune(){let{ctx:e,limiter:t,piano:n}=this;if(!e||!t)return;let r=()=>this.wanted&&this.loud>0;if(!r()){if(!n)return;n.gain.gain.cancelScheduledValues(e.currentTime),n.gain.gain.setTargetAtTime(0,e.currentTime,.15),n.source.stop(e.currentTime+1),this.piano=null}else if(!n)try{this.score??=fetch(`./sounds/${_P.file}.mp3`).then(e=>e.arrayBuffer()).then(t=>e.decodeAudioData(t));let n=await this.score;if(!r()||this.piano)return;let i=e.createBufferSource(),a=e.createGain();i.buffer=n,i.loop=!0,i.loopStart=.3,i.loopEnd=.3+_P.loop,a.gain.value=_P.level*this.loud,i.connect(a).connect(t),i.start(0,.3),this.piano={source:i,gain:a}}catch{this.score=null}}wanted=!1;loud=0;limiter=null;score=null;piano=null;ready(e,t){if(!this.ctx||this.ctx.state!==`running`)return!1;let n=this.ctx.currentTime;return n-(this.last[e]??-1)<t?!1:(this.last[e]=n,!0)}clip(e,t,n={}){let r=this.ctx,i=this.clips[e];if(!r||!i||t<.004)return;let a=r.currentTime+(n.delay??0),o=r.createBufferSource();o.buffer=i[this.turn++%i.length],o.playbackRate.value=(n.rate??1)*(.97+Math.random()*.06);let s=r.createBiquadFilter();s.type=`lowpass`,s.frequency.value=n.cutoff??18e3;let c=r.createGain();c.gain.value=t;let l=r.createStereoPanner();l.pan.value=n.pan??0,o.connect(s).connect(c).connect(l).connect(this.fx),o.start(a),n.seconds&&(c.gain.setTargetAtTime(0,a+n.seconds*.5,n.seconds*.2),o.stop(a+n.seconds*1.6))}impact(e,t,n){if(!this.ready(e,e===`rim`?.05:.06))return;let r=Math.min(1,t/9),i=n*.5,a=700+15e3*r;e===`floor`?this.clip(`bounce`,1.1*r**1.3,{pan:i,cutoff:a,rate:.94+.14*r}):e===`glass`?this.clip(`glass`,1.1*r**1.2,{pan:i,cutoff:a,rate:.96+.1*r}):e===`back`?this.clip(`bounce`,.8*r**1.3,{pan:i,cutoff:a*.35,rate:.82}):e===`rim`?this.clip(`rim`,Math.min(.9,.05+1.1*r),{pan:i,cutoff:a+2e3}):e===`ice`?this.clip(`ice`,Math.min(1.9,.3+2.1*r),{pan:i,rate:.9+.2*Math.random()}):this.clip(`board`,Math.min(1,1.5*r),{pan:i,cutoff:a,rate:.95+.1*r})}net(e){this.ready(`net`,.25)&&this.clip(`net`,Math.min(1,.55+e/14))}basket(e,t){if(!this.ready(`basket`,.1))return;let n=e===`swish`||e===`lucky`;this.clip(`clapping`,Math.min(1,(n?.65:.5)+t*.05),{delay:.15,seconds:Math.min(3.2,(n?2:1.5)+t*.2)})}note(e,t,n=0){let r=this.ctx,i=this.clips.chime;if(!r||!i)return;let a=yP.reduce((t,n,r)=>Math.abs(n-e)<Math.abs(yP[t]-e)?r:t,0),o=r.createBufferSource();o.buffer=i[a],o.playbackRate.value=2**((e-yP[a])/12);let s=r.createGain();s.gain.value=t,o.connect(s).connect(this.fx),o.start(r.currentTime+n)}combo(e,t){if(!this.ready(`combo`,.1))return;let n=Math.min(bP.length-1,e-1),r=Math.min(.62,.3+e*.045);if(e<3){this.note(bP[n],r),t&&this.note(bP[n]+12,r*.5,.07);return}let i=e<6?2:3;for(let e=i;e>=0;e--)this.note(bP[Math.max(0,n-e)],r*(e?.55:1),(i-e)*.065);t&&this.note(bP[n]+12,r*.5,(i+1)*.065)}plank(e){if(this.ready(`plank`,.1)){let t=Math.min(1,e/11);this.clip(`plank`,.12+.6*t,{rate:.9+.2*t,cutoff:1800+5e3*t})}}crack(e){this.ready(`crack`,.1)&&this.clip(`crack`,.75+.08*e)}splash(){this.ready(`splash`,.3)&&this.clip(`splash`,.75)}prize(e){this.ready(`prize`,.1)&&(e===`coin`?this.clip(`coin`,.95):{clock:[79,84],star:[84,91],gift:[79,84,91,96]}[e].forEach((e,t)=>this.note(e,.5,t*.08)))}rescue(e,t=1){this.ready(e,.08)&&(e===`pop`?this.clip(`pop`,.75):e===`rattle`?this.clip(`rustle`,.35*t,{rate:1.3}):this.clip(e,{toss:2,coindrop:1.7,wobble:1.2,cookie:1,slice:.4,paper:.8}[e]*t))}pop(){this.ready(`pop`,.05)&&this.clip(`pop`,.75)}inflate(){this.ready(`inflate`,.5)&&this.clip(`inflate`,.6,{rate:1})}burst(){this.pop(),this.ready(`deflate`,.5)&&this.clip(`deflate`,.8,{delay:.08,rate:1})}bells(e){this.ready(`bells`,.3)&&this.clip(`sleigh`,.15+.55*e)}rustle(e){this.ready(`rustle`,.42)&&this.clip(`rustle`,.2+.5*e)}pour(e){this.ready(`pour`,.5)&&(this.clip(`pour`,.7,{rate:1,delay:.3,seconds:e}),this.clip(`fizz`,.4,{rate:1,delay:.1+e}))}fizz(e){this.ready(`fizz`,1.6)&&this.clip(`fizz`,.15+.4*e,{rate:1})}thunder(e=!1){this.ready(`thunder`,2)&&this.clip(`thunder`,e?.5:1.1,{delay:.12+Math.random()*.25,cutoff:e?420:void 0,rate:e?.8:1})}rain(e){let{voice:t,name:n}=this.sky;n===`rain`&&t&&this.ctx&&this.ready(`rain`,.2)&&(t.gain.gain.setTargetAtTime(t.level*Math.min(1,.04+.96*e*e),this.ctx.currentTime,.5),this.under(1-.6*e*e))}cat(e){this.ready(e,.1)&&this.clip(e,{meow:.9,scratch:.45,clink:.5}[e],{pan:-.3,rate:1})}wipe(){this.ready(`wipe`,.42)&&this.clip(`wipe`,.4)}whistle(){this.ready(`whistle`,.5)&&this.clip(`whistle`,.5,{rate:1})}won(){this.ready(`won`,.5)&&this.clip(`tada`,.3,{rate:1,delay:.5,cutoff:3200})}shatter(){this.ready(`shatter`,.5)&&this.clip(`shatter`,.9,{rate:1})}freeze(){this.ready(`freeze`,.5)&&this.clip(`ice`,.3,{rate:.7,cutoff:5e3})}shock(){this.ready(`shock`,.5)&&this.clip(`shock`,.6,{rate:1})}ambience(e){return this.keep(this.near,e)}weather(e){return e!==this.sky.name&&this.under(e===`breeze`?.55:1),this.keep(this.sky,e)}under(e){this.softer=e;let{voice:t}=this.near;t&&this.ctx&&this.ctx.currentTime>t.from&&t.gain.gain.setTargetAtTime(t.level*e,this.ctx.currentTime,.6)}softer=1;async keep(e,t){if(t&&t===e.name&&e.voice)return;e.name=t;let{ctx:n}=this;if(!n)return;if(e.voice){let{source:t,gain:r}=e.voice;r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(0,n.currentTime,.12),t.stop(n.currentTime+.8),e.voice=null}let r=t&&gP[t];if(!r)return;let{file:i,level:a,loop:o}=r;try{let r=await n.decodeAudioData(await(await fetch(`./sounds/${i}.mp3`)).arrayBuffer());if(e.name!==t||e.voice)return;let s=n.createBufferSource(),c=n.createGain();s.buffer=r,s.loop=!0,o&&(s.loopStart=.3,s.loopEnd=.3+o),c.gain.setValueAtTime(0,n.currentTime),t!==`rain`&&t!==`hourglass`&&t!==`earth`&&c.gain.linearRampToValueAtTime(a*(e===this.near?this.softer:1),n.currentTime+.9),s.connect(c).connect(this.fx),s.start(0,o?.3:0),e.voice={source:s,gain:c,level:a,from:n.currentTime+1}}catch{}}swell(e){let{voice:t}=this.near;t&&this.ctx&&this.ctx.currentTime>t.from&&this.ready(`swell`,.15)&&t.gain.gain.setTargetAtTime(t.level*(1+.9*e),this.ctx.currentTime,e>.1?.2:1.2)}trickle(e){let{voice:t,name:n}=this.near;n===`hourglass`&&t&&this.ctx&&this.ready(`trickle`,.06)&&t.gain.gain.setTargetAtTime(t.level*e,this.ctx.currentTime,.09)}gust(e){let{voice:t,name:n}=this.near;n===`earth`&&t&&this.ctx&&this.ready(`gust`,.08)&&t.gain.gain.setTargetAtTime(t.level*e,this.ctx.currentTime,e>.1?.15:.9)}marble(e){let t=Math.min(1,e/4);this.ready(`marble`,.035)&&this.clip(`marble`,.1+1.7*t**1.1,{rate:.92+.2*Math.random(),cutoff:2500+14e3*t})}slosh(e){this.ready(`slosh`,.24)&&this.clip(`slosh`,.2+.25*e,{rate:.75+.15*Math.random(),cutoff:1400})}near={name:null,voice:null};sky={name:null,voice:null};smash(){this.ready(`smash`,.5)&&this.clip(`smash`,1)}ignite(){this.ready(`ignite`,.5)&&this.clip(`ignite`,.75)}achievement(){this.ready(`achievement`,.5)&&this.clip(`clapping`,1)}launch(e){this.ready(`launch`,.1)&&this.clip(`net`,.1*Math.min(1.5,e),{rate:.7,cutoff:2500})}tick(e){this.ready(`tick`,.09)&&this.clip(`tick`,.6,{rate:e?1.5:1})}horn(){this.ready(`horn`,.5)&&this.clip(`horn`,.75,{rate:1})}tap(){this.ready(`tap`,.04)&&this.clip(`tick`,.35,{rate:1.8})}};function q(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))e.startsWith(`on`)?r.addEventListener(e.slice(2),n):n!=null&&r.setAttribute(e===`cls`?`class`:e,String(n));for(let e of n)e&&r.append(e);return r}var SP=[[`theme`,uv],[`floor`,dv],[`glass`,pv],[`board`,gv],[`ball`,s6],[`hoop`,c6],[`place`,mv],[`wall`,hv]],CP=(e,t)=>e===`place`?`the ${t.name}, a new environment`:t.name.toLowerCase().endsWith(e)?`the ${t.name}`:`the ${t.name} ${e}`,wP=e=>e.map(([e,t])=>e===`flame`?`${t.name} fire`:CP(e,t)).join(` and `),TP=e=>[...e>1&&e<=av.length?[[`flame`,sv(e)]]:[],...SP.flatMap(([t,n])=>n.filter(t=>t.rank===e).map(e=>[t,e]))],EP=e=>`--c:${e.finish===`glass`?`#ffffff2e`:e.colour};--f:${e.finish===`glass`?`#fff`:e.frame}`,eF=(e,t)=>{let n=gv.find(t=>t.win===e.id),r=c6.find(t=>t.win===e.id),i=n??r;return i?q(`div`,{cls:`swatches ${n?`board`:`hoop`} prize`,"aria-label":`Wins the ${i.name} ${n?`board`:`hoop`}`},t?q(`i`,{cls:n?.finish??``,style:n?EP(n):`--c:${r.colour}`}):iF(),q(`span`,{cls:t?`done`:``},t?`Won`:i.name)):t?q(`span`,{cls:`done`},`Done`):null},tF=e=>`${Math.round(e*100)}%`,nF=e=>{let t=Math.ceil(e);return e<10?e.toFixed(1):`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},rF=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11V8.2a4 4 0 0 1 8 0V11" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="5.6" y="10.6" width="12.8" height="9" rx="2.4" fill="currentColor"/></svg>`,iF=(e=!1)=>{let t=e?aF({edge:`#7d7a88`,body:`#96939f`,heart:`#b3b0bb`}):q(`i`);return t.classList.add(`hidden`),t.insertAdjacentHTML(`beforeend`,rF),t},aF=e=>{let t=q(`i`,{cls:`flame`});return t.innerHTML=`<svg viewBox="0 0 24 28" aria-hidden="true"><path fill="${e.edge}" d="M12.6 0c1 5-3 7-5.4 10.6C5 9.6 5.2 7.6 5.3 6.2 2.6 9 1 12.5 1 16.3 1 23 5.9 28 12 28s11-4.7 11-11.2C23 9.5 16.2 7.5 12.6 0z"/><path fill="${e.body}" d="M12.8 6.5c.3 4-3.3 5.3-4.7 8.7-.9-.6-1.3-1.5-1.5-2.5C4.9 14.5 4 16.3 4 18.3 4 22.8 7.5 26 12 26s8-3.2 8-7.9c0-5-4.7-6.8-7.2-11.6z"/><path fill="${e.heart}" d="M12.3 14c0 2.6-4.3 4-4.3 7.4C8 23.7 9.7 25.5 12 25.5s4-1.7 4-4c0-3-2.9-4.3-3.7-7.5z"/></svg>`,t},oF=`<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="10.4" fill="#d98200"/><circle cx="12" cy="11.2" r="10.4" fill="#ffd23e"/><circle cx="12" cy="11.2" r="6.6" fill="none" stroke="#e89a00" stroke-width="2"/></svg>`,sF=e=>{let t=q(`span`,{cls:`coins num`,"aria-label":`${e} coins`},String(e));return t.insertAdjacentHTML(`afterbegin`,oF),t},cF=`<path fill="#f0203c" d="M24 3c10 0 16 7 16 16 0 9-8 17-14 18l3 5H19l3-5C16 36 8 28 8 19 8 10 14 3 24 3z"/><path d="M15 18c0-4 2-7 6-8" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".8"/><path d="M24 42c3 2-3 3 0 6" fill="none" stroke="#fff" stroke-width="2"/>`,lF=`<path fill="#b8742a" d="M27 7C37 7 46 16 46 27c0 8-6 15-15 17z"/><path fill="#eab05a" d="M22 6C11 8 3 17 3 28c0 4 1 8 3 11 9-3 14-9 16-17 0 8-1 15 2 22 10-1 18-7 18-16C42 16 33 4 22 6z"/><path d="M22 22c0-5 1-8 3-11" fill="none" stroke="#a7641f" stroke-width="2.6" stroke-linecap="round"/><path fill="#fff3d6" d="M37 35l7 3-2 5-7-3z"/>`,uF={time:`<circle cx="24" cy="27" r="17" fill="#36c5ff"/><path d="M18 2h12v5h-3v4h-6V7h-3z" fill="#36c5ff"/><path d="M24 17v10l7 5" fill="none" stroke="#3d1090" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,hot:`<path fill="#ff5a1f" d="M25 2c2 9-6 13-10 19-4-2-4-5-4-8-5 5-7 10-7 16 0 11 9 18 20 18s20-8 20-19C44 17 32 14 25 2z"/><path fill="#ffd23e" d="M25 23c0 5-8 7-8 13 0 5 3 8 7 8s7-3 7-7c0-5-5-8-6-14z"/>`,double:`<circle cx="18" cy="29" r="14" fill="#d98200"/><circle cx="18" cy="27" r="14" fill="#ffd23e"/><circle cx="31" cy="20" r="14" fill="#d98200"/><circle cx="31" cy="18" r="14" fill="#ffe27a"/><path d="M27 14l8 8m0-8l-8 8" stroke="#a35f00" stroke-width="4" stroke-linecap="round"/>`,chance:`<path fill="#ff5d8f" d="M24 44C8 33 3 25 3 16 3 9 8 4 14 4c4 0 8 2 10 6 2-4 6-6 10-6 6 0 11 5 11 12 0 9-5 17-21 28z"/><path d="M24 15v16M16 23h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,freeze:`<path d="M24 10v31M11 28c1 9 6 13 13 13s12-4 13-13M15 20h18" stroke="#8fe3ff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="8" r="4.500" fill="none" stroke="#8fe3ff" stroke-width="4"/>`,swish:`<circle cx="19" cy="27" r="16" fill="#bdeeff"/><path d="M19 18v9l6 4" stroke="#17a566" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 4v16M30 12h16" stroke="#2fce7c" stroke-width="6" stroke-linecap="round"/>`,gold:`<circle cx="24" cy="24" r="20" fill="#ffc61a"/><path d="M4 24h40M24 4v40M10 10c8 8 8 20 0 28M38 10c-8 8-8 20 0 28" fill="none" stroke="#a86a00" stroke-width="2.600"/><path d="M13 14c3-4 6-5 9-5" stroke="#fff6cf" stroke-width="4" fill="none" stroke-linecap="round"/>`,rain:`<circle cx="15" cy="15" r="11" fill="#ffd23e"/><path d="M15 9v12" stroke="#a35f00" stroke-width="4" stroke-linecap="round"/><path d="M35 20l3 7 7.500.6-5.700 5 1.800 7.400-6.600-4-6.600 4 1.800-7.400-5.700-5L32 27z" fill="#ff8a3d" stroke="#ff8a3d" stroke-width="2" stroke-linejoin="round"/><path d="M9 33v9M18 34v6M33 5v7M42 7v6" stroke="#8fe3ff" stroke-width="4" stroke-linecap="round"/>`,late:`<circle cx="24" cy="26" r="18" fill="#ff3d6e"/><path d="M19 4h10" stroke="#ff3d6e" stroke-width="5" stroke-linecap="round"/><path d="M30 17H20l-1 8c8-3 12 1 11 5-1 5-8 6-12 3" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`,board:`<path d="M4 34V22C4 11 12 5 24 5s20 6 20 17v12a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#ff9d3b"/><path d="M15 18h18v13H15z" fill="none" stroke="#fff" stroke-width="4"/><circle cx="37" cy="36" r="10" fill="#17a566"/><path d="M37 31v10M32 36h10" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>`,magnet:`<path d="M12 5v20a12 12 0 0 0 24 0V5" fill="none" stroke="#ff4d5e" stroke-width="10"/><path d="M7 5h10v8H7zM31 5h10v8H31z" fill="#fff"/>`,rim:`<path d="M10 25l5 19h18l5-19M19 26l3 18M29 26l-3 18" fill="none" stroke="#c9b6f2" stroke-width="3"/><ellipse cx="24" cy="22" rx="18" ry="6.5" fill="none" stroke="#ff7a1c" stroke-width="6"/><path d="M8 8H1m0 0l4-4M1 8l4 4M40 8h7m0 0l-4-4m4 4l-4 4" stroke="#ffd23e" stroke-width="3.5" fill="none" stroke-linecap="round"/>`},dF=e=>{let t=q(`i`);return t.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${uF[e]}</svg>`,t},fF=e=>`<path d="M24 42C10 32 5 25 5 17A10 10 0 0 1 24 12 10 10 0 0 1 43 17C43 25 38 32 24 42Z" fill="${e}"/>`,pF=fF(`#ff3d6e`),mF=fF(`#0f101866`),hF=`<rect x="13" y="9" width="22" height="16" rx="5" fill="#fff"/><path d="M15 29h18" stroke="#ff5a1f" stroke-width="4" stroke-linecap="round"/><path d="M4 38h40M10 32l-6 6 6 6M38 32l6 6-6 6" stroke="#ffd23e" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,gF=`<rect x="6" y="6" width="36" height="36" rx="7" fill="#bdeeff"/><path d="M13 24L24 13M13 33L33 13" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,_F=`<rect x="6" y="6" width="36" height="36" rx="7" fill="#ff5470"/><path d="M24 22L9 10M24 22l17-9M24 22l-6 19M24 22l14 16M24 22L8 28M16 16l-3 10M31 18l2 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,vF=`<path d="M3 45V29q5-5 10 0t11 0 11 0 10 0v16z" fill="#1598e0"/><path d="M3 34v-5q5-5 10 0t11 0 11 0 10 0v5q-5-5-10 0t-11 0-11 0-10 0z" fill="#7df0f0"/><path d="M24 3c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z" fill="#35c6f0"/>`,yF=`<path d="M3 21h34q8 0 9 5v3H3z" fill="#8fd0e2"/><path d="M3 29h43v4H3zM10 33h6v12h-6z" fill="#fff"/><circle cx="33" cy="11" r="8" fill="#ff7a1c"/>`,bF={power:`powerGuide`,glass:`risingGuide`,smash:`shatterGuide`,endless:`endlessGuide`},xF={globe:`<path fill-rule="evenodd" d="M12 2a8 8 0 0 1 5.300 14H6.700A8 8 0 0 1 12 2zm0 2.600a2 2 0 0 0-1.500 3.300A3 3 0 0 0 12 13.500a3 3 0 0 0 1.500-5.600A2 2 0 0 0 12 4.600z"/><path d="M6 17.400h12l1.500 3.200a1 1 0 0 1-.9 1.400H5.400a1 1 0 0 1-.9-1.400z"/>`,shirt:`<path d="M9 3l3 2.400L15 3l6 3.400-2.200 4.400L17 10v11H7V10l-1.800.8L3 6.400z"/>`,cup:`<path fill-rule="evenodd" d="M7 3h10v2h4v3a5 5 0 0 1-4.600 5 5.400 5.400 0 0 1-3 2v2.600H17V21H7v-3.400h3.600V15a5.400 5.400 0 0 1-3-2A5 5 0 0 1 3 8V5h4zm0 4.200H5.200V8A2.800 2.800 0 0 0 7 10.500zm10 0v3.300A2.800 2.800 0 0 0 18.800 8v-.8z"/>`,bars:`<rect x="3.500" y="12" width="4.600" height="9" rx="1.200"/><rect x="9.700" y="3" width="4.600" height="18" rx="1.200"/><rect x="15.900" y="8" width="4.600" height="13" rx="1.200"/>`,sliders:`<path d="M4 6h8.200a3 3 0 0 1 5.600 0H20v2.600h-2.200a3 3 0 0 1-5.600 0H4zM4 15.400h2.200a3 3 0 0 1 5.600 0H20V18h-8.200a3 3 0 0 1-5.600 0H4z"/>`},SF=`<path d="M24 5l5.500 12 13 1.500-9.700 8.800 2.700 12.800L24 33.500 12.500 40l2.700-12.800L5.500 18.500l13-1.500z" fill="#ffc61a" stroke="#ffc61a" stroke-width="5" stroke-linejoin="round"/><path d="M16 19l6 9m0-9l-6 9M26.500 20.500c1-3 6.500-2.500 6 1-.4 2.500-5 4-6 6.500h6.500" stroke="#a35f00" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,CF={slide:hF,small:`<path d="M16 25l3 17h10l3-17" fill="none" stroke="#c9b6f2" stroke-width="3"/><ellipse cx="24" cy="22" rx="10" ry="4.500" fill="none" stroke="#ff7a1c" stroke-width="5"/><path d="M1 22h9m0 0l-4-4m4 4l-4 4M47 22h-9m0 0l4-4m-4 4l4 4" stroke="#ffd23e" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,short:`<circle cx="24" cy="26" r="18" fill="#fff"/><path d="M24 16v10l7 5" stroke="#ff3d6e" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 4h10" stroke="#ff3d6e" stroke-width="5" stroke-linecap="round"/>`,ice:`<path d="M24 3v42M6 13.500l36 21M42 13.500l-36 21" stroke="#8fe3ff" stroke-width="5" stroke-linecap="round"/><path d="M17 6l7 6 7-6M17 42l7-6 7 6M4 21l8.500-3.500L11 8M44 27l-8.500 3.500L37 40M44 21l-8.500-3.500L37 8M4 27l8.500 3.500L11 40" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`,wind:`<g fill="#ff8a1f"><ellipse cx="24" cy="32" rx="12.500" ry="10.500"/><ellipse cx="8.500" cy="21" rx="4.800" ry="6.500" transform="rotate(-24 8.500 21)"/><ellipse cx="18.500" cy="12" rx="5" ry="7" transform="rotate(-8 18.500 12)"/><ellipse cx="29.500" cy="12" rx="5" ry="7" transform="rotate(8 29.500 12)"/><ellipse cx="39.500" cy="21" rx="4.800" ry="6.500" transform="rotate(24 39.500 21)"/></g>`,fog:`<rect x="5" y="5" width="38" height="38" rx="9" fill="#e4e9f7"/><path d="M13 33C15 18 23 28 25 18S34 14 36 13" stroke="#7a35ee" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M13 34v5" stroke="#7a35ee" stroke-width="2.500" stroke-linecap="round"/>`,storm:`<path d="M13 30a9 9 0 0 1 1-18 12 12 0 0 1 22-1 9.500 9.500 0 0 1-1 19z" fill="#a9b8ff"/><path d="M27 19l-9 13h6l-3 13 11-16h-7l4-10z" fill="#ffd23e" stroke="#3a0f8f" stroke-width="1.500" stroke-linejoin="round"/><path d="M12 35l-3 6M38 34l-3 6" stroke="#5fd0ff" stroke-width="3.500" stroke-linecap="round"/>`},wF={slide:`The hoop moves`,storm:`Storm`,fog:`Fog`,ice:`Ice`,wind:`A cat is about`,small:`Smaller rim`,short:`Short clock`},TF=e=>`<svg viewBox="0 0 48 48" aria-hidden="true">${e}</svg>`,EF=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#ff7a1c"/><path d="M4 24h40M24 4v40M10 10c8 8 8 20 0 28M38 10c-8 8-8 20 0 28" fill="none" stroke="#4a1a3a" stroke-width="2.6"/></svg>`,eI=class{screens={};root;progress;act;mode;titleEl=q(`div`,{role:`status`});scoreEl=q(`b`,{},`0`);scoreText=q(`small`);helpEl=q(`div`,{cls:`helping`});comboEl=q(`div`,{cls:`combo`,"aria-hidden":`true`});combo=0;callEl=q(`div`,{cls:`call`,role:`status`});leftNum=q(`div`,{cls:`num`});leftText=q(`p`);rightNum=q(`div`,{cls:`num`});rightText=q(`p`);beginEl=q(`button`,{cls:`begin`,id:`begin`,hidden:!0,onclick:e=>this.act.begin(e.detail===0)});versionEl=q(`p`,{cls:`version`,role:`status`},`Version 1.64`);recEl=q(`div`,{cls:`rec num`,role:`status`});shown={score:-1,left:``,right:``};levelled=0;helping=``;constructor(e,t,n){this.root=e,this.progress=t,this.act=n,this.mode=C0.find(e=>e.id===t.data.mode)?.id??`classic`;for(let t of[`menu`,`hud`,`results`,`toy-view`])this.screens[t]=q(`section`,{cls:`screen`,id:t}),e.append(this.screens[t]);this.screens.hud.append(this.beginEl,q(`button`,{cls:`pause`,"aria-label":`Pause`,onclick:()=>{n.tap(),n.pause()}},q(`i`)),q(`button`,{cls:`level`,onclick:e=>{let t=e.currentTarget;n.level(),t.textContent=`Set`,clearTimeout(this.levelled),this.levelled=window.setTimeout(()=>{t.textContent=`Level`},900)}},`Level`),q(`div`,{cls:`score num`},this.scoreEl,this.scoreText),this.helpEl,this.comboEl,this.callEl,this.recEl,q(`div`,{cls:`foot`},q(`div`,{},this.leftNum,this.leftText),q(`div`,{},this.rightNum,this.rightText))),this.swiping(this.screens.menu),document.addEventListener(`keydown`,()=>document.documentElement.classList.add(`keys`)),document.addEventListener(`pointerdown`,()=>document.documentElement.classList.remove(`keys`),!0),this.renderMenu()}show(e){e===`menu`&&this.renderMenu();for(let[t,n]of Object.entries(this.screens))n.classList.toggle(`on`,t===e),n.inert=t!==e}renderMenu(){let{act:e,progress:t}=this,n=C0.find(e=>e.id===this.mode),r=t.bestFor(this.mode),i=this.mode===`challenge`?`${t.data.challenges.length} of ${w0.length} done`:r?this.mode===`power`?`Best ${r} round${r===1?``:`s`}`:`Best ${r}`:``,a=C0.indexOf(n),o={power:()=>this.howPower(),glass:()=>this.howTide(),smash:()=>this.howShatter(),endless:()=>this.howEndless()}[this.mode],s=(e,t)=>{let n=C0[(a+e+C0.length)%C0.length],r=q(`button`,{cls:`step`,"aria-label":`${e<0?`Previous`:`Next`}: ${n.name}`,onclick:()=>this.turn(e)});return r.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${t}"/></svg>`,r},{fresh:c}=t,l=c.filter(e=>e.startsWith(`toy-`)).length,u=(t,n,r,i=0)=>{let a=q(`button`,{onclick:()=>{e.tap(),r()},"aria-label":i?`${t}, ${i} new`:null},t,i?q(`em`,{cls:`news num`},String(i)):null);return a.insertAdjacentHTML(`afterbegin`,`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`),a};this.titleEl.replaceChildren(q(`h2`,{},n.name),q(`p`,{},n.line)),this.screens.menu.replaceChildren(q(`h1`,{},`Pocket Hoops`),this.versionEl,q(`div`,{cls:`foot panel`},q(`div`,{cls:`pages`,role:`group`,"aria-label":`Game mode`},...C0.map(e=>q(`button`,{"aria-pressed":e.id===this.mode,"data-mode":e.id,"aria-label":e.name,onclick:()=>this.turn(C0.indexOf(e)-a)},q(`i`)))),q(`div`,{cls:`chooser`},s(-1,`M15 4l-8 8 8 8`),this.titleEl,s(1,`M9 4l8 8-8 8`)),q(`div`,{cls:`modeline`},i?q(`b`,{},i):null,o?q(`button`,{id:`how`,onclick:()=>{e.tap(),o()}},`How it works`):null),q(`button`,{cls:`primary`,id:`play`,onclick:()=>{e.tap();let{data:n}=t;this.mode===`challenge`?this.challenges():o&&!n[bF[this.mode]]?o():e.play(this.mode)}},this.mode===`challenge`?`Choose a challenge`:`Play`),q(`nav`,{cls:`links`},u(`Locker`,xF.shirt,()=>this.locker(),c.length-l),u(`Awards`,xF.cup,()=>this.awards()),u(`Stats`,xF.bars,()=>this.stats()),u(`Settings`,xF.sliders,()=>this.settings()),u(`Toys`,xF.globe,()=>this.toys(),l))))}turn(e){e&&(this.act.tap(),this.mode=C0[(C0.findIndex(e=>e.id===this.mode)+e+C0.length)%C0.length].id,this.renderMenu(),matchMedia(`(prefers-reduced-motion: reduce)`).matches||this.titleEl.animate([{opacity:0,transform:`translateX(${Math.sign(e)*44}px)`},{opacity:1,transform:`none`}],{duration:260,easing:`cubic-bezier(.2,.8,.2,1)`}),this.act.showcase(this.mode))}swiping(e){let t=null,n=0;e.addEventListener(`pointerdown`,e=>{t=e.isPrimary?{x:e.clientX,y:e.clientY}:null}),e.addEventListener(`pointercancel`,()=>{t=null}),e.addEventListener(`pointerup`,e=>{if(!t)return;let r=e.clientX-t.x,i=e.clientY-t.y;t=null,Math.abs(r)<36||Math.abs(r)<Math.abs(i)*1.2||(n=e.timeStamp,this.turn(r<0?1:-1))}),e.addEventListener(`click`,e=>{n&&e.timeStamp-n<80&&(e.stopPropagation(),e.preventDefault())},!0)}sheet(e,t,n={}){let r=q(`dialog`,{cls:n.clear?`clear`:``,id:n.id,"aria-label":e},q(`header`,{},q(`h2`,{},e),n.close!==null&&q(`button`,{onclick:()=>{this.act.tap(),r.close()}},n.close??`Done`)),q(`div`,{cls:`body`},...t));return r.addEventListener(`close`,()=>{r.remove(),n.onclose?.()}),n.close===null?r.addEventListener(`cancel`,e=>e.preventDefault()):r.addEventListener(`click`,e=>{e.target===r&&r.close()}),this.root.append(r),r.showModal(),r}panel(){return this.root.querySelector(`.screen.on .panel`)?.offsetHeight??0}closeSheets(){this.root.querySelectorAll(`dialog`).forEach(e=>e.close())}controlChoice(e){let t=q(`p`,{role:`status`}),n=this.sheet(`Tilt and flick to play`,[q(`p`,{},`Pocket Hoops reads the motion sensors so that tilting rolls the ball and a flick of the wrist shoots it. Your phone will ask permission. Nothing is recorded or sent anywhere.`),t,q(`div`,{cls:`stack`},q(`button`,{cls:`primary`,id:`allow-motion`,onclick:async r=>{let i=this.act.chooseMotion(),a=r.currentTarget;a.disabled=!0;let o=await i;a.disabled=!1,o?(t.textContent=o,t.style.cssText=`color:#ffd23e;margin-top:12px`):(n.close(),e())}},`Turn on motion`))],{close:`Back`,id:`controls`})}challenges(){let e=this.progress.data.challenges,t=this.sheet(`Challenges`,w0.map(n=>q(`button`,{cls:`row`,"data-challenge":n.id,onclick:()=>{this.act.tap(),t.close(),this.act.play(`challenge`,n)}},q(`div`,{},q(`b`,{},n.name),q(`p`,{},n.goal)),eF(n,e.includes(n.id)))),{close:`Back`})}awards(){let{data:e}=this.progress,t=this.progress.standing,n=q(`div`,{cls:`flames`},...av.map(e=>{let t=this.progress.unlocked(e),n=t?aF(e):iF(!0);return q(`div`,{cls:t?``:`shut`,"aria-label":`${e.name} fire, rank ${e.rank}${t?``:`, locked`}`},n,q(`span`,{},e.name),q(`small`,{},`Rank ${e.rank}`))}));this.sheet(`Awards`,[this.rankBar(t,t.part),n,...o6.map(t=>{let n=Math.min(t.goal,t.progress(e)),r=t.id in e.achievements,i=this.prize(t);return q(`div`,{cls:`row${r?``:` dim`}`},q(`div`,{},q(`b`,{},t.name),q(`p`,{},t.how+(i?`. Unlocks ${i}`:``)),!r&&t.goal>1&&q(`div`,{cls:`meter`},q(`i`,{style:`width:${n/t.goal*100}%`}))),q(`span`,{cls:`done`},r?`Earned`:t.goal>1?`${n} / ${t.goal}`:``))})])}toyPictures={};toys(){let{data:e,fresh:t}=this.progress,n=q(`div`,{cls:`toys`},...y4.map(n=>{let i=this.progress.unlocked(n),a=o6.find(e=>e.id===n.needs),o=mv.find(e=>e.id===n.place),s=q(`i`,{"data-picture":n.id});i||s.insertAdjacentHTML(`beforeend`,rF);let c=e.achievements[n.needs],l=c?`Unlocked ${new Date(c).toLocaleDateString(`en-GB`,{day:`numeric`,month:`long`,year:`numeric`}).replaceAll(` `,`\xA0`)}`:`Tap to play`;return q(`button`,{"data-toy":n.id,"data-new":t.includes(`toy-${n.id}`)?`toy-${n.id}`:null,cls:i?``:`shut`,"aria-disabled":!i,"aria-label":`${n.name}${i?``:`, locked`}`,onclick:()=>{i&&(this.act.tap(),r.close(),this.act.toy(n.id))}},s,q(`b`,{},n.name),q(`small`,{},i?l:o&&!this.progress.unlocked(o)?`Unlock the ${o.name} in the Locker first`:`${a.how} (${a.progress(e)} so far)`))})),r=this.sheet(`Toys`,[n],{onclose:()=>i()}),i=this.watchNew(r);r.querySelector(`[data-new]`)?.scrollIntoView({block:`center`});let a=async e=>{let t=e.shift(),n=t?.dataset.picture;if(!t||!r.open)return;let i=n in this.toyPictures;i||await this.act.toyReady(n),r.open&&(i||(this.toyPictures[n]=this.act.toyPictures([n])[n]),t.style.backgroundImage=`url(${this.toyPictures[n]})`,i?a(e):setTimeout(()=>void a(e),30))};a([...n.querySelectorAll(`[data-picture]`)])}showToy(e,t){let{act:n}=this,r=y4.find(t=>t.id===e),i=this.screens[`toy-view`],a=q(`button`,{cls:`secondary`,id:`toy-done`,onclick:()=>{n.tap(),n.toyDone(),this.toys()}},`Done`),o=q(`button`,{cls:`secondary`,id:`toy-reset`,onclick:()=>{n.tap(),n.toyReset()}},e===`hourglass`?`Turn over`:`Reset`);i.replaceChildren(q(`header`,{},q(`h2`,{},r.name),q(`div`,{},o,a)),q(`p`,{},e===`juice`?`${x4(t.rank).name} juice, ${Math.floor(t.part*100)}% full. ${t.toNext.toLocaleString(`en`)} XP more takes you to rank ${t.rank+1}, and ${x4(t.rank+1).name.toLowerCase()}.`:r.hint));let s=null,c=(e,t)=>n.toyTouch(e,t.clientX/i.clientWidth*2-1,1-t.clientY/i.clientHeight*2);i.onpointerdown=e=>{s||e.target.closest(`button`)||(s={id:e.pointerId,x:e.clientX,y:e.clientY},i.setPointerCapture(e.pointerId),n.toyHold(!0),c(`down`,e))},i.onpointermove=e=>{if(s?.id!==e.pointerId)return;let t=i.clientWidth/2;n.toyDrag((e.clientX-s.x)/t,(e.clientY-s.y)/t),s.x=e.clientX,s.y=e.clientY,c(`move`,e)},i.onpointerup=i.onpointercancel=e=>{s?.id===e.pointerId&&(s=null,n.toyHold(!1),c(`up`,e))},this.show(`toy-view`)}toySays(e){let t=this.screens[`toy-view`].querySelector(`p`);t.dataset.says!==e&&(e||t.dataset.says)&&(t.dataset.says=e,t.textContent=e||`Hmm…`,t.classList.toggle(`answer`,!!e))}toyNote(e){this.screens[`toy-view`].querySelector(`p`).textContent=`${e} A finger still spins the toy.`}rankBar(e,t,n=null){let r=wP(TP(e.rank+1))||`rank ${e.rank+1}`,i=q(`i`,{style:`width:${e.part*100}%`});return i.animate([{width:`${t*100}%`},{width:`${e.part*100}%`}],{duration:900,delay:500,fill:`backwards`,easing:`cubic-bezier(.2,.8,.2,1)`}),q(`div`,{cls:`rank`},aF(ov(this.progress.data.flame)),q(`div`,{},q(`div`,{},q(`b`,{},`${e.title}, rank ${e.rank}`),q(`span`,{cls:`done`},n??`${e.xp.toLocaleString(`en`)} XP`)),q(`div`,{cls:`meter`},i),q(`p`,{},`${e.toNext.toLocaleString(`en`)} XP to ${r}`)))}howToEarn(e){let{data:t,standing:n}=this.progress;if(e.rank)return`Reach rank ${e.rank} to earn it. You are at rank ${n.rank}.`;let r=w0.find(t=>t.id===e.win);if(r)return`Win the challenge “${r.name}” to earn it.`;let i=o6.find(t=>t.id===e.needs);return`${i.how} to earn it${i.goal>1?` (${Math.min(i.goal,i.progress(t))} of ${i.goal})`:``}.`}floorSwatch(e){let t=uv.find(e=>e.id===this.progress.data.theme)??uv[0],n=e.ground??t.ground,r=(e.ground?e.wood:t.wood)?`repeating-linear-gradient(90deg,#0004 0 1.5px,#0000 1.5px 9px,#fff3 9px 18px),`:``;return e.photo?`background:linear-gradient(#0000 72%,${e.photo.lines} 72% 77%,${e.zone??`#0000`} 77%),url(./floors/${e.id}.jpg) center/150%`:`background:${r}linear-gradient(${n} 70%,${e.zone??t.zone} 70%)`}view(e){return`background:linear-gradient(${(e.view.length?e.view:(uv.find(e=>e.id===this.progress.data.theme)??uv[0]).wall).join()})`}icon(e,t){if(`heart`in t)return aF(t);let n=e===`board`?EP(t):`pattern`in t?`background-image:url(${this.act.portraits([t.id])[t.id]})`:`colour`in t?`--c:${t.colour}`:`wall`in t?`background:linear-gradient(${t.wall[1]} 62%,${t.zone} 62% 80%,${t.ground} 80%)`:e===`glass`?`--c:${t.tint??`#d9f2ee`}`:`view`in t?this.view(t):`solid`in t?this.view((t.solid?mv[0]:mv.find(e=>e.id===this.progress.data.place))??mv[0]):this.floorSwatch(t);return q(`i`,{cls:`finish`in t?t.finish:``,style:n})}reveal(e,t){return!e.length&&!t?null:q(`div`,{cls:`reveal`},...e.map(([e,t])=>q(`div`,{cls:`swatches prize ${e===`flame`?`flame-pick`:e}`},this.icon(e,t))),t?q(`i`,{cls:`toy`,style:`background-image:url(${this.act.toyPictures([t])[t]})`}):null)}prize(e){for(let[t,n]of SP)for(let r of n)if(r.needs===e.id)return CP(t,r);for(let t of y4)if(t.needs===e.id)return`the ${t.name}, a toy to play with`;return``}stats(){let{totals:e,best:t}=this.progress.data,n=(e,t)=>q(`div`,{cls:`row`},q(`div`,{},e),q(`div`,{cls:`num`},String(t))),r=Math.floor(e.seconds/60);this.sheet(`Stats`,[n(`Shot accuracy`,e.attempts?tF(e.baskets/e.attempts):`–`),n(`Baskets`,`${e.baskets} of ${e.attempts}`),n(`Swishes`,e.swish),n(`Off the rim`,e.rim),n(`Off the backboard`,e.bank),n(`Lucky bounces`,e.lucky),n(`Longest streak`,e.bestStreak),n(`Classic best`,t.classic),n(`Power Play rounds won`,t.power),n(`High Tide best`,t.glass),n(`Shatter best`,t.smash),n(`Moving Target best`,t.endless),n(`Precision best`,t.precision),n(`Rounds played`,e.rounds),n(`Time played`,r<60?`${r} min`:`${(r/60).toFixed(1)} h`)])}locker(){let{progress:e,act:t}=this;t.locker(!0),t.portraits(s6.filter(t=>e.unlocked(t)).map(e=>e.id));let n=q(`div`),r=q(`p`,{role:`status`,cls:`note`},`Tap a grey one to see how to earn it.`),i=e.fresh.filter(e=>!e.startsWith(`toy-`)),a=q(`div`),o=``,s=()=>{let{data:n}=e,c=(a,c,l)=>[q(`h3`,{},a),q(`div`,{cls:`swatches ${l===`flame`?`flame-pick`:l}`},...c.map(a=>{let c=e.unlocked(a),u=c?this.icon(l,a):iF(l===`flame`);return q(`button`,{"aria-pressed":a.id===n[l],"data-item":l===`ball`||l===`hoop`?a.id:`${l}-${a.id}`,"data-asked":o===l+a.id,"aria-label":c?a.name:`${a.name}, locked`,onclick:()=>{t.tap(),o=c?``:l+a.id,c&&(t.wear(l,a.id),t.burn(l===`flame`)),r.textContent=c?`${a.name} is on.`:`${a.name} is locked. ${this.howToEarn(a)}`,s()},"data-new":i.includes(`${l}-${a.id}`)?`${l}-${a.id}`:null},u,a.name)}))];a.replaceChildren(...c(`Themes`,uv,`theme`),...c(`Environment`,mv,`place`),...n.place===`none`?[]:c(`Back wall`,hv,`wall`),...c(`Floors`,dv,`floor`),...c(`Glass`,pv,`glass`),...c(`Backboards`,gv,`board`),...c(`Balls`,s6,`ball`),...c(`Fire`,av,`flame`),...c(`Hoops`,c6,`hoop`))};n.append(a),s();let c=this.sheet(`Locker`,[n],{clear:!0,onclose:()=>{l(),t.locker(!1)}});c.querySelector(`header`).after(r),c.style.maxHeight=`56dvh`;let l=this.watchNew(c);i.length&&(r.textContent=`${i.length} new. Look for the yellow tag.`,c.querySelector(`[data-new]`)?.scrollIntoView({block:`center`}))}watchNew(e){let t=new Set,n=new IntersectionObserver(e=>{for(let n of e)n.isIntersecting&&t.add(n.target.dataset.new)},{threshold:.6});return e.querySelectorAll(`[data-new]`).forEach(e=>n.observe(e)),()=>{n.disconnect(),t.size&&(this.progress.see(t),this.renderMenu())}}tuning=!1;settings(e){let{act:t,progress:n}=this,r=q(`div`),i=()=>{let e=n.data.settings,a=()=>{n.save(),t.settingsChanged()},o=(e,t,n)=>q(`div`,{cls:`row`},q(`div`,{},e,t?q(`p`,{},t):null),n),s=(t,n,r,i)=>{let o=q(`input`,{type:`range`,min:n,max:r,step:.05,value:e[t],"aria-label":i});return o.addEventListener(`input`,()=>{e[t]=+o.value,a()}),o},c=(n,r)=>{let i=q(`button`,{cls:`switch`,role:`switch`,"aria-checked":e[n],"aria-label":r,onclick:()=>{t.tap(),e[n]=!e[n],i.setAttribute(`aria-checked`,String(e[n])),a()}});return i},l=!1,u=q(`button`,{cls:`secondary`,onclick:()=>{t.tap(),l?(t.resetProgress(),u.textContent=`Progress erased`,l=!1):(l=!0,u.textContent=`Tap again to erase scores, rank and awards`)}},`Reset progress`),d=e=>void t.chooseMotion().then(t=>{t?r.prepend(q(`p`,{role:`status`,style:`color:#ffd23e`},t)):e()}),f=q(`button`,{cls:`secondary`,id:`record`,onclick:()=>{t.tap(),t.record(),f.textContent=`Now play`}},t.recorded()===`armed`||t.recorded()===`on`?`Now play`:`Record`),p=0,m=q(`p`,{cls:`build`,onclick:()=>{++p<5||(this.tuning=!this.tuning,t.tap(),i())}},`Version 1.64`),h=this.tuning?[q(`h3`,{},`Tuning`),o(`Open everything`,`Toys, balls, fire and the rest`,c(`openAll`,`Open everything`)),o(`Level each round`,`Uses your pose after the countdown`,c(`autoLevel`,`Level each round`)),o(`Your flick`,e.flickShots>=5?`Matched to how you shoot`:`Learns from your shots as you play`,q(`button`,{cls:`secondary`,onclick:()=>{t.tap(),d(()=>this.measure(i))}},`Relearn`)),o(`Tilt response`,``,s(`tilt`,.5,1.8,`Tilt response`)),o(`Flick response`,``,s(`sensitivity`,.6,1.6,`Flick response`)),o(`Record my play`,`Saves 30 seconds of phone movement and the ball’s path. Nothing is sent until you share it.`,f),...t.recorded()===`full`?[q(`div`,{cls:`stack`},this.sendButton(`secondary`))]:[]]:[];r.replaceChildren(o(`Level`,`Also on screen while you play`,q(`button`,{cls:`secondary`,onclick:e=>{let n=e.currentTarget;d(()=>{t.level(),n.textContent=`Set`})}},`Set level`)),o(`Aim help`,`How much a shot bends towards the hoop`,((e,n,r)=>q(`div`,{cls:`pick`},...e.map(([e,i])=>q(`button`,{"aria-pressed":e===n,onclick:()=>{t.tap(),r(e)}},i))))([[`low`,`Low`],[`medium`,`Mid`],[`high`,`High`]],e.aimHelp,t=>{e.aimHelp=t,a(),i()})),o(`Slow motion`,`On the big shots`,c(`slowMotion`,`Slow motion`)),o(`Sound effects`,``,s(`effects`,0,1,`Sound effects`)),o(`Music`,`On the menu`,s(`music`,0,1,`Music`)),o(`Environment sounds`,`Such as waves at the beach`,c(`placeSound`,`Environment sounds`)),...h,q(`div`,{cls:`stack`},u),m)};i(),this.sheet(`Settings`,[r],{onclose:e})}sendButton(e){let t=q(`button`,{cls:e,id:`send`,onclick:()=>{this.act.tap(),this.act.sendRecording().then(e=>{t.textContent=e})}},`Send recording`);return t}updates(e){if(e!==`ready`){this.versionEl.textContent=`Version 1.64`+{unknown:``,checking:`, checking…`,latest:`, up to date`,loading:`, getting a new one…`}[e];return}let t=q(`button`,{id:`update`,onclick:()=>{this.act.tap(),t.textContent=`Updating…`,this.act.update()}},`New version ready. Tap to update`);this.versionEl.replaceChildren(t)}recording(e){let t=e===null?``:`Recording ${e}`;this.recEl.textContent!==t&&(this.recEl.textContent=t)}measure(e){let t=[0,1,2].map(()=>q(`i`)),n=q(`p`,{style:`text-align:center`},`Flick at the hoop three times, the way you like to shoot. Pause between each.`),r=this.act.measureFlick(e=>{t.forEach((t,n)=>t.classList.toggle(`on`,n<e)),e>=3&&(n.textContent=`Got it. That is now a perfect-power shot.`,setTimeout(()=>i.close(),1100))}),i=this.sheet(`Your flick`,[n,q(`div`,{cls:`dots`},...t)],{close:`Cancel`,onclose:()=>{r(),e()}})}pauseSheet(e,t=!1){let n=this.act.resume,r=e=>()=>{this.act.tap(),n=e,i.close()},i=this.sheet(t?`Recorded`:`Paused`,[q(`div`,{cls:`stack`,style:`margin-top:4px`},t&&this.sendButton(`primary`),q(`button`,{cls:t?`secondary`:`primary`,id:`resume`,onclick:r(this.act.resume)},`Resume`),e&&q(`button`,{cls:`secondary`,id:`finish`,onclick:r(this.act.finish)},`Finish and save score`),q(`button`,{cls:`secondary`,onclick:r(this.act.restart)},`Restart`),q(`button`,{cls:`secondary`,onclick:()=>{this.act.tap(),this.settings()}},`Settings`),q(`button`,{cls:`secondary`,id:`quit`,onclick:r(this.act.menu)},`Quit to menu`))],{close:null,id:`paused`,onclose:()=>n()});i.addEventListener(`cancel`,()=>i.close())}guide(e,t){let n=this.sheet(C0.find(t=>t.id===e).name,[...t.map(([e,t,n])=>{let r=q(`i`);return r.innerHTML=e,q(`div`,{cls:`ware`},r,q(`div`,{},q(`b`,{},t),q(`p`,{},n)))}),q(`div`,{cls:`stack`},q(`button`,{cls:`primary`,id:`start-${e}`,onclick:()=>{this.act.tap(),this.progress.data[bF[e]]=!0,this.progress.save(),n.close(),this.act.play(e)}},`Start`))],{close:`Back`,id:`how-${e}`})}howPower(){this.guide(`power`,[[EF,`Bring the number to zero`,`The points you still need. You have 30 seconds, a miss costs 2.`],[TF(CF.slide),`Every round gets harder`,`From round 3 a storm electrifies the rim, fog covers the glass, the hoop moves, ice closes it, a cat sneaks in, the rim shrinks or the clock is short.`],[TF(SF),`Hit the prizes in the air`,`Coins, more time or double points. That shot costs no time if it misses.`],[oF,`Baskets earn coins`,`Spend them on power-ups between rounds, or save them for a second try when you lose.`]])}howEndless(){this.guide(`endless`,[[TF(pF),`You have 5 lives`,`A miss costs one. There is no clock, so take your time.`],[TF(hF),`The hoop starts to slide`,`After 3 baskets it moves, and it keeps getting faster. Shoot at where it is going.`],[EF,`A swish wins a life back`,`Nothing but net.`]])}howTide(){this.guide(`glass`,[[TF(vF),`The water is rising`,`If it reaches the diving board, you lose. It climbs faster and faster.`],[EF,`Score to push it down`,`The ball bounces by itself. Flick while it is low. A swish pushes most.`],[TF(yF),`Stay on the board`,`A ball that falls in is thrown back, but the water leaps up.`]])}howShatter(){this.guide(`smash`,[[TF(gF),`Wild shots crack the glass`,`Tilting and rolling never do. There is no clock.`],[TF(_F),`5 cracks and it breaks`,`Everything comes down, and the game is over.`],[EF,`Score before that`,`The glass gets a little thinner with every basket.`]])}shop(e,t){let n=q(`div`),r=()=>n.replaceChildren(q(`div`,{cls:`purse`},sF(e.coins),q(`p`,{},e.bought.length===2?`You carry two, so you are ready.`:e.bought.length?`You can carry one more.`:e.offers.some(t=>t.price<=e.coins)?`Pick up to two for round ${e.round+1}, or save for a second try.`:`Not enough for these yet. You keep your coins.`)),...e.offers.map(t=>{let n=e.bought.includes(t.id);return q(`button`,{cls:`ware${n?` mine`:``}`,"data-power":t.id,disabled:n||e.bought.length===2||t.price>e.coins?``:null,onclick:()=>{e.buy(t.id)&&(this.act.tap(),r())}},dF(t.id),q(`div`,{},q(`b`,{},t.name),q(`p`,{},t.line)),n?q(`span`,{cls:`done`},`Bought`):sF(t.price))}),...e.rescued?[]:[this.saving(e)],this.upNext(e),q(`div`,{cls:`stack`},q(`button`,{cls:`primary`,id:`next-round`,onclick:()=>{this.act.tap(),i.close()}},`Start round ${e.round+1}`))),i=this.sheet(`Round ${e.round} won`,[n],{close:null,id:`shop`,onclose:t});r()}saving(e){let t=e.rescuePrice(`coin`,e.round+1),n=t-e.coins;return q(`p`,{cls:`saving${n>0?``:` enough`}`},q(`b`,{},`Second try if you lose`),q(`span`,{role:`img`,"aria-label":`${e.coins} of ${t} coins`,style:`--k:${Math.min(1,e.coins/t)}`}),n>0?`${n} coins short of ${t}`:`You can afford it. It costs ${t}`)}rescue(e,t){let n=e.coins,r=e.rescuePrice(`coin`)-n,i=null,a=(t,r,a,s)=>{let c=e.rescuePrice(t),l=q(`i`);return l.innerHTML=r,q(`button`,{cls:`ware`,"data-rescue":t,disabled:c>n?``:null,onclick:()=>{this.act.tap(),i=t,o.close()}},l,q(`div`,{},q(`b`,{},a),q(`p`,{},s)),sF(c))},o=this.sheet(r>0?`Out of time`:`Not over yet?`,[q(`div`,{cls:`purse`},sF(n),q(`p`,{},r>0?`${r} coins short of a second try. Save some in the shop next time.`:`${e.toGo} point${e.toGo===1?``:`s`} to go. You get one second try a run.`)),a(`coin`,oF,`Coin toss`,`Flick it. Heads gives you 10 seconds`),a(`balloon`,TF(cF),`Balloons`,`Pop one of six. Four hold a prize, two are empty`),a(`cookie`,TF(lF),`Fortune cookie`,`Slice it. More time, a triple basket or bad luck`),q(`div`,{cls:`stack`},q(`button`,{cls:r>0?`primary`:`secondary`,id:`no-rescue`,onclick:()=>{this.act.tap(),o.close()}},r>0?`See results`:`No thanks, end the run`))],{close:null,id:`rescue`,onclose:()=>t(i)})}rescuing(e){this.screens.hud.classList.toggle(`rescuing`,e)}fate(e,t){let n=!!g3[e],r=`${t.toGo} point${t.toGo===1?``:`s`} to go`,i=e===`heads`?`Heads! 10 more seconds`:e===`tails`?`Tails. No more seconds`:``;this.ready([i,n&&r].filter(Boolean).join(`
`),n?`Tap to play on`:`Tap to go on`),i||this.beginEl.append(q(`span`,{cls:`unseen`},(t.popped?oD:aD)[e].filter(Boolean).join(`. `)))}upNext(e){let t=e.round+1,n=T3(t),r=q(`p`,{cls:`upnext`},q(`span`,{},n?q(`b`,{},wF[n]):null,`${t6(t)} points in ${e6(t)+(e.bought.includes(`time`)?10:0)} seconds`));return n&&r.insertAdjacentHTML(`afterbegin`,TF(CF[n])),r}get clear(){return parseFloat(getComputedStyle(this.screens.hud).paddingTop)||0}resetHud(){for(let e of[`word`,`ink`,`edge`])new Image().src=`./combo/${e}.webp`;this.shown={score:-1,left:``,right:``},this.callEl.getAnimations().forEach(e=>e.cancel())}updateHud(e,t){this.showCombo(t?0:e.streak),this.scoreEl.style.opacity=t?`0`:`1`;let n=e.challenge,r=e instanceof r6?e:null,i=n?n.measure(e):r?r.toGo:e.score;this.shown.score<0&&(this.scoreEl.parentElement.classList.toggle(`run`,!!r),this.scoreText.textContent=r?`points to go`:``,this.helping=`-`);let a=r?[...r.active].filter(e=>(e!==`chance`||r.spareMiss)&&(e!==`gold`||r.golden||r.resting)).join()+(r.star?` star`:``):``;if(a!==this.helping||!r){this.helping=a;let e=a.split(` `)[0].split(`,`).filter(Boolean).map(e=>dF(e));if(r?.star){let t=q(`i`);t.innerHTML=TF(SF),e.push(t)}this.helpEl.replaceChildren(...e)}if(this.scoreText.style.opacity=t?`0`:`1`,i!==this.shown.score){let e=this.shown.score>=0&&(r?i<this.shown.score:i>this.shown.score);this.shown.score=i,this.scoreEl.textContent=String(i),e&&this.scoreEl.animate([{transform:`scale(1.22) translateY(-3%)`},{transform:`none`}],{duration:420,easing:`cubic-bezier(.2,1.6,.4,1)`})}let o=``,s=``,c=!1,l=e instanceof b6?e:null,u=e instanceof m6?e:null,d,f;l?(o=nF(l.over?0:l.left),s=l.water>=1&&!l.over?`Last ball`:`until the water`,c=l.left<5):u?(o=String(5-u.cracks),s=`glass`):e.timeLeft===null?e.shotsLeft===null?e instanceof tv?(o=String(e.lives),s=e.lives===1?`last life`:`lives`,c=e.lives===1):(o=String(e.bestStreak),s=`longest run`):(o=String(e.shotsLeft),s=e.shotsLeft===1?`shot left`:`shots left`):(o=nF(e.timeLeft),s=e.overtime?`Last ball`:r?`left in round ${r.round}`:`left`,c=e.timeLeft>0&&e.timeLeft<10),o+s!==this.shown.left&&(this.shown.left=o+s,this.leftNum.textContent=o,this.leftText.textContent=s,this.leftNum.classList.toggle(`hurry`,c),u&&(this.leftNum.innerHTML=`<span class="panes" role="img" aria-label="${o}">${Array.from({length:5},(e,t)=>TF(t<5-u.cracks?gF:_F)).join(``)}</span>`),e instanceof tv&&(this.leftNum.innerHTML=`<span class="panes lives" role="img" aria-label="${o}">${Array.from({length:5},(t,n)=>TF(n<e.lives?pF:mF)).join(``)}</span>`)),n?(d=`/ ${n.target}`,f=n.name):r?(d=String(r.coins),f=`coins`):f=d=``,d+f!==this.shown.right&&(this.shown.right=d+f,this.rightNum.textContent=d,r&&this.rightNum.insertAdjacentHTML(`afterbegin`,oF),this.rightText.textContent=f)}popCombo(){let e=this.comboEl;e.getAnimations().forEach(e=>e.cancel()),e.animate([{transform:`none`},{transform:`scale(1.2) rotate(-3deg)`,opacity:1,offset:.7,easing:`ease-in`},{transform:`scale(1.34)`,opacity:0}],{duration:165,fill:`forwards`}).onfinish=t=>{this.combo<2&&e.replaceChildren(),t.target.cancel()};let t=q(`div`,{cls:`stars`,"aria-hidden":`true`},...Array.from({length:9},(e,t)=>{let n=q(`i`),r=t/9*Math.PI*2+.3,i=44+t*29%34,a=Math.cos(r)*i*1.15,o=Math.sin(r)*i,s=.55+t*7%5*.16;return n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1.200 7.500 3 10 12 12-9 2-10.800 4.500-12 12-1.200-7.500-3-10-12-12 9-2 10.800-4.500 12-12z"/></svg>`,n.animate([{transform:`scale(${s*.4})`,opacity:1,easing:`cubic-bezier(.1,.8,.3,1)`},{transform:`translate(${a}px, ${o}px) scale(${s}) rotate(${60+t*20}deg)`,opacity:1,offset:.55,easing:`ease-in`},{transform:`translate(${a*1.15}px, ${o*1.15+16}px) scale(0) rotate(${150+t*20}deg)`,opacity:1}],{duration:520+t%3*70,delay:110,fill:`backwards`}),n}));e.after(t),setTimeout(()=>t.remove(),900)}showCombo(e){if(e===this.combo)return;let t=e>this.combo,n=this.comboEl;if(this.combo=e,e<2){n.firstChild&&this.popCombo();return}n.getAnimations().forEach(e=>e.cancel());let r=[...String(e)].map(Number),i=q(`b`,{cls:r.length>2?`long`:``},...[0,...r.map(e=>e+1)].map(e=>q(`i`,{style:`--at:${e}`}))),a=!n.firstChild;if(a?n.replaceChildren(q(`span`),i):n.lastChild.replaceWith(i),!t)return;let o=[{transform:`scale(.3) rotate(-30deg)`,easing:`cubic-bezier(.2,1.4,.4,1)`},{transform:`scale(1.3) rotate(8deg)`,offset:.45},{transform:`scale(.93) rotate(-4deg)`,offset:.7},{transform:`none`}];a?n.animate(o,{duration:480}):(i.animate(o,{duration:480}),n.firstElementChild.animate([{transform:`none`},{transform:`scale(1.1) rotate(-3deg)`,offset:.35},{transform:`none`}],{duration:420}))}ready(e,t=`Tap to begin`){this.beginEl.hidden=e===null,e!==null&&this.beginEl.replaceChildren(q(`div`,{},q(`b`,{},t),e&&q(`p`,{},q(`span`,{},e))))}say(e,t,n,r){this.callEl.replaceChildren(e,t?q(`small`,{},t):``),this.callEl.getAnimations().forEach(e=>e.cancel()),this.callEl.animate([{opacity:0,transform:`translateY(14px) scale(${r?.8:.95})`,easing:`cubic-bezier(.2,1.5,.4,1)`},{opacity:1,transform:`none`,offset:260/n},{opacity:1,transform:`none`,offset:1-350/n},{opacity:0,transform:`translateY(-8px)`}],{duration:n})}award(e,t){let n=e.saved?`Just in time`:e.buzzer?`Buzzer beater`:{swish:`Swish`,rim:`In off the rim`,bank:`Off the board`,lucky:`Lucky bounce`}[e.kind],r=[];e.bonusSeconds&&this.addTime(e.bonusSeconds),e.faster&&r.push(e.faster===1?`The hoop is moving`:`The hoop speeds up`),e.life&&r.push(`One life back`),e.tripled?r.push(e.doubled?`Six times the points`:`Triple points`):e.doubled&&r.push(`Double points`),e.coins&&r.push(`${e.coins} coins`),t?this.say(`On fire`,[`${n} +${e.points}`,...r.slice(0,e.coins||e.faster||e.life?1:0)].join(`, `),2200,!0):this.say(`${n} +${e.points}`,r.join(`, `),2e3,e.kind===`swish`||e.kind===`lucky`||e.buzzer||!!e.saved)}addTime(e){let t=e<0,n=q(`b`,{cls:t?`plus less`:`plus`,"aria-label":`${Math.abs(e)} second${t?`s less`:` more`}`},`${t?`−`:`+`}${Math.abs(e)} sec`);this.leftNum.parentElement.append(n),n.animate([{opacity:0,transform:`translateY(14px) scale(.6)`,easing:`cubic-bezier(.2,1.5,.4,1)`},{opacity:1,transform:`none`,offset:.18},{opacity:1,transform:`none`,offset:.75,easing:`ease-in`},{opacity:0,transform:`translateY(30px) scale(.7)`}],{duration:1500}).onfinish=()=>n.remove(),this.leftNum.animate([{transform:`none`,color:`#fff`},{transform:`scale(1.3)`,color:t?`#ff5470`:`#5dff9b`},{transform:`none`,color:`#fff`}],{duration:700,easing:`ease-out`})}cracked(e){let t=5-e.cracks;this.say(`Crack`,t===1?`One more and it breaks`:`${t} more and it breaks`,1800,!0)}charged(){this.say(`Lightning`,`Swish for double. Don't touch the rim`,1900,!0)}shocked(){this.say(`Zapped`,`The rim was electric`,1500,!0)}iceCracked(e){this.say(`Cracked`,e===1?`One more hit`:`${e} more hits`,1300,!0)}iceBroken(){this.say(`Ice broken`,`Score before it freezes over`,1700,!0)}windy(){this.say(`Wind`,`Aim a little left`,1700,!0)}hunted(){this.say(`Here comes the cat`,`Keep the ball moving`,1900,!0)}popped(){this.say(`Popped`,`Here comes a new ball`,1700,!0)}escaped(){this.say(`Missed`,``,900,!1)}frozenOver(){this.say(`Frozen over`,`Break the ice again`,1500,!0)}smashed(){this.say(`Shattered`,``,1800,!0)}overboard(){this.say(`Overboard`,``,1600,!0)}splashed(){this.say(`Splash`,`The water leaps up`,1600,!0)}spared(){this.say(`Second chance`,`That miss cost you nothing`,2600,!0)}grabbed(e){e.seconds&&this.addTime(e.seconds),e.power?this.say(e.power.name,`Yours for this round. ${e.power.line}`,2800,!0):this.say(e.coins?`${e.coins} coins`:e.seconds?`${e.seconds} more seconds`:`Star`,e.coins||e.seconds?``:`Your next basket counts double`,1900,!0)}lastChance(){this.addTime(5),this.say(`Last chance`,`5 more seconds`,2200,!0)}shakenIn(e){this.say(e?`Shaken in +${e}`:`Shaken in`,e?``:`Just for fun`,2e3,!0)}miss(e,t){let n={soft:`A touch soft`,hot:`Too much on it`,left:`Drifted left`,right:`Drifted right`}[t??``]??``;e?this.say(`So close`,n,2800,!1):n&&this.say(n,``,2800,!1)}hint(e){this.say(e,``,5e3,!1)}results(e,t,n){let{act:r}=this,i=e.challenge,a=e instanceof r6?e:null,o=q(`div`,{cls:`total num`},i?e.won?`Done`:`${Math.min(i.target,i.measure(e))}/${i.target}`:`0`),s=q(`p`,{cls:`versus`}),c=i&&e.won?w0[w0.indexOf(i)+1]:null,l=(e,t)=>q(`div`,{},q(`div`,{cls:`num`},String(e)),q(`p`,{},t)),u=t.after.rank>t.before.rank,d=t.firstWin&&gv.find(e=>e.win===i?.id),f=t.firstWin&&c6.find(e=>e.win===i?.id),p=d?`${d.name} board`:f?`${f.name} hoop`:``,m=Array.from({length:t.after.rank-t.before.rank},(e,n)=>TP(t.before.rank+1+n)).flat();this.screens.results.replaceChildren(q(`h2`,{},i?i.name:a?`Rounds won`:C0.find(t=>t.id===e.mode).name),o,q(`div`,{cls:`foot panel`},s,q(`div`,{cls:`facts`},l(e.tally.attempts?tF(e.accuracy):`–`,`accuracy`),l(`${e.tally.baskets}/${e.tally.attempts}`,`baskets`),a?l(`${a.roundScore}/${a.target}`,`round ${a.round}`):l(e.tally.swish,`swishes`),l(e.bestStreak,`best run`)),this.rankBar(t.after,u?0:t.before.part,`+${t.xp} XP`),(u||p||t.unlocked.length>0)&&q(`div`,{cls:`won`},p&&q(`div`,{cls:`up`},this.reveal([d?[`board`,d]:[`hoop`,f]]),q(`b`,{},p),q(`span`,{},`Unlocked. Put it up in the Locker.`)),u&&q(`div`,{cls:`up`},this.reveal(m),q(`b`,{},`Rank ${t.after.rank}`),q(`span`,{},m.length?`Unlocked ${wP(m)}`:t.after.title)),...t.unlocked.map((e,t)=>q(`div`,{style:`animation-delay:${.9+t*.16}s`},this.reveal(SP.flatMap(([t,n])=>n.filter(t=>t.needs===e.id).map(e=>[t,e])),y4.find(t=>t.needs===e.id)?.id),q(`b`,{},e.name),q(`span`,{},this.prize(e)?`Unlocked ${this.prize(e)}`:e.how)))),q(`div`,{cls:`pair`},q(`button`,{cls:`secondary`,id:`to-menu`,onclick:()=>{r.tap(),r.menu()}},`Menu`),q(`button`,{cls:`primary`,id:`again`,onclick:()=>{r.tap(),c?r.play(`challenge`,c):r.restart()}},c?`Next: ${c.name}`:i&&!e.won?`Try again`:`Play again`))));let h=()=>{if(i)s.textContent=e.won?i.goal:`${i.goal}. Go again.`;else if(t.isBest)s.className=`versus best`,s.textContent=t.previousBest?`New best, up from ${t.previousBest}`:`First score on the board`;else{let n=t.previousBest-e.result;s.textContent=n===0?e.result?`Level with your best`:a?`You needed ${a.toGo} more`:`No baskets this time`:a?`Round ${a.round} needed ${a.toGo} more. Your best is ${t.previousBest}`:`${n} short of your best, ${t.previousBest}`}o.animate([{transform:`scale(1.12)`},{transform:`none`}],{duration:420,easing:`cubic-bezier(.2,1.6,.4,1)`})};if(i||e.result===0){h();return}let g=performance.now()+350,_=Math.min(1300,350+e.result*28),v=0,y=t=>{if(!o.isConnected)return;let r=Math.max(0,Math.min(1,(t-g)/_)),i=Math.round(e.result*(1-(1-r)**3));i!==v&&(v=i,o.textContent=String(i),n()),r<1?requestAnimationFrame(y):h()};requestAnimationFrame(y)}},tI=class{turn=0;app;changed;constructor(e,t){this.app=e,this.changed=t;let n=()=>{this.fit(),setTimeout(()=>this.fit(),120),setTimeout(()=>this.fit(),500)};window.addEventListener(`resize`,n),window.addEventListener(`orientationchange`,n),this.fit()}fit(){let{innerWidth:e,innerHeight:t,screen:n}=window,r=Math.min(n.width,n.height),i=r<500&&matchMedia(`(pointer: coarse)`).matches,a=window.orientation??n.orientation?.angle??0;this.turn=i&&e>t?a===90?-1:1:0;let o=this.turn?t:e,s=this.turn?e:t;i&&navigator.standalone&&(o=r,s=Math.max(n.width,n.height));let c=document.documentElement;c.style.setProperty(`--w`,`${o}px`),c.style.setProperty(`--h`,`${s}px`),c.classList.toggle(`short`,s<700),c.classList.toggle(`turned`,this.turn!==0),this.app.style.transform=this.turn===-1?`translateY(${o}px) rotate(-90deg)`:this.turn===1?`translateX(${s}px) rotate(90deg)`:``,this.changed()}},nI=new URLSearchParams(location.search),rI=document.getElementById(`toy`),iI=null;try{iI=window.localStorage}catch{}var aI=new d6(iI),oI=()=>aI.data.settings,J=new u4,Y=new mP(rI,J,nI.has(`dpr`)?Number(nI.get(`dpr`)):void 0),X=new xP,Z=`menu`,Q=null,sI=!1,cI=-1,lI=!1,uI=0,dI=1,fI=0,pI=1.6,mI=!1,hI=`play`,gI=null,_I=new x6({attempt(e){mI=!1,e&&Z===`play`&&Q?.attempt()},basket(e){wI.event(Cb(),`basket`,e.kind);let t=e.kind===`lucky`;if(Z!==`play`||!Q){Y.scored(e.kind===`swish`,!1);return}if(!e.flicked){let e=Q.shakenIn();if(e===null)return;Y.scored(!1,!1),X.basket(`lucky`,Q.streak),$.shakenIn(e);return}let n=Q.basket(e);if(!n)return;Y.scored(e.kind===`swish`,t||n.buzzer),X.basket(e.kind,n.streak),X.combo(n.heat,e.kind===`swish`);let r=n.heat>=3&&Y.fire.goal===0;r&&X.ignite(),Y.fire.goal=n.heat<3?0:Math.min(1,.4+(n.heat-3)*.12),n.saved&&(X.tick(!0),Y.confetti.burst(20)),n.life&&X.tick(!0),n.faster&&Q instanceof tv&&J.slideHoop(...Q.slide),$.award(n,r),dI<.8&&(fI=.22)},miss(e){if(Z!==`play`||!Q||Q.over)return;let t=Q instanceof r6&&Q.spareMiss,n=Q.timeLeft??0,r=Q instanceof r6&&Q.chipped;Q.miss(e);let i=Q instanceof r6&&Q.timeLeft<n;r||(t?(X.tick(!0),$.spared()):(Y.fire.goal=0,$.miss(e.near,e.hint),i&&$.addTime(-2)))}});function vI(e,t,n){if(gI||Z!==`play`&&Z!==`menu`||Z===`play`&&(!Q||Q.over||Q.resting||Q.overtime||Q.shotsLeft===0))return;X.launch(e);let r=J.springy?_I.active&&_I.flicked||J.pos.y>W.y-.45:J.pos.y>U.floor+1&&!J.supported;if(J.frozen>0||J.popped!==null)return;if(r){J.kick(new I(t*1.1,1.4*Math.min(1.5,e),0));return}_I.launched();let i=n.clone(),a=Q instanceof r6&&Q.active.has(`magnet`)?`magnet`:oI().aimHelp;J.launch((n,r)=>v4(n,i,e,t,a,r))}J.onImpact=e=>{if(J.launching||TI.interpreter.touched(),_I.impact(e),J.popped!==null||(e.speed>1&&wI.event(Cb(),`hit`,vP(e.surface,e.normal),e.speed),Y.impact(e.surface,e.normal,e.speed),Z===`menu`))return;let t=vP(e.surface,e.normal);t===`ice`&&Z===`play`&&Q instanceof r6&&function(e,t){let n=e.chip(t);n===`smash`?(xI=t,Y.ice.smash(),X.shatter(),$.iceBroken()):n&&$.iceCracked(e.ice)}(Q,e.speed),t===`rim`&&Z===`play`&&Q instanceof r6&&Q.shock()&&(bI=!0),t===`floor`&&J.springy&&e.point.y>U.floor+.1?X.plank(e.speed):X.impact(t===`back`&&aI.data.place!==`none`?`glass`:t,e.speed,e.point.x),t===`glass`&&Z===`play`&&Q instanceof m6&&function(e,t){let n=t.point.y>U.floor+.9&&e.hit(t.speed);n&&(n===`smash`?(yI=!0,Y.smash(t.point),X.smash(),$.smashed()):(Y.cracks.add(t.point,t.normal),X.crack(e.cracks),$.cracked(e)))}(Q,e)},Y.onCrash=()=>{X.impact(`board`,9,0),X.impact(`rim`,8,0)};var yI=!1,bI=!1,xI=0,SI=!1;J.onWater=()=>{Z!==`menu`&&X.splash(),SI=Z===`menu`||Z===`play`&&Q instanceof b6&&!Q.over&&Q.overboard(),Y.splash(J.pos),Z===`play`&&(SI?$.splashed():$.overboard())},J.onStep=(e,t)=>{if(yI&&(yI=!1,e.shatter()),SI&&(SI=!1,e.throwBack()),xI>0&&(e.breakLid(xI),xI=0),bI&&(bI=!1,e.freeze(x3),X.shock(),$.shocked()),e.popped===null){if(_I.step(e,t),Z===`play`&&Q instanceof r6){let t=Q.prizes.touched(e.pos);t&&function(e,t){let n=e.grab(t);n&&(X.prize(t.kind),Y.confetti.burst(14,Y.prizes.at(t,new I)),$.grabbed(n))}(Q,t)}!mI&&_I.inHoop&&e.net.touching>=4&&(mI=!0,Z!==`menu`&&X.net(e.vel.length()))}};var CI=null,wI=new Eb,TI=new wb({flick(e,t,n,r){if(wI.event(Cb(),`flick`,e,t,n,r),gI){if(gI.values.length>=3)return;gI.values.push(n);let{values:e,onCount:t}=gI;e.length===3?(Object.assign(oI(),{flickSpeed:[...e].sort((e,t)=>e-t)[1],flickSlant:0,flickShots:5}),aI.save(),tL(),X.achievement()):X.tick(!1),t(e.length);return}if(Z===`rescue`)return;let i=Q?.tally.attempts,{flickSpeed:a,flickSlant:o,flickShots:s}=oI();CI={flickSpeed:a,flickSlant:o,flickShots:s},vI(e,t,TI.interpreter.aim),Z===`play`&&Q?.tally.attempts!==i&&(function(e,t,n,r){let i=Math.max(.03,1/(e.flickShots+3)),a=e.flickSpeed??r,o=Math.max(.5,Math.min(2,t/a));e.flickSpeed=Math.max(.4,Math.min(2.4,a*o**+i)),e.flickSlant=Math.max(-.45,Math.min(.45,e.flickSlant+(Math.max(-.8,Math.min(.8,n))-e.flickSlant)*i)),e.flickShots++}(oI(),n,r,bb),aI.save(),tL())},toss(e){Z===`rescue`&&vL===`coin`&&!yL&&(CL={strength:e,at:Cb()})},shake(e,t,n){wI.event(Cb(),`shake`,t),(Z===`play`||Z===`menu`)&&(n&&_I.shaken()&&Z===`play`&&(Q?.takeBack(),CI&&(Object.assign(oI(),CI),tL())),J.rattle(e,t))}});TI.onReading=(e,t,n)=>wI.reading(e,t,n);var EI={denied:`Motion access was declined, and the game needs it. Close the game fully, open it again, tap Play and choose Allow. If iPhone does not ask, clear this site in Settings, Safari, Advanced, Website Data.`,unsupported:`This device has no motion sensors. Open the game on an iPhone to play.`,insecure:`Motion sensors only work over a secure https address.`,embedded:`This preview runs inside another page, which blocks the motion sensors. Open the game at its own address to play.`,silent:`No motion readings arrived, so this device probably has no sensors. Open the game on an iPhone to play.`};async function eL(){X.unlock();let e=await TI.enable();return(sI=e===`active`)?(oI().control=`motion`,aI.save(),TI.interpreter.calibrate(),null):EI[e]}function tL(){let e=oI(),t=TI.interpreter;t.tiltGain=e.tilt,t.sensitivity=e.sensitivity,t.nominalFlick=e.flickSpeed??.85,t.usualSlant=e.flickSlant,X.setVolumes(e.effects,e.music)}function nL(e){e!==Tv&&(function(e){W.z=-1.48+(e-wv)*.4,Tv=e}(e),J.net.hang(),Y.hoop.fit(),Y.ice.fit())}function rL(e){yI=SI=!1,J.setPlank(e===`glass`),J.centreHoop(),Y.setRail(e===`endless`),Y.setCase(e===`glass`?`water`:e===`smash`?`court`:null),Y.setFlame(ov(aI.data.flame))}function iL(e){rL(e),Y.setBoard(aI.data.board),oL=!1,aL(e!==null)}function aL(e=!0){let t=oI().placeSound&&[`beach`,`forest`,`roof`].find(e=>e===aI.data.place)||null;X.ambience(e?t??(J.springy?`sea`:null):null),X.weather(e?cL?`breeze`:oL?`rain`:null:null)}var oL=!1,sL=!1,cL=!1,lL=0,uL=0;function dL(){Z!==`play`||!Q||Q.over||Q.resting||(_I.shaken()&&Q.takeBack(),_I.reset(),Y.fire.goal=0,J.pop(),X.burst(),$.popped())}function fL(e){rL(e),_I.reset(),e===`endless`&&J.slideHoop(.3,4),Y.fire.goal=e===`power`?.8:0;let t=e===`challenge`&&gv.find(e=>e.win&&!aI.data.challenges.includes(e.win));Y.setBoard(t?t.id:aI.data.board),pI=Math.min(pI,.9)}function pL(){Q&&aI.deposit(Q),xL(),nL(wv),iL(null),Z=`menu`,X.music(!0),fL($.mode),Q=null,dI=1,pI=1.6,$.ready(null),$.show(`menu`),Y.cover($.panel()),fR()}function mL(e,t=null){X.unlock();let n=()=>function(e,t){X.music(!1),Q&&aI.deposit(Q),xL(),wI.state===`on`&&wI.arm(),Q=e===`power`?new r6:e===`glass`?new b6:e===`smash`?new m6:e===`endless`?new tv:new T0(e,t),Y.fire.goal=0,nL(wv),iL(e),e===`power`&&Y.preparePower(),hL(),$.resetHud(),$.updateHud(Q,!0),$.show(`hud`),Y.cover(0),dR()}(e,t);TI.status===`active`?n():oI().control===`motion`?eL().then(e=>{e?$.controlChoice(n):n()}):$.controlChoice(n)}function hL(){_I.reset(),J.frozen=xI=0,bI=!1,Z=`ready`,cI=-1,lI=!1,uI=0,dI=1,$.ready(Q?.challenge?Q.challenge.goal:Q instanceof r6?`${function(e){let{twist:t,active:n}=e;return!t||t===`slide`&&n.has(`freeze`)||t===`small`&&n.has(`rim`)?``:`${_L[t]}
`}(Q)}${Q.target} points in ${Q.timeLeft} seconds`:Q?.mode===`glass`?`Score to push the water down`:Q?.mode===`smash`?`Wild shots crack the glass`:aI.data.coached?``:`Tilt to line the ball up. Flick at the hoop to shoot.`)}function gL(e=!1){Z===`rescue`?(yL||vL===`coin`||e)&&bL():Z!==`ready`||uI>0||(X.unlock(),X.tick(!0),$.ready(null),uI=.3)}var _L={slide:`The hoop moves`,storm:`Storm! Avoid the electric rim`,fog:`Fog! Wipe the glass with a finger`,ice:`Ice! Break it with the ball`,wind:`Watch out for the cat`,small:`A smaller rim`,short:`Short clock`},vL=null,yL=null;function bL(e=1){if(!(Q instanceof r6)||!vL)return;let t=Q;if(!yL)X.unlock(),yL=t.rescue(vL),$.ready(null),Y.rescue.go(yL,e);else if(Y.rescue.done){let e=t.revive(yL),n=yL===`big`;if(xL(),!e){wL();return}n&&nL(Ev),t.heat>=3&&(Y.fire.goal=.4),t.twist===`fog`&&Y.weather.fog.fill(.3),hL(),$.resetHud(),$.updateHud(t,!0),gL()}}function xL(){vL=yL=null,SL=!1,Y.rescueHere?.stop(),$.rescuing(!1)}var SL=!1,CL=null;Y.onRescueCue=(e,t)=>X.rescue(e,t);function wL(){if(!Q)return;nL(wv),J.slideHoop(0,0),J.quiet=!0,TL(),Z=`results`,Y.fire.goal=0,fR();let e=aI.record(Q);aI.data.coached=!0,aI.save();let t=e.after.rank>e.before.rank;t&&(Y.setFlame(e.after.rank<=av.length?sv(e.after.rank):ov(aI.data.flame)),Y.fire.goal=1,Y.confetti.burst(60)),$.results(Q,e,()=>X.tick(!1)),$.show(`results`),Y.cover($.panel()),(e.unlocked.length||e.isBest||Q.won||t)&&X.achievement()}function TL(){lI||X.horn(),lI=!0}function EL(){(Z===`play`||Z===`ready`)&&(hI=Z,Z=`paused`,$.pauseSheet(Q?.mode===`endless`,wI.state===`full`))}var $=new eI(document.getElementById(`ui`),aI,{tap(){X.unlock(),X.tap()},play:(e,t)=>mL(e,t??null),pause:EL,begin:gL,resume(){Z===`paused`&&(Z=hI,X.unlock(),dR())},restart(){Q&&mL(Q.mode,Q.challenge)},finish(){Q&&(Q.finish(),wL())},menu:pL,chooseMotion:eL,update:()=>eR.apply(),record:()=>wI.arm(),recorded:()=>wI.state,sendRecording:async function(){let e=wI.toFile();if(navigator.canShare?.({files:[e]}))try{return await navigator.share({files:[e]}),`Shared`}catch(e){if(e.name===`AbortError`)return`Not sent. Tap to try again`}let t=document.createElement(`a`);return t.href=URL.createObjectURL(e),t.download=e.name,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e4),`Saved to your files`},level(){let{interpreter:e}=TI,t=e.aim.clone();e.calibrate(),wI.event(Cb(),`level`),J.pos.y>U.floor+.6&&e.aim.copy(t),X.tick(!0)},measureFlick(e){return gI={values:[],onCount:e},()=>{gI=null}},settingsChanged(){tL(),Q&&Z!==`menu`&&aL(),oI().openAll||(aI.takeOff(),aI.save(),Y.dress(aI.data))},wear(e,t){aI.data[e]=t,aI.save(),Y.dress(aI.data)},portraits:e=>Y.portraits(e),burn:e=>{Y.fire.goal=+!!e},locker(e){if(e)for(let e of mv)aI.unlocked(e)&&bv(e.id);e||Y.dress(aI.data),fL(e?null:$.mode),document.getElementById(`menu`).classList.toggle(`on`,!e),Y.cover(e?rI.clientHeight*.56:$.panel(),!1,e)},showcase(e){aI.data.mode=e,aI.save(),fL(e),Y.cover($.panel())},toyPictures:e=>Y.toyPictures(e),toyReady:e=>Y.toys.ready(e),toy(e){TI.status!==`active`&&eL().then(e=>{e&&$.toyNote(e)}),Z=`toy`,cR=.7,Y.toys.open(e),Y.toys.resize(rI.clientWidth/rI.clientHeight);let t=aI.standing;$.showToy(e,t),e===`juice`&&(Y.toys.serve(t.part,t.rank),X.pour(sx(t.part))),X.music(!1),X.ambience(e),dR()},toyReset:()=>Y.toys.reset(),toyHold:e=>Y.toys.hold(e),toyDrag:(e,t)=>Y.toys.drag(e,t),toyTouch:(e,t,n)=>Y.toys.touch(e,t,n),toyDone(){Y.toys.close(),X.ambience(null),fR(),pL()},resetProgress(){aI.reset(),Y.dress(aI.data),Z===`menu`&&($.show(`menu`),fL($.mode))}}),eR=new e8(e=>$.updates(e)),tR=yb.clone().multiplyScalar(dy),nR=0,rR=new I;function iR(e){if(nR+=e,Z===`play`&&sI&&oI().autoLevel&&TI.interpreter.relevel(Cb(),_I.active||J.launching||!J.springy&&!J.supported&&J.pos.y>U.floor+.6)&&(wI.event(Cb(),`level`),$.hint(`Levelled to how you hold it`)),function(e){if(J.turning=0,Z===`ready`)J.field.lerp(tR,1-Math.exp(-e*8)),TI.sample(e,rR);else if(Z===`play`||sI&&Z===`menu`){TI.sample(e,J.field);let{turn:t,twist:n,turning:r}=TI.interpreter;J.turn.copy(t),J.twist.copy(n),J.turning=r}else rR.copy(tR),rR.x+=Math.sin(nR*.55)*.55,rR.z+=Math.sin(nR*.4)*.3,J.field.lerp(rR,1-Math.exp(-e*3))}(e),Z===`ready`&&uI>0&&(uI-=e)<=0&&(oI().autoLevel&&TI.interpreter.calibrate(!0),_I.reset(),Z=`play`,X.whistle(),aI.data.coached||$.hint(`Flick at the hoop to shoot`)),Z===`paused`)return 0;if(Z===`play`){fI=Math.max(0,fI-e);let t=function(){if(!oI().slowMotion||!Q||J.frozen>0||!_I.active||!_I.flicked)return!1;let{pos:e,vel:t}=J,n=Math.hypot(e.x-W.x,e.z-W.z);if(t.y>.4||n>Tv*.95||e.y>W.y+.6||e.y<W.y-.5)return!1;let r=Q.challenge;return _I.rimHits>=2||Q.overtime||Q.timeLeft!==null&&Q.timeLeft<2||Q instanceof b6&&Q.water>=1||Q.streak>0&&(Q.streak+1)%5==0||Q instanceof r6&&Q.toGo<=2||r!==null&&r.measure(Q)===r.target-1}()||fI>0?.36:1;dI+=(t-dI)*(1-Math.exp(-e*(t<dI?20:7)))}else dI=1;(Z===`menu`&&!sI||Z===`results`&&Q?.mode!==`glass`&&Q?.mode!==`smash`)&&(pI-=e)<=0&&(J.springy?!J.lost&&J.pos.y<W.y-.45:J.pos.y<U.floor+.6)&&(pI=3.4+Math.random()*1.6,_I.launched(),J.launch((e,t)=>v4(e,J.field,Z===`menu`&&$.mode===`precision`?1:.75+Math.random()*.5,0,`high`,t)));let t=e*dI;if(Z===`play`&&Q&&cI<0){let e=Q instanceof b6?Q:null,n=e?e.left:Q.timeLeft;Q.tick(t),Q instanceof r6&&Q.saved&&(Q.saved=!1,X.tick(!0),$.lastChance()),Q instanceof r6&&Q.struck&&(Q.struck=!1,Y.weather.strike(),X.thunder(),$.charged()),e?!e.over&&e.left>0&&e.left<5&&Math.ceil(n)>Math.ceil(e.left)&&X.tick(!1):Q.timeLeft===0||Q.over||Q.resting?Q.resting||TL():n!==null&&Q.timeLeft<5&&Math.ceil(n)!==Math.ceil(Q.timeLeft)&&X.tick(!1)}(function(){if(!CL||Z!==`rescue`||!Y.rescue.waiting)return;let{strength:e,at:t}=CL;CL=null,Cb()-t<1&&bL(e)})(),Z===`rescue`&&yL&&!SL&&Y.rescue.done&&Q instanceof r6&&(SL=!0,g3[yL]&&(X.won(),Y.confetti.burst(50)),$.fate(yL,Q)),function(e){if(!J.springy)return;let t=Q instanceof b6?Q:null,n=t?t.water:.45-.4*Math.cos(nR*.8);t?.drowned&&!J.drowned&&(J.drowned=!0,X.splash());let r=J.drowned?ly.over:ly.low+(ly.high-ly.low)*n;J.water+=(r-J.water)*(1-Math.exp(-e*5))}(t),function(e){let t=Q instanceof r6&&(Z===`ready`||Z===`play`||Z===`shop`)?Q:null,{weather:n}=Y,r=t?t.rain:0,i=t?.twist===`storm`&&!t.resting;n.rain=r,n.night=i?1:r*.5,n.charged=!!t&&t.charge>0,r>0!==oL&&(oL=r>0,sL=!1,aL(Z!==`menu`)),oL&&X.rain(r),!i&&r>.25&&!sL&&(sL=!0,X.thunder(!0)),t?.twist===`fog`&&!t.resting?Z===`play`&&n.fog.update(e,t.fog):n.fog.update(e,-1.2)}(t),function(e){let t=Q instanceof r6&&Q.twist===`wind`&&Z!==`menu`&&Z!==`results`&&Z!==`shop`?Q:null,n=t?Y.cat:Y.catHere;if(n){t?Z!==`play`||t.over||t.resting||n.playing||J.popped!==null||(n.open?(uL-=e)<0&&(n.pounce(),$.hunted(),uL=4.5+Math.random()*6):(lL+=e)>3.5&&(n.start(),uL=3.5+Math.random()*5)):(lL=0,(n.open||n.playing)&&n.stop());for(let e=n.heard();e;e=n.heard())e===`hit`?dL():e===`miss`?(X.impact(`floor`,3,n.claw.x),Z===`play`&&$.escaped()):X.cat(e);n.wind+=(+!!n.open-n.wind)*(1-Math.exp(-e*1.6)),!n.open&&n.wind<.01&&(n.wind=0),J.wind=t&&Z===`play`?n.wind:0,n.open!==cL&&((cL=n.open)&&$.windy(),aL(Z!==`menu`))}}(t),function(){let e=Q instanceof r6&&Q.twist===`ice`&&Z!==`menu`&&Z!==`results`?Q:null,t=_I.active&&_I.flicked||_I.inHoop||Math.hypot(J.pos.x-W.x,J.pos.y-W.y,J.pos.z-W.z)<Tv+.22+.15;e&&Z===`play`&&!t&&e.refreeze()&&(X.freeze(),$.frozenOver()),J.lid=!!e&&(e.ice>0||xI>0);let n=e&&e.ice>0;Y.ice.set(!e||e.resting?0:n?1:Math.max(0,.75*(1-e.thaw/2.5)),n?e.thick-e.ice:0),Y.weather.frost=!e||e.resting?0:n?1:.45+.55*(1-e.thaw/C3.open)}();let n=J.advance(t);if(Z===`play`&&Q){if(wI.state===`armed`&&function(){let{flickSpeed:e,flickSlant:t,flickShots:n,tilt:r,sensitivity:i,aimHelp:a,autoLevel:o}=oI();wI.begin(Cb(),{version:`1.64`,app:!!navigator.standalone,screen:[innerWidth,innerHeight],flickSpeed:e,flickSlant:t,flickShots:n,tilt:r,sensitivity:i,aimHelp:a,autoLevel:o,levelled:TI.interpreter.levelled,ball:J.pos.toArray(),floor:U.floor})}(),$.updateHud(Q,!1),$.recording(wI.state===`on`?wI.left:null),wI.frame(Cb(),e,J.pos,J.field))return $.recording(null),EL(),0;(Q.over||Q.resting)&&cI<0&&(Q.resting&&X.won(),cI=Q.mode===`glass`||Q.mode===`smash`?1.9:1),cI>=0&&(cI-=e)<0&&(cI=-1,Q instanceof r6&&Q.resting?function(e){Z=`shop`,$.shop(e,()=>{e.next(),J.centreHoop(),nL(e.active.has(`rim`)?Ev:e.twist===`small`?.31:wv),Y.setRail(!!e.slide),e.twist===`fog`&&Y.weather.fog.fill(.3),J.slideHoop(...e.slide??[0,0]),e.active.has(`hot`)&&(X.ignite(),Y.fire.goal=.4),hL(),$.resetHud(),$.updateHud(e,!0)})}(Q):Q instanceof r6&&!Q.rescued?function(e){Z=`rescue`,vL=yL=null,Y.fire.goal=0,$.rescue(e,t=>{!t||!e.payRescue(t)?wL():(vL=t,CL=null,t===`coin`&&X.prize(`coin`),$.rescuing(!0),Y.rescue.start(t),$.ready(``,t===`coin`?sI?`Flick the phone`:`Tap to toss`:t===`balloon`?`Pop one`:`Swipe to slice`))})}(Q):wL())}return n}var aR=performance.now(),oR=!1,sR=1,cR=0;function lR(e){requestAnimationFrame(lR);let t=Math.min(.1,Math.max(0,(e-aR)/1e3));if(aR=e,document.hidden)return;if(Z===`toy`){(function(e){cR>0&&(cR-=e)<=0&&TI.interpreter.calibrate(!0),sI&&cR<=0?TI.sample(e,rR):(TI.sample(e,rR),rR.copy(tR));let{toys:t}=Y;if(t.update(e,rR),t.toy===null)return;let{id:n,stirred:r}=t;if(n===`bottle`)X.swell(r);else if(t.toy instanceof l5)X.trickle(Math.min(1,(t.toy.runs?.45:0)+t.toy.slides));else if(t.toy instanceof g9){let e=t.toy.knock();e&&X.marble(e)}else if(n===`eight`)r>.12&&X.slosh(r),$.toySays(t.toy.says??``);else if(t.toy instanceof _7)for(let e=t.toy.heard();e;e=t.toy.heard())X[e]();else n===`earth`?X.gust(r):n!==`lava`&&r>.12&&(n===`globe`?X.bells(r):n===`jungle`?X.rustle(r):X.fizz(r));t.render()})(t),nI.has(`dpr`)||Y.adapt(t);return}if(!oR)return;let n=iR(t);Z!==`paused`&&(sR=n);let r=Z===`play`||Z===`ready`||Z===`paused`?Q:null;Y.gild(r instanceof r6&&r.golden>0),Y.showPrizes(r instanceof r6?r.prizes.all:[],Z===`paused`?0:t),Y.render(Z===`paused`?0:t*(Z===`play`?Math.max(dI,.36):1),sR),nI.has(`dpr`)||Y.adapt(t)}var uR=null;async function dR(){try{uR??=await navigator.wakeLock?.request(`screen`)??null}catch{}}function fR(){uR?.release().catch(()=>{}),uR=null}var pR=()=>{Y.clear=$.clear,Y.resize(rI.clientWidth,rI.clientHeight),(Z===`menu`||Z===`results`)&&Y.cover($.panel(),!0)},mR=new Map,hR=e=>{let t=rI.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width,y:1-(e.clientY-t.top)/t.height}};document.addEventListener(`pointerdown`,e=>{let{fog:t}=Y.weather;if(!t.any||Z!==`play`&&Z!==`ready`||e.target.closest?.(`button, dialog`))return;let n=hR(e);mR.set(e.pointerId,{...n,far:0}),t.shape=rI.clientHeight/rI.clientWidth,t.wipe(n.x,n.y,n.x,n.y)}),document.addEventListener(`pointermove`,e=>{let t=mR.get(e.pointerId);if(!t||Z===`paused`)return;let{fog:n}=Y.weather,r=hR(e);n.wipe(t.x,t.y,r.x,r.y)&&(t.far+=Math.hypot(r.x-t.x,r.y-t.y)),t.far>.12&&(t.far=0,X.wipe()),t.x=r.x,t.y=r.y});for(let e of[`pointerup`,`pointercancel`])document.addEventListener(e,e=>{let t=mR.get(e.pointerId);t&&mR.delete(e.pointerId)&&Y.weather.fog.any&&Y.weather.fog.drip(t.x,t.y)});var gR=null;function _R(e,t){for(let n of t?[e]:e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){let e=hR(n),r=Y.swipe(e.x,e.y,n.timeStamp/1e3,t);if(r!==null){bL(r);return}}}document.addEventListener(`pointerdown`,e=>{if(Z!==`rescue`||vL!==`balloon`||yL)return;let t=hR(e);Y.pick(t.x,t.y)&&bL()}),document.addEventListener(`pointerdown`,e=>{Z===`rescue`&&vL===`cookie`&&gR===null&&(gR=e.pointerId,_R(e,!0))}),document.addEventListener(`pointermove`,e=>{e.pointerId===gR&&Z===`rescue`&&_R(e,!1)});for(let e of[`pointerup`,`pointercancel`])document.addEventListener(e,e=>{e.pointerId===gR&&(gR=null)});X.music(!0);for(let e of[`pointerup`,`click`])document.addEventListener(e,()=>{Z===`menu`&&X.unlock()});document.addEventListener(`visibilitychange`,()=>{document.hidden?(uR=null,EL(),X.suspend()):(aR=performance.now(),X.resume())}),document.addEventListener(`gesturestart`,e=>e.preventDefault()),rI.addEventListener(`webglcontextlost`,e=>e.preventDefault()),rI.addEventListener(`webglcontextrestored`,()=>location.reload());var vR=new tI(document.getElementById(`app`),pR);tL(),Y.dress(aI.data),$.show(`menu`),pR(),J.pos.set(0,U.floor+.6,U.homeZ),fL($.mode),document.fonts?.ready.then(pR),J.field.copy(tR),requestAnimationFrame(lR),Y.ready().then(()=>{oR=!0,aR=performance.now(),rI.classList.add(`on`),Y.warmUp(()=>Z===`menu`&&!document.hidden)}),window.self===window.top&&`serviceWorker`in navigator&&(window.addEventListener(`load`,()=>void eR.start(`./sw.js`)),document.addEventListener(`visibilitychange`,()=>{document.hidden||eR.check()})),nI.has(`debug`)&&Object.assign(window,{hoops:{world:J,stage:Y,sound:X,viewport:vR,room:U,motion:TI,recorder:wI,shoot:vI,tracker:_I,progress:aI,ui:$,tick:iR,state:()=>Z,session:()=>Q}});