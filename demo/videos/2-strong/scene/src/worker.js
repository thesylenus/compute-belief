// The worker: skinned clothing and sculpted parts from distance fields, posed with inverse kinematics.
// Bind pose faces +Z, Y up, his left side is +X. All poses are given in the parent's space.
import * as THREE from 'three';
import { V3, clamp, lerp, ss, rng, mat, Builder, paneMaterial } from './core.js';

/* ------------------------------------------------ distance field helpers */
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
function cap(x, y, z, a, b, ra, rb) {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
  const h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz));
  return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - lerp(ra, rb, h);
}
function ell(x, y, z, c, r) {
  const px = x - c[0], py = y - c[1], pz = z - c[2];
  const k0 = Math.hypot(px / r[0], py / r[1], pz / r[2]), k1 = Math.hypot(px / (r[0] * r[0]), py / (r[1] * r[1]), pz / (r[2] * r[2]));
  return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1;
}
const lat3 = (() => { const r = rng(77); return new Float32Array(4096).map(() => r()); })();
function vn3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  let fx = x - ix, fy = y - iy, fz = z - iz; fx *= fx * (3 - 2 * fx); fy *= fy * (3 - 2 * fy); fz *= fz * (3 - 2 * fz);
  const L = (a, b, c) => lat3[(a & 15) | ((b & 15) << 4) | ((c & 15) << 8)];
  return lerp(lerp(lerp(L(ix, iy, iz), L(ix + 1, iy, iz), fx), lerp(L(ix, iy + 1, iz), L(ix + 1, iy + 1, iz), fx), fy),
    lerp(lerp(L(ix, iy, iz + 1), L(ix + 1, iy, iz + 1), fx), lerp(L(ix, iy + 1, iz + 1), L(ix + 1, iy + 1, iz + 1), fx), fy), fz);
}

// naive surface nets with field-gradient normals
export function surfaceNets(f, lo, hi, h, color) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h) + 1), [nx, ny, nz] = n;
  const id = (i, j, k) => i + nx * (j + ny * k);
  const val = new Float32Array(nx * ny * nz), cell = new Int32Array(nx * ny * nz).fill(-1);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) val[id(i, j, k)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const pos = [], nor = [], col = [], idx = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const cv = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let mask = 0;
    for (let c = 0; c < 8; c++) { cv[c] = val[id(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; if (cv[c] < 0) mask |= 1 << c; }
    if (mask === 0 || mask === 255) continue;
    let x = 0, y = 0, z = 0, m = 0;
    for (const [a, b] of E) {
      if ((cv[a] < 0) === (cv[b] < 0)) continue;
      const t = cv[a] / (cv[a] - cv[b]);
      x += lerp(a & 1, b & 1, t); y += lerp((a >> 1) & 1, (b >> 1) & 1, t); z += lerp(a >> 2, b >> 2, t); m++;
    }
    const px = lo[0] + (i + x / m) * h, py = lo[1] + (j + y / m) * h, pz = lo[2] + (k + z / m) * h, e = h * .6;
    let gx = f(px + e, py, pz) - f(px - e, py, pz), gy = f(px, py + e, pz) - f(px, py - e, pz), gz = f(px, py, pz + e) - f(px, py, pz - e);
    const gl = Math.hypot(gx, gy, gz) || 1;
    cell[id(i, j, k)] = pos.length / 3; pos.push(px, py, pz); nor.push(gx / gl, gy / gl, gz / gl);
    const c = color ? color(px, py, pz) : [1, 1, 1]; col.push(c[0], c[1], c[2]);
  }
  const quad = (a, b, c, d, flip) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = val[id(i, j, k)] < 0;
    if (s !== (val[id(i + 1, j, k)] < 0)) quad(cell[id(i, j - 1, k - 1)], cell[id(i, j, k - 1)], cell[id(i, j, k)], cell[id(i, j - 1, k)], !s);
    if (s !== (val[id(i, j + 1, k)] < 0)) quad(cell[id(i - 1, j, k - 1)], cell[id(i - 1, j, k)], cell[id(i, j, k)], cell[id(i, j, k - 1)], !s);
    if (s !== (val[id(i, j, k + 1)] < 0)) quad(cell[id(i - 1, j - 1, k)], cell[id(i, j - 1, k)], cell[id(i, j, k)], cell[id(i - 1, j, k)], !s);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1));
  return g;
}

/* --------------------------------------------------------- body layout */
const P0 = [0, .96, 0];
const HIP = [.09, .92, 0], KNEE = [.105, .505, .012], ANK = [.115, .09, -.01];
const SHO = [.185, 1.40, -.01], ELB = [.359, 1.168, -.01], WRI = [.515, .96, -.01];
const NECK = [0, 1.47, -.01];
const L_TH = Math.hypot(HIP[0] - KNEE[0], HIP[1] - KNEE[1], HIP[2] - KNEE[2]);
const L_SH = Math.hypot(KNEE[0] - ANK[0], KNEE[1] - ANK[1], KNEE[2] - ANK[2]);
const L_UA = Math.hypot(SHO[0] - ELB[0], SHO[1] - ELB[1]), L_FA = Math.hypot(ELB[0] - WRI[0], ELB[1] - WRI[1]);
const LEG_MAX = L_TH + L_SH - .004;
export const LAT_FOOT = .10;

