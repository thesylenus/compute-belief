import * as THREE from 'three';

export const W = 1920, H = 1080, ASPECT = W / H;

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); };
export const fract = (x) => x - Math.floor(x);
export const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Seeded random generator (mulberry32).
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const _r = v3(), _u = v3(), _d = v3(), _t = v3(), UP = v3(0, 1, 0);

// Place a camera so that `focus` lands at normalised screen position (nx, ny),
// with `halfH` world units between screen centre and top at the focus distance.
export function aim(cam, focus, dir, halfH, nx, ny) {
  _d.copy(dir).normalize();
  _r.crossVectors(UP, _d).normalize();
  _u.crossVectors(_d, _r);
  const dist = halfH / Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
  _t.copy(focus).addScaledVector(_r, -nx * halfH * ASPECT).addScaledVector(_u, -ny * halfH);
  cam.position.copy(_t).addScaledVector(_d, dist);
  cam.up.copy(UP);
  cam.lookAt(_t);
  cam.userData.target.copy(_t);
  cam.updateMatrixWorld(true);
}

export function makeCam(fov) {
  const c = new THREE.PerspectiveCamera(fov, ASPECT, 0.4, 140);
  c.userData.target = v3();
  return c;
}

// Parametric grid. fn(u,v) -> [x,y,z]; color(u,v) -> THREE.Color.
// wrap joins v=1 to v=0 with shared vertices so normals stay smooth.
export function gridGeo(nu, nv, fn, { wrap = false, color = null } = {}) {
  const pos = [], uv = [], col = [], idx = [];
  const cols = wrap ? nv : nv + 1;
  for (let i = 0; i <= nu; i++) for (let j = 0; j < cols; j++) {
    const u = i / nu, v = j / nv;
    pos.push(...fn(u, v)); uv.push(u, v);
    if (color) { const c = color(u, v); col.push(c.r, c.g, c.b); }
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const j1 = wrap ? (j + 1) % nv : j + 1;
    const a = i * cols + j, b = (i + 1) * cols + j, c = (i + 1) * cols + j1, d = i * cols + j1;
    idx.push(a, b, c, a, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (color) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const _q = new THREE.Quaternion(), _s = v3(), _m = new THREE.Matrix4(), _e = v3();
export function setStick(mesh, i, a, b, r) {
  _e.subVectors(b, a);
  const L = Math.max(_e.length(), 1e-4);
  _q.setFromUnitVectors(UP, _e.divideScalar(L));
  _m.compose(a, _q, _s.set(r, L, r));
  mesh.setMatrixAt(i, _m);
}

export function setBall(mesh, i, p, r) {
  _m.compose(p, _q.identity(), _s.set(r, r, r));
  mesh.setMatrixAt(i, _m);
}
