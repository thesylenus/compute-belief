// The three places (street, ferry deck, shipyard), their action and cameras, and the shot table.
import * as THREE from 'three';
import { V3, clamp, lerp, ss, rng, keys, Kit, MATS, U, mat, skyMesh, waterMesh, Builder } from './core.js';
import { gait, stand, sit, blend, hold, rest, loc, Crowd, LAT_FOOT, Q } from './worker.js';
import { getPeninsula, buildGalata, buildMaidenTower, buildFerry, leafTree, scaffold, lattice, rail, pane, lantern, tree } from './city.js';

const PI = Math.PI;
const baseScene = () => { const s = new THREE.Scene(); s.fog = new THREE.FogExp2(0x000000, .0003); s.add(skyMesh()); return s; };
const n1 = (x, s) => { // smooth 1-D noise in [-1, 1]
  const h = i => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
  const i = Math.floor(x), f = x - i; return lerp(h(i), h(i + 1), f * f * (3 - 2 * f));
};

/* ================================================================ street */
const treadNo = x => Math.floor((-.8 - x) / .6) + 1;
const SH = x => 24 - .12 * treadNo(x);               // height of the stepped street
const slope = x => 24 + .2 * (x + .8);

function wallWindow(k, x, y, z, ry, w, h, seed, mode, trim, shutter) {
  const c = Math.cos(ry), s = Math.sin(ry);
  const B = (l, u, f, bw, bh, bd, col, key = 'clean') => k[key].box(x + c * l + s * f, y + u, z - s * l + c * f, bw, bh, bd, col, ry);
  pane(k, x + s * .02, y, z + c * .02, ry, w, h, seed, mode);
  for (const t of [-1, 1]) B(t * (w / 2 + .045), 0, .045, .11, h + .2, .12, trim);
  B(0, h / 2 + .06, .05, w + .26, .13, .15, trim); B(0, -h / 2 - .05, .08, w + .28, .08, .24, trim);
  B(0, 0, .035, .05, h, .05, trim); B(0, h * .22, .035, w, .045, .05, trim); B(0, -h * .2, .032, w, .03, .04, trim);
  if (shutter) for (const t of [-1, 1]) for (let i = 0; i < 9; i++) B(t * (w / 2 + .10 + w * .25), -h / 2 + (i + .5) * h / 9, .06, w * .48, h / 9 - .025, .035, shutter, 'boards');
}
function streetHouse(k, o) {
  const { x0, x1, zf, dir, floors, wall, col, trim, sh } = o, r = rng(o.seed), fh = 2.95, base = o.base, depth = o.depth ?? 8.5, zb = zf - dir * depth, ry = dir > 0 ? 0 : PI, top = base + floors * fh;
  k[wall].span(x0, base - 7, zf, x1, top, zb, col);
  k.plaster.span(x0 - .03, base - 7, zf + dir * .05, x1 + .03, base + .55, zf - dir * .3, 0x8d8577);
  const L = x1 - x0, n = Math.max(2, Math.round(L / 1.75)), cu = o.cumba;
  for (let f = 1; f < floors; f++) k.clean.span(x0 - .04, base + f * fh - .09, zf + dir * .07, x1 + .04, base + f * fh + .09, zf - dir * .1, trim);
  if (cu) {
    const y0 = base + fh + .02, zo = zf + dir * cu.out; k[wall].span(cu.x0, y0, zf - dir * .2, cu.x1, top, zo, col);
    k.clean.span(cu.x0 - .05, y0 - .12, zf, cu.x1 + .05, y0 + .1, zo + dir * .05, trim);
    for (let x = cu.x0 + .25; x < cu.x1; x += 1.1) k.clean.cyl(V3(x, y0 - .85, zf + dir * .04), V3(x, y0 - .08, zo - dir * .1), .055, .055, trim, 6);
    for (const x of [cu.x0, cu.x1]) k.clean.box(x, (y0 + top) / 2, zo, .14, top - y0, .14, trim);
    const m = Math.max(2, Math.round((cu.x1 - cu.x0) / 1.4));
    for (let f = 1; f < floors; f++) {
      const y = base + f * fh + 1.52, mode = o.his === f ? 2 : 0;
      for (let i = 0; i < m; i++) wallWindow(k, lerp(cu.x0, cu.x1, (i + .5) / m), y, zo, ry, .82, 1.55, mode ? .4 : r(), mode, trim);
      if (cu.out > .7) wallWindow(k, cu.x1, y, (zf + zo) / 2, PI / 2, cu.out * .58, 1.55, mode ? .4 : r(), mode, trim);
    }
  }
  for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, (i + .5) / n); if (f > 0 && cu && x > cu.x0 - .5 && x < cu.x1 + .5) continue; if (f === 0 && o.door !== undefined && Math.abs(x - o.door) < 1.05) continue;
    wallWindow(k, x, base + f * fh + (f ? 1.52 : 1.72), zf, ry, .8, f ? 1.5 : 1.15, r(), 0, trim, f && sh && !cu ? sh : null);
  }
  for (let f = 0; f < floors; f++) for (const z of [.3, .7]) wallWindow(k, x1, base + f * fh + 1.55, lerp(zf, zb, z), PI / 2, .78, 1.4, r(), 0, trim); // gable towards the camera
  const zc = (zf + (cu ? dir * cu.out * .7 : 0) + zb) / 2, dz = depth + (cu ? cu.out * .7 : 0) + 1.1;
  k.plank.box((x0 + x1) / 2, top + .06, zc, L + .9, .12, dz, 0x6d5a45); k.tile.hip((x0 + x1) / 2, top + .12, zc, L + 1.0, dz + .1, 1.55, 0, o.roof ?? 0xa65a3c);
  const cx = lerp(x0, x1, .3), cz = lerp(zf, zb, .6); k.plaster.span(cx - .35, top, cz - .3, cx + .35, top + 2.3, cz + .3, 0x9b7a66); k.clean.span(cx - .42, top + 2.3, cz - .37, cx + .42, top + 2.4, cz + .37, 0x8c8578);
  k.clean.cyl(V3(x0 + .12, base, zf + dir * .1), V3(x0 + .12, top, zf + dir * .1), .05, .05, 0x7b7f7f, 8);
  if (r() < .7) { const x = lerp(x0, x1, .82), y = base + fh * (floors - 1) + .55; k.clean.box(x, y, zf + dir * .22, .78, .52, .3, 0xd5d3ca, 0); k.clean.cyl(V3(x + .1, y, zf + dir * .36), V3(x + .1, y, zf + dir * .385), .2, .2, 0x6d7274, 16); }
  if (r() < .6) { const x = lerp(x0, x1, .7); k.clean.sph(x, top + 1.9, zc + dir * 1.5, .42, .42, .12, 0xcfcfca, false, 16, 8); k.clean.cyl(V3(x, top + .8, zc + dir * 1.4), V3(x, top + 1.9, zc + dir * 1.45), .03, .03, 0x777777, 6); }
}

