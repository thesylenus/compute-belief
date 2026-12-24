// Shots 1 and 5: a sloping street in Kadikoy, looking east down to the water.
// Scene axes: -Z = east, +X = south.
import * as THREE from 'three';
import { Builder, WindowSet, worldMat, makeCrowd, setLens, rng, smooth, clamp, hash, ridge, noise1 } from './util.js';
import { Env } from './env.js';
import { makeWorker, walk, stand } from './worker.js';

const FX = 4.6, SLOPE = .12;
const gy = z => SLOPE * z;
const groundAt = (x, z) => gy(z) + (Math.abs(x) > 3.25 ? .12 : 0);

export function makeStreet() {
  const scene = new THREE.Scene();
  const env = new Env(scene, {
    enu: (E, N, U) => new THREE.Vector3(-N, U, -E), moon: [.45, .8, .5], target: [0, -1, -7], size: 16, dist: 70, fog: .00085, cloudScale: .9
  });
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, .5, 4000);
  camera.position.set(.8, 3, 13);

  const r = rng(77), B = new Builder(), W = new WindowSet();
  const wall = worldMat('wear', .5);
  const HIS = [6.12, 6.47, 20.405, 23.8];
  const sched = () => {
    const k = r(), on2 = 17.8 + r() * 1.2, off2 = 21 + r() * 3.4;
    if (k < .06) return [0, 6.75, 18, 99];
    if (k < .3) return [6.15 + r() * .6, 6.9 + r() * .3, on2, off2];
    if (k < .68) return [0, 0, on2, off2];
    return [0, 0, 0, 0];
  };

  // ---- houses
  function house(side, z0, z1, h, color, o = {}) {
    const zc = (z0 + z1) / 2, L = z0 - z1, g = gy(zc), yb = gy(z1) - 1, yt = g + h, ax = side < 0 ? '+x' : '-x';
    const at = d => side * (FX - d); // d metres out from the wall, over the street
    B.box(side * (FX + 4), (yb + yt) / 2, zc, 8, yt - yb, L - .03, color, { ao: [gy(z1), 3.2, .62] });
    B.box(at(.0), g + .3, zc, .12, .9, L - .05, '#77706a', { rx: 0 });
    B.box(side * (FX + 3.9), yt + .08, zc, 8.5, .18, L + .06, '#d5c8b2');
    B.box(at(.06), g + 2.95, zc, .16, .1, L - .04, '#cfc2ae');
    B.gable(side * (FX + 4), yt + .16, zc, 8.6, 1.5, L + .08, '#B4553A');
    B.box(side * (FX + 2.4), yt + 1.2, zc - L * .22, .5, 1.3, .5, '#9c6a52');
    const floors = Math.floor((h - .5) / 2.7), n = Math.max(1, Math.floor(L / 1.75));
    for (let fl = 0; fl < floors; fl++) for (let i = 0; i < n; i++) {
      const z = z1 + (i + .5) * L / n, y = g + 1.55 + fl * 2.75;
      if (o.skip && o.skip(fl, z)) continue;
      if (fl === 0 && o.shop) {
        if (i === 0) {
          B.box(at(.03), g + 1.35, zc, .14, 2.3, L * .86, '#5b4638');
          W.quad(at(.12), g + 1.35, zc, ax, L * .78, 1.9, [6.55, 7.6, 17.5, 20.9 + r()], .7);
          B.box(at(.6), g + 2.72, zc, 1.3, .07, L * .9, o.shop, { rz: side * .3 });
        }
        continue;
      }
      const hh = fl ? 1.5 : 1.35;
      B.box(at(.02), y, z, .12, hh + .24, 1.1, '#e4dac7');
      B.box(at(.12), y - hh / 2 - .13, z, .28, .08, 1.24, '#e4dac7');
      W.quad(at(.1), y, z, ax, .86, hh, sched(), r());
      if (o.shutter) for (const s of [-1, 1]) B.box(at(.06), y, z + s * .72, .07, hh + .1, .34, o.shutter);
      if (fl && r() < .3) {
        B.box(at(.42), y - .9, z, .8, .08, 1.5, '#b9ab98');
        for (let k = 0; k < 7; k++) B.box(at(.8), y - .55, z - .7 + k * .233, .03, .66, .03, '#33383d');
        B.box(at(.8), y - .2, z, .045, .045, 1.5, '#33383d');
        B.ball(at(.55), y - .7, z + .4, .16, .16, .16, '#56713f', 8);
      }
    }
  }
  // bay window (cumba) with a pane that looks up the street at the camera
  function cumba(side, z, w, y0, h, color, sc, trim = '#efe5d2') {
    const x = side * (FX - .46), a = side < 0 ? '+x' : '-x';
    B.box(x, y0 + h / 2, z, .95, h, w, color);
    B.box(x, y0 + h + .06, z, 1.12, .12, w + .16, trim); B.box(x, y0 - .05, z, 1.05, .12, w + .08, trim);
    B.gable(x + side * .1, y0 + h + .12, z, 1.3, .4, w + .16, '#B4553A');
    for (const s of [-1, 1]) B.box(side * (FX - .3), y0 - .32, z + s * (w / 2 - .2), .5, .45, .12, trim, { rz: side * .5 });
    B.box(x - side * .02, y0 + h * .54, z + w / 2, .74, h * .68, .1, trim);
    W.quad(x - side * .02, y0 + h * .54, z + w / 2 + .075, '+z', .58, h * .6, sc, .75);
    const n = Math.max(1, Math.round(w / 1.1));
    for (let i = 0; i < n; i++) {
      const zz = z - w / 2 + (i + .5) * w / n;
      B.box(side * (FX - .94), y0 + h * .54, zz, .1, h * .68, .84, trim);
      W.quad(side * (FX - 1.01), y0 + h * .54, zz, a, .66, h * .6, sc, .75);
    }
  }
  // left side
  house(-1, 9, 3.6, 8.7, '#b98d78', { shutter: '#5f6d5c' });
  house(-1, 3.6, -1.3, 7.7, '#9fb0a6', {});
  house(-1, -1.3, -6.6, 8.5, '#d6bf96', { skip: (fl, z) => (fl === 0 && z < -4.2) || (fl === 1), shutter: '#6d4a3c' });
  cumba(-1, -3.5, 2.5, gy(-4) + 3.05, 2.35, '#c9a878', HIS);
  house(-1, -6.6, -12, 7.6, '#a8847a', { shutter: '#4f6470' });
  house(-1, -12, -17, 8.8, '#8fa1b0', { skip: fl => fl === 1 });
  cumba(-1, -14.4, 2.8, gy(-14.4) + 3.05, 2.3, '#7d90a0', [6.5, 7.1, 18.2, 22.4]);
  house(-1, -17, -23, 7.4, '#cdb594', { shop: '#8d3b34' });
  house(-1, -23, -29, 8.2, '#a97f6c', { shutter: '#5d6b58' });
  // right side, lower so the sky opens up
  house(1, 9, 3.2, 6.3, '#c4b49c', { shutter: '#53706c' });
  house(1, 3.2, -2.4, 5.9, '#b07a68', { shop: '#3f6a66' });
  house(1, -2.4, -8, 6.5, '#d2c4a2', { skip: fl => fl === 1 });
  cumba(1, -5, 2.6, gy(-5) + 3.0, 2.2, '#c1ad84', [6.7, 7.3, 18.4, 21.8]);
  house(1, -8, -13.6, 5.9, '#93a69c', { shutter: '#6a4b41' });
  house(1, -13.6, -19, 6.6, '#bb9480', { shop: '#8a6a3c' });
  house(1, -19, -25, 6.0, '#c9b7a2', { shutter: '#5c6f7c' });
  const cols = ['#cfae8d', '#b98d78', '#9fb0a6', '#d3c29a', '#a8847a', '#8fa1b0', '#c9b7a2'];
  for (let z = -29, i = 0; z > -68; i++) { const L = 5 + r() * 1.5; house(-1, z, z - L, 6.6 + r() * 1.8, cols[i % 7]); z -= L; }
  for (let z = -25, i = 3; z > -68; i++) { const L = 5 + r() * 1.5; house(1, z, z - L, 5.4 + r() * 1.3, cols[i % 7]); z -= L; }
  // roofs stepping down the hill behind both rows
  for (let i = 0; i < 90; i++) {
    const s = r() < .72 ? 1 : -1, x = s * (17 + r() * 55), z = -12 - r() * 66, h = 4.6 + r() * 3.2, w = 6 + r() * 4, d = 6 + r() * 4, y = gy(z);
    B.box(x, y + h / 2 - 2, z, w, h + 4, d, cols[Math.floor(r() * 7)]);
    B.gable(x, y + h, z, w + .4, 1.5, d + .4, '#a9513a', { ry: r() < .5 ? 0 : Math.PI / 2 });
    for (let k = 0; k < 2; k++) W.quad(x + (k - .5) * w * .5, y + h - 1.4, z + d / 2 + .04, '+z', .9, 1.2, sched(), r());
  }

  // his front door and the light that spills from it
  const DZ = -5.2, dg = gy(DZ) + .12;
  B.box(-FX + .02, dg + 1.15, DZ, .16, 2.3, 1.3, '#e4dac7'); B.box(-FX + .07, dg + 1.05, DZ, .12, 2.1, 1.0, '#3d5a4c');
  B.box(-FX + .3, dg + .05, DZ, .6, .12, 1.4, '#a59c8e');
  W.quad(-FX + .15, dg + 1.05, DZ, '+x', .98, 2.08, [6.451, 6.573, 20.255, 20.35], -.6);

  // planters, wires, dishes
  for (const [x, z] of [[-4.2, -1.7], [-4.2, -8.8], [4.15, -8.6], [4.15, -13.2], [-4.2, 1.4]]) {
    const y = groundAt(x, z);
    B.tube(x, y, z, .2, .36, '#9a5a42', 10, .26); B.ball(x, y + .62, z, .34, .38, .34, '#4d6a3c', 9); B.ball(x + .12, y + .85, z + .1, .2, .22, .2, '#5f7d46', 8);
  }
  for (const [z, y0, y1] of [[-3, 6.4, 5.2], [-10.5, 5.2, 3.9], [-10.8, 5.0, 4.4], [-20, 3.6, 2.6]]) {
    let p = null;
    for (let i = 0; i <= 14; i++) {
      const u = i / 14, q = [-FX + u * FX * 2, y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * .55, z - u * .8];
      if (p) B.cyl(p, q, .016, '#1d2126', 4); p = q;
    }
  }
  // street lamps
  const lampPos = [[-3.45, gy(-7.4) + 3.35, -7.4, -1], [3.45, gy(-16) + 3.3, -16, 1], [-3.45, gy(-27) + 3.3, -27, -1], [3.45, gy(-38) + 3.3, -38, 1]];
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const [x, y, z, s] of lampPos) {
    B.cyl([s * FX, y + .1, z], [x, y + .32, z], .03, '#2b3136', 6); B.cyl([x, y + .32, z], [x, y + .12, z], .03, '#2b3136', 6);
    B.tube(x, y + .05, z, .17, .12, '#2b3136', 12, .06);
    const b = new THREE.Mesh(new THREE.SphereGeometry(.095, 14, 10), bulbMat); b.position.set(x, y + .02, z); scene.add(b);
  }
  // parked car
  {
    const x = 2.35, z = -9.2, y = gy(z), c = '#4d7076', rx = -Math.atan(SLOPE), o = { rx };
    const p = (dy, dz) => [y + dy + (-dz) * -SLOPE, z + dz];
    let q = p(.62, 0); B.box(x, q[0], q[1], 1.62, .5, 3.9, c, o);
    q = p(1.06, .1); B.box(x, q[0], q[1], 1.42, .48, 2.1, '#26323a', o);
    q = p(1.32, .1); B.box(x, q[0], q[1], 1.4, .07, 1.85, c, o);
    for (const sx of [-.74, .74]) for (const dz of [-1.25, 1.25]) { q = p(.32, dz); B.cyl([x + sx - .1, q[0], q[1]], [x + sx + .1, q[0], q[1]], .32, '#17191c', 14); }
    for (const sx of [-.56, .56]) { q = p(.72, 1.96); B.box(x + sx, q[0], q[1], .3, .12, .05, '#8f2a22'); }
    q = p(.45, 1.97); B.box(x, q[0], q[1], 1.6, .14, .08, '#8d9599', o);
  }
  scene.add(B.mesh(wall)); scene.add(W.mesh(env.U));

  // ---- ground
  const G = new Builder(), slopeRx = Math.atan(SLOPE), gl = 92, gc = -29;
  G.box(0, gy(gc) - .1, gc, 6.5, .2, gl, '#8b8780', { rx: -slopeRx });
  scene.add(G.mesh(worldMat('cobble', .35), false));
  const G2 = new Builder();
  for (const s of [-1, 1]) {
    G2.box(s * 4.0, gy(gc) + .02, gc, 1.5, .2, gl, '#a29a8d', { rx: -slopeRx });
    G2.box(s * 3.22, gy(gc) + .025, gc, .14, .21, gl, '#c0b8aa', { rx: -slopeRx });
    G2.box(s * 45, gy(gc) - 2.5, gc, 78, .2, gl, '#5d6450', { rx: -slopeRx });
  }
  scene.add(G2.mesh(worldMat('wear', .9), false));

  // ---- bay and the far shore
  const seaMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(9000, 3500), seaMat); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -10.5, -1820); scene.add(sea);
  const farMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const hf = x => 9 + 21 * noise1(x * .0035 + 9) + 5 * noise1(x * .02); // low enough for the sun to clear it
  scene.add(ridge(-1600, 1600, 25, -1300, -10.5, hf, '#5a6660', farMat));
  scene.add(ridge(-3000, 3000, 60, -2600, -10.5, x => 24 + 48 * noise1(x * .0016 + 3), '#5a6670', farMat));
  const FW = new WindowSet();
  for (let i = 0; i < 420; i++) {
    const x = (r() - .5) * 2200, u = Math.pow(r(), 1.7) * .8;
    FW.quad(x, -8 + hf(x) * u, -1299 - 80 * u + 2, '+z', 2.2 + r() * 1.5, 2.6, r() < .5 ? [0, 6.4 + r() * .4, 18, 99] : [0, 0, 18, 21.5 + r() * 4], r());
  }
  scene.add(FW.mesh(env.U));

  // ---- sleeping cat
  const C = new Builder();
  C.ball(0, .115, 0, .27, .125, .19, '#8d8a86', 16); C.ball(-.1, .15, -.02, .17, .1, .15, '#a19d98', 14);
  C.ball(.17, .1, .13, .095, .085, .09, '#99958f', 14); C.ball(.19, .075, .2, .045, .035, .04, '#e8e2d8', 10);
  for (const s of [-1, 1]) C.cyl([.17 + s * .05, .16, .12], [.17 + s * .062, .225, .11], .032, '#77736f', 6, .004);
  for (let i = 0, p = null; i <= 9; i++) { const a = 2.6 + i * .32, q = [Math.cos(a) * .29, .055, Math.sin(a) * .23]; if (p) C.cyl(p, q, .036, i > 7 ? '#eee8de' : '#7f7b77', 8); p = q; }
  C.box(0, .006, 0, .72, .012, .56, '#7c4a46');
  const cat = C.mesh(farMat); cat.position.set(-3.75, groundAt(-3.75, -6.75), -6.75); cat.scale.setScalar(1.15); cat.rotation.set(.1, .15, 0);
  scene.add(cat);

  const lamp = new THREE.PointLight('#ffb164', 1, 16, 2); lamp.position.set(-3.1, lampPos[0][1] - .15, -7.1);
  const glow = new THREE.PointLight('#ff9a48', 1, 11, 2); glow.position.set(-3.0, gy(-3) + 4, -1.6);
  scene.add(lamp, glow);

  const crowd = makeCrowd(12, 5); scene.add(crowd.group);
  const worker = makeWorker(); scene.add(worker.root);

  // shot 1: out of the door, a moment with the cat, then downhill
  function morning(f) {
    const k = Math.floor(f / 3) - 9; if (k < 0) return null;
    const ph = k * 2.2;
    if (k === 0) return { x: -4.3, z: DZ, yaw: 1.45, p: walk(.4, { bag: true }) };
    if (k === 1) return { x: -3.7, z: DZ - .1, yaw: 1.75, p: walk(2.5, { bag: true }) };
    if (k < 5) return { x: -3.1, z: -6.0, yaw: Math.atan2(-.65, -.75),
      p: { hip: [0, .5, -.12], lean: .85, headPitch: -.15 + .1 * (k % 2), bag: true, footL: [.14, 0, .18], footR: [-.13, 0, -.24, .5],
        handL: [.2, .5, .3], handR: [-.02 + .07 * (k % 2), .34, .6 - .05 * (k % 2)] } };
    const n = k - 5;
    return { x: -2.75 + n * .1, z: -6.9 - n * .85, yaw: Math.PI - .1, p: walk(ph, { bag: true }) };
  }
  function evening(g) {
    const k = Math.floor(g / 3); if (k > 9) return null;
    if (k === 8) return { x: -3.6, z: DZ - .1, yaw: -1.35, p: walk(1.1, { bag: true, lean: .12 }) };
    if (k === 9) return { x: -4.3, z: DZ, yaw: -1.5, p: walk(3.4, { bag: true, lean: .12 }) };
    return { x: -2.3 - k * .09, z: -12.6 + k * .98, yaw: -.08, p: walk(k * 2.2, { bag: true, lean: .15, headPitch: .18 }) };
  }

  function update(shot, lf, fi, j, sub) {
    const am = shot === 0;
    const time = g => am ? 6 + 1.25 * g / 72 : 20 + .4 * smooth(0, 40, g) + 9.6 * smooth(32, 72, g);
    const t = time(lf), dt = Math.max(0, time(lf + .125) - t);
    // the cloud field is tied to the clock, so frame 479 runs straight into frame 0
    const cyc = am ? t : t - 24;
    env.apply(t, { dusk: am ? 0 : 1 - smooth(22, 26, t), cloud: 40 + (cyc - 6) * .62, cov: .46, dt, j: sub });
    seaMat.color.lerpColors(env.pal.hor, env.pal.mid, .45).multiplyScalar(.82);

    const lampOn = am ? 1 - smooth(6.72, 6.76, t) : 1;
    bulbMat.color.setRGB(.25 + 3.4 * lampOn, .24 + 2.2 * lampOn, .22 + 1.05 * lampOn);
    lamp.intensity = 15 * lampOn;
    const win = smooth(HIS[0], HIS[0] + .01, t) * (1 - smooth(HIS[1], HIS[1] + .01, t)) + smooth(HIS[2], HIS[2] + .01, t) * (1 - smooth(HIS[3], HIS[3] + .02, t));
    glow.intensity = 7 * clamp(win);
    farMat.emissive.setRGB(0, 0, 0);

    const s = am ? morning(fi) : evening(fi);
    worker.root.visible = !!s;
    if (s) {
      worker.root.position.set(s.x, groundAt(s.x, s.z), s.z); worker.root.rotation.y = s.yaw; worker.pose(s.p);
      worker.jacket.emissiveIntensity = .1 * smooth(4, -6, env.alt) + .05;
    }
    // neighbours hurrying past, gone well before the loop point
    for (let i = 0; i < crowd.n; i++) {
      const dir = i % 2 ? 1 : -1, sp = 1.25 + hash(i) * .45, f0 = am ? 38 + i * 3.1 : -24 + i * 2.1, d = (lf - f0) * sp;
      const x = (i % 3 === 0 ? -1 : 1) * (i % 4 === 3 ? 1.2 : 3.7 + hash(i + 9) * .4), z = dir > 0 ? -44 + d : 8 - d;
      if (d < 0 || z > 8 || z < -44) { crowd.hide(i); continue; }
      crowd.set(i, x, groundAt(x, z), z, dir > 0 ? 0 : Math.PI, d * 4.4, .96 + hash(i + 3) * .1);
    }
    crowd.commit();
    setLens(camera, 0, 0, j[0], j[1]);
  }
  return { scene, camera, update };
}
