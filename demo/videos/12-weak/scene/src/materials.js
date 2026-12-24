import * as THREE from 'three';

export const NOISE = /* glsl */`
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float h21(vec2 p){ return h31(vec3(p,7.13)); }
float vn(vec3 p){
  vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(
    mix(mix(h31(i),h31(i+vec3(1.,0.,0.)),f.x),mix(h31(i+vec3(0.,1.,0.)),h31(i+vec3(1.,1.,0.)),f.x),f.y),
    mix(mix(h31(i+vec3(0.,0.,1.)),h31(i+vec3(1.,0.,1.)),f.x),mix(h31(i+vec3(0.,1.,1.)),h31(i+vec3(1.,1.,1.)),f.x),f.y),f.z);
}
`;

const num = (x) => Number(x).toFixed(5);

// Standard material with object-space colour noise, soft bumps and a cheap
// light-through-the-material term. `hole` adds the closing opening of the wax cap.
export function detail(params, o = {}) {
  const { scale = 6, amt = 0.15, bump = 0, sss = null, radial = 0, hole = false } = o;
  const m = new THREE.MeshStandardMaterial(params);
  const U = {
    uGlow: { value: o.glow ?? 1 },
    uSss: { value: new THREE.Color(sss ?? 0x000000) },
    uHole: { value: -1 },
  };
  m.userData.u = U;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
varying vec3 vOP;
${hole ? 'attribute float aRho; varying float vRho; uniform float uHole;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vec4 opos_ = vec4(position,1.0);
#ifdef USE_INSTANCING
opos_ = instanceMatrix*opos_;
#endif
vOP = opos_.xyz;
${hole ? `vRho = aRho;
float lipd_ = (aRho-uHole-.05)/.06;
transformed.z += .055*exp(-lipd_*lipd_)*smoothstep(-.12,.1,uHole);` : ''}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vOP;
uniform float uGlow; uniform vec3 uSss;
${hole ? 'varying float vRho; uniform float uHole;' : ''}
${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float grain_ = vn(vOP*${num(scale)})*.65+vn(vOP*${num(scale * 2.7)}+9.)*.35;
diffuseColor.rgb *= 1.0+${num(amt * 2)}*(grain_-.5);
${hole ? `float edgeNoise_ = .10*(vn(vec3(normalize(vOP.xy+1e-4)*2.6,3.))-.5)*smoothstep(-.12,.25,uHole);
float rim_ = vRho-uHole-edgeNoise_;
if(rim_<0.0) discard;
diffuseColor.rgb *= 1.0+.35*(1.0-smoothstep(0.0,.09,rim_));` : ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
${bump ? `{ vec3 bp_ = vOP*${num(scale * 1.6)};
normal = normalize(normal+${num(bump)}*(vec3(vn(bp_),vn(bp_+17.3),vn(bp_+31.7))-.5)); }` : ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float nv_ = abs(dot(normal,normalize(vViewPosition)));
float thin_ = .45+.55*(1.0-nv_);
float rad_ = ${radial ? `exp(-dot(vOP.xy,vOP.xy)*${num(radial)})` : '1.0'};
totalEmissiveRadiance += uSss*uGlow*thin_*rad_*(.7+.6*grain_); }`);
  };
  const key = 'detail' + JSON.stringify([scale, amt, bump, radial, hole]);
  m.customProgramCacheKey = () => key;
  return m;
}

const ENV_GLSL = /* glsl */`
uniform vec3 uSky, uGround, uL;
vec3 envc(vec3 d){
  float k=smoothstep(-.7,.8,d.y);
  vec3 c=mix(uGround,uSky,k);
  float hz=(d.y-.05)/.18;
  c+=uSky*.35*exp(-hz*hz);
  return c;
}
float boxl(vec3 d, vec3 L, vec2 s){
  float k=dot(d,L); if(k<=.02) return 0.;
  vec3 X=normalize(cross(vec3(0.,1.,0.),L)); vec3 Y=cross(L,X);
  vec2 p=abs(vec2(dot(d,X),dot(d,Y))/k)-s;
  return 1.-smoothstep(-.07,.07,max(p.x,p.y));
}
`;
export const ABSORB = /* glsl */`
vec3 honeyAbs(float r){ return mix(vec3(.05,.06,.05),vec3(.20,1.05,3.9),smoothstep(0.,1.,r)); }
`;

export const LOOKS = {
  day: { sky: [0.72, 0.84, 1.25], ground: [0.13, 0.19, 0.36], L: [-0.45, 0.75, 0.6] },
  hive: { sky: [1.0, 0.66, 0.34], ground: [0.16, 0.07, 0.025], L: [-0.5, 0.7, 0.62] },
};

// Glossy drop. Fake refraction flips the environment as a ball lens would;
// colour comes from light absorption along the chord, driven by ripeness.
export function liquid(look, o = {}) {
  const l = LOOKS[look];
  const front = (o.opacity ?? 1) < 1;
  return new THREE.ShaderMaterial({
    side: o.side ?? THREE.FrontSide,
    transparent: front,
    depthWrite: !front,
    uniforms: {
      uSky: { value: new THREE.Vector3(...l.sky) },
      uGround: { value: new THREE.Vector3(...l.ground) },
      uL: { value: new THREE.Vector3(...l.L).normalize() },
      uRipe: { value: o.ripe ?? 0 },
      uThick: { value: o.thick ?? 1 },
      uOpacity: { value: o.opacity ?? 1 },
      uGlow: { value: o.glow ?? 0.3 },
      uTime: { value: 0 },
      uWob: { value: o.wob ?? 0 },
    },
    vertexShader: /* glsl */`
      varying vec3 vN, vP; uniform float uTime, uWob;
      void main(){
        vec3 p=position;
        p += normal*uWob*(sin(p.y*5.+uTime*7.)+sin(p.x*4.-uTime*9.)*.7+sin(p.z*5.+uTime*6.)*.5);
        vec4 w=vec4(p,1.); vec3 n=normal;
        #ifdef USE_INSTANCING
          w=instanceMatrix*w; n=mat3(instanceMatrix)*n;
        #endif
        w=modelMatrix*w; vP=w.xyz; vN=normalize(mat3(modelMatrix)*n);
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vN, vP;
      uniform float uRipe,uThick,uOpacity,uGlow;
      ${ENV_GLSL}${ABSORB}
      void main(){
        vec3 V=normalize(cameraPosition-vP);
        vec3 N=normalize(vN); if(dot(N,V)<0.) N=-N;
        float nv=clamp(dot(N,V),0.,1.);
        float F=.03+.97*pow(1.-nv,5.);
        vec3 side=N-V*nv;
        vec3 D=normalize(-V-1.5*side);
        vec3 tr=exp(-honeyAbs(uRipe)*uThick*(.2+nv));
        float ca=pow(clamp(dot(N,normalize(-uL+V*1.1))*.5+.5,0.,1.),7.);
        vec3 body=envc(D)*tr*(.55+.45*nv)+uGlow*tr*vec3(1.,.95,.82)*(.45+1.5*ca);
        vec3 R=reflect(-V,N);
        float hi=boxl(R,uL,vec2(.30,.24));
        float hi2=boxl(R,normalize(vec3(.8,-.25,.5)),vec2(.10,.34))*.12;
        vec3 spec=envc(R)*F+vec3(1.,.97,.9)*(hi*5.+hi2);
        if(uOpacity<1.){
          float a=clamp(uOpacity+F*.8+hi*.95+hi2,0.,1.);
          gl_FragColor=vec4((body*uOpacity+spec)/max(a,.02),a);
        } else gl_FragColor=vec4(body*(1.-F)+spec,1.);
      }`,
  });
}

// Screen-filling soft background with wrapping bokeh discs.
export function backdrop(o) {
  const C = (h) => ({ value: new THREE.Color(h) });
  const mat = new THREE.ShaderMaterial({
    depthWrite: false, depthTest: false,
    uniforms: {
      uTop: C(o.top), uBot: C(o.bottom), uB1: C(o.b1), uB2: C(o.b2),
      uAmt: { value: o.amt ?? 0.4 }, uScale: { value: o.scale ?? 3 },
      uGate: { value: o.gate ?? 0.5 }, uStretch: { value: o.stretch ?? 1 },
      uOff: { value: new THREE.Vector2() },
      uSpot: { value: new THREE.Vector4(...(o.spot ?? [0, 0, 0.6, 0])) },
      uSpotC: C(o.spotColor ?? '#ffffff'),
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform vec3 uTop,uBot,uB1,uB2,uSpotC; uniform float uAmt,uScale,uGate,uStretch;
      uniform vec2 uOff; uniform vec4 uSpot;
      ${NOISE}
      vec3 layer(vec2 p, float seed){
        vec2 id=floor(p); vec3 a=vec3(0.);
        for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
          vec2 c=id+vec2(float(i),float(j));
          float h=h21(c+seed);
          if(h<uGate) continue;
          vec2 o=vec2(h21(c+seed+3.7),h21(c+seed+11.9));
          float r=.28+.40*h21(c+seed+5.3);
          float d=length(p-c-o);
          float disc=1.-smoothstep(r*.55,r,d);
          a+=disc*mix(uB1,uB2,h21(c+seed+23.))*(.35+.65*h21(c+seed+41.));
        }
        return a;
      }
      void main(){
        vec2 p=(vUv-.5)*vec2(1.7778,1.);
        float n=vn(vec3((p+uOff*.4)*2.2,1.7));
        vec3 c=mix(uBot,uTop,smoothstep(-.5,.5,p.y+.35*(n-.5)));
        vec2 q=vec2(p.x*uStretch,p.y);
        c+=uAmt*layer((q+uOff*vec2(uStretch,1.)*.6)*uScale,1.3)*.6;
        c+=uAmt*layer((q+uOff*vec2(uStretch,1.))*uScale*.55+4.4,19.1)*.8;
        vec2 s=(p-uSpot.xy)/uSpot.z;
        c+=uSpotC*uSpot.w*exp(-dot(s,s));
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
  mesh.renderOrder = -100;
  mesh.frustumCulled = false;
  const f = new THREE.Vector3();
  mesh.userData.place = (cam) => {
    const D = 90, h = 2 * D * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * 1.08;
    cam.getWorldDirection(f);
    mesh.position.copy(cam.position).addScaledVector(f, D);
    mesh.quaternion.copy(cam.quaternion);
    mesh.scale.set(h * 16 / 9, h, 1);
  };
  return mesh;
}

// Soft camera-facing puffs, used for vapour and small glows.
export class Puffs {
  constructor(n, fov, { additive = false, wispy = false } = {}) {
    this.n = n;
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(n * 3); this.dat = new Float32Array(n * 3); this.col = new Float32Array(n * 3).fill(1);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('aDat', new THREE.BufferAttribute(this.dat, 3)); // size, alpha, seed
    g.setAttribute('aCol', new THREE.BufferAttribute(this.col, 3));
    const px = 540 / Math.tan(THREE.MathUtils.degToRad(fov / 2));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { uPx: { value: px } },
      vertexShader: `attribute vec3 aDat,aCol; varying vec3 vD,vC; uniform float uPx;
        void main(){ vD=aDat; vC=aCol; vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_PointSize=min(aDat.x*uPx/max(-mv.z,.1),900.); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vD,vC; ${NOISE}
        void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.) discard;
        float a=pow(1.-r,2.);
        ${wispy ? 'float n=vn(vec3(p*vec2(1.6,2.6)+vD.z*13.,vD.z*7.)); a*=smoothstep(.2,.85,n)*1.5;' : ''}
        gl_FragColor=vec4(vC,a*vD.y); }`,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 20;
  }
  set(i, x, y, z, size, alpha, seed = 0) {
    this.pos.set([x, y, z], i * 3); this.dat.set([size, alpha, seed], i * 3);
  }
  commit() {
    const a = this.points.geometry.attributes;
    a.position.needsUpdate = a.aDat.needsUpdate = a.aCol.needsUpdate = true;
  }
}

// Small lit room turned into a filtered environment map.
export function makeEnv(renderer, top, bottom, panels) {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { a: { value: new THREE.Vector3(...top) }, b: { value: new THREE.Vector3(...bottom) } },
    vertexShader: 'varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 d; uniform vec3 a,b; void main(){ gl_FragColor=vec4(mix(b,a,smoothstep(-.8,.8,normalize(d).y)),1.); }',
  })));
  for (const [x, y, z, w, h, r, g, b] of panels) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
    m.material.color.setRGB(r, g, b);
    m.position.set(x, y, z); m.lookAt(0, 0, 0);
    s.add(m);
  }
  const p = new THREE.PMREMGenerator(renderer);
  const tex = p.fromScene(s, 0.03, 0.1, 60).texture;
  p.dispose();
  return tex;
}

export function keyLight(scene, color, intensity, pos, target, extent) {
  const l = new THREE.DirectionalLight(color, intensity);
  l.position.set(...pos); l.target.position.set(...target);
  l.castShadow = true;
  l.shadow.mapSize.set(2048, 2048);
  const c = l.shadow.camera;
  c.left = c.bottom = -extent; c.right = c.top = extent; c.near = 1; c.far = 50;
  l.shadow.bias = -0.0006; l.shadow.normalBias = 0.025; l.shadow.radius = 3;
  scene.add(l, l.target);
  return l;
}

export function rimLight(scene, color, intensity, pos) {
  const l = new THREE.DirectionalLight(color, intensity);
  l.position.set(...pos);
  scene.add(l);
  return l;
}
