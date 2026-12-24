// Skyline, landmarks, ferry model and reusable set pieces. Compass frame: +X east, +Z south.
import * as THREE from 'three';
import { V3, clamp, lerp, ss, rng, Kit, MATS, mat } from './core.js';

const TAU = Math.PI * 2;
const LEAD = 0x8b969c, GOLD = 0xb8923a;

const BLOBS = [1, 2, 3].map(s => {
  const g = new THREE.IcosahedronGeometry(1, 1), P = g.attributes.position, N = g.attributes.normal, v = V3();
  for (let i = 0; i < P.count; i++) {
    v.fromBufferAttribute(P, i).normalize();
    const d = 1 + .16 * Math.sin(v.x * 5 + s * 3) * Math.sin(v.y * 6 + s) + .11 * Math.sin(v.z * 11 + s * 5) * Math.sin(v.x * 9 + v.y * 7);
    N.setXYZ(i, v.x, v.y, v.z); P.setXYZ(i, v.x * d, v.y * d, v.z * d);
  }
  return g;
});
const place = (x, y, z, sx, sy, sz, ry = 0) => new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), ry), V3(sx, sy, sz));
export function tree(k, x, y, z, s, r, cypress = false) {
  if (cypress) { k.leaf.geo(BLOBS[0], place(x, y + s * 1.1, z, s * .2, s * 1.15, s * .2, r() * 6), 0x27382a); return; }
  const cols = [0x4d5f33, 0x5d6632, 0x7a6a30, 0x3f5530, 0x8a6b2e];
  const n = 3 + Math.floor(r() * 2), c = cols[Math.floor(r() * cols.length)];
  for (let i = 0; i < n; i++) k.leaf.geo(BLOBS[i % 3], place(x + (r() - .5) * s * .9, y + s * (.55 + r() * .4), z + (r() - .5) * s * .9, s * (.42 + r() * .2), s * (.36 + r() * .16), s * (.42 + r() * .2), r() * 6), c);
}

// flat window quad with outward direction ry (0 = +Z)
export function pane(k, x, y, z, ry, w, h, seed, mode, to = 'pane') {
  const c = Math.cos(ry), s = Math.sin(ry), q = (l, u) => V3(x + c * l, y + u, z - s * l);
  k[to].quad(q(-w / 2, -h / 2), q(w / 2, -h / 2), q(w / 2, h / 2), q(-w / 2, h / 2), 0xffffff, [[0, 0, seed, mode], [1, 0, seed, mode], [1, 1, seed, mode], [0, 1, seed, mode]]);
}
export function lantern(k, x, y, z, w, h, mode = 1) { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; pane(k, x + Math.sin(a) * w / 2, y, z + Math.cos(a) * w / 2, a, w, h, .37, mode); } }
export function rail(k, pts, h, col, bars = 3, gap = 1.1, r = .02) {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], L = a.distanceTo(b), n = Math.max(1, Math.round(L / gap));
    for (let j = 0; j <= n; j++) { const p = V3().lerpVectors(a, b, j / n); k.clean.cyl(p, V3(p.x, p.y + h, p.z), r * 1.25, r * 1.25, col, 6); }
    for (let j = 1; j <= bars; j++) k.clean.cyl(V3(a.x, a.y + h * j / bars, a.z), V3(b.x, b.y + h * j / bars, b.z), r, r, col, 6);
  }
}