export class Street {
  constructor(worker) {
    this.worker = worker; this.azX = 90; this.water = true; const s = this.scene = baseScene(), k = new Kit(), r = rng(31);
    s.add(waterMesh());
    // steps with worn stone edges
    for (let n = -27; n <= 132; n++) {
      const x = -.8 - .6 * (n - .5), y = 24 - .12 * n; k.cobble.span(x - .3, y - .5, -3.45, x + .3, y, 3.45, 0x8f887c);
      for (let j = 0; j < 7; j++) { const c = [0xaaa294, 0x9d9688, 0xb3ab9b][Math.floor(r() * 3)]; k.plaster.box(x - .245, y - .055, -2.95 + j * .985, .125, .135, .97, c); }
    }
    // right-hand row; the second house is his
    const H = [
      { x0: 4.2, x1: 10.6, wall: 'boards', col: 0x6e4c36, trim: 0xd8cdb6, floors: 3, cumba: { x0: 5.1, x1: 9.7, out: .7 }, seed: 3 },
      { x0: -3.2, x1: 4.0, wall: 'plaster', col: 0xcfa860, trim: 0xe9e0cc, floors: 3, cumba: { x0: -2.0, x1: 2.6, out: .92 }, seed: 4, door: .9, his: 1, base: 24.0 },
      { x0: -10.1, x1: -3.4, wall: 'boards', col: 0x8a9a88, trim: 0xe6e0d0, floors: 3, cumba: { x0: -9.2, x1: -5.2, out: .75 }, seed: 9 },
      { x0: -17, x1: -10.3, wall: 'plaster', col: 0xc58f7a, trim: 0xe6dccb, floors: 3, seed: 14, sh: 0x5d6e62 },
      { x0: -24.4, x1: -17.2, wall: 'boards', col: 0x6d8090, trim: 0xe2ddd0, floors: 3, cumba: { x0: -23, x1: -18.6, out: .8 }, seed: 21 },
      { x0: -33, x1: -24.6, wall: 'plaster', col: 0xd9caa6, trim: 0xf0e8d8, floors: 3, seed: 27, sh: 0x6a5a48 },
      { x0: -42, x1: -33.2, wall: 'boards', col: 0x7b5a44, trim: 0xd8cdb6, floors: 3, cumba: { x0: -40, x1: -35, out: .8 }, seed: 33 },
      { x0: -52, x1: -42.2, wall: 'plaster', col: 0xb7ab98, trim: 0xe6dccb, floors: 2, seed: 41 }, { x0: -62, x1: -52.2, wall: 'plaster', col: 0xc9a27c, trim: 0xe6dccb, floors: 3, seed: 43 }, { x0: -74, x1: -62.2, wall: 'plaster', col: 0xa9b0a6, trim: 0xe6dccb, floors: 2, seed: 47 },
    ];
    for (const h of H) streetHouse(k, { zf: -3.4, dir: 1, base: SH((h.x0 + h.x1) / 2), ...h });
    streetHouse(k, { x0: 8.6, x1: 15, zf: 3.5, dir: -1, base: SH(11.5), wall: 'plaster', col: 0xb99f7e, trim: 0xe0d6c2, floors: 3, seed: 52, sh: 0x55665c });
    // his doorway
    k.clean.quad(V3(.42, 24.38, -3.385), V3(1.38, 24.38, -3.385), V3(1.38, 26.42, -3.385), V3(.42, 26.42, -3.385), 0x0b0907);
    k.plaster.span(.05, 23.6, -3.42, 1.6, 24.38, -2.78, 0xb0a796);
    for (const x of [.36, 1.44]) k.clean.span(x - .07, 24.3, -3.4, x + .07, 26.5, -3.26, 0xe9e0cc); k.clean.span(.22, 26.42, -3.4, 1.58, 26.62, -3.2, 0xe9e0cc);
    const db = new Builder(); db.box(-.48, 1.05, 0, .96, 2.1, .05, 0x3e5a4c); for (const [a, b] of [[-.70, .5], [-.26, .5], [-.70, 1.45], [-.26, 1.45]]) db.box(a, b, .03, .3, .72, .03, 0x4a6a59); db.sph(-.88, 1.02, .06, .03, .03, .03, 0xc9a24e);
    this.door = db.mesh(MATS.clean); this.door.position.set(1.38, 24.385, -3.35); s.add(this.door);
    // garden wall on the open side, pots, cat, tree
    for (let x = 8.4; x > -78; x -= 1.2) { const y = SH(x - .6); k.plaster.span(x - 1.2, y - 4, 3.45, x, y + .86, 3.78, 0xa89f8e); k.plaster.span(x - 1.22, y + .86, 3.38, x + .02, y + .97, 3.85, 0xc2b9a7); }
    for (const [x, z, q] of [[2.35, -3.05, 1], [2.75, -3.1, .8], [-.4, -3.12, .9], [-4.4, -3.1, 1], [-6.4, -3.1, .8], [3.6, 3.15, 1.1], [-2.6, 3.15, .9]]) { const y = SH(x); k.plaster.cyl(V3(x, y, z), V3(x, y + .34 * q, z), .13 * q, .19 * q, 0xa5603e, 14); tree(k, x, y + .2 * q, z, .55 * q, r); }
    { const x = 1.4, y = SH(1.4) + .97, z = 3.6, c = 0x4b443d; k.clean.sph(x, y + .13, z, .17, .13, .10, c); k.clean.sph(x - .14, y + .27, z - .02, .075, .07, .07, c); for (const t of [-.035, .035]) k.clean.cyl(V3(x - .14, y + .31, z - .02 + t), V3(x - .145, y + .37, z - .02 + t), .022, .004, c, 6); k.clean.tube([V3(x + .15, y + .1, z), V3(x + .22, y - .05, z + -.08), V3(x + .2, y - .22, z - .12)], .018, c, 6); }
    s.add(leafTree(3.4, slope(3.4) - 2.6, 7.6, 12)); s.add(leafTree(-17, slope(-17) - 2.6, 12, 19));
    // the slope down to the shore
    const wl = [0xcdbfa6, 0xbfae95, 0xd8cdb8, 0xb59f86, 0xc9b28c, 0xb8a79c, 0xa9b0a6], rf = [0xa3573a, 0x95503a, 0xb0674a, 0x8a4c38];
    for (let x = 18; x > -96; x -= 6) for (const [za, zb, d] of [[3.6, 300, -3], [-300, -11.5, -.6]]) { const a = Math.max(slope(x) + d, 1.6), b = Math.max(slope(x - 6) + d, 1.6); k.far.quad(V3(x - 6, b, zb), V3(x, a, zb), V3(x, a, za), V3(x - 6, b, za), 0x6a6655); }
    k.far.span(-104, -4, -300, -95, 2.2, 300, 0x8d887c);
    for (let i = 0; i < 230; i++) {
      const x = -12 - r() * 76, z = 9 + r() * 190, y = Math.max(slope(x) - 3, 1.6), fl = 2 + (r() < .3 ? 1 : 0), w = 7 + r() * 4, d = 7 + r() * 4, h = fl * 3, ry = r() * .2;
      if (i > 0 && Math.abs(z - 12) < 6 && x > -24) continue; k.facade.house(x, y - 6, z, w, h + 6, d, ry, wl[Math.floor(r() * wl.length)], r() * 9, fl + 2); k.tile.hip(x, y + h, z, w + .8, d + .8, 1.7, ry, rf[Math.floor(r() * rf.length)]);
    }
    for (let i = 0; i < 90; i++) { const x = -14 - r() * 74, z = 10 + r() * 190; tree(k, x, Math.max(slope(x) - 3, 1.6), z, 4 + r() * 3, r, r() < .3); }
    // lamps and overhead wires
    this.lamps = [{ p: V3(2.0, 26.72, -2.95), c: [1, .60, .25], I: 5.5 }];
    k.clean.tube([V3(2.0, 27.0, -3.4), V3(2.0, 27.02, -2.95), V3(2.0, 26.9, -2.95)], .018, 0x23282a, 6); lantern(k, 2.0, 26.82, -2.95, .13, .2, 4);
    for (const x of [-7.1, -19.1, -32.3, -47.3]) {
      const y = SH(x), z = 3.05; k.clean.cyl(V3(x, y, z), V3(x, y + .5, z), .10, .07, 0x23282a, 12); k.clean.cyl(V3(x, y + .5, z), V3(x, y + 3.5, z), .045, .035, 0x23282a, 10);
      k.clean.cyl(V3(x, y + 3.5, z), V3(x, y + 3.58, z), .13, .15, 0x23282a, 12); k.clean.cyl(V3(x, y + 4.0, z), V3(x, y + 4.2, z), .2, .03, 0x23282a, 12); lantern(k, x, y + 3.79, z, .24, .4, 4);
      if (x > -40) this.lamps.push({ p: V3(x, y + 3.45, z), c: [1, .58, .22], I: 11 });
    }
    for (const [a, b, sag] of [[V3(-6, 31.4, -3.4), V3(-12, 26.5, 6.5), .8], [V3(-16, 28.6, -3.4), V3(-13, 26, 9), .7], [V3(3, 32, -3.4), V3(-12, 26.7, 6.5), 1.1]]) { const p = []; for (let i = 0; i <= 14; i++) { const t = i / 14, q = V3().lerpVectors(a, b, t); q.y -= sag * 4 * t * (1 - t); p.push(q); } k.clean.tube(p, .011, 0x1f2223, 5); }
    s.add(k.group());
    // far shore, true to the compass
    this.pen = getPeninsula(); this.pen.position.set(-1920, 0, -560); s.add(this.pen);
    const gal = buildGalata(); gal.position.set(-2050, 0, -430); s.add(gal);
    this.tower = buildMaidenTower(); this.tower.position.set(-330, 0, 45); s.add(this.tower);
    this.ferries = [buildFerry(), null]; this.ferries[1] = this.ferries[0].clone(true); for (const f of this.ferries) { f.position.y = -1.9; s.add(f); }
    this.crowd = new Crowd(16, 8); s.add(this.crowd.group);
    this.focus = V3(-4, 24, 0); this.span = 21;
    const zs = [-2.2, -2.02, -1.95, -1.9, -1.88, -1.86, -1.85, -1.85, -1.85];
    this.down = [{ x: .9, y: 24.38, z: -4.3, h: 0 }, { x: .9, y: 24.38, z: -3.75, h: 0 }, { x: .88, y: 24.38, z: -3.12, h: -.3 }, { x: .7, y: SH(.7), z: -2.55, h: -.85 },
      ...zs.map((z, i) => ({ x: .1 - .6 * i, y: SH(.1 - .6 * i), z, h: [-1.25, -1.47][i] ?? -PI / 2 }))];
    const up = this.down.slice(0, 11).reverse(); // -3.5 ... door
    this.up = up.map((q, i) => ({ ...q, h: i < up.length - 5 ? PI / 2 : [PI / 2 + .12, PI / 2 + .6, PI - .5, PI, PI][i - up.length + 5] }));
  }
  lampOn(h, i) { return h > 12 ? 1 : 1 - ss(6.72 + i * .03, 6.725 + i * .03, h); }
  update(c) {
    const w = this.worker, five = c.shot === 4, lf = c.lf, fm = c.fm;
    U.uLampK.value.set(...[0, 1, 2, 3].map(i => this.lampOn(c.hour, i)));
    const slow = f => five ? (f < 54 ? f : 54 + (f - 54) * .06) : f; // the city settles for the last held frames
    // doorway
    const o = five ? ss(24, 30, fm) * (1 - ss(42, 49, fm)) : ss(14, 20, fm) * (1 - ss(36, 44, fm));
    this.door.rotation.y = -o * 1.75;
    U.uHis.value = five ? ss(43.6, 44, c.fw) * (1 - ss(55.2, 55.5, c.fw)) : ss(5.6, 6, c.fw) * (1 - ss(15.6, 16, c.fw));
    // his walk
    const u = five ? 3.75 + fm / 24 * 3.75 : .7 + Math.max(0, fm - 17) / 24 * 3.3, PL = five ? this.up : this.down;
    w.show({ bag: true, visible: five ? u < PL.length - .4 : fm > 16, stain: five ? 1 : 0 });
    const p = gait(Math.min(u, PL.length + .3), PL, { lean: five ? .13 : .04, strap: true, nod: five ? .05 : .12, u0: .7 }); w.setPose(p);
    // passers-by come out of side doors and run down or up the street in time-lapse
    const n = five ? 9 : 4;
    for (let i = 0; i < 16; i++) {
      if (i >= n) { this.crowd.hide(i); continue; }
      const sp = .34 + .16 * ((i * 7) % 5) / 5, L = 74, dn = i % 2 ? 1 : 0, off = (i * 23.7) % L; let d = (slow(c.fc) * sp + off + 200 * L) % L; if (dn) d = L - d;
      const lane = .2 + (i * 1.37) % 2.3, x = -6.4 - d, e = ss(0, 2.6, d), z = lerp(-4.3, lane, e); this.crowd.set(i, x, SH(x), z, dn ? PI / 2 : -PI / 2, d * .7, .96 + .02 * (i % 4));
    }
    this.crowd.done();
    // sea traffic
    const [a, b] = this.ferries, t = slow(c.fs);
    a.rotation.y = five ? PI / 2 : -PI / 2; a.position.x = five ? -440 : -700; a.position.z = five ? -150 + t * 4.9 : 190 - t * 2.1;
    b.rotation.y = -PI / 2; b.position.x = five ? -1050 : -1250; b.position.z = five ? 420 - t * 5 : 60 + t * 2;
    U.uWOff.value.set(0, 0); U.uFoam.value = 0; U.uWT.value = slow(c.fw) * .9; U.uCloudOff.value.set(900 + (five ? 4000 : 0) - slow(c.fw) * 36, 300 + slow(c.fw) * 12);
  }
  camera(c) {
    const k = c.lf / 72, y = 7 * PI / 180, e = -6.6 * PI / 180, pos = V3(13, 29.06, 1.8);
    return { pos, look: pos.clone().add(V3(-Math.cos(y) * Math.cos(e), Math.sin(e), -Math.sin(y) * Math.cos(e))), fov: 34 * (1 - .026 * ss(0, 1, k)), focus: 16, ap: .006 };
  }
}