function torso(x, y, z) {
  const zz = z * 1.30;
  let d = cap(x, y, zz, [0, .90, 0], [0, 1.30, .01], .188, .182);
  d = smin(d, cap(x, y, zz, [-.13, 1.395, -.012], [.13, 1.395, -.012], .078, .078), .10);
  d = smin(d, cap(x, y, z, [0, 1.42, -.012], [0, 1.495, -.004], .078, .072), .05);
  return d * .82;
}
function sleeve(x, y, z) {
  const a = Math.abs(x);
  const u = cap(a, y, z, SHO, ELB, .074, .058), f = cap(a, y, z, ELB, WRI, .057, .047);
  const cuff = cap(a, y, z, [.500, .980, -.01], [.518, .956, -.01], .049, .049);
  return smin(smin(u, f, .03), cuff, .008);
}
function jacket(x, y, z) {
  const a = Math.abs(x);
  let d = smin(torso(x, y, z), sleeve(x, y, z), .055);
  const elbow = Math.exp(-((a - ELB[0]) ** 2 + (y - ELB[1]) ** 2) / .012), waist = Math.exp(-((y - 1.05) ** 2) / .012) * (a < .24 ? 1 : 0);
  d += (vn3(x * 8 + 20, y * 7 + 20, z * 8 + 20) - .5) * .015;
  d += .0045 * Math.sin((y * .8 - a * .6) * 120 + vn3(x * 12 + 9, y * 12 + 9, z * 12 + 9) * 7) * elbow;
  d += .0035 * Math.sin(y * 95 + vn3(x * 9 + 40, y * 9, z * 9 + 7) * 9) * waist;
  // hem and open cuffs
  d = Math.max(d, .835 - y);
  const along = (a - WRI[0]) * .6 + (WRI[1] - y) * .8;
  return a > .3 ? Math.max(d, along - .022) : d;
}
function trousers(x, y, z) {
  const a = Math.abs(x);
  let d = cap(x, y, z * 1.38, [0, .93, -.005], [0, 1.0, 0], .140, .136) * .8;
  const leg = smin(cap(a, y, z, HIP, KNEE, .083, .069), cap(a, y, z, KNEE, [ANK[0], .10, ANK[2]], .068, .060), .03);
  d = smin(d, leg, .05);
  const knee = Math.exp(-((y - .5) ** 2) / .008);
  d += (vn3(x * 9 + 3, y * 6 + 30, z * 9 + 11) - .5) * .014 + .004 * Math.sin(y * 105 + vn3(x * 10, y * 10, z * 10 + 50) * 7) * knee;
  d += .004 * Math.sin(y * 130) * (1 - ss(.12, .24, y));
  return Math.max(d, .075 - y);
}
function boot(x, y, z) { // centred on the ankle x
  let d = cap(x, y, z, [0, .15, -.012], [0, .06, -.012], .056, .052);
  d = smin(d, cap(x, y * 1.05, z, [0, .048, -.045], [.006, .040, .135], .048, .046), .05);
  const sole = Math.max(Math.abs(y - .012) - .012, cap(x, 0, z, [0, 0, -.05], [.007, 0, .145], .049, .052));
  return Math.min(Math.max(d, .004 - y), sole);
}
const mirrorX = (x, s) => x * s;
function skinHead(x, y, z) {
  const a = Math.abs(x);
  let d = ell(x, y, z, [0, 1.675, -.004], [.077, .102, .096]);
  d = smin(d, ell(x, y, z, [0, 1.603, .032], [.056, .054, .060]), .05);
  d = smin(d, ell(x, y, z, [0, 1.575, .070], [.025, .021, .022]), .03);                        // chin
  d = smin(d, cap(x, y, z, [-.03, 1.690, .083], [.03, 1.690, .083], .012, .012), .025);         // brow
  d = smin(d, ell(a, y, z, [.042, 1.640, .062], [.022, .020, .022]), .03);                      // cheekbone
  d = smin(d, cap(x, y, z, [0, 1.681, .092], [0, 1.645, .113], .007, .0125), .014);             // nose
  d = smin(d, ell(a, y, z, [.0105, 1.641, .101], [.008, .007, .009]), .008);
  d = smin(d, cap(x, y, z, [-.017, 1.607, .087], [.017, 1.607, .087], .007, .007), .010);       // lips
  d = Math.max(d, -(ell(a, y, z, [.032, 1.669, .099], [.014, .009, .013])));                    // eye sockets
  d = smin(d, cap(x, y, z, [0, 1.44, -.018], [0, 1.60, -.006], .056, .051), .03);               // neck
  d = smin(d, ell(a, y, z, [.079, 1.655, -.006], [.010, .031, .019]), .006);                    // ears
  return d;
}
function hair(x, y, z) {
  const a = Math.abs(x);
  let d = Math.max(ell(x, y, z, [0, 1.672, -.010], [.082, .104, .097]), z - .012 - Math.max(0, y - 1.66) * .6, 1.615 - y);
  d = Math.min(d, cap(a, y, z, [.004, 1.6235, .104], [.030, 1.614, .087], .0085, .0045));       // moustache
  d = Math.min(d, cap(a, y, z, [.016, 1.690, .0965], [.044, 1.692, .080], .0045, .003));        // eyebrows
  return d;
}
function capField(x, y, z) {
  const line = 1.671 + z * .30;
  const e = ell(x, y, z, [0, 1.700, -.010], [.091, .108, .110]);
  const slouch = ell(x, y, z, [0, 1.772, -.042], [.062, .050, .064]);
  const dome = Math.max(smin(e, slouch, .05), line - y);
  const cuff = Math.max(e - .0075, line - y, y - line - .046);
  return smin(dome, cuff, .006) + (vn3(x * 22 + 5, y * 22, z * 22 + 8) - .5) * .004;
}
function hand(x, y, z) { // wrist at origin, fingers along +Y curled towards -Z, thumb on +X
  let d = cap(x, y, z, [0, -.05, 0], [0, .012, 0], .027, .026);
  d = smin(d, cap(x, y, z, [.004, .02, 0], [.022, .080, 0], .021, .015), .02);
  d = smin(d, cap(x, y, z, [-.004, .02, 0], [-.025, .076, 0], .021, .014), .02);
  const X = [.030, .011, -.008, -.026], R = [.0088, .0092, .0088, .0078], O = [0, .004, .001, -.006];
  for (let i = 0; i < 4; i++) {
    const a = [X[i], .080 + O[i], .002], b = [X[i] * .97, .113 + O[i], -.016], c = [X[i] * .92, .112 + O[i], -.045], e = [X[i] * .88, .093 + O[i], -.058];
    const f = Math.min(cap(x, y, z, a, b, R[i] + .001, R[i]), cap(x, y, z, b, c, R[i], R[i] - .001), cap(x, y, z, c, e, R[i] - .001, R[i] - .002));
    d = smin(d, f, .006);
  }
  const th = Math.min(cap(x, y, z, [.020, .022, -.004], [.042, .052, -.020], .0145, .011), cap(x, y, z, [.042, .052, -.020], [.033, .076, -.046], .011, .0085));
  return smin(d, th, .012);
}

