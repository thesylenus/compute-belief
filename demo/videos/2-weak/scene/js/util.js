// Shared helpers: maths, geometry builder, windows, materials, crowd, gulls.
import * as THREE from 'three';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise1 = x => { const i = Math.floor(x), f = x - i; return lerp(hash(i), hash(i + 1), f * f * (3 - 2 * f)); };
export const mod = (a, n) => ((a % n) + n) % n;
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const colCache = {};
export const col = c => (c.isColor ? c : (colCache[c] || (colCache[c] = new THREE.Color(c))));

export const NOISE = /* glsl */`
float uaH(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float uaVn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(uaH(i),uaH(i+vec2(1.,0.)),f.x),mix(uaH(i+vec2(0.,1.)),uaH(i+vec2(1.,1.)),f.x),f.y); }
float uaFbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*uaVn(p); p=p*2.03+17.1; a*=.5; } return s; }
`;

// ---------------------------------------------------------------- builder
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(),
  _s = new THREE.Vector3(), _v = new THREE.Vector3(), _e = new THREE.Euler(),
  _nm = new THREE.Matrix3(), UP = new THREE.Vector3(0, 1, 0);
const geos = {};
function base(key, make) {
  if (!geos[key]) { let g = make(); if (g.index) g = g.toNonIndexed(); geos[key] = g; }
  return geos[key];
}
function prism() {
  const A = [-.5, 0, .5], B = [.5, 0, .5], C = [0, 1, .5], a = [-.5, 0, -.5], b = [.5, 0, -.5], c = [0, 1, -.5];
  const t = [A, B, C, b, a, c, B, b, c, B, c, C, a, A, C, a, C, c];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(t.flat(), 3));
  g.computeVertexNormals();
  return g;
}
function hipRoof() {
  const g = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1).toNonIndexed();
  g.rotateY(Math.PI / 4); g.translate(0, .5, 0); g.computeVertexNormals();
  return g;
}

export class Builder {
  constructor() { this.P = []; this.N = []; this.C = []; }
  // ao = [y0, height, darkest]: darkens vertices near a contact line
  add(g, m, color, ao) {
    if (g.index) g = g.toNonIndexed();
    const c = col(color), p = g.attributes.position, n = g.attributes.normal;
    _nm.getNormalMatrix(m);
    for (let i = 0; i < p.count; i++) {
      _v.fromBufferAttribute(p, i).applyMatrix4(m);
      this.P.push(_v.x, _v.y, _v.z);
      const k = ao ? lerp(ao[2], 1, clamp((_v.y - ao[0]) / ao[1])) : 1;
      this.C.push(c.r * k, c.g * k, c.b * k);
      _v.fromBufferAttribute(n, i).applyMatrix3(_nm).normalize();
      this.N.push(_v.x, _v.y, _v.z);
    }
    return this;
  }
  put(g, x, y, z, sx, sy, sz, color, o = {}) {
    _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0));
    _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
    return this.add(g, _m, color, o.ao);
  }
  box(x, y, z, sx, sy, sz, c, o) { return this.put(base('box', () => new THREE.BoxGeometry(1, 1, 1)), x, y, z, sx, sy, sz, c, o); }
  ball(x, y, z, rx, ry, rz, c, seg = 12, o) { return this.put(base('s' + seg, () => new THREE.SphereGeometry(1, seg, Math.ceil(seg * .7))), x, y, z, rx, ry, rz, c, o); }
  dome(x, y, z, r, h, c, seg = 20) { return this.put(base('d' + seg, () => new THREE.SphereGeometry(1, seg, 8, 0, Math.PI * 2, 0, Math.PI / 2)), x, y, z, r, h, r, c); }
  gable(x, y, z, sx, h, sz, c, o) { return this.put(base('gab', prism), x, y, z, sx, h, sz, c, o); }
  hip(x, y, z, sx, h, sz, c, o) { return this.put(base('hip', hipRoof), x, y, z, sx, h, sz, c, o); }
  // tapered cylinder from point a (radius r) to point b (radius r2)
  cyl(a, b, r, c, seg = 8, r2 = r, o = {}) {
    const k = (r2 / r).toFixed(3);
    const g = base('c' + seg + '_' + k, () => new THREE.CylinderGeometry(+k, 1, 1, seg));
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length();
    _q.setFromUnitVectors(UP, d.divideScalar(L));
    _m.compose(_p.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), _q, _s.set(r, L, r));
    return this.add(g, _m, c, o.ao);
  }
  tube(x, y, z, r, h, c, seg = 20, r2 = r, o) { return this.cyl([x, y, z], [x, y + h, z], r, c, seg, r2, o); }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3));
    this.P = this.N = this.C = null;
    return g;
  }
  mesh(mat, cast = true, recv = true) {
    const m = new THREE.Mesh(this.geometry(), mat);
    m.castShadow = cast; m.receiveShadow = recv;
    return m;
  }
}