/* ============================================================ ferry deck */
const DECK_Y = 4.2;
export class Ferry {
  constructor(worker) {
    this.worker = worker; this.azX = 90; this.water = true; const s = this.scene = baseScene(), k = new Kit(), WH = 0xe6e2d6, WD = 0x9a6438, GR = 0x6b7a72;
    s.add(waterMesh()); const d = this.deck = new THREE.Group(); d.position.y = DECK_Y; s.add(d);
    k.steel.span(-9, -.12, -5, 9, 0, 2.62, GR); k.steel.span(-9, -2.2, 2.55, 9, -.02, 2.66, WH); k.steel.span(-9, -.02, 2.42, 9, .07, 2.66, WH);
    k.steel.span(-9, 2.36, -5, 9, 2.5, 2.75, WH); k.steel.span(-9, 2.17, 2.66, 9, 2.5, 2.76, WH);
    for (let x = -8.6; x < 9; x += 1.45) k.steel.span(x - .035, 2.21, -5, x + .035, 2.37, 2.66, WH);
    k.clean.tube([V3(-9, 2.27, 2.2), V3(9, 2.27, 2.2)], .025, WH, 8); k.clean.tube([V3(-9, 2.27, 2.08), V3(9, 2.27, 2.08)], .014, 0x9aa0a0, 8);
    for (const x of [-4.9, -1.86, 2.35, 5.4]) { k.clean.cyl(V3(x, 0, 2.5), V3(x, 2.36, 2.5), .045, .045, WH, 18); k.clean.cyl(V3(x, 0, 2.5), V3(x, .06, 2.5), .09, .09, WH, 18); k.clean.cyl(V3(x, 2.14, 2.5), V3(x, 2.2, 2.5), .07, .07, WH, 18); }
    for (let x = -8.7; x < 9; x += .98) k.clean.cyl(V3(x, 0, 2.5), V3(x, 1.02, 2.5), .017, .017, WH, 10);
    for (const y of [.24, .48, .72, .92]) k.clean.cyl(V3(-9, y, 2.5), V3(9, y, 2.5), .013, .013, WH, 10);
    k.plank.box(0, 1.055, 2.5, 18, .05, .11, WD);
    // the bench and the glazed screen behind it; a second bench beyond
    const bench = (x, q) => { // q: +1 back towards +x
      for (let i = 0; i < 6; i++) k.plank.box(x - q * .25 + q * i * .088, .435 + (i === 0 ? -.006 : 0), 1.03, .074, .028, 1.5, WD);
      for (let i = 0; i < 5; i++) k.plank.box(x + q * (.255 + i * .013), .53 + i * .083, 1.03, .024, .07, 1.5, WD, 0, 0, -q * .15);
      for (const z of [.38, 1.03, 1.68]) { k.clean.box(x, .40, z, .56, .04, .035, 0x5c6462); k.clean.cyl(V3(x - q * .2, 0, z), V3(x - q * .2, .4, z), .018, .018, 0x5c6462, 8); k.clean.cyl(V3(x + q * .24, 0, z), V3(x + q * .30, .9, z), .018, .018, 0x5c6462, 8); }
    };
    bench(.76, 1); bench(1.62, -1);
    k.steel.span(1.165, .0, .2, 1.205, .62, 1.95, WH);
    for (const z of [.2, 1.08, 1.95]) k.clean.box(1.185, 1.18, z, .055, 2.36, .05, WD); for (const y of [.65, 2.1]) k.clean.box(1.185, y, 1.075, .06, .06, 1.78, WD);
    pane(k, 1.185, 1.375, 1.075, -PI / 2, 1.72, 1.42, .3, 3, 'glass');
    // life ring on the rail
    { const at = V3(-.92, .60, 2.45); for (let i = 0; i < 8; i++) { const g = new THREE.TorusGeometry(.255, .058, 14, 10, PI / 4 + .01); k.clean.geo(g, new THREE.Matrix4().makeRotationZ(i * PI / 4).setPosition(at), i % 2 ? 0x24405e : 0xe9e6dc); } }
    // caged deck lamp, loudspeaker
    k.clean.cyl(V3(.25, 2.36, 1.35), V3(.25, 2.29, 1.35), .085, .085, 0x7b8180, 16); lantern(k, .25, 2.24, 1.35, .11, .09, 5);
    k.clean.cyl(V3(-3.0, 2.2, 2.35), V3(-3.0, 2.12, 2.15), .03, .12, 0xb9bbb4, 16);
    d.add(k.group());
    this.lamps = [{ p: V3(.25, 2.15, 1.35), c: [1, .74, .46], I: 1.15 }];
    this.pen = getPeninsula(); s.add(this.pen);
    const far = new Kit(); const r = rng(5); for (let i = 0; i < 9; i++) far.far.sph(900 + i * 420, -6, 4200 + r() * 1500, 420, 60 + r() * 70, 220, 0x6b7064, true, 20, 10); this.isles = far.group(true); s.add(this.isles);
    this.boats = [buildFerry(), null, null]; this.boats[1] = this.boats[0].clone(true); this.boats[2] = this.boats[0].clone(true); for (const b of this.boats) { b.position.y = -1.9; s.add(b); }
    this.crowd = new Crowd(12, 21); d.add(this.crowd.group);
    this.focus = V3(0, DECK_Y + 1, 1); this.span = 6; this.lampParent = d;
  }
  lampOn(h) { return h > 12 ? ss(18.42, 18.44, h) : 0; }
  update(c) {
    const w = this.worker, ev = c.shot === 3, N = ev ? 84 : 84, f = c.fm, t = f / 24, ship = x => (ev ? -1 : 1) * lerp(345, -345, x / N);
    U.uLampK.value.set(1, 1, 1, 1); U.uDeckK.value = this.lampOn(c.hour);
    const sx = ship(c.fs), tt = (ev ? 40 : 0) + t;
    this.deck.position.y = DECK_Y + .07 * Math.sin(tt * 1.25); this.deck.rotation.set(.0065 * Math.sin(tt * 1.0 + .6), 0, .0095 * Math.sin(tt * 1.35)); this.deck.updateMatrixWorld(true);
    this.pen.position.x = -sx; this.isles.position.x = -sx * .9; U.uWOff.value.set(sx + ((ev ? -1 : 1) * -c.fw * 1.1), 0);
    U.uFoam.value = .75; U.uWT.value = c.fw * .8; U.uCloudOff.value.set((ev ? 9200 : 5100) - c.fw * 30, 2600 + c.fw * 9);
    const B = this.boats; B[0].position.set(-160 + c.fs * 2.4 - sx, -1.9, 330); B[0].rotation.y = PI; B[1].position.set(260 - c.fs * 1.9 - sx, -1.9, 420); B[1].rotation.y = 0; B[2].position.set((ev ? -420 : -700) - c.fs * 1.4 - sx, -1.9, 250); B[2].rotation.y = 0;

    // him: same seat, same direction
    const base = V3(.83, 0, .95), yaw = -PI / 2;
    if (!ev) {
      const lift = ss(.75, 1.25, t) * (1 - ss(2.0, 2.55, t)), sip = ss(1.2, 1.4, t) * (1 - ss(1.85, 2.0, t));
      const p = sit(base, yaw, .45, { lean: -.05 + .02 * Math.sin(t * 1.3), nod: .10 - .16 * sip - .05 * lift, look: lerp(.42, .06, ss(.35, .9, t)) + .45 * ss(2.4, 3.1, t) });
      const lap = loc(base, yaw, -.035, .845, .30), mouth = loc(base, yaw, -.012, 1.218, .158), obj = V3().lerpVectors(lap, mouth, lift); obj.addScaledVector(loc(V3(), yaw, 0, 0, 1), .07 * Math.sin(PI * lift));
      const T = V3(0, 1, 0).addScaledVector(loc(V3(), yaw, 0, 0, 1), -.62 * sip - .1 * lift).normalize(); hold(p, -1, obj, T, yaw);
      w.show({ glass: true, bag: false, stain: 0 }); w.setPose(p); w.place(w.glass, obj, T);
    } else {
      const br = Math.sin(t * 1.9), slip = .02 * Math.sin(tt * 1.35);
      const p = sit(base, yaw, .45, { lean: -.27 + .006 * br, nod: -.20 + .012 * br, tilt: .20 + slip, look: .10, reach: .50, wide: .13 }); // head back against the glass
      rest(p, 1, loc(base, yaw, .055, .665, .23), loc(V3(), yaw, -.95, -.12, .35), loc(V3(), yaw, -.2, .25, .9), yaw); rest(p, -1, loc(base, yaw, -.06, .70, .225), loc(V3(), yaw, .95, -.12, .35), loc(V3(), yaw, .2, .25, .9), yaw);
      w.show({ asleep: true, stain: 1 }); w.setPose(p);
    }
    // passengers
    for (let i = 0; i < 12; i++) {
      if (i < 5) { const sp = .17 + .05 * (i % 3), L = 17, d = (c.fc * sp + i * 3.9 + 4 * L) % L, m = i % 2 ? 1 : -1; this.crowd.set(i, m * (d - L / 2), 0, 2.02 + .05 * (i % 3), m * PI / 2, d * .65, .95 + .02 * i); }
      else if (i < 9) { const bx = [-1.42, -3.3, 3.2, 4.3][i - 5]; this.crowd.set(i, bx + .16 * n1(c.fc * .22, i) + .4 * n1(c.fc * .035, i + 9), 0, 2.14 + .04 * n1(c.fc * .3, i + 20), .3 * n1(c.fc * .16, i + 40), .75, .93 + .03 * (i % 3)); }
      else this.crowd.hide(i);
    }
    this.crowd.done();
  }
  camera(c) {
    const e = -2.6 * PI / 180, pos = V3(0, 1.22, -2.78);
    return { pos, look: pos.clone().add(V3(0, Math.sin(e), Math.cos(e))), fov: 34, focus: 3.75, ap: .0042, parent: this.deck };
  }
}