/* --------------------------------------------------------- pose format */
export const Q = (yaw = 0, pitch = 0, roll = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ'));
export function newPose() {
  const hnd = () => ({ w: V3(), Y: V3(), T: V3(0, 0, 1), pole: V3(0, -.3, -1) }), ft = () => ({ a: V3(), yaw: 0, pitch: 0 });
  return { P: V3(), qP: Q(), qC: Q(), qH: Q(), hL: hnd(), hR: hnd(), fL: ft(), fR: ft(), kL: V3(0, 0, 1), kR: V3(0, 0, 1) };
}
export function blend(a, b, k) {
  if (k <= 0) return a; if (k >= 1) return b;
  const o = newPose();
  o.P.lerpVectors(a.P, b.P, k); for (const q of ['qP', 'qC', 'qH']) o[q].slerpQuaternions(a[q], b[q], k);
  for (const s of ['hL', 'hR']) for (const v of ['w', 'Y', 'T', 'pole']) o[s][v].lerpVectors(a[s][v], b[s][v], k);
  for (const s of ['fL', 'fR']) { o[s].a.lerpVectors(a[s].a, b[s].a, k); o[s].yaw = lerp(a[s].yaw, b[s].yaw, k); o[s].pitch = lerp(a[s].pitch, b[s].pitch, k); }
  for (const s of ['kL', 'kR']) o[s].lerpVectors(a[s], b[s], k);
  return o;
}
const fwd = yaw => V3(Math.sin(yaw), 0, Math.cos(yaw));
const left = yaw => V3(Math.cos(yaw), 0, -Math.sin(yaw));
// local (left, up, forward) offset turned into the parent's space
export const loc = (base, yaw, l, y, f) => V3(base.x + Math.cos(yaw) * l + Math.sin(yaw) * f, base.y + y, base.z - Math.sin(yaw) * l + Math.cos(yaw) * f);
const shoulder = (p, s) => V3(s * SHO[0], SHO[1] - P0[1], SHO[2]).applyQuaternion(p.qC).add(p.P);

// put a hand around an object axis; T is the direction the thumb points along that axis
export function hold(p, s, obj, T, yaw) {
  const sh = shoulder(p, s), el = loc(sh, yaw, s * .09, -.25, .07);
  const t = T.clone().normalize(), Y = V3().subVectors(obj, el); Y.addScaledVector(t, -Y.dot(t)).normalize();
  const X = t.clone().multiplyScalar(s), Z = V3().crossVectors(X, Y);
  const h = s > 0 ? p.hL : p.hR;
  h.w.copy(obj).addScaledVector(Y, -.085).addScaledVector(Z, .030); h.Y.copy(Y); h.T.copy(t);
  h.pole.copy(fwd(yaw)).multiplyScalar(-.5).addScaledVector(left(yaw), s * .45).add(V3(0, -.8, 0));
}
export function rest(p, s, w, Y, T, yaw) {
  const h = s > 0 ? p.hL : p.hR;
  h.w.copy(w); h.Y.copy(Y).normalize(); h.T.copy(T).normalize();
  h.pole.copy(fwd(yaw)).multiplyScalar(-.7).addScaledVector(left(yaw), s * .5).add(V3(0, -.3, 0));
}

/* ----------------------------------------------------------------- gait */
// PL: footfalls {x, y, z, h}. Foot k lands at u = k and stays pinned until u = k + 1.15. Even = right.
export function gait(u, PL, o = {}) {
  const n = PL.length, p = newPose();
  const at = v => {
    v = clamp(v, 0, n - 1); const i = Math.min(Math.floor(v), n - 2), k = v - i;
    const g = j => PL[clamp(j, 0, n - 1)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
    const cr = q => .5 * (2 * b[q] + (c[q] - a[q]) * k + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * k * k + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * k * k * k);
    return { x: cr('x'), y: lerp(b.y, c.y, k), z: cr('z'), h: lerp(b.h, c.h, k) };
  };
  const mid = at(u - .6), yaw = mid.h;
  let py = mid.y + .915;
  const feet = [0, 1].map(par => {
    let k0 = Math.floor(u); if ((k0 & 1) !== par) k0--;
    const kl = (n - 1) - (((n - 1) & 1) !== par ? 1 : 0);
    k0 = clamp(k0, par, kl);
    const s = par ? 1 : -1, a = u - k0, next = k0 + 2 <= kl;
    const sp = k => loc(PL[k], PL[k].h, s * LAT_FOOT, 0, 0);
    const b = sp(k0); let h = PL[k0].h, pitch = 0;
    if (a >= 0 && a < .18 && k0 > 1) pitch = -.22 * (1 - a / .18);
    if (next && a > .7) {
      if (a < 1.15) pitch = .5 * ss(.7, 1.15, a);
      else {
        const t = clamp((a - 1.15) / .85), c = sp(k0 + 2), up = c.y > b.y + .01;
        const y = lerp(b.y, c.y, up ? ss(0, .55, t) : ss(.45, 1, t)) + Math.sin(Math.PI * t) * .085;
        const e = ss(0, 1, t); b.set(lerp(b.x, c.x, e), y, lerp(b.z, c.z, e));
        h = lerp(h, PL[k0 + 2].h, e); pitch = lerp(.5, -.22, ss(.05, .95, t));
      }
    }
    const q = Math.max(pitch, 0);
    const an = loc(b, h, 0, .09 * Math.cos(q) + .13 * Math.sin(q), .13 + .09 * Math.sin(q) - .13 * Math.cos(q));
    const f = s > 0 ? p.fL : p.fR; f.a.copy(an); f.yaw = h; f.pitch = pitch;
    return { an, s };
  });
  const moving = ss(0, .4, u - (o.u0 ?? 0)) * (1 - ss(n - 1, n - .4, u));
  const sway = Math.cos(Math.PI * (u - .6)) * .018 * moving;
  const c = loc(V3(mid.x, 0, mid.z), yaw, -sway, 0, 0);
  // keep the pelvis low enough that both legs reach their pinned feet
  for (const { an, s } of feet) {
    const hp = loc(c, yaw, s * .09, 0, 0), r = LEG_MAX * .985, d2 = Math.min((hp.x - an.x) ** 2 + (hp.z - an.z) ** 2, r * r * .6);
    py = smin(py, an.y + Math.sqrt(r * r - d2) + .04, .02);
  }
  p.P.set(c.x, py, c.z);
  const sw = Math.cos(Math.PI * u) * moving, lean = o.lean ?? .05;
  p.qP = Q(yaw + sw * .08, 0, 0); p.qC = Q(yaw - sw * .11, lean, 0); p.qH = Q(yaw + (o.look ?? 0), .06 + (o.nod ?? 0), 0);
  for (const s of [1, -1]) {
    const th = (.12 + .42 * sw * s) , sh = shoulder(p, s);
    const w = loc(sh, yaw, s * .055, -.505 * Math.cos(th), .505 * Math.sin(th) + .03);
    const h = s > 0 ? p.hL : p.hR; h.w.copy(w); h.Y.set(0, 0, 0); h.T.copy(fwd(yaw)); h.pole.copy(fwd(yaw)).multiplyScalar(-1).addScaledVector(left(yaw), s * .25);
  }
  if (o.strap) { // left hand on the bag strap
    const at = V3(.085, .15, .17).applyQuaternion(p.qC).add(p.P);
    hold(p, 1, at, V3(-.31, .52, .05).applyQuaternion(p.qC), yaw);
  }
  p.kL.copy(fwd(p.fL.yaw)); p.kR.copy(fwd(p.fR.yaw));
  return p;
}
export function stand(base, yaw, o = {}) {
  const p = newPose();
  p.P.copy(loc(base, yaw, 0, o.hip ?? .915, 0)); p.qP = Q(yaw); p.qC = Q(yaw + (o.twist ?? 0), o.lean ?? .02); p.qH = Q(yaw + (o.look ?? 0), o.nod ?? 0, o.roll ?? 0);
  for (const s of [1, -1]) {
    const f = s > 0 ? p.fL : p.fR; f.a.copy(loc(base, yaw, s * LAT_FOOT, .09, 0)); f.yaw = yaw;
    const sh = shoulder(p, s), h = s > 0 ? p.hL : p.hR;
    h.w.copy(loc(sh, yaw, s * .06, -.50, .09)); h.Y.set(0, 0, 0); h.T.copy(fwd(yaw)); h.pole.copy(fwd(yaw)).multiplyScalar(-1).addScaledVector(left(yaw), s * .3);
  }
  p.kL.copy(fwd(yaw)).addScaledVector(left(yaw), .12); p.kR.copy(fwd(yaw)).addScaledVector(left(yaw), -.12);
  return p;
}
export function sit(base, yaw, seat, o = {}) {
  const p = newPose(), reach = o.reach ?? .43;
  p.P.copy(loc(base, yaw, 0, seat + .125, 0)); p.qP = Q(yaw, o.lean ?? 0); p.qC = Q(yaw, o.lean ?? 0, o.roll ?? 0);
  p.qH = Q(yaw + (o.look ?? 0), o.nod ?? 0, o.tilt ?? 0);
  for (const s of [1, -1]) {
    const f = s > 0 ? p.fL : p.fR; f.a.copy(loc(base, yaw, s * (o.wide ?? LAT_FOOT), .09, reach)); f.yaw = yaw;
    const w = loc(base, yaw, s * .10, seat + .215, .33);
    rest(p, s, w, loc(V3(), yaw, -s * .35, -.22, .9), loc(V3(), yaw, -s, .1, 0), yaw);
  }
  p.kL.copy(fwd(yaw)).addScaledVector(left(yaw), .1).add(V3(0, .9, 0)); p.kR.copy(fwd(yaw)).addScaledVector(left(yaw), -.1).add(V3(0, .9, 0));
  return p;
}

/* --------------------------------------------------------------- worker */
const M4 = () => new THREE.Matrix4();
function limbFrame(a, dirY, front, out = M4()) {
  const Y = dirY.clone().normalize(), X = V3().crossVectors(Y, front);
  if (X.lengthSq() < 1e-8) X.set(1, 0, 0); X.normalize();
  const Z = V3().crossVectors(X, Y);
  return out.makeBasis(X, Y, Z).setPosition(a);
}
function ik(root, target, l1, l2, pole) {
  const d = V3().subVectors(target, root), L = Math.max(d.length(), 1e-4), Lc = clamp(L, Math.abs(l1 - l2) + .02, l1 + l2 - .002); d.divideScalar(L);
  const a = (l1 * l1 - l2 * l2 + Lc * Lc) / (2 * Lc), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const p = pole.clone().addScaledVector(d, -pole.dot(d));
  if (p.lengthSq() < 1e-8) p.set(0, 0, 1).addScaledVector(d, -d.z);
  p.normalize();
  return { mid: root.clone().addScaledVector(d, a).addScaledVector(p, h), end: root.clone().addScaledVector(d, Lc), p };
}
const vec = (a, s = 1) => V3(a[0] * s, a[1], a[2]);
const lin = hex => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };

export class Worker {
  constructor() {
    const g = this.group = new THREE.Group();
    const cloth = mat(8, { rough: .88 }), rough = mat(13, { rough: .72 }), knit = mat(9, { rough: .95 }), skin = mat(13, { rough: .55 });
    this.stain = cloth.userData.u.uStain;

    // skeleton: 0 pelvis, 1 chest, 2-5 upper arm / forearm L,R, 6-9 thigh / shin L,R
    const bones = [], inv = [];
    const add = m => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; b.matrix.copy(m); g.add(b); bones.push(b); inv.push(m.clone().invert()); };
    const origin = M4().makeTranslation(...P0), Zf = V3(0, 0, 1);
    add(origin); add(origin);
    for (const s of [1, -1]) {
      add(limbFrame(vec(SHO, s), V3().subVectors(vec(ELB, s), vec(SHO, s)), Zf));
      add(limbFrame(vec(ELB, s), V3().subVectors(vec(WRI, s), vec(ELB, s)), Zf));
    }
    for (const s of [1, -1]) {
      add(limbFrame(vec(HIP, s), V3().subVectors(vec(KNEE, s), vec(HIP, s)), Zf));
      add(limbFrame(vec(KNEE, s), V3().subVectors(vec(ANK, s), vec(KNEE, s)), Zf));
    }
    this.bones = bones; this.skeleton = new THREE.Skeleton(bones, inv);

    const skinned = (geo, material, weigh) => {
      const P = geo.attributes.position, si = new Uint16Array(P.count * 4), sw = new Float32Array(P.count * 4);
      for (let i = 0; i < P.count; i++) {
        let w = weigh(P.getX(i), P.getY(i), P.getZ(i)).filter(e => e[1] > .0005).sort((a, b) => b[1] - a[1]).slice(0, 4);
        const t = w.reduce((a, e) => a + e[1], 0);
        w.forEach((e, j) => { si[i * 4 + j] = e[0]; sw[i * 4 + j] = e[1] / t; });
      }
      geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
      const m = new THREE.SkinnedMesh(geo, material); m.frustumCulled = false; m.castShadow = m.receiveShadow = true;
      g.add(m); m.bind(this.skeleton, M4()); return m;
    };
    const chestW = y => ss(.98, 1.22, y);
    const jw = (x, y, z) => {
      const s = x >= 0 ? 0 : 1, a = Math.abs(x);
      const arm = ss(-.035, .035, torso(x, y, z) - sleeve(x, y, z));
      const along = (a - SHO[0]) * .6 + (SHO[1] - y) * .8, fore = ss(-.055, .055, along - L_UA), c = chestW(y);
      return [[0, (1 - arm) * (1 - c)], [1, (1 - arm) * c], [2 + s * 2, arm * (1 - fore)], [3 + s * 2, arm * fore]];
    };
    const tw = (x, y) => {
      const th = ss(-.04, .11, HIP[1] - y), l = ss(-.022, .022, x), kn = ss(-.06, .06, KNEE[1] - y);
      return [[0, 1 - th], [6, th * l * (1 - kn)], [7, th * l * kn], [8, th * (1 - l) * (1 - kn)], [9, th * (1 - l) * kn]];
    };
    const navy = lin(0x2c4470), collar = lin(0x22365c), pants = lin(0x4a4640);
    skinned(surfaceNets(jacket, [-.62, .80, -.24], [.62, 1.60, .24], .0105, (x, y) => (y > 1.455 && Math.abs(x) < .1) || y < .862 ? collar : navy), cloth, jw);
    skinned(surfaceNets(trousers, [-.24, .05, -.2], [.24, 1.09, .2], .0105, () => pants), rough, tw);

    // canvas bag: strap follows the jacket surface, body hangs at his left hip
    const ring = [], e1 = V3(.31, -.52, 0).normalize(), c0 = V3(.045, 1.19, 0);
    for (let k = 0; k < 40; k++) {
      const an = k / 40 * Math.PI * 2, d = e1.clone().multiplyScalar(Math.cos(an)).add(V3(0, 0, Math.sin(an)));
      let r = .7; for (let i = 0; i < 40; i++) { const q = c0.clone().addScaledVector(d, r), t = torso(q.x, q.y, q.z) - .010; if (t < .001) break; r -= t * .9; }
      ring.push(c0.clone().addScaledVector(d, r));
    }
    const strap = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring, true), 120, .0105, 7, true);
    const canvas = lin(0x9c8760);
    strap.setAttribute('color', new THREE.BufferAttribute(new Float32Array(strap.attributes.position.count * 3).map((_, i) => canvas[i % 3]), 3));
    this.strap = skinned(strap, rough, (x, y) => [[0, 1 - chestW(y)], [1, chestW(y)]]);
    const bagF = (x, y, z) => {
      const bx = Math.abs(x) - (.045 + .015 * (1 - y / .28)), by = Math.abs(y - .14) - .115, bz = Math.abs(z) - .145;
      const d = Math.hypot(Math.max(bx, 0), Math.max(by, 0), Math.max(bz, 0)) + Math.min(Math.max(bx, by, bz), 0) - .02;
      const flap = Math.max(Math.abs(x - .070) - .006, Math.abs(y - .20) - .075, Math.abs(z) - .155);
      return Math.min(d, flap) + (vn3(x * 14 + 3, y * 14, z * 14) - .5) * .018;
    };
    const part = (geo, material) => { const m = new THREE.Mesh(geo, material); m.matrixAutoUpdate = false; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); return m; };
    this.bag = part(surfaceNets(bagF, [-.13, -.05, -.23], [.13, .33, .23], .011, (x, y) => y > .13 && x > .06 ? lin(0xb09a70) : canvas), rough);

    // boots, hands, head, cap
    const bootCol = (x, y) => y < .026 ? lin(0x1d1a18) : lin(0x54402e);
    const bg = surfaceNets(boot, [-.1, -.03, -.14], [.1, .24, .24], .0085, bootCol);
    this.boots = [part(bg, rough), part(bg, rough)];
    const skinC = lin(0xb57d58);
    this.hands = [1, -1].map(s => part(surfaceNets((x, y, z) => hand(mirrorX(x, s), y, z), [-.075, -.075, -.085], [.075, .15, .05], .0046, () => skinC), skin));
    const headCol = (x, y, z) => {
      const dh = hair(x, y, z);
      if (dh < .0022) return lin(0x2b2019);
      const stub = ss(1.635, 1.60, y) * ss(-.03, .03, z) * .5, chk = Math.exp(-((Math.abs(x) - .042) ** 2 + (y - 1.64) ** 2) / .0006) * .1;
      return [lerp(skinC[0], .10, stub) + chk * .3, lerp(skinC[1], .075, stub), lerp(skinC[2], .065, stub)];
    };
    this.head = part(surfaceNets((x, y, z) => Math.min(skinHead(x, y, z), hair(x, y, z)), [-.11, 1.43, -.13], [.11, 1.80, .14], .0048, headCol), skin);
    this.cap = part(surfaceNets(capField, [-.12, 1.60, -.15], [.12, 1.86, .13], .0060, () => lin(0xd01c18)), knit);
    const eb = new Builder();
    for (const s of [1, -1]) { eb.sph(s * .032, 1.669, .0765, .0125, .0100, .0112, 0xc9c2b4); eb.sph(s * .032, 1.669, .0820, .0060, .0062, .0064, 0x1c120c); }
    this.eyes = part(eb.geometry(), mat(13, { rough: .3 }));
    const lb = new Builder();
    for (const s of [1, -1]) lb.sph(s * .032, 1.669, .0770, .0132, .0122, .0125, 0xa06c4b);
    this.lids = part(lb.geometry(), skin); this.lids.visible = false;

    // hand props
    this.glass = new THREE.Group(); this.glass.matrixAutoUpdate = false;
    const prof = r => [[0, -.040], [.019, -.040], [.023, -.030], [.024, -.018], [.0185, .002], [.0205, .022], [.026, .040]].map(([a, b]) => new THREE.Vector2(a * r, b));
    const tea = new THREE.Mesh(new THREE.LatheGeometry([...prof(.9).slice(0, 6), new THREE.Vector2(0, .023)], 24), new THREE.MeshStandardMaterial({ color: 0x9a3f0c, roughness: .25, emissive: 0x3a1402, emissiveIntensity: .5 }));
    const gl = new THREE.Mesh(new THREE.LatheGeometry(prof(1.04), 28), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .2, transparent: true, opacity: .26, side: THREE.DoubleSide, depthWrite: false }));
    tea.castShadow = true; this.glass.add(tea, gl); g.add(this.glass);
    const br = new Builder(); br.sph(0, 0, 0, .040, .105, .030, 0xb9803f, false, 20, 14); br.sph(.006, 0, .004, .036, .090, .030, 0xe9dcc0, false, 18, 12);
    this.bread = part(br.geometry(), rough);
    const rl = new Builder(); // roller head at the origin, pole along +Y, roller axis X
    rl.cyl(V3(-.135, 0, 0), V3(.135, 0, 0), .030, .030, 0xd9d8d2, 18); rl.tube([V3(.135, 0, 0), V3(.165, 0, 0), V3(.165, .09, 0), V3(0, .13, 0), V3(0, .2, 0)], .0045, 0x8f9498);
    rl.cyl(V3(0, .19, 0), V3(0, 1.32, 0), .0135, .0135, 0xb48a54, 10);
    this.roller = part(rl.geometry(), rough);
    this.show({});
  }
  show(o) {
    this.group.visible = o.visible ?? true;
    this.bag.visible = this.strap.visible = !!o.bag; this.glass.visible = !!o.glass; this.bread.visible = !!o.bread; this.roller.visible = !!o.roller;
    this.lids.visible = !!o.asleep; this.eyes.visible = !o.asleep; this.stain.value = o.stain ?? 0;
  }
  setPose(p) {
    const T = (v, q) => M4().compose(v, q, V3(1, 1, 1));
    const set = (o, m) => { o.matrix.copy(m); o.matrixWorldNeedsUpdate = true; };
    const at = (q, a, s = 1) => V3(a[0] * s - P0[0], a[1] - P0[1], a[2] - P0[2]).applyQuaternion(q).add(p.P);
    set(this.bones[0], T(p.P, p.qP)); set(this.bones[1], T(p.P, p.qC));
    [1, -1].forEach((s, i) => {
      const h = s > 0 ? p.hL : p.hR, sh = at(p.qC, SHO, s), A = ik(sh, h.w, L_UA, L_FA, h.pole), front = A.p.clone().negate();
      const fa = V3().subVectors(A.end, A.mid);
      set(this.bones[2 + i * 2], limbFrame(sh, V3().subVectors(A.mid, sh), front)); set(this.bones[3 + i * 2], limbFrame(A.mid, fa, front));
      const Y = h.Y.clone().addScaledVector(fa.normalize(), Math.max(0, 1 - h.Y.length())).normalize();
      const X = h.T.clone().multiplyScalar(s); X.addScaledVector(Y, -X.dot(Y)); if (X.lengthSq() < 1e-6) X.set(Y.y, -Y.x, 0.01); X.normalize();
      set(this.hands[i], M4().makeBasis(X, Y, V3().crossVectors(X, Y)).setPosition(A.end));
      const f = s > 0 ? p.fL : p.fR, hp = at(p.qP, HIP, s), B = ik(hp, f.a, L_TH, L_SH, s > 0 ? p.kL : p.kR);
      set(this.bones[6 + i * 2], limbFrame(hp, V3().subVectors(B.mid, hp), B.p)); set(this.bones[7 + i * 2], limbFrame(B.mid, V3().subVectors(B.end, B.mid), B.p));
      set(this.boots[i], T(B.end, Q(f.yaw, f.pitch)).multiply(M4().makeTranslation(0, -.09, .01)));
    });
    const hm = T(at(p.qC, NECK), p.qH).multiply(M4().makeTranslation(-NECK[0], -NECK[1], -NECK[2]));
    for (const o of [this.head, this.cap, this.eyes, this.lids]) set(o, hm);
    set(this.bag, T(p.P, p.qP).multiply(M4().makeTranslation(.215, -.30, -.045)).multiply(M4().makeRotationX(.05)));
    this.group.updateMatrixWorld(true); this.skeleton.update();
  }
  // place a prop with its long axis along `axis`
  place(obj, pos, axis, side = V3(1, 0, 0)) {
    const Y = axis.clone().normalize(), X = side.clone().addScaledVector(Y, -side.dot(Y)).normalize(), Z = V3().crossVectors(X, Y);
    obj.matrix.makeBasis(X, Y, Z).setPosition(pos); obj.matrixWorldNeedsUpdate = true; obj.updateMatrixWorld(true);
  }
}