// ---------------------------------------------------------------- materials
export function inject(mat, key, uniforms, fragDecl, fragColor, fragEmis = '') {
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjP; varying vec3 vObjN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjP=position; vObjN=normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjP; varying vec3 vObjN;\n' + NOISE + fragDecl)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + fragColor)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + fragEmis);
  };
  mat.customProgramCacheKey = () => key;
  return mat;
}
const MODES = {
  wear: `
  { vec2 q = abs(vObjN.y)>.7 ? vObjP.xz : vec2(vObjP.x+vObjP.z*.97, vObjP.y);
    float a=uaFbm(q*uWs), b=uaVn(vec2(q.x*uWs*7., q.y*uWs*.6));
    diffuseColor.rgb *= .76+.42*a+.12*(b-.5); }`,
  cobble: `
  { vec2 c=vObjP.xz/vec2(.32,.21); float fw=max(fwidth(c.x),fwidth(c.y));
    float row=floor(c.y); c.x+=.5*mod(row,2.); vec2 i=floor(c), f=fract(c); vec2 e=min(f,1.-f);
    float j=smoothstep(0.,.17,min(e.x*1.5,e.y)); float k=clamp(1.25-fw*1.7,0.,1.);
    diffuseColor.rgb *= mix(.86,(.5+.5*j)*(.78+.44*uaH(i)),k)*(.72+.55*uaFbm(vObjP.xz*uWs)); }`,
  planks: `
  { float c=vObjP.z/.15; float fw=fwidth(c); float i=floor(c), f=fract(c); float e=min(f,1.-f);
    float j=smoothstep(0.,.09,e); float k=clamp(1.3-fw*2.,0.,1.);
    diffuseColor.rgb *= mix(.9,(.5+.5*j)*(.82+.3*uaH(vec2(i,3.))),k)*(.8+.4*uaVn(vec2(vObjP.x*1.2,i*7.))); }`
};
// Vertex-coloured Lambert with procedural surface variation. Returns material with .flood uniform.
export function worldMat(mode = 'wear', scale = .5) {
  const flood = { value: 0 };
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  inject(m, 'world_' + mode, { uWs: { value: scale }, uFlood: flood },
    'uniform float uWs; uniform float uFlood;\n', MODES[mode],
    'totalEmissiveRadiance += diffuseColor.rgb*vec3(1.,.66,.34)*uFlood;');
  m.flood = flood;
  return m;
}