/* ------------------------------------------------------------ mosques */
function minaret(k, x, y, z, h, r, balconies, col) {
  k.far.box(x, y + h * .13, z, r * 2.7, h * .26, r * 2.7, col);
  k.far.cyl(V3(x, y + h * .24, z), V3(x, y + h * .30, z), r * 1.35, r, col, 14);
  k.far.cyl(V3(x, y + h * .30, z), V3(x, y + h * .84, z), r, r * .86, col, 14);
  for (let i = 0; i < balconies; i++) {
    const by = y + h * (.79 - i * .15);
    k.far.cyl(V3(x, by - r * 1.1, z), V3(x, by, z), r * .9, r * 1.7, col, 14); k.far.cyl(V3(x, by, z), V3(x, by + 1.2, z), r * 1.72, r * 1.72, col, 14);
    lantern(k, x, by + 1.8, z, r * 1.9, .5);
  }
  k.far.cyl(V3(x, y + h * .84, z), V3(x, y + h * .975, z), r * 1.06, r * .06, LEAD, 14);
  k.far.cyl(V3(x, y + h * .97, z), V3(x, y + h, z), .16, .06, GOLD, 5);
}
const dome = (k, x, y, z, r, hk, col = LEAD) => { k.far.sph(x, y, z, r, r * hk, r, col, true, r > 6 ? 40 : 16, r > 6 ? 24 : 10); if (r > 3) k.far.cyl(V3(x, y + r * hk - .2, z), V3(x, y + r * hk + r * .22, z), .28, .06, GOLD, 5); };
export function mosque(k, x, y, z, o) {
  const { w, d, h, r, col } = o, h2 = h * 1.32, dk = .8;
  k.far.box(x, y + h / 2 - 4, z, w, h + 8, d, col); k.far.box(x, y + h, z, w * 1.02, .8, d * 1.02, col);
  k.far.box(x, y + (h + h2) / 2, z, w * .70, h2 - h, d * .70, col);
  k.far.cyl(V3(x, y + h2, z), V3(x, y + h2 + r * .32, z), r * 1.06, r * 1.03, col, 40);
  for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, c = Math.cos(a), s = Math.sin(a); k.far.box(x + c * r * 1.06, y + h2 + r * .16, z + s * r * 1.06, r * .10, r * .36, r * .10, col, -a); k.far.box(x + Math.cos(a + .112) * r * 1.03, y + h2 + r * .17, z + Math.sin(a + .112) * r * 1.03, .25, r * .2, r * .09, 0x33383c, -a - .112); }
  dome(k, x, y + h2 + r * .32, z, r, o.flat ?? .8);
  const sr = r * .80, dirs = o.semis === 2 ? [0, 2] : [0, 1, 2, 3];
  for (const i of dirs) { const a = i * Math.PI / 2; dome(k, x + Math.cos(a) * r * .98, y + h2 - r * .28, z + Math.sin(a) * r * .98, sr, .74); }
  if (o.semis === 2) for (const s of [1, -1]) { // great tympanum arches and buttresses on the long sides
    k.far.box(x, y + h2 - r * .1, z + s * r * 1.02, r * 1.9, r * .9, 2.2, col);
    for (const t of [1, -1]) k.far.box(x + t * r * .98, y + h2 * .5, z + s * r * 1.45, r * .42, h2 * 1.06, r * .95, o.col2 ?? col);
  }
  for (const a of [1, -1]) for (const b of [1, -1]) {
    const cx = x + a * w * .37, cz = z + b * d * .37; k.far.cyl(V3(cx, y + h, cz), V3(cx, y + h + r * .22, cz), r * .3, r * .3, col, 12); dome(k, cx, y + h + r * .22, cz, r * .3, .8);
    k.far.cyl(V3(x + a * r * .92, y + h2, z + b * r * .92), V3(x + a * r * .92, y + h2 + r * .45, z + b * r * .92), r * .13, r * .13, col, 10); dome(k, x + a * r * .92, y + h2 + r * .45, z + b * r * .92, r * .14, 1.2);
  }
  for (const b of [1, -1]) for (let i = 0; i < 6; i++) { const t = (i + .5) / 6 * 2 - 1; dome(k, x + t * w * .42, y + h, z + b * d * .45, w * .055, .75); dome(k, x + b * w * .45, y + h, z + t * d * .42, w * .055, .75); }
  for (let row = 0; row < 3; row++) for (let i = 0; i < 11; i++) {
    const t = (i + .5) / 11 * 2 - 1, wy = y + h * (.2 + row * .28);
    for (const s of [1, -1]) { k.far.box(x + t * w * .47, wy, z + s * (d / 2 + .05), w * .028, h * .15, .3, 0x32363a); k.far.box(x + s * (w / 2 + .05), wy, z + t * d * .47, .3, h * .15, d * .028, 0x32363a); }
  }
  if (o.court) { // arcaded forecourt
    const [cx, cz, cw, cd] = o.court; k.far.box(x + cx, y + h * .2 - 4, z + cz, cw, h * .4 + 8, cd, col);
    for (let i = 0; i < 9; i++) { const t = (i + .5) / 9 * 2 - 1; for (const s of [1, -1]) { dome(k, x + cx + t * cw * .46, y + h * .4, z + cz + s * cd * .44, 2.6, .7); dome(k, x + cx + s * cw * .44, y + h * .4, z + cz + t * cd * .46, 2.6, .7); } }
  }
  for (const [mx, mz, mh, mr, nb] of o.min) minaret(k, x + mx, y - 3, z + mz, mh, mr, nb, o.mcol ?? col);
}