/* ---------------------------------------------------------------- crowd */
function personGeometry(st) {
  const k = [[.10, .50, .17 * st], [.10, .09, .30 * st]], j = [[-.10, .50, -.08 * st], [-.10, .11, -.33 * st]];
  const f = (x, y, z) => {
    let d = cap(x, y, z * 1.3, [0, .92, 0], [0, 1.32, .01], .15, .17) * .85;
    d = smin(d, cap(x, y, z * 1.3, [-.13, 1.38, 0], [.13, 1.38, 0], .07, .07) * .85, .08);
    for (const [a, l] of [[[.09, .92, 0], k], [[-.09, .92, 0], j]]) {
      d = smin(d, cap(x, y, z, a, l[0], .088, .065), .04); d = smin(d, cap(x, y, z, l[0], l[1], .063, .048), .03);
      d = smin(d, cap(x, y, z, l[1], [l[1][0], l[1][1] - .045, l[1][2] + .14], .046, .04), .03);
    }
    for (const s of [1, -1]) {
      const e = [s * .25, 1.13, -.10 * s * st], h = [s * .25, .90, .02 - .17 * s * st + .06 * st];
      d = smin(d, cap(x, y, z, [s * .18, 1.38, 0], e, .06, .05), .04); d = smin(d, cap(x, y, z, e, h, .046, .036), .03);
    }
    return smin(d, Math.min(ell(x, y, z, [0, 1.655, .01], [.085, .118, .105]), cap(x, y, z, [0, 1.42, 0], [0, 1.58, 0], .055, .05)), .02);
  };
  return surfaceNets(f, [-.4, -.03, -.55], [.4, 1.85, .62], .027, (x, y, z) =>
    y > 1.70 || (y > 1.6 && z < -.02) ? [.16, .13, .11] : y > 1.50 ? [1.25, .9, .7] : y < .10 ? [.2, .18, .17] : y < .84 && Math.abs(x) < .21 ? [.45, .45, .5] : [1, 1, 1]);
}
let peopleGeo = null;
const DULL = [0x5b5f66, 0x6b6459, 0x3f4650, 0x7b7466, 0x4d5a52, 0x8a8478, 0x474047, 0x59667a, 0x9a917f, 0x36393f];
export class Crowd {
  constructor(n, seed = 5) {
    peopleGeo ??= [personGeometry(1), personGeometry(-.35)];
    const r = rng(seed), m = mat(13, { rough: .85 });
    this.group = new THREE.Group(); this.n = n;
    this.m = peopleGeo.map(g => {
      const im = new THREE.InstancedMesh(g, m, n); im.frustumCulled = false; im.castShadow = im.receiveShadow = true;
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.group.add(im); return im;
    });
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) { c.setHex(DULL[Math.floor(r() * DULL.length)]); this.m.forEach(x => x.setColorAt(i, c)); }
    this.M = M4(); this.O = M4().makeScale(0, 0, 0); this.q = new THREE.Quaternion(); this.clear();
  }
  clear() { for (let i = 0; i < this.n; i++) this.m.forEach(x => x.setMatrixAt(i, this.O)); this.done(); }
  set(i, x, y, z, yaw, phase, scale = 1) {
    this.q.setFromAxisAngle(V3(0, 1, 0), yaw); this.M.compose(V3(x, y, z), this.q, V3(scale, scale, scale));
    const a = phase - Math.floor(phase) < .5 ? 0 : 1;
    this.m[a].setMatrixAt(i, this.M); this.m[1 - a].setMatrixAt(i, this.O);
  }
  hide(i) { this.m.forEach(x => x.setMatrixAt(i, this.O)); }
  done() { this.m.forEach(x => { x.instanceMatrix.needsUpdate = true; }); }
}
