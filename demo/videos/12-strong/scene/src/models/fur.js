import * as THREE from 'three';
import { COMMON, RIG, U } from '../glsl.js';
import { rng } from '../util.js';

// One tapered strand, unit length along y; x is the side (-1..1).
const SEG = 4;
const strandPos = [];
const strandIdx = [];
for (let i = 0; i < SEG; i++) strandPos.push(-1, i / SEG, 0, 1, i / SEG, 0);
strandPos.push(0, 1, 0);
for (let i = 0; i < SEG - 1; i++) {
  const a = i * 2;
  strandIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
}
strandIdx.push((SEG - 1) * 2, (SEG - 1) * 2 + 1, SEG * 2);

// Scatter strands over a mesh, weighted by area.
// style(p, n, rand) returns { len, w, dir, col } or null to leave a bald spot.
export function scatterFur(src, count, seed, style) {
  const rand = rng(seed);
  const P = src.attributes.position;
  const N = src.attributes.normal;
  const I = src.index;
  const tris = I.count / 3;
  const cdf = new Float64Array(tris);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  let total = 0;
  for (let i = 0; i < tris; i++) {
    a.fromBufferAttribute(P, I.getX(i * 3));
    b.fromBufferAttribute(P, I.getX(i * 3 + 1)).sub(a);
    c.fromBufferAttribute(P, I.getX(i * 3 + 2)).sub(a);
    total += b.cross(c).length();
    cdf[i] = total;
  }
  const root = new Float32Array(count * 3);
  const nor = new Float32Array(count * 3);
  const dir = new Float32Array(count * 3);
  const par = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  const v = new THREE.Vector3();
  let k = 0;
  for (let tries = 0; k < count && tries < count * 8; tries++) {
    const x = rand() * total;
    let lo = 0;
    let hi = tris - 1;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (cdf[m] < x) lo = m + 1;
      else hi = m;
    }
    let u = rand();
    let w = rand();
    if (u + w > 1) {
      u = 1 - u;
      w = 1 - w;
    }
    const bc = [1 - u - w, u, w];
    p.set(0, 0, 0);
    n.set(0, 0, 0);
    for (let q = 0; q < 3; q++) {
      const id = I.getX(lo * 3 + q);
      p.addScaledVector(v.fromBufferAttribute(P, id), bc[q]);
      n.addScaledVector(v.fromBufferAttribute(N, id), bc[q]);
    }
    n.normalize();
    const s = style(p, n, rand);
    if (!s) continue;
    s.dir.normalize();
    root.set([p.x, p.y, p.z], k * 3);
    nor.set([n.x, n.y, n.z], k * 3);
    dir.set([s.dir.x, s.dir.y, s.dir.z], k * 3);
    par.set([s.len, s.w, rand()], k * 3);
    col.set(s.col, k * 3);
    k++;
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(strandPos, 3));
  g.setIndex(strandIdx);
  g.setAttribute('aRoot', new THREE.InstancedBufferAttribute(root, 3));
  g.setAttribute('aNor', new THREE.InstancedBufferAttribute(nor, 3));
  g.setAttribute('aDir', new THREE.InstancedBufferAttribute(dir, 3));
  g.setAttribute('aPar', new THREE.InstancedBufferAttribute(par, 3));
  g.setAttribute('aTint', new THREE.InstancedBufferAttribute(col, 3));
  g.instanceCount = k;
  return g;
}

// A sparser version of the same coat that shares its buffers.
export function thin(g, fraction) {
  const o = new THREE.InstancedBufferGeometry();
  for (const name in g.attributes) o.setAttribute(name, g.attributes[name]);
  o.setIndex(g.index);
  o.instanceCount = Math.max(1, Math.floor(g.instanceCount * fraction));
  return o;
}

export function furMaterial(rig, width = 1) {
  return new THREE.ShaderMaterial({
    uniforms: { uSample: U.uSample, ...rig, uWidth: { value: width }, uOpacity: { value: 1 } },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec3 aRoot,aNor,aDir,aPar,aTint;
      uniform float uWidth;
      varying vec3 vT,vN,vC,vP; varying float vS;
      void main(){
        float s=position.y;
        vec3 D=normalize(mix(aNor,aDir,.22+.58*s));
        vec3 p=aRoot-aNor*.03+D*(aPar.x*s);
        vec3 T=normalize(mix(aNor,aDir,min(1.,.22+1.05*s)));
        vec4 w=modelMatrix*vec4(p,1.);
        vec3 wt=normalize(mat3(modelMatrix)*T);
        vec3 e=normalize(cameraPosition-w.xyz);
        vec3 side=cross(wt,e); side/=max(length(side),1e-4);
        w.xyz+=side*position.x*aPar.y*uWidth*(1.-.9*s*s);
        vT=wt; vN=normalize(mat3(modelMatrix)*aNor); vP=w.xyz; vS=s;
        vC=aTint*(.75+.5*aPar.z);
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vT,vN,vC,vP; varying float vS;
      uniform float uOpacity;
      ${RIG}
      ${COMMON}
      vec3 lobe(vec3 T,vec3 N,vec3 V,vec3 L,vec3 K){
        float tl=dot(T,L), sl=sqrt(max(0.,1.-tl*tl));
        float wrap=smoothstep(-.45,1.,dot(N,L));
        vec3 H=normalize(L+V); float th=dot(T,H); float sh=sqrt(max(0.,1.-th*th));
        vec3 c=vC*(sl*.75+.25)*wrap;
        c+=(vC*.7+.05)*pow(sh,70.)*wrap*.45;
        // Light passing through the strand toward the viewer: the bright halo.
        c+=vC*pow(max(dot(-V,L),0.),3.)*sl*smoothstep(.1,1.,vS)*1.1;
        return c*K;
      }
      void main(){
        if(uOpacity<.999&&ditherT(2.)>uOpacity) discard;
        vec3 T=normalize(vT),N=normalize(vN),V=normalize(cameraPosition-vP);
        vec3 c=vC*mix(uGround,uSky,N.y*.5+.5);
        c+=lobe(T,N,V,uKeyDir,uKeyCol)+lobe(T,N,V,uRimDir,uRimCol);
        c*=mix(.28,1.,smoothstep(0.,.75,vS));
        gl_FragColor=vec4(c,1.);
      }`,
  });
}

export function furMesh(geometry, material) {
  const m = new THREE.Mesh(geometry, material);
  m.frustumCulled = false;
  return m;
}