/* -------------------------------------- the historic peninsula, one model */
const hill = (x, z) => {
  const b = Math.min((z - 480) * 1, (430 - x) * .9, 1560 - z);
  if (b < 0) return -5;
  return 2 + 44 * ss(12, 330, z - 480) * ss(0, 250, 430 - x) * ss(0, 330, 1560 - z) * (.86 + .24 * Math.sin((x + 1500) / 260 * 1.3)) * ss(-3400, -2200, x);
};
function buildPeninsula() {
  const k = new Kit(), r = rng(2024), S = 26;
  for (let x = -2600; x < 440; x += S) for (let z = 470; z < 1570; z += S) {
    const y = (a, b) => hill(a, b); if (y(x, z) < 0 && y(x + S, z + S) < 0 && y(x + S, z) < 0 && y(x, z + S) < 0) continue;
    k.far.quad(V3(x, y(x, z + S), z + S), V3(x + S, y(x + S, z + S), z + S), V3(x + S, y(x + S, z), z), V3(x, y(x, z), z), 0x59594a);
  }
  // sea wall and quay line
  for (let x = -2500; x < 400; x += 40) k.far.box(x + 20, 1.2, 482, 40, 4, 5, 0x8b8578);
  for (let z = 500; z < 1500; z += 40) k.far.box(424, 2, z + 20, 5, 6, 40, 0x8b8578);
  const marks = [[-120, 850, 85], [-190, 1190, 85], [180, 665, 190], [-480, 548, 48], [-1150, 905, 92], [-850, 990, 26], [-660, 900, 40]];
  const free = (x, z) => marks.every(([a, b, q]) => Math.hypot(x - a, z - b) > q);
  const wall = [0xcdbfa6, 0xbfae95, 0xd8cdb8, 0xb59f86, 0xa8a196, 0xc9b28c, 0xb8a79c, 0xd2c5b4, 0x9f9284], roof = [0xa3573a, 0x95503a, 0xb0674a, 0x8a4c38, 0x7d6a5e];
  let n = 0;
  for (let t = 0; t < 9000 && n < 1900; t++) {
    const x = -2350 + r() * 2560, z = 494 + Math.pow(r(), 1.5) * 760; if (!free(x, z) || hill(x, z) < 1 || (x > -40 && z < 760)) continue;
    const y = hill(x, z), w = 9 + r() * 11, d = 9 + r() * 9, fl = 2 + Math.floor(r() * 4), h = fl * 3.1, ry = Math.round(r() * 2) * .5 + r() * .25 - .3;
    k.facade.house(x, y - 5, z, w, h + 5, d, ry, wall[Math.floor(r() * wall.length)], r() * 7, fl + 1);
    if (r() < .74) k.far.hip(x, y + h, z, w + 1, d + 1, 2 + r() * 1.6, ry, roof[Math.floor(r() * roof.length)]);
    n++;
  }
  for (let t = 0; t < 330; t++) { const x = -20 + r() * 420, z = 498 + r() * 330; if (Math.hypot((x - 180) / 1.35, z - 690) < 62 || hill(x, z) < 1) continue; tree(k, x, hill(x, z) - 1, z, 9 + r() * 8, r, r() < .12); }
  for (let t = 0; t < 220; t++) { const x = -2200 + r() * 2200, z = 500 + r() * 700; if (hill(x, z) > 1) tree(k, x, hill(x, z) - 1, z, 7 + r() * 7, r, r() < .2); }

  // Topkapi Palace: long walls, kitchen chimneys, Tower of Justice
  { const y = hill(180, 690) - 1;
    for (let i = 0; i < 9; i++) { const x = 50 + i * 30, h = 8 + (i % 3) * 3; k.far.box(x, y + h / 2 - 3, 690 + (i % 2) * 14, 31, h + 6, 24, 0xcbbfa8); k.far.hip(x, y + h, 690 + (i % 2) * 14, 33, 26, 4.5, 0, LEAD); }
    for (let i = 0; i < 10; i++) { const x = 208 + i * 10.5; k.far.cyl(V3(x, y + 9, 664), V3(x, y + 17, 664), 3.6, 1.5, 0xc4b8a2, 10); k.far.cyl(V3(x, y + 17, 664), V3(x, y + 19.5, 664), 1.9, .2, LEAD, 10); }
    k.far.box(120, y + 14, 700, 9.5, 34, 9.5, 0xd3c8b2); k.far.box(120, y + 33, 700, 8, 7, 8, 0xd9d0bd); k.far.cyl(V3(120, y + 36.5, 700), V3(120, y + 54, 700), 6, .15, LEAD, 8);
    for (const [x, z, q] of [[70, 672, 5], [96, 676, 4], [150, 672, 5.5], [290, 676, 6]]) { k.far.cyl(V3(x, y, z), V3(x, y + 11, z), q, q, 0xcfc4ae, 12); dome(k, x, y + 11, z, q, .75); } }
  // Hagia Sophia: four minarets, shallow dome, heavy buttresses
  { const y = hill(-120, 850); mosque(k, -120, y, 850, { w: 78, d: 72, h: 25, r: 17.5, flat: .66, semis: 2, col: 0xc79c82, col2: 0xb98f78, mcol: 0xd2c6b0, court: [-54, 0, 26, 66],
    min: [[44, -42, 62, 2.6, 1], [44, 42, 60, 2.7, 1], [-48, -42, 63, 3.2, 1], [-48, 42, 63, 3.2, 1]] }); }
  // Blue Mosque: six minarets, cascade of semi-domes
  { const y = hill(-190, 1190) + 5; mosque(k, -190, y, 1190, { w: 66, d: 62, h: 23, r: 13.5, col: 0xb7b9b6, court: [-62, 0, 58, 62],
    min: [[35, -33, 66, 1.9, 3], [35, 33, 66, 1.9, 3], [-35, -33, 66, 1.9, 3], [-35, 33, 66, 1.9, 3], [-93, -33, 54, 1.8, 2], [-93, 33, 54, 1.8, 2]] }); }
  // Yeni Cami on the waterfront
  mosque(k, -480, 6, 548, { w: 44, d: 42, h: 19, r: 9.5, col: 0xb3aea3, court: [0, 40, 38, 36], min: [[-24, 20, 50, 1.6, 3], [24, 20, 50, 1.6, 3]] });
  // Suleymaniye: two tall minarets by the dome, two shorter at the far corners of the court
  { const y = hill(-1150, 905) + 7; k.far.box(-1150, y - 9, 905, 190, 20, 130, 0xa79f90);
    mosque(k, -1150, y, 905, { w: 68, d: 66, h: 25, r: 15, semis: 2, col: 0xcabfaa, court: [62, 0, 54, 62], min: [[36, -33, 76, 2.2, 3], [36, 33, 76, 2.2, 3], [90, -33, 56, 1.9, 2], [90, 33, 56, 1.9, 2]] });
    for (let i = 0; i < 9; i++) { const x = -1235 + i * 20; k.far.box(x, y - 6, 838, 18, 11, 14, 0xb9ad98); dome(k, x, y - .5, 838, 5.4, .62); k.far.cyl(V3(x + 9, y - 1, 838), V3(x + 9, y + 7, 838), .8, .6, 0xb9ad98, 6); } }
  // Beyazit tower
  { const y = hill(-850, 990); k.far.cyl(V3(-850, y, 990), V3(-850, y + 58, 990), 5.2, 3.6, 0xcfc8bb, 16); for (let i = 0; i < 4; i++) k.far.cyl(V3(-850, y + 58 + i * 6.5, 990), V3(-850, y + 63.5 + i * 6.5, 990), 5.4 - i * .9, 5.2 - i * .9, 0xd8d2c6, 12); k.far.cyl(V3(-850, y + 84, 990), V3(-850, y + 96, 990), .4, .1, 0x777777, 6); }
  // Nuruosmaniye-scale mosque between the great ones
  mosque(k, -660, hill(-660, 900) + 3, 900, { w: 34, d: 34, h: 20, r: 11, col: 0xbdb4a4, min: [[-20, 17, 52, 1.6, 2], [-20, -17, 52, 1.6, 2]] });
  return k.group(true);
}
let peninsula = null;
export const getPeninsula = () => (peninsula ??= buildPeninsula()).clone(true);

