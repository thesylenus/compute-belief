import * as THREE from 'three';
import { COMMON, ENVIRONMENT, U } from '../glsl.js';

// Raymarched nectar / honey. The liquid is a signed distance field, so drops
// stretch, neck and merge cleanly. Light refracts in and out of the surface and
// is absorbed along the exact path length inside (Beer-Lambert).
const VERT = /* glsl */ `
varying vec3 vW;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;

const FRAG = /* glsl */ `
varying vec3 vW;
uniform sampler2D tScene,tDepth;
uniform mat4 uVP;
uniform vec3 uBc,uBh;          // bounds: centre, half size
uniform vec4 uBlob[4];         // xyz centre, w radius
uniform vec3 uSquash[4];       // per-axis scale
uniform vec4 uCapA; uniform vec3 uCapB; // connecting strand, w radius
uniform float uK,uRipe,uBehind,uLevel,uAp;
uniform vec4 uRipple;          // xz centre, amplitude, phase
uniform vec3 uSpecDir,uSpecCol,uLit;
${COMMON}
${ENVIRONMENT}
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float smax(float a,float b,float k){ return -smin(-a,-b,k); }
float map(vec3 p){
  float d=1e3;
  for(int i=0;i<4;i++){
    if(uBlob[i].w<.002) continue;
    vec3 s=uSquash[i];
    float e=(length((p-uBlob[i].xyz)/s)-uBlob[i].w)*min(s.x,min(s.y,s.z));
    d=smin(d,e,uK);
  }
  if(uCapA.w>.001){
    vec3 a=uCapA.xyz, ab=uCapB-a; float h=clamp(dot(p-a,ab)/dot(ab,ab),0.,1.);
    d=smin(d,length(p-a-ab*h)-uCapA.w,uK);
  }
#ifdef CELL
  vec2 q=abs(p.xz);
  float h=max(q.x,q.x*.5+q.y*.8660254)-uAp;
  float r=length(p.xz-uRipple.xy);
  float lvl=uLevel+.24*exp(min(h,0.)/.30)+uRipple.z*cos(5.*r-uRipple.w)*exp(-r*.6);
  float c=smax(smax(h,p.z+.04,.16),smax((p.y-lvl)*.85,.03-p.y,.10),.16);
  d=smin(d,c,uK);
#endif
  return d;
}
vec3 grad(vec3 p){
  vec2 e=vec2(.004,-.004);
  return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));
}
vec3 behind(vec3 p,vec3 d){
  vec3 far=envColor(d);
  vec4 c=uVP*vec4(p+d*uBehind,1.);
  if(c.w<=.1) return far;
  vec2 uv=c.xy/c.w*.5+.5;
  vec2 m=min(uv,1.-uv);
  float k=smoothstep(0.,.05,min(m.x,m.y));
  return mix(far,min(texture2D(tScene,clamp(uv,0.,1.)).rgb,vec3(14.)),k);
}
void main(){
  vec3 ro=cameraPosition, rd=normalize(vW-ro);
  vec3 inv=1./rd, t0=(uBc-uBh-ro)*inv, t1=(uBc+uBh-ro)*inv;
  vec3 lo=min(t0,t1), hi=max(t0,t1);
  float t=max(max(lo.x,lo.y),max(lo.z,0.)), tf=min(hi.x,min(hi.y,hi.z));
  bool hit=false;
  for(int i=0;i<110;i++){
    float d=map(ro+rd*t);
    if(d<.0012){ hit=true; break; }
    t+=d*.85;
    if(t>tf) break;
  }
  if(!hit) discard;
  vec3 p=ro+rd*t, n=grad(p);
  vec4 cp=uVP*vec4(p,1.);
  if(cp.z/cp.w*.5+.5>texelFetch(tDepth,ivec2(gl_FragCoord.xy),0).r+1e-6) discard;

  float ior=mix(1.35,1.49,uRipe);
  float cosi=clamp(dot(n,-rd),0.,1.);
  float f0=(ior-1.)/(ior+1.); f0*=f0;
  float F=f0+(1.-f0)*pow(1.-cosi,5.);
  vec3 rr=reflect(rd,n), r1=refract(rd,n,1./ior);

  float ti=.03;
  for(int i=0;i<64;i++){
    float d=-map(p+r1*ti);
    if(d<.0015) break;
    ti+=max(d,.003)*.9;
  }
  vec3 pe=p+r1*ti;
#ifdef CELL
  vec3 bg=behind(pe,r1);
#else
  vec3 ne=-grad(pe);
  vec3 r2=refract(r1,ne,ior);
  if(dot(r2,r2)<.01) r2=reflect(r1,ne);
  vec3 bg=behind(pe,r2);
#endif
  float k=pow(uRipe,1.15);
  vec3 sigma=mix(vec3(.012,.008,.010),vec3(.09,.43,1.95),k);
  vec3 col=bg*exp(-sigma*ti);
  // Faint internal scatter: honey glows where light enters it.
  col+=uLit*mix(vec3(.05,.055,.055),vec3(.80,.27,.022),smoothstep(0.,.35,uRipe))*(1.-exp(-ti*mix(.10,.45,k)));
  col=mix(col,envColor(rr),F);
  float s=max(dot(rr,uSpecDir),0.);
  col+=uSpecCol*(pow(s,900.)*9.+pow(s,60.)*.10);
  gl_FragColor=vec4(min(col,vec3(14.)),1.);
}`;

export class Liquid {
  constructor({ env, cell = false, specDir, specCol = [1, 1, 1], lit = 0.35 }) {
    const v4 = () => new THREE.Vector4(0, 0, 0, 0);
    const one = () => new THREE.Vector3(1, 1, 1);
    this.material = new THREE.ShaderMaterial({
      defines: { ENV: env, ...(cell ? { CELL: 1 } : {}) },
      uniforms: {
        uSample: U.uSample,
        tScene: { value: null },
        tDepth: { value: null },
        uVP: { value: new THREE.Matrix4() },
        uBc: { value: new THREE.Vector3() },
        uBh: { value: one() },
        uBlob: { value: [v4(), v4(), v4(), v4()] },
        uSquash: { value: [one(), one(), one(), one()] },
        uCapA: { value: v4() },
        uCapB: { value: one() },
        uK: { value: 0.3 },
        uRipe: { value: 0 },
        uBehind: { value: 2 },
        uLevel: { value: 0 },
        uAp: { value: 2.4 },
        uRipple: { value: v4() },
        uSpecDir: { value: new THREE.Vector3(...specDir).normalize() },
        uSpecCol: { value: new THREE.Vector3(...specCol) },
        uLit: { value: new THREE.Vector3(lit, lit, lit) },
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
      side: THREE.BackSide,
      depthTest: false,
      depthWrite: false,
    });
    this.mesh = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), this.material);
    this.mesh.frustumCulled = false;
    this.u = this.material.uniforms;
  }

  bounds(c, h) {
    this.u.uBc.value.copy(c);
    this.u.uBh.value.copy(h);
    this.mesh.position.copy(c);
    this.mesh.scale.copy(h);
  }

  blob(i, c, r, sx = 1, sy = 1, sz = 1) {
    this.u.uBlob.value[i].set(c.x, c.y, c.z, r);
    this.u.uSquash.value[i].set(sx, sy, sz);
  }
}

// Small soft beads drawn over the liquid: enzymes and sugar units.
export class Dots {
  constructor(count) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.pos = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
    this.col = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
    this.pos.setUsage(THREE.DynamicDrawUsage);
    this.col.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aPos', this.pos);
    g.setAttribute('aColr', this.col);
    g.instanceCount = count;
    const m = new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        attribute vec4 aPos,aColr; varying vec2 vQ; varying vec4 vC;
        void main(){ vQ=position.xy; vC=aColr; vec4 v=viewMatrix*vec4(aPos.xyz,1.); v.xy+=position.xy*aPos.w*1.6;
          gl_Position=projectionMatrix*v; }`,
      fragmentShader: /* glsl */ `
        varying vec2 vQ; varying vec4 vC;
        void main(){
          float r=length(vQ)*1.6; if(r>1.6) discard;
          float body=1.-smoothstep(.86,1.,r);
          vec3 n=vec3(vQ*1.6,sqrt(max(0.,1.-r*r)));
          float l=.55+.55*max(dot(n,normalize(vec3(-.4,.7,.6))),0.);
          float halo=.22*pow(max(0.,1.-r/1.6),1.5);
          float a=max(body,halo)*vC.a;
          gl_FragColor=vec4(vC.rgb*mix(1.,l,body)*a,a);
        }`,
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    });
    this.mesh = new THREE.Mesh(g, m);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 10;
  }

  set(i, p, size, col, a) {
    this.pos.setXYZW(i, p.x, p.y, p.z, size);
    this.col.setXYZW(i, col[0], col[1], col[2], a);
  }

  commit() {
    this.pos.needsUpdate = true;
    this.col.needsUpdate = true;
  }
}