/* ============================================================== shipyard */
const GY = 1.0, X0 = -2.35, WLANE = .30, PLANE = .24;       // ground level, his strip of hull, lane widths
const yardHour = f => f < 216 ? 8 + 4 * (f - 156) / 60 : f < 276 ? 12 + 3 * (f - 216) / 60 : 15 + 2.67 * (f - 276) / 48;
const lane = (p, w) => { const i = Math.floor(p), k = p - i; return { x: X0 + w * (i + .5 + ss(.88, 1, k)), y: 2.02 + 1.43 * (.5 - .5 * Math.cos(2 * PI * k)) }; };
const primerP = f => clamp((f - 150) / 13, 0, 5.2), whiteP = f => clamp((f - 256) / 9, 0, 4);
function paintTexture() { // per texel: hour of priming, hour of white paint
  const w = 2048, h = 512, a = new Float32Array(w * h * 4), hs = (i, j, s) => { const v = Math.sin(i * 12.9898 + j * 78.233 + s * 37.719) * 43758.5453; return v - Math.floor(v); };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = -20 + 34 * (i + .5) / w, y = 4.8 * (j + .5) / h, tier = y < 1.98 ? 0 : y < 3.35 ? 1 : 2, bay = Math.floor((x + 20.36) / 2), fx = ((x + 20.36) / 2) % 1, y0 = [0, 1.98, 3.35][tier], fy = (y - y0) / 1.4;
    const ln = Math.floor(fx * 8), rev = hs(bay, tier, 1) < .5, seq = (rev ? 7 - ln : ln), g = (seq + clamp(ln % 2 ? 1 - fy : fy)) / 8;
    let p0 = 7.9 + hs(bay, tier, 2) * 1.1, pd = 1.5 + hs(bay, tier, 3) * 1.3, w0 = 12.25 + hs(bay, tier, 4) * 2.3, wd = 1.2 + hs(bay, tier, 5) * 1.2;
    if (x > 7.6 && x < 11.7 && tier === 1) { p0 = 14.75; pd = .8; w0 = 15.9; wd = 1.1; } // the last rust
    const q = (i + j * w) * 4; a[q] = p0 + pd * g; a[q + 1] = w0 + wd * g; a[q + 3] = 1;
    if (x > X0 && x < X0 + 1.2 && y > .40 && y < 2.10) { a[q] = 99; a[q + 1] = 99; } // his strip: filled from the roller path below
  }
  const splat = (f, L, ch) => {
    const hr = yardHour(f), ux = (L.x + 20) / 34 * w, uy = (L.y - 1.5) / 4.8 * h, rx = .152 / 34 * w, ry = .05 / 4.8 * h;
    for (let j = Math.floor(uy - ry); j <= uy + ry; j++) for (let i = Math.floor(ux - rx); i <= ux + rx; i++) { const x = -20 + 34 * (i + .5) / w; if (x < X0 - .02 || x > X0 + 1.22) continue; const q = (i + j * w) * 4 + ch; if (a[q] > hr) a[q] = hr; }
  };
  for (let f = 150; f < 216; f += .02) splat(f, lane(primerP(f), PLANE), 0);
  for (let f = 256; f < 292; f += .015) splat(f, lane(whiteP(f), WLANE), 1);
  for (let k = 0; k < a.length; k += 4) { if (a[k] > 90) a[k] = 11.95; if (a[k + 1] > 90) a[k + 1] = 16.75; }
  const t = new THREE.DataTexture(a, w, h, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t;
}
const YAW = 2.54;                                             // facing the hull, turned towards the stern
const st = q => { const i = Math.floor(q); return i + ss(0, .35, q - i); };
const rootX = (p, w) => X0 + w * .5 - .5 + w * p;
function paintPose(f, primer) {
  const w = primer ? PLANE : WLANE, p = primer ? primerP(f) : whiteP(f), R = lane(p, w), a = st(p), b = st(p - .5), base = V3(rootX((a + b) / 2, w), GY, .85), rol = V3(R.x, R.y, .034), up = (R.y - 2.75);
  const q = stand(base, YAW, { hip: .895 - .02 * Math.max(0, -up), lean: .10 - .10 * up, look: .04, nod: clamp(-Math.atan2(R.y - 2.6, .95) * .75, -.5, .4), twist: .10 * up });
  const lift = (s, i) => { const k = s - Math.floor(s); return Math.sin(PI * clamp(k / .35)) * .05 * (i ? 1 : 1); };
  const pl = p - Math.floor(p), pr = (p - .5) - Math.floor(p - .5);
  q.fL.a.copy(loc(V3(rootX(a, w), GY, .85), YAW, LAT_FOOT, .09 + (p > 0 && p < 5 ? lift(pl) : 0), 0)); q.fR.a.copy(loc(V3(rootX(b, w), GY, .85), YAW, -LAT_FOOT, .09 + (p > 0 && p < 5 ? lift(pr) : 0), 0));
  const lo = loc(base, YAW, -.10, 1.04 + .33 * up, .26 - .04 * up), dir = V3().subVectors(rol, lo).normalize();
  hold(q, -1, lo, dir, YAW); hold(q, 1, lo.clone().addScaledVector(dir, .33), dir, YAW);
  return { pose: q, rol, axis: dir.negate() };
}
const CRATE = V3(-3.3, GY, 1.35), CYAW = 1.15, FEET = loc(CRATE, CYAW, 0, 0, .43);
const P1 = { x: rootX(0, WLANE), y: GY, z: .85, h: YAW }, P2 = { x: rootX(4, WLANE), y: GY, z: .85, h: YAW };
const toWall = [{ ...FEET, h: CYAW }, { ...FEET, h: CYAW }, P1, P1].map(q => ({ x: q.x, y: q.y, z: q.z, h: q.h }));
const stepBack = [P2, P2, { x: P2.x - .24, y: GY, z: 1.45, h: YAW + .03 }, { x: P2.x - .46, y: GY, z: 2.02, h: YAW + .06 }, { x: P2.x - .46, y: GY, z: 2.02, h: YAW + .06 }];