// Galata side for the street view
export function buildGalata() {
  const k = new Kit(), r = rng(88), hh = (x, z) => 2 + 62 * Math.exp(-(((x + 200) / 420) ** 2) - ((z / 420) ** 2));
  const wall = [0xcdbfa6, 0xbfae95, 0xd8cdb8, 0xb59f86, 0xa8a196, 0xb8a79c];
  for (let i = 0; i < 620; i++) {
    const x = -640 + r() * 700, z = -620 + r() * 1130, y = hh(x, z), fl = 3 + Math.floor(r() * 5), w = 10 + r() * 14;
    k.facade.house(x, y - 12, z, w, fl * 3.1 + 12, 10 + r() * 10, r() * .5, wall[Math.floor(r() * wall.length)], r() * 9, fl + 3);
    if (r() < .5) k.far.hip(x, y + fl * 3.1, z, w + 1, 14, 2.5, r() * .4, 0x98553c);
  }
  const y = hh(-150, 60) + 2;
  k.far.cyl(V3(-150, y - 6, 60), V3(-150, y + 40, 60), 8.4, 8.0, 0xb9ad99, 24); k.far.cyl(V3(-150, y + 40, 60), V3(-150, y + 46, 60), 9, 9, 0xc4b8a4, 24);
  k.far.cyl(V3(-150, y + 46, 60), V3(-150, y + 50, 60), 7, 7, 0xb9ad99, 24); k.far.cyl(V3(-150, y + 50, 60), V3(-150, y + 66, 60), 8.2, .3, 0x5d666b, 24);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; pane(k, -150 + Math.sin(a) * 9.1, y + 43, 60 + Math.cos(a) * 9.1, a, 2, 3.4, .3, 1); }
  return k.group(true);
}