// ---------------------------------------------------------------- windows
// Emissive panes with individual switch-on times (story hours).
export class WindowSet {
  constructor() { this.P = []; this.U = []; this.W = []; this.H = []; }
  quad(x, y, z, axis, w, h, sched, hue) {
    const r = axis === '+x' ? [0, 0, -1] : axis === '-x' ? [0, 0, 1] : [1, 0, 0];
    const v = (a, b) => [x + r[0] * a * w / 2, y + b * h / 2, z + r[2] * a * w / 2];
    const q = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
    for (const [a, b] of q) {
      this.P.push(...v(a, b)); this.U.push((a + 1) / 2, (b + 1) / 2); this.W.push(...sched); this.H.push(hue);
    }
  }
  mesh(U) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.U, 2));
    g.setAttribute('aW', new THREE.Float32BufferAttribute(this.W, 4));
    g.setAttribute('aH', new THREE.Float32BufferAttribute(this.H, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: { uT: U.uT, uFogC: U.uFogC, uFogD: U.uFogD, uGlass: U.uGlass, uGain: { value: 1 } },
      vertexShader: `attribute vec4 aW; attribute float aH; varying vec2 vU; varying vec4 vW; varying float vH; varying float vD;
        void main(){ vU=uv; vW=aW; vH=aH; vec4 e=modelViewMatrix*vec4(position,1.); vD=length(e.xyz); gl_Position=projectionMatrix*e; }`,
      fragmentShader: `uniform float uT,uFogD,uGain; uniform vec3 uFogC,uGlass; varying vec2 vU; varying vec4 vW; varying float vH; varying float vD;
        void main(){
          float on=smoothstep(vW.x,vW.x+.008,uT)*(1.-smoothstep(vW.y,vW.y+.008,uT))
                  +smoothstep(vW.z,vW.z+.008,uT)*(1.-smoothstep(vW.w,vW.w+.008,uT));
          on=clamp(on,0.,1.);
          if(vH<0. && on<.02) discard;
          float bars=vH<0.?1.:(1.-.6*(1.-smoothstep(.02,.035,abs(vU.x-.5))))*(1.-.6*(1.-smoothstep(.012,.025,abs(vU.y-.68))));
          vec3 lit=mix(vec3(1.,.47,.15),vec3(1.,.72,.40),abs(vH))*(1.1+.9*vU.y);
          vec3 c=mix(uGlass*(.55+.8*vU.y+.35*step(.5,fract(vU.x+vU.y*.45))),lit*1.35*uGain,on)*bars;
          float f=1.-exp(-uFogD*uFogD*vD*vD);
          gl_FragColor=vec4(mix(c,uFogC,f*(1.-.6*on)),1.);
        }`
    });
    const mesh = new THREE.Mesh(g, m);
    this.P = this.U = this.W = this.H = null;
    return mesh;
  }
}

// ---------------------------------------------------------------- crowd
const CROWD_COLS = ['#5d6673', '#39485e', '#6f5a4e', '#8a8478', '#4c5a50', '#7b4d4a', '#9a9ea3', '#2f333d', '#5a4a66', '#b0a596'];
export function makeCrowd(n, seed = 1) {
  const r = rng(seed), group = new THREE.Group();
  const b = new Builder();
  b.cyl([0, .86, 0], [0, 1.42, 0], .165, '#ffffff', 10, .2);
  b.ball(0, 1.42, 0, .2, .1, .13, '#ffffff', 10);
  b.ball(0, 1.63, 0, .1, .125, .11, '#e8c4a6', 10);
  b.ball(0, 1.67, -.02, .108, .1, .112, '#403733', 10);
  b.cyl([.23, 1.42, 0], [.27, .9, .06], .055, '#e6e6e6', 6, .055);
  b.cyl([-.23, 1.42, 0], [-.27, .9, .02], .055, '#e6e6e6', 6, .055);
  const l = new Builder();
  l.cyl([0, 0, 0], [0, -.8, 0], .085, '#8a8f9c', 7, .06);
  l.box(0, -.84, .05, .1, .08, .26, '#3a3431');
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const body = new THREE.InstancedMesh(b.geometry(), mat, n), legs = new THREE.InstancedMesh(l.geometry(), mat, n * 2);
  for (let i = 0; i < n; i++) {
    const c = col(CROWD_COLS[Math.floor(r() * CROWD_COLS.length)]);
    body.setColorAt(i, c); legs.setColorAt(i * 2, c); legs.setColorAt(i * 2 + 1, c);
  }
  for (const m of [body, legs]) { m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; group.add(m); }
  const M = new THREE.Matrix4(), L = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler();
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  return {
    group, n,
    hide(i) { body.setMatrixAt(i, zero); legs.setMatrixAt(i * 2, zero); legs.setMatrixAt(i * 2 + 1, zero); },
    set(i, x, y, z, yaw, ph, s = 1) {
      M.compose(P.set(x, y, z), Q.setFromEuler(E.set(0, yaw, 0)), S.set(s, s, s));
      body.setMatrixAt(i, M);
      for (let k = 0; k < 2; k++) {
        const sw = Math.sin(ph + k * Math.PI) * .5;
        L.compose(P.set(k ? -.09 : .09, .88, 0), Q.setFromEuler(E.set(sw, 0, 0)), S.set(1, 1, 1));
        legs.setMatrixAt(i * 2 + k, L.premultiply(M));
      }
    },
    commit() { body.instanceMatrix.needsUpdate = true; legs.instanceMatrix.needsUpdate = true; }
  };
}