export class Yard {
  constructor(worker) {
    this.worker = worker; this.azX = 175; this.water = true; const s = this.scene = baseScene(), k = new Kit(), r = rng(71);
    s.add(waterMesh());
    // ground, quay, slipway
    k.ground.span(-90, -4, -70, 18, GY, 60, 0x8d877c); k.plaster.span(17.6, -4, -70, 18.4, GY + .22, -11.5, 0x9b9486); k.plaster.span(17.6, -4, 2.8, 18.4, GY + .22, 60, 0x9b9486);
    k.ground.box(24, -.15, -4.5, 14, .6, 13, 0x7f796e, 0, 0, -.155);
    for (const z of [-6.6, -2.4]) { k.steel.span(-26, GY, z - .09, 18, GY + .12, z + .09, 0x54463c); k.steel.box(24, .22, z, 13, .12, .18, 0x54463c, 0, 0, -.155); }
    for (let x = -17; x < 14; x += 1.7) { k.plank.span(x - .22, GY, -5.6, x + .22, GY + .26, -3.4, 0x6e5a44); k.plank.span(x - .18, GY + .26, -5.2, x + .18, GY + .5, -3.8, 0x7e684e); }
    for (let x = -12; x < 13; x += 3.4) for (const [z, t] of [[-.95, .18], [-8.05, -.18]]) k.plank.cyl(V3(x, GY, z + t * 2.2), V3(x, 1.86, z), .1, .1, 0x7b6448, 8);
    // the ship
    this.paint = paintTexture(); const hm = mat(11, { rough: .55, side: THREE.DoubleSide, uniforms: { uPaint: { value: this.paint } } });
    this.ship = buildFerry({ hullMaterial: hm, litMode: 3 }); this.ship.position.set(0, 1.5, -4.5); s.add(this.ship);
    // scaffolds either side of his bay
    scaffold(k, -18.4, -5.2, .32, 1.5, GY, [3.15, 5.05]); scaffold(k, 3.2, 14.2, .32, 1.5, GY, [3.15, 5.05]);
    k.plank.cyl(V3(-5.35, GY, 2.1), V3(-5.35, 5.6, 1.55), .03, .03, 0xa58a63, 6); k.plank.cyl(V3(-5.8, GY, 2.1), V3(-5.8, 5.6, 1.55), .03, .03, 0xa58a63, 6); for (let i = 0; i < 14; i++) { const t = (i + .6) / 14.5; k.plank.cyl(V3(-5.8, GY + 4.6 * t, 2.1 - .55 * t), V3(-5.35, GY + 4.6 * t, 2.1 - .55 * t), .016, .016, 0xa58a63, 6); }
    // crate, paint cans, tray, rags
    k.plank.box(CRATE.x - .02, GY + .19, CRATE.z, .46, .34, .42, 0x9a7d55, CYAW); for (const q of [-1, 1]) k.plank.box(CRATE.x + q * .18 * Math.cos(CYAW), GY + .19, CRATE.z - q * .18 * Math.sin(CYAW), .05, .38, .46, 0xb08f62, CYAW);
    const can = (x, z, q, c) => { k.clean.cyl(V3(x, GY, z), V3(x, GY + .30 * q, z), .14 * q, .145 * q, c, 22); k.clean.cyl(V3(x, GY + .27 * q, z), V3(x, GY + .305 * q, z), .15 * q, .15 * q, 0xb9bcb9, 22); };
    can(-.55, .72, 1, 0xd9d6cc); can(-.18, .95, 1, 0xd9d6cc); can(-.30, .52, .8, 0x7d827d); can(-3.95, .75, 1, 0x7d827d); can(-4.25, 1.05, .8, 0xd9d6cc); can(.6, 1.2, 1.1, 0x59655f); can(3.0, 2.6, 1.1, 0x7d827d);
    k.clean.span(-1.15, GY, .5, -.8, GY + .06, .98, 0xc6c8c4); k.clean.span(-1.12, GY + .055, .55, -.83, GY + .065, .95, 0xe6e4dc);
    // steel plate stack, cable drum, bollards, cables
    for (let i = 0; i < 7; i++) k.steel.box(7.5 + r() * .15, GY + .08 + i * .06, 6 + r() * .1, 4.2, .045, 1.7, 0x6f6a63, r() * .05);
    { const x = 3.4, z = 7.2; for (const q of [-.45, .45]) k.plank.cyl(V3(x, GY + .72, z + q), V3(x, GY + .72, z + q + .07), .72, .72, 0x9a7d55, 28); k.clean.cyl(V3(x, GY + .72, z - .4), V3(x, GY + .72, z + .45), .5, .5, 0x25282a, 26); }
    for (const z of [6, 16, 28]) { k.steel.cyl(V3(16.9, GY, z), V3(16.9, GY + .55, z), .24, .18, 0x3a3f40, 16); k.steel.sph(16.9, GY + .6, z, .3, .14, .3, 0x3a3f40); }
    for (let c = 0; c < 4; c++) { const p = [], x0 = -14 + c * 5; for (let i = 0; i <= 26; i++) { const t = i / 26; p.push(V3(x0 + t * 14, GY + .03, 2.7 + c * .8 + Math.sin(t * 9 + c * 2) * .7 + Math.sin(t * 23) * .16)); } k.clean.tube(p, .024, [0x1f2224, 0x31404a, 0x24282a, 0x4d4a3a][c], 6); }
    // sheds, crane, moored hull beyond the slip
    for (let i = 0; i < 5; i++) { const x = -44 + i * 11; k.steel.span(x, GY, -44, x + 10.8, GY + 9, -26, 0x7d8784); k.tile.hip(x + 5.4, GY + 9, -35, 11.2, 19, 3, 0, 0x7a6257); for (let j = 0; j < 3; j++) pane(k, x + 2 + j * 3.4, GY + 6.2, -25.95, 0, 2.2, 1.8, .2, 3); }
    { const cx = 24, cz = -17, c = 0xb98e34; for (const a of [-2.6, 2.6]) for (const b of [-2.6, 2.6]) k.steel.cyl(V3(cx + a, GY - 2, cz + b), V3(cx + a * .5, 11, cz + b * .5), .22, .18, c, 8); k.ground.span(18, -4, -30, 32, GY, -11.5, 0x8d877c);
      k.steel.box(cx, 11.4, cz, 4, .8, 4, c); this.crane = new THREE.Group(); const j = new Kit(); j.steel.box(0, 1.6, 0, 2.6, 2.6, 2.6, 0xcfc8b4); pane(j, 1.32, 1.8, 0, PI / 2, 1.8, 1.2, .1, 3); j.steel.box(-3, 1.4, 0, 2.4, 1.8, 2.2, 0x6b6a63);
      lattice(j, V3(1, 2.6, 0), V3(17, 13, 0), 1.1, 15, c); lattice(j, V3(-.6, 2.8, 0), V3(-1.6, 9.5, 0), .8, 6, c); j.clean.tube([V3(-1.6, 9.5, 0), V3(17, 13.2, 0)], .035, 0x33383a, 5); j.clean.tube([V3(-1.6, 9.5, 0), V3(-3.6, 2.3, 0)], .035, 0x33383a, 5); j.clean.tube([V3(17, 13, 0), V3(17, 3.5, 0)], .03, 0x33383a, 5); j.steel.box(17, 3.2, 0, .4, .7, .4, c);
      this.crane.add(j.group()); this.crane.position.set(cx, 11.8, cz); s.add(this.crane); }
    const moored = buildFerry({ litMode: 3 }); moored.position.set(46, -1.9, 21); moored.rotation.y = PI / 2 + .1; s.add(moored);
    s.add(k.group());
    // Suleymaniye hill across the water, turned so its north face meets the yard
    this.cam = V3(-21.8, 6.3, 20.8); const D = V3(.905, 0, -.425).normalize(), th = Math.atan2(D.x, D.z), pen = this.pen = getPeninsula(); pen.rotation.y = th;
    pen.position.copy(V3(1118, 0, 110).applyAxisAngle(V3(0, 1, 0), th)).add(V3(this.cam.x, 0, this.cam.z)); s.add(pen);
    this.D = D; this.boats = [buildFerry(), null]; this.boats[1] = this.boats[0].clone(true); for (const b of this.boats) s.add(b);
    this.crowd = new Crowd(22, 44); s.add(this.crowd.group); this.lamps = [{ p: V3(0, 8, 8), c: [1, .8, .6], I: 0 }];
  }
  lampOn() { return 0; }
  update(c) {
    const w = this.worker, f = c.fm, g = c.fc, wide = c.shot !== 'b';
    this.focus = wide ? V3(-1, 4, 0) : V3(-2.3, 2.4, .7); this.span = wide ? 25 : 5.2;
    U.uLampK.value.set(0, 0, 0, 0); U.uFoam.value = 0; U.uWOff.value.set(0, 0); U.uWT.value = c.fw * .9; U.uCloudOff.value.set(2100 + c.fw * 40, 7200 + c.fw * 17);
    this.crane.rotation.y = .55 + .5 * n1(c.fw * .045, 3);
    const D = this.D, side = V3(-D.z, 0, D.x); [[0, 250, -170, 2.6], [1, 330, 420, -2.2]].forEach(([i, dist, s0, v]) => { const b = this.boats[i], q = s0 + (c.fs - 156) * v, dir = side.clone().multiplyScalar(Math.sign(v)); b.position.copy(this.cam).addScaledVector(D, dist).addScaledVector(side, q); b.position.y = -1.9; b.rotation.y = Math.atan2(dir.z, -dir.x); });

    /* his day */
    let pose, rol = V3(X0 + .1, 2.2, .06), axis = V3(.02, -1.2, .62).normalize(), bread = null; const props = { roller: true, stain: ss(258, 292, f) * .9 + .1 };
    if (f < 216) { const q = paintPose(f, true); pose = q.pose; rol = q.rol; axis = q.axis; }
    else if (f < 240) {
      const t = f - 216, bite = Math.max(ss(1, 4, t) * (1 - ss(6, 9, t)), ss(10.5, 13, t) * (1 - ss(14.5, 17, t))), chew = .03 * Math.sin(t * 2.1);
      const p = sit(CRATE, CYAW, .38, { lean: .13 + .05 * bite, nod: .16 - .06 * bite + chew, look: .1 });
      const lap = loc(CRATE, CYAW, -.03, .80, .34), mouth = loc(CRATE, CYAW, -.02, 1.10, .27), obj = V3().lerpVectors(lap, mouth, bite), T = loc(V3(), CYAW, .92, .3, .1).normalize(); hold(p, -1, obj, T, CYAW);
      const up = stand(FEET, CYAW, { look: .3 }), kk = ss(17, 24, t); pose = blend(p, up, kk); pose.P.y -= .05 * Math.sin(PI * kk); pose.P.addScaledVector(loc(V3(), CYAW, 0, 0, 1), .10 * Math.sin(PI * kk)); pose.qC.multiply(Q(0, .45 * Math.sin(PI * kk)));
      if (t < 18) { bread = { obj, T }; props.bread = true; }
    } else if (f < 256) {
      const gt = gait(lerp(.65, 3.6, (f - 240) / 16), toWall, { u0: .65, lean: .06 }), pp = paintPose(256, false), k = ss(249, 256, f);
      pose = blend(blend(stand(FEET, CYAW, { look: .3 }), gt, ss(240, 243, f)), pp.pose, k); pose.fL = gt.fL; pose.fR = gt.fR; pose.kL = gt.kL; pose.kR = gt.kR;
      rol = rol.lerp(pp.rol, k); axis = axis.lerp(pp.axis, k).normalize();
    } else if (f < 292) { const q = paintPose(f, false); pose = q.pose; rol = q.rol; axis = q.axis; }
    else { // steps back and looks at the finished side
      const gt = gait(lerp(.65, 4.6, clamp((f - 292) / 22)), stepBack, { u0: .65, lean: -.01, nod: -.16 - .10 * ss(306, 318, f) }), pp = paintPose(292, false), k = ss(292, 299, f), body = V3(gt.P.x, GY, gt.P.z), y = gt.fL.yaw;
      const grip = loc(body, y, -.30, 1.10, .20); hold(gt, -1, grip, V3(0, 1, 0), y);
      const hip = ss(305, 313, f), lh = blend(gt, (() => { const h = stand(body, y); rest(h, 1, loc(body, y, .20, 1.00, .03), loc(V3(), y, -.8, -.45, .35), loc(V3(), y, .1, -.5, -.8), y); h.hL.pole.copy(loc(V3(), y, .9, 0, -.8)); return h; })(), hip); gt.hL = lh.hL;
      pose = blend(pp.pose, gt, k); pose.fL = gt.fL; pose.fR = gt.fR; pose.kL = gt.kL; pose.kR = gt.kR;
      rol = pp.rol.clone().lerp(V3(grip.x, GY + 1.38, grip.z), k); axis = pp.axis.clone().lerp(V3(0, -1, 0), k).normalize();
    }
    w.show(props); w.setPose(pose); w.place(w.roller, rol, axis); if (bread) w.place(w.bread, bread.obj, bread.T);

    /* the crew, in the city's time */
    for (let i = 0; i < 22; i++) {
      if (!wide && i >= 9) { this.crowd.hide(i); continue; }
      if (i < 13) { // on the scaffolds
        const L = i % 2, east = i % 3 === 0, x0 = east ? 4 : -17.6, x1 = east ? 13.4 : -6.2, x = lerp(x0, x1, .5 + .5 * n1(g * .085 + i * 7, i)); const y = i % 4 === 3 ? GY : (L ? 5.08 : 3.18);
        if (!wide && x > -7) { this.crowd.hide(i); continue; } this.crowd.set(i, x, y, .86 + .12 * n1(g * .2, i + 50), PI + 1.3 * n1(g * .13, i + 60), g * .2 + i * .37, .94 + .02 * (i % 4));
      } else { const q = i - 13, d = (g * (.30 + .05 * (q % 4)) + q * 11.3) % 46, m = q % 2 ? 1 : -1, x = -24 + (m > 0 ? d : 46 - d), z = 3.6 + q * 1.15 + n1(g * .05, i) * .8; if (x > 16.8 || Math.hypot(x + 2.2, z - 1.6) < 2.6) this.crowd.hide(i); else this.crowd.set(i, x, GY, z, m * PI / 2, d * .65, .95 + .02 * (i % 3)); }
    }
    this.crowd.done();
    U.uRust.value = lerp(1, .22, ss(8.5, 16.5, c.hour));
  }
  camera(c) {
    if (c.shot === 'b') return { pos: V3(-3.75, 2.42, 6.15), look: V3(-2.28, 2.36, .85), fov: 28.6, focus: 5.35, ap: .010 };
    const y = 50 * PI / 180, e = 1.6 * PI / 180, k = (c.shot === 'a' ? c.lf / 60 : c.lf / 48);
    return { pos: this.cam.clone(), look: this.cam.clone().add(V3(Math.sin(y) * Math.cos(e), Math.sin(e), -Math.cos(y) * Math.cos(e))), fov: 30 * (1 - .024 * ss(0, 1, k)), focus: 28, ap: .006 };
  }
}