export function buildMaidenTower() {
  const k = new Kit(), st = 0xd9d0bf;
  k.far.cyl(V3(0, -3, 0), V3(0, 1.8, 0), 15, 13.5, 0x9c9484, 28); k.far.box(0, 3.4, 0, 19, 4.2, 15, st); k.far.box(0, 5.7, 0, 19.6, .5, 15.6, 0xe6dfd0);
  k.tile.hip(3.5, 5.9, 0, 13, 15.6, 2.2, 0, 0x9d5c42);
  k.far.box(-4, 9.4, 0, 8.4, 9.5, 8.4, st); k.far.box(-4, 14.4, 0, 9.6, .7, 9.6, 0xe6dfd0);
  rail(k, [V3(-8.6, 14.7, 4.6), V3(.6, 14.7, 4.6), V3(.6, 14.7, -4.6), V3(-8.6, 14.7, -4.6), V3(-8.6, 14.7, 4.6)], 1.1, 0xe6dfd0, 2, 1.2, .06);
  k.far.cyl(V3(-4, 14.7, 0), V3(-4, 19, 0), 3, 3, st, 16); k.far.cyl(V3(-4, 19, 0), V3(-4, 19.5, 0), 3.6, 3.6, 0xe6dfd0, 16);
  k.far.sph(-4, 19.5, 0, 3.2, 2.5, 3.2, 0x5f6c72, true, 24, 14); k.far.cyl(V3(-4, 21.9, 0), V3(-4, 23, 0), .9, .7, st, 10); k.far.cyl(V3(-4, 23, 0), V3(-4, 25, 0), .8, .05, 0x5f6c72, 10); k.far.cyl(V3(-4, 24.8, 0), V3(-4, 32, 0), .12, .06, 0xdddddd, 6);
  for (let i = 0; i < 6; i++) { pane(k, 9.56, 3.6, -5.6 + i * 2.25, Math.PI / 2, 1.1, 1.8, .2 + i * .1, 1); pane(k, -8 + i * 3.1, 3.6, 7.56, 0, 1.2, 1.8, .15 + i * .1, 1); }
  for (let i = 0; i < 3; i++) for (const y of [8.2, 11.8]) pane(k, .22, y, -2.4 + i * 2.4, Math.PI / 2, .9, 1.7, .4 + i * .07, y > 10 ? 1 : 3);
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; pane(k, -4 + Math.sin(a) * 3.03, 17, Math.cos(a) * 3.03, a, .8, 2, .5, 1); }
  return k.group(true);
}

/* --------------------------------------------------------------- ferry
   Local frame: bow at x = -20, stern at x = 14, keel y = 0, deck about 4.4, half beam 4.5. */