// ---------------------------------------------------------------- gulls
export function makeGulls(n) {
  const group = new THREE.Group(), mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const b = new Builder();
  b.ball(0, 0, 0, .07, .065, .22, '#f4f3ee', 10); b.ball(0, .03, .2, .05, .05, .07, '#ffffff', 8);
  b.cyl([0, .02, .26], [0, .01, .34], .016, '#d9a13a', 5, .004); b.box(0, 0, -.25, .1, .015, .14, '#f4f3ee');
  const wing = s => new Builder().box(s * .2, 0, 0, .36, .018, .17, '#dfe3e6').box(s * .5, 0, -.05, .28, .014, .11, '#c9ced3', { ry: s * .3 })
    .box(s * .66, 0, -.1, .1, .014, .07, '#2c2f33', { ry: s * .4 }).geometry();
  const ms = [new THREE.InstancedMesh(b.geometry(), mat, n), new THREE.InstancedMesh(wing(1), mat, n), new THREE.InstancedMesh(wing(-1), mat, n)];
  ms.forEach(m => { m.frustumCulled = false; group.add(m); });
  const M = new THREE.Matrix4(), W = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler();
  return {
    group, n,
    set(i, x, y, z, yaw, flap, bank, s = 1) {
      M.compose(P.set(x, y, z), Q.setFromEuler(E.set(0, yaw, bank, 'YXZ')), S.set(s, s, s));
      ms[0].setMatrixAt(i, M);
      ms[1].setMatrixAt(i, W.makeRotationZ(flap).premultiply(M));
      ms[2].setMatrixAt(i, W.makeRotationZ(-flap).premultiply(M));
    },
    commit() { ms.forEach(m => { m.instanceMatrix.needsUpdate = true; }); }
  };
}

// Camera with parallel verticals: horizon sits at NDC height hy; jx,jy = sub-pixel jitter in NDC.
export function setLens(cam, hx, hy, jx, jy) {
  cam.updateProjectionMatrix();
  const e = cam.projectionMatrix.elements;
  e[8] = -(hx + jx); e[9] = -(hy + jy);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
}

// Hazy hill silhouette, a vertical strip facing +Z
export function ridge(x0, x1, step, z, yBase, hf, color, mat) {
  const P = [], C = [], N = [], c = col(color);
  for (let x = x0; x < x1; x += step) {
    const a = [x, yBase, z], b = [x + step, yBase, z], d = [x + step, yBase + hf(x + step), z - 80], e = [x, yBase + hf(x), z - 80];
    for (const v of [a, b, d, a, d, e]) { P.push(...v); C.push(c.r, c.g, c.b); N.push(0, .5, .866); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  return new THREE.Mesh(g, mat);
}