/* ============================================================ shot table */
// Shutters are in frames: world (light, cloud, water), ship / sea traffic, crowd, and the worker's own short one.
export const SHOTS = [
  { a: 0, b: 72, place: 'street', shot: 0, hour: lf => 6.33 + .67 * lf / 72, cov: .53, fog: .00025, ev: 1.0, winK: .34, warm: true },
  { a: 72, b: 156, place: 'ferry', shot: 1, hour: lf => 7.42 + .45 * lf / 84, cov: .56, fog: .00042, ev: .95, winK: .3 },
  { a: 156, b: 216, place: 'yard', shot: 'a', hour: lf => yardHour(156 + lf), cov: .57, fog: .00034, ev: 1.0, winK: .3 },
  { a: 216, b: 276, place: 'yard', shot: 'b', hour: lf => yardHour(216 + lf), cov: .60, fog: .00034, ev: 1.12, winK: .3 },
  { a: 276, b: 324, place: 'yard', shot: 'c', hour: lf => yardHour(276 + lf), cov: .57, fog: .00034, ev: .95, winK: .3 },
  { a: 324, b: 408, place: 'ferry', shot: 3, hour: lf => 18.17 + .66 * lf / 84, cov: .52, fog: .00034, ev: .95, winK: .42 },
  { a: 408, b: 480, place: 'street', shot: 4, hour: lf => keys([[0, 19.33], [34, 20.5], [56, 23]], lf), cov: .60, fog: .00022, ev: 1.05, winK: .26 },
].map(s => ({ shutter: { world: 1, ship: .3, man: .32, crowd: 1.7 }, ...s }));