const halfBeam = x => x < -10 ? 4.5 * Math.pow(Math.sin(clamp((x + 20) / 10) * Math.PI / 2), .8) + .03 : x > 9 ? 4.5 * (1 - .22 * ((x - 9) / 5) ** 2) : 4.5;
const deckY = x => 4.4 + (x < -8 ? 1.2 * ((-8 - x) / 12) ** 2 : 0);
function hullGeometry() {
  const NX = 150, NY = 40, pos = [], idx = [], nor = [];
  for (const s of [1, -1]) {
    const base = pos.length / 3;
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
      const x = -20 + 34 * i / NX, v = Math.pow(j / NY, 1.4), k = x < -10 ? clamp((x + 20) / 10) : 1, vb = .115 + .8 * (1 - k) ** 1.4;
      const t = 1 - Math.min(v / vb, 1), w = Math.sqrt(1 - t * t);
      pos.push(x + (1 - v) * 2.4 * (1 - k), v * deckY(x), s * halfBeam(x) * w);
    }
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = base + j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1;
      if (s > 0) idx.push(a, b, d, a, d, c); else idx.push(a, d, b, a, c, d);
    }
  }
  const row = (NX + 1), side = (NY + 1) * row;
  for (let j = 0; j < NY; j++) { const a = j * row + NX, c = a + row; idx.push(a, a + side, c + side, a, c + side, c); }
  for (let i = 0; i < NX; i++) { const a = NY * row + i; idx.push(a, a + 1, a + 1 + side, a, a + 1 + side, a + side); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals();
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(pos.length).fill(1), 3));
  return g;
}
export function buildFerry({ hullMaterial = null, litMode = 1 } = {}) {
  const k = new Kit(), g = new THREE.Group(), WH = 0xe4e1d6, DK = 0x6d7570, TR = 0x26364a, WD = 0x8a5a34;
  const hull = new THREE.Mesh(hullGeometry(), hullMaterial ?? mat(4, { rough: .45, side: THREE.DoubleSide, color: 0xe6e3da }));
  hull.castShadow = hull.receiveShadow = true; g.add(hull);
  // rubbing strake, deck edge, bulwark at the bow
  for (const s of [1, -1]) {
    const line = (dy, r, c, x0 = -19.6, x1 = 14) => { const p = []; for (let x = x0; x <= x1 + .01; x += .7) p.push(V3(x, deckY(x) + dy, s * (halfBeam(x) + .02))); k.steel.tube(p, r, c, 6); };
    line(-.10, .085, TR); line(.02, .05, WH); line(.95, .035, WD, -9, 14);
    for (let x = -9; x <= 14; x += 1.15) k.clean.cyl(V3(x, deckY(x), s * halfBeam(x)), V3(x, deckY(x) + .95, s * halfBeam(x)), .025, .025, WH, 6);
    line(.33, .018, WH, -9, 14); line(.64, .018, WH, -9, 14);
    for (let x = -19.8; x < -9; x += .6) { const a = x, b = x + .6, q = (t, y) => V3(t, deckY(t) + y, s * (halfBeam(t) + .01)); s > 0 ? k.steel.quad(q(a, 0), q(b, 0), q(b, 1), q(a, 1), WH) : k.steel.quad(q(b, 0), q(a, 0), q(a, 1), q(b, 1), WH); s > 0 ? k.steel.quad(q(b, 0), q(a, 0), q(a, 1), q(b, 1), WH) : k.steel.quad(q(a, 0), q(b, 0), q(b, 1), q(a, 1), WH); }
    // portholes
    for (let x = -8; x < 9; x += 2.1) k.clean.cyl(V3(x, 3.35, s * 4.44), V3(x, 3.35, s * 4.53), .2, .2, 0x20262a, 16);
  }
  const deck = (x0, x1, y, hz, h, w0, w1, wz, wh) => {
    k.steel.span(x0, y, -hz, x1, y + h, hz, WH);
    const n = Math.round((w1 - w0) / 1.45);
    for (const s of [1, -1]) for (let i = 0; i < n; i++) {
      const x = lerp(w0, w1, (i + .5) / n), ry = s > 0 ? 0 : Math.PI;
      pane(k, x, y + wz, s * (hz + .03), ry, 1.02, wh, .1 + i * .013, litMode);
      k.clean.box(x, y + wz + wh / 2 + .05, s * (hz + .03), 1.18, .08, .07, DK); k.clean.box(x, y + wz - wh / 2 - .05, s * (hz + .04), 1.18, .08, .1, DK);
      for (const t of [-.56, .56]) k.clean.box(x + t, y + wz, s * (hz + .03), .08, wh + .1, .07, DK);
    }
    for (const [x, ry] of [[x0 - .03, -Math.PI / 2], [x1 + .03, Math.PI / 2]]) for (let i = -1; i <= 1; i++) pane(k, x, y + wz, i * hz * .6, ry, 1.2, wh, .2, litMode);
  };
  deck(-10.5, 10, 4.4, 3.35, 2.45, -9.8, 9.4, 1.45, 1.05);
  k.steel.span(-12.8, 6.85, -4.4, 12, 7.0, 4.4, WH); k.steel.span(-12.85, 6.80, -4.46, 12.05, 6.92, 4.46, TR);
  for (const s of [1, -1]) for (let x = -12; x <= 11.6; x += 2.95) k.clean.cyl(V3(x, 4.4, s * 4.25), V3(x, 6.85, s * 4.25), .05, .05, WH, 8);
  deck(-8.6, 6.5, 7.0, 2.8, 2.25, -8, 6, 1.35, .95);
  rail(k, [V3(-8.8, 7, 4.3), V3(12, 7, 4.3), V3(12, 7, -4.3), V3(-12.6, 7, -4.3), V3(-12.6, 7, 4.3), V3(-8.8, 7, 4.3)], 1, WH, 3, 1.2, .018);
  k.steel.span(-10.2, 9.25, -3.9, 10.5, 9.38, 3.9, WH);
  for (const s of [1, -1]) for (let x = 7.4; x <= 10.2; x += 1.4) k.clean.cyl(V3(x, 7, s * 3.7), V3(x, 9.25, s * 3.7), .045, .045, WH, 8);
  for (const s of [1, -1]) for (let i = 0; i < 4; i++) { k.plank.box(8.2 + i * .95, 7.42, s * 1.7, .42, .06, 2.6, WD); k.plank.box(8.42 + i * .95, 7.72, s * 1.7, .06, .5, 2.6, WD); }
  deck(-9.4, -6.2, 9.38, 2.0, 2.05, -9.2, -6.4, 1.3, .85); k.steel.span(-9.9, 11.43, -2.4, -5.8, 11.53, 2.4, WH);
  // funnel, vents, mast, rafts
  { const f = new THREE.CylinderGeometry(1, 1.08, 3.3, 30); k.steel.geo(f, place(.6, 11.0, 0, 1.55, 1, 1.02), 0xc9a24e); k.steel.geo(new THREE.CylinderGeometry(1, 1, .8, 30), place(.6, 12.95, 0, 1.56, 1, 1.03), 0x202326); k.steel.geo(new THREE.CylinderGeometry(1, 1, .22, 30), place(.6, 12.2, 0, 1.58, 1, 1.05), WH); }
  for (const [x, z] of [[-3.6, 1.6], [-3.6, -1.6], [4.2, 1.8], [4.2, -1.8]]) { k.clean.cyl(V3(x, 9.38, z), V3(x, 10.5, z), .2, .2, WH, 12); k.clean.sph(x - .1, 10.6, z, .34, .3, .34, WH); }
  k.clean.cyl(V3(-7.6, 11.5, 0), V3(-7.3, 17, 0), .1, .05, WH, 8); k.clean.cyl(V3(-7.5, 14.4, -1.4), V3(-7.5, 14.4, 1.4), .035, .035, WH, 6); k.clean.box(-7.9, 13.2, 0, .15, .16, 1.7, 0x8a9094);
  k.clean.tube([V3(-7.3, 16.8, 0), V3(-19.4, 6.7, 0)], .012, 0x3c4044, 5); k.clean.tube([V3(-7.3, 16.8, 0), V3(.6, 13.3, 0)], .012, 0x3c4044, 5);
  for (const s of [1, -1]) for (const x of [3.0, 5.1, 7.2]) { k.clean.cyl(V3(x - .6, 9.75, s * 3.2), V3(x + .6, 9.75, s * 3.2), .3, .3, 0xd6d3c9, 14); k.clean.box(x, 9.5, s * 3.2, .9, .2, .5, DK); }
  // running gear
  for (const s of [1, -1]) k.steel.cyl(V3(10.5, .7, s * 1.3), V3(14.3, .5, s * 1.3), .09, .09, 0x4d4a45, 8);
  for (const s of [1, -1]) for (let i = 0; i < 4; i++) k.clean.box(14.35, .5 + Math.cos(i * Math.PI / 2 + .3) * .38, s * 1.3 + Math.sin(i * Math.PI / 2 + .3) * .38, .06, .62, .3, 0x9a7a45, .5, -(i * Math.PI / 2 + .3));
  k.steel.box(15.0, 1.1, 0, .9, 1.9, .14, 0x3f4644);
  if (litMode === 1) { lantern(k, -7.3, 16.6, 0, .3, .4); for (const s of [1, -1]) for (let x = -11; x < 12; x += 4) pane(k, x, 6.74, s * 4.0, s > 0 ? 0 : Math.PI, 1, .12, .3, 1); }
  g.add(k.group());
  return g;
}

