import * as THREE from 'three';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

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

export function halton(i, b) {
  let f = 1;
  let r = 0;
  while (i > 0) {
    f /= b;
    r += f * (i % b);
    i = Math.floor(i / b);
  }
  return r;
}

// Linear-light [r,g,b] from an sRGB hex colour.
export const lin = (hex) => {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
};

// Smooth monotone interpolation through [x, y] pairs.
export function curve1(pts) {
  const n = pts.length;
  const d = [];
  for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  const m = [d[0]];
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]));
  m.push(d[n - 2]);
  return (x) => {
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[n - 1][0]) return pts[n - 1][1];
    let i = 0;
    while (x > pts[i + 1][0]) i++;
    const h = pts[i + 1][0] - pts[i][0];
    const t = (x - pts[i][0]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * pts[i][1] +
      (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * pts[i + 1][1] +
      (t3 - t2) * h * m[i + 1]
    );
  };
}

// Tube-like surface. fn(t) returns { c, u, v }: centre and two radius vectors.
// col(t, angle) optionally returns linear [r,g,b].
export function loft(n, m, fn, col) {
  const pos = [];
  const uv = [];
  const cols = [];
  const idx = [];
  const centres = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const { c, u, v } = fn(t);
    centres.push(c);
    for (let j = 0; j <= m; j++) {
      const a = (j / m) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pos.push(c.x + u.x * ca + v.x * sa, c.y + u.y * ca + v.y * sa, c.z + u.z * ca + v.z * sa);
      uv.push(j / m, t);
      const k = col ? col(t, a) : [1, 1, 1];
      cols.push(k[0], k[1], k[2]);
    }
  }
  const s = m + 1;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = i * s + j;
      idx.push(a, a + 1, a + s, a + 1, a + s + 1, a + s);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // Outward-facing check on a middle ring; flip the winding if needed.
  const mid = Math.floor(n / 2);
  const k = mid * s + 1;
  const N = g.attributes.normal;
  const P = g.attributes.position;
  const c = centres[mid];
  const dot = N.getX(k) * (P.getX(k) - c.x) + N.getY(k) * (P.getY(k) - c.y) + N.getZ(k) * (P.getZ(k) - c.z);
  if (dot < 0) {
    for (let i = 0; i < idx.length; i += 3) {
      const q = idx[i + 1];
      idx[i + 1] = idx[i + 2];
      idx[i + 2] = q;
    }
    g.setIndex(idx);
    g.computeVertexNormals();
  }
  weldSeam(g, n, m);
  return g;
}

// Average normals across the first/last column so no seam shows.
export function weldSeam(g, n, m) {
  const N = g.attributes.normal;
  const s = m + 1;
  const a = V();
  const b = V();
  for (let i = 0; i <= n; i++) {
    a.fromBufferAttribute(N, i * s);
    b.fromBufferAttribute(N, i * s + m);
    a.add(b).normalize();
    N.setXYZ(i * s, a.x, a.y, a.z);
    N.setXYZ(i * s + m, a.x, a.y, a.z);
  }
  N.needsUpdate = true;
}

// Round tube of varying radius through a list of points.
export function tube(points, radius, n = 24, m = 14, col) {
  const curve = new THREE.CatmullRomCurve3(points);
  const ref = Math.abs(curve.getTangent(0.5).z) > 0.8 ? V(1, 0, 0) : V(0, 0, 1);
  return loft(
    n,
    m,
    (t) => {
      const c = curve.getPoint(t);
      const T = curve.getTangent(t);
      const u = V().crossVectors(T, ref).normalize();
      const v = V().crossVectors(T, u).normalize();
      const r = radius(t);
      return { c, u: u.multiplyScalar(r), v: v.multiplyScalar(r) };
    },
    col
  );
}

// Place the camera so `target` lands exactly on `ndc` at distance `dist`, then
// offset it across the lens with a sheared frustum, which keeps the focal plane
// fixed while everything else blurs.
const _q = new THREE.Quaternion();
const _e = new THREE.Euler(0, 0, 0, 'YXZ');
export function applyView(cam, v, lx, ly, jx, jy, W, H) {
  const asp = W / H;
  const th = Math.tan((v.fov * Math.PI) / 360);
  _e.set(-v.pitch, v.yaw, 0, 'YXZ');
  _q.setFromEuler(_e);
  const p = V(v.ndc[0] * th * asp * v.dist, v.ndc[1] * th * v.dist, -v.dist).applyQuaternion(_q);
  const ap = v.aperture || 0;
  cam.position.copy(v.target).sub(p).add(V(lx * ap, ly * ap, 0).applyQuaternion(_q));
  cam.quaternion.copy(_q);
  const n = v.near || 4;
  const f = 6000;
  const top = n * th;
  const right = top * asp;
  const F = v.focus || v.dist;
  const ox = (-lx * ap * n) / F + (jx / W) * 2 * right;
  const oy = (-ly * ap * n) / F + (jy / H) * 2 * top;
  cam.near = n;
  cam.far = f;
  cam.projectionMatrix.makePerspective(-right + ox, right + ox, top + oy, -top + oy, n, f);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  cam.updateMatrixWorld(true);
}