/* ----------------------------------------------------------- set pieces */
export function leafTree(x, y, z, seed) { // foreground plane tree with real leaves
  const r = rng(seed), k = new Kit(), g = new THREE.Group(), tips = [];
  const grow = (p, d, L, rad, n) => {
    const q = p.clone().addScaledVector(d, L); k.plaster.cyl(p, q, rad, rad * .68, 0x6b6252, 9); if (n <= 1) tips.push(q); if (!n) return;
    const m = 2 + (r() < .55 ? 1 : 0); for (let i = 0; i < m; i++) grow(q, d.clone().add(V3((r() - .5) * 1.7, (r() - .2) * .7, (r() - .5) * 1.7)).normalize(), L * (.62 + r() * .22), rad * .62, n - 1);
  };
  grow(V3(x, y, z), V3(.02, 1, -.06).normalize(), 3.1, .2, 4); g.add(k.group());
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, .06, .05, .012, .085, .10, 0, .03, .11, .01, 0, .16, 0, -.03, .11, .01, -.085, .10, 0, -.06, .05, .012]), 3));
  lg.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5, 0, 5, 6, 0, 6, 7]); lg.computeVertexNormals();
  const N = 7500, im = new THREE.InstancedMesh(lg, mat(13, { rough: .7, side: THREE.DoubleSide, vertexColors: false }), N), c = new THREE.Color(), M = new THREE.Matrix4(), e = new THREE.Euler();
  const pal = [0x5f6b2c, 0x7d7a2e, 0xa8862f, 0x4c5a2a, 0xb07a2c];
  for (let i = 0; i < N; i++) {
    const t = tips[Math.floor(r() * tips.length)], a = r() * TAU, b = Math.acos(2 * r() - 1), q = Math.cbrt(r()) * .62, s = .8 + r() * .7; e.set(r() * 6, r() * 6, r() * 6);
    M.compose(V3(t.x + q * Math.sin(b) * Math.cos(a), t.y + q * Math.cos(b), t.z + q * Math.sin(b) * Math.sin(a)), new THREE.Quaternion().setFromEuler(e), V3(s, s, s));
    im.setMatrixAt(i, M); im.setColorAt(i, c.setHex(pal[Math.floor(r() * pal.length)]));
  }
  im.castShadow = im.receiveShadow = true; im.frustumCulled = false; g.add(im);
  return g;
}

// tube scaffold along x with plank lifts
export function scaffold(k, x0, x1, z0, z1, y0, lifts, step = 2.2) {
  const c = 0x8a8f90, n = Math.round((x1 - x0) / step), top = lifts[lifts.length - 1] + 1.15;
  for (let i = 0; i <= n; i++) {
    const x = lerp(x0, x1, i / n);
    for (const z of [z0, z1]) { k.steel.cyl(V3(x, y0, z), V3(x, top, z), .028, .028, c, 8); k.steel.box(x, y0 + .02, z, .2, .04, .2, 0x55504a); }
    for (const y of lifts) k.steel.cyl(V3(x, y - .08, z0 - .15), V3(x, y - .08, z1 + .15), .025, .025, c, 7);
  }
  for (const y of lifts) {
    for (const z of [z0, z1]) { k.steel.cyl(V3(x0 - .2, y - .13, z), V3(x1 + .2, y - .13, z), .025, .025, c, 7); }
    for (const h of [.5, 1.0]) k.steel.cyl(V3(x0 - .2, y + h, z1), V3(x1 + .2, y + h, z1), .022, .022, c, 7);
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) k.plank.box(lerp(x0, x1, (i + .5) / n) + (j % 2) * .1, y, lerp(z0 + .12, z1 - .12, (j + .5) / 4), step + .15, .045, (z1 - z0 - .24) / 4 - .02, j % 2 ? 0xa58a63 : 0x8f7652);
  }
  for (let i = 0; i + 1 <= n; i += 2) for (let l = 0; l < lifts.length; l++) { const ya = l ? lifts[l - 1] : y0, yb = lifts[l], a = lerp(x0, x1, i / n), b = lerp(x0, x1, (i + 1) / n); k.steel.cyl(V3(l % 2 ? b : a, ya, z1 + .04), V3(l % 2 ? a : b, yb, z1 + .04), .022, .022, c, 7); }
}
export function lattice(k, a, b, w, bays, col, up = V3(0, 1, 0)) {
  const d = V3().subVectors(b, a).normalize(); const s = V3().crossVectors(d, up).normalize(), t = V3().crossVectors(s, d);
  const p = (u, i, j) => V3().lerpVectors(a, b, u).addScaledVector(s, (i - .5) * w).addScaledVector(t, (j - .5) * w);
  for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) k.steel.cyl(p(0, i, j), p(1, i, j), w * .05, w * .05, col, 6);
  const q = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (let n = 0; n < bays; n++) for (let f = 0; f < 4; f++) { const A = q[f], B = q[(f + 1) % 4], u = n / bays, v = (n + 1) / bays; k.steel.cyl(p(n % 2 ? v : u, ...A), p(n % 2 ? u : v, ...B), w * .032, w * .032, col, 5); k.steel.cyl(p(v, ...A), p(v, ...B), w * .032, w * .032, col, 5); }
}
export { MATS };
