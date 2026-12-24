import * as THREE from 'three';
import { v3, lerp, clamp, ss, sss, rng, fract, aim, makeCam, gridGeo, setStick, setBall } from './util.js';
import { detail, liquid, backdrop, Puffs, makeEnv, keyLight, rimLight, NOISE, ABSORB } from './materials.js';
import { Bee, STAND } from './bee.js';
import { makeComb, hexDome, waxLook, WAX, CAP } from './comb.js';

const PI = Math.PI, FOV = 28;

export function makeEnvs(renderer) {
  return {
    day: makeEnv(renderer, [0.62, 0.74, 1.15], [0.12, 0.17, 0.30], [
      [-8, 9, 7, 8, 7, 9, 8.6, 8], [10, 3, -7, 5, 9, 3, 3.2, 4.4], [0, -4, 12, 12, 3, 0.5, 0.6, 0.9]]),
    hive: makeEnv(renderer, [0.20, 0.12, 0.06], [0.05, 0.022, 0.01], [
      [-8, 8, 8, 7, 6, 8, 5.6, 3.2], [10, 2, -7, 4, 10, 6, 3.0, 1.0], [2, 10, -4, 9, 3, 2.4, 1.5, 0.7]]),
  };
}

// ---------------------------------------------------------------- 1. flower

const PET_LEN = 3.3;
const petW = (u) => 1.1 * Math.pow(Math.max(0, Math.sin(PI * Math.pow(clamp(u), 0.8))), 0.9) + 0.25 * (1 - u) * (1 - u);
const petY = (r, v) => 0.05 + 0.022 * r * r + 0.06 * v * v;

function petalTexture() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512;
  const g = cv.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 1024, 0);
  gr.addColorStop(0, '#f1efff'); gr.addColorStop(0.09, '#d5d0fb'); gr.addColorStop(0.24, '#7f86ee');
  gr.addColorStop(0.6, '#4a5fe0'); gr.addColorStop(1, '#5a4fd0');
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  const edge = g.createLinearGradient(0, 0, 0, 512);
  edge.addColorStop(0, 'rgba(205,195,255,0.45)'); edge.addColorStop(0.22, 'rgba(205,195,255,0)');
  edge.addColorStop(0.78, 'rgba(205,195,255,0)'); edge.addColorStop(1, 'rgba(205,195,255,0.45)');
  g.fillStyle = edge; g.fillRect(0, 0, 1024, 512);
  g.lineCap = 'round';
  const R = rng(4);
  for (let i = -9; i <= 9; i++) {
    const e = 256 + i * 27;
    g.strokeStyle = `rgba(38,34,150,${i === 0 ? 0.5 : 0.24})`; g.lineWidth = i === 0 ? 6 : 2.6;
    g.beginPath(); g.moveTo(40, 256 + i * 10);
    g.bezierCurveTo(300, 256 + i * 20, 640, e, 1000, 256 + i * 25 + (R() - 0.5) * 20); g.stroke();
    for (let k = 0; k < 7; k++) {
      const x = 250 + k * 100 + R() * 50, y = lerp(256 + i * 17, e, k / 7);
      g.lineWidth = 1.4; g.strokeStyle = 'rgba(38,34,150,0.18)';
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 45, y + (R() < 0.5 ? -15 : 15)); g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function makeFlower() {
  const f = new THREE.Group();
  const mesh = (geo, mat, parent = f) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const petal = gridGeo(40, 20, (u, vv) => {
    const v = vv * 2 - 1, r = 0.35 + u * PET_LEN;
    return [r, petY(r, v), v * petW(u)];
  });
  const petMat = detail({ map: petalTexture(), side: THREE.DoubleSide, roughness: 0.6 },
    { scale: 7, amt: 0.1, bump: 0.12, sss: '#4a55e8', glow: 0.22 });
  for (let k = 0; k < 5; k++) mesh(petal, petMat).rotation.y = PI + k * PI * 0.4;

  const white = detail({ color: '#efeaff', roughness: 0.55 }, { scale: 12, amt: 0.12, bump: 0.15, sss: '#b9b4ff', glow: 0.15 });
  const disc = mesh(new THREE.SphereGeometry(1, 32, 16), white); disc.scale.set(0.5, 0.07, 0.5); disc.position.y = 0.05;
  const purple = detail({ color: '#2c1a45', roughness: 0.5 }, { scale: 16, amt: 0.35, bump: 0.2, sss: '#5a2f9a', glow: 0.15 });
  for (let k = 0; k < 5; k++) {
    const a = PI + (k + 0.5) * PI * 0.4, c = Math.cos(a), s = -Math.sin(a);
    const w = mesh(new THREE.SphereGeometry(1, 20, 14), white); w.scale.set(0.11, 0.17, 0.12); w.position.set(c * 0.42, 0.17, s * 0.42);
    const st = mesh(new THREE.SphereGeometry(1, 20, 20), purple);
    st.scale.set(0.115, 0.62, 0.115);
    const lo = v3(c * 0.19, 0.12, s * 0.19), hi = v3(c * 0.05, 1.3, s * 0.05);
    st.position.lerpVectors(lo, hi, 0.5); st.quaternion.setFromUnitVectors(v3(0, 1, 0), hi.sub(lo).normalize());
  }

  const green = detail({ color: '#6d8f4a', side: THREE.DoubleSide, roughness: 0.7 }, { scale: 9, amt: 0.25, bump: 0.2, sss: '#6f9a30', glow: 0.12 });
  const sepal = gridGeo(20, 6, (u, vv) => { const v = vv * 2 - 1; return [0.2 + u * 2.55, -0.06 + 0.01 * u - 0.05 * v * v, v * 0.26 * Math.pow(Math.sin(PI * Math.pow(u * 0.96 + 0.03, 0.7)), 0.8)]; });
  const R = rng(9), hairGeo = new THREE.ConeGeometry(1, 1, 3, 1, true); hairGeo.translate(0, 0.5, 0);
  const hairs = new THREE.InstancedMesh(hairGeo, new THREE.MeshStandardMaterial({ color: '#e9efe2', roughness: 0.7 }), 520);
  for (let k = 0; k < 5; k++) mesh(sepal, green).rotation.y = PI + (k + 0.5) * PI * 0.4;
  const a = v3(0, 0, 0), b = v3(0, 0, 0);
  for (let i = 0; i < 520; i++) {
    const an = PI + (i % 5 + 0.5) * PI * 0.4, u = 0.4 + R() * 0.6, r = 0.2 + u * 2.55, sd = R() < 0.5 ? -1 : 1;
    const w = sd * 0.22 * Math.pow(Math.max(0, Math.sin(PI * Math.pow(u * 0.96 + 0.03, 0.7))), 0.8);
    a.set(r, -0.08, w); b.set(r + (R() - 0.3) * 0.12, -0.08 + (R() - 0.35) * 0.16, w + sd * (0.08 + R() * 0.12));
    a.applyAxisAngle(v3(0, 1, 0), an); b.applyAxisAngle(v3(0, 1, 0), an);
    setStick(hairs, i, a, b, 0.007);
  }
  hairs.frustumCulled = false; f.add(hairs);
  const stem = new THREE.CatmullRomCurve3([v3(0, 0, 0), v3(0.05, -0.8, -0.1), v3(0.4, -2.4, -0.7), v3(1.1, -6, -2)]);
  mesh(new THREE.TubeGeometry(stem, 40, 0.13, 12), green);
  return f;
}

function shot1(env) {
  const scene = new THREE.Scene(); scene.environment = env.day; scene.environmentIntensity = 0.75;
  const cam = makeCam(FOV);
  const bg = backdrop({ top: '#7686c4', bottom: '#2c3a66', b1: '#8f9ae6', b2: '#7fb0a0', amt: 0.26, scale: 3.1, gate: 0.5, spot: [-0.45, 0.35, 0.6, 0.35], spotColor: '#b9c0ee' });
  scene.add(bg);
  keyLight(scene, '#fff1dc', 3.3, [-6, 11, 7], [-0.8, 0, 0], 6);
  rimLight(scene, '#9fb4ff', 1.6, [6, 4, -8]);

  const flower = makeFlower();
  const far = flower.clone(true); far.position.set(7.5, -2.8, -12); far.rotation.set(0.7, 0.5, -0.25); scene.add(far);
  const far2 = flower.clone(true); far2.position.set(-9.5, -4.2, -15); far2.rotation.set(0.5, 0.2, 0.3); scene.add(far2);
  flower.rotation.x = 0.36; scene.add(flower);

  const bee = new Bee({ hairs: 6500, seed: 1 }); flower.add(bee.root);
  const foot = (x, z) => { const r = -x, u = (r - 0.35) / PET_LEN; return v3(x, petY(r, z / petW(u)) + 0.015, z); };
  [[-1.34, 0.42], [-1.95, 0.88], [-2.85, 0.5]].forEach(([x, z], i) => { bee.feet[i].copy(foot(x, z)); bee.feet[i + 3].copy(foot(x - 0.05, -z)); });

  const drop = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), liquid('day', { ripe: 0, thick: 0.6, glow: 0.42, wob: 0.006 }));
  drop.castShadow = false; flower.add(drop);
  const glint = new Puffs(1, FOV, { additive: true }); scene.add(glint.points);
  const focus = v3(0, 0, 0), gp = v3(0, 0, 0), dir = v3(0, 0, 0);

  return { scene, cam, aperture: 0.045, exposure: 1.0, update(t, sub) {
    const p = clamp(t / 1.25), a = Math.pow(1 - p, 2.2);
    const settle = t > 1.2 ? Math.exp(-(t - 1.2) * 5) * Math.sin((t - 1.2) * 15) : 0;
    flower.rotation.z = 0.02 * settle;
    const drink = ss(2.25, 3.95, t), gulp = Math.sin(t * 13) * ss(2.1, 2.3, t);
    bee.root.position.set(-1.95 - 1.5 * a, 1.12 + 2.0 * a + 0.3 * Math.sin(PI * a) - 0.05 * settle, 0.7 * a);
    bee.root.rotation.set(0.12 * a, -0.25 * a, -0.12 + 0.42 * a);
    bee.head.rotation.z = lerp(0, -0.24, ss(1.2, 1.9, t)) + 0.012 * gulp;
    bee.contact = ss(0.6, 1.15, t);
    bee.flap = 1 - ss(1.2, 1.5, t); bee.fold = ss(1.35, 1.8, t);
    bee.abdomen.scale.setScalar(1); bee.abdomen.scale.x = 1 + 0.022 * gulp;
    bee.abdomen.rotation.z = -0.1 * a;

    const r = lerp(0.205, 0.135, drink) * (1 + 0.012 * gulp);
    drop.scale.set(r * 1.04, r * 0.92, r * 1.04);
    drop.position.set(-0.68, 0.06 + r * 0.88, 0.14);
    drop.material.uniforms.uTime.value = t;
    bee.tongueExt = sss(1.5, 2.15, t);
    bee.tongueTip.copy(drop.position).add(v3(-r * 0.45, r * 0.35, 0));
    bee.update(sub, t);

    flower.updateMatrixWorld(true);
    focus.copy(drop.position); focus.y = 0.22; flower.localToWorld(focus);
    const z = sss(0.7, 3.9, t);
    dir.set(lerp(0.02, 0.2, z), lerp(0.46, 0.34, z), 1);
    aim(cam, focus, dir, lerp(3.35, 1.3, z), lerp(0.02, 0.1, z), lerp(-0.2, -0.12, z));
    gp.copy(drop.position).add(v3(-r * 0.4, r * 0.5, 0)); flower.localToWorld(gp);
    gp.addScaledVector(dir.normalize(), r);
    glint.set(0, gp.x, gp.y, gp.z, r * 4.5, 0.10 + 0.05 * Math.sin(t * 5)); glint.commit();
    bg.userData.place(cam); bg.material.uniforms.uOff.value.set(z * 0.12, -z * 0.05);
  } };
}

// ---------------------------------------------------------------- 2. flight

function shot2(env) {
  const scene = new THREE.Scene(); scene.environment = env.day; scene.environmentIntensity = 0.8;
  const cam = makeCam(FOV);
  const bg = backdrop({ top: '#6f7fbe', bottom: '#263353', b1: '#8b93e2', b2: '#86a894', amt: 0.24, scale: 2.5, gate: 0.5, stretch: 0.6, spot: [0.75, 0.3, 0.7, 0.3], spotColor: '#f0d2ae' });
  scene.add(bg);
  keyLight(scene, '#fff0d8', 3.1, [-5, 10, 8], [0, 0, 0], 4);
  rimLight(scene, '#ffd7a0', 1.8, [7, 3, -7]);
  const bee = new Bee({ hairs: 6500, seed: 1, xray: true }); scene.add(bee.root);
  bee.contact = 0; bee.flap = 1; bee.fold = 0; bee.mid = 0.42; bee.amp = 0.85; bee.yaw = -0.22;
  const crop = v3(0, 0, 0), dir = v3(0, 0, 0);

  return { scene, cam, aperture: 0.03, exposure: 1.0, update(t, sub) {
    bee.root.position.set(0.05 * Math.sin(t * 2.1), 0.07 * Math.sin(t * 5.3), 0);
    bee.root.rotation.set(0.05 * Math.sin(t * 3.1), 0.1, 0.1 + 0.03 * Math.sin(t * 4.1));
    bee.abdomen.rotation.z = -0.05 + 0.03 * Math.sin(t * 5.3 - 1);
    const fill = ss(0.45, 2.9, t);
    const r = lerp(0.13, 0.335, Math.pow(fill, 0.75)) * (1 + 0.02 * Math.sin(t * 11) * (1 - fill));
    bee.setXray(ss(0.08, 0.6, t), r);
    bee.cropMat.uniforms.uTime.value = t * 0.7;
    bee.cropMat.uniforms.uRipe.value = lerp(0.04, 0.14, fill);
    bee.update(sub, t);
    bee.cropWorld(crop);
    const z = sss(0.2, 3.45, t);
    dir.set(lerp(0.22, 0.05, z), 0.13, 1);
    aim(cam, crop, dir, lerp(1.75, 1.32, z), lerp(0.1, 0, ss(0, 1.4, t)), lerp(-0.12, -0.04, z));
    bg.userData.place(cam); bg.material.uniforms.uOff.value.set(3 + t * 0.62, 0.05 * Math.sin(t * 2));
  } };
}

// ---------------------------------------------------------------- 3. sharing

function shot3(env) {
  const scene = new THREE.Scene(); scene.environment = env.hive; scene.environmentIntensity = 0.9;
  const cam = makeCam(FOV);
  const bg = backdrop({ top: '#2b170a', bottom: '#120804', b1: '#a85e18', b2: '#6e3a12', amt: 0.24, scale: 3.4, gate: 0.6, spot: [0, 0.12, 0.55, 0.2], spotColor: '#c4762a' });
  scene.add(bg);
  keyLight(scene, '#ffdcae', 3.2, [-4, 9, 7], [0, 0.3, 0], 5.5);
  rimLight(scene, '#ff9d3c', 2.8, [5, 4, -7]);
  const glow = new THREE.PointLight('#ffd9a0', 1.3, 6, 2); scene.add(glow);

  const comb = makeComb({ R: 0.79, cols: 7, rows: 6, glow: 0.12, seed: 31, radial: 0.03,
    pick: (x, y, r) => { const k = r(); return k < 0.5 ? 'cap' : k < 0.85 ? 'honey' : 'empty'; } });
  comb.group.rotation.x = -PI / 2; scene.add(comb.group);

  const L = new Bee({ hairs: 6500, seed: 1 }), N = new Bee({ hairs: 6500, seed: 2 });
  const back = [new Bee({ hairs: 800, seed: 3 }), new Bee({ hairs: 800, seed: 4 })];
  scene.add(L.root, N.root, ...back.map((b) => b.root));
  L.stand({ x: -1.76, yaw: 0, pitch: 0.03, seed: 1 }); N.stand({ x: 1.76, yaw: PI, pitch: 0.03, seed: 2 });
  back[0].stand({ x: -2.6, z: -4.2, yaw: 0.5, seed: 3 }); back[1].stand({ x: 2.9, z: -4.9, yaw: PI * 0.8, seed: 4 });

  const coreMat = liquid('hive', { side: THREE.BackSide, ripe: 0.2, thick: 0.6, glow: 0.42 });
  const shellMat = liquid('hive', { ripe: 0.12, thick: 0.4, glow: 0.3, opacity: 0.1 });
  const sph = new THREE.SphereGeometry(1, 64, 40);
  const drop = new THREE.Group(); scene.add(drop);
  const core = new THREE.Mesh(sph, coreMat), shell = new THREE.Mesh(sph, shellMat); shell.renderOrder = 5; drop.add(core, shell);

  // Paired sugar beads: one bond per pair, each breaking at its own moment.
  const P = 7, rand = rng(77), pairs = [];
  const ring = [[0, 0, 0.12], [0.17, 0.07, 0.05], [-0.16, 0.09, 0.06], [0.02, 0.19, 0.02], [-0.10, -0.15, 0.08], [0.12, -0.15, 0.03], [0.0, 0.03, -0.14]];
  for (let i = 0; i < P; i++) {
    const a = rand() * PI;
    pairs.push({ c: v3(...ring[i]), ax: v3(Math.cos(a), Math.sin(a), (rand() - 0.5) * 0.5).normalize(), t0: 0.95 + i * 0.2 + rand() * 0.06, spin: (rand() - 0.5) * 1.6 });
  }
  const beadMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3, emissive: '#3a2412', emissiveIntensity: 0.6 });
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 24, 16), beadMat, P * 2);
  const bonds = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 10).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: '#fff3dc', roughness: 0.4 }), P);
  for (let i = 0; i < P; i++) { beads.setColorAt(i * 2, new THREE.Color('#fff4df')); beads.setColorAt(i * 2 + 1, new THREE.Color('#e2561f')); }
  beads.frustumCulled = bonds.frustumCulled = false; scene.add(beads, bonds);
  const flash = new Puffs(P, FOV, { additive: true }); scene.add(flash.points);
  const c = v3(0, 0, 0), a = v3(0, 0, 0), b = v3(0, 0, 0), ax = v3(0, 0, 0), dir = v3(0, 0, 0), Y = v3(0, 1, 0), Zx = v3(0, 0, 1);

  return { scene, cam, aperture: 0.035, exposure: 1.05, update(t, sub) {
    const r = lerp(0.29, 0.35, ss(0, 0.8, t));
    const x = lerp(-0.13, 0.13, sss(0.2, 3.3, t));
    drop.position.set(x, 0.6 + 0.012 * Math.sin(t * 5), 0.1);
    const sq = 0.025 * Math.sin(t * 6.5);
    drop.scale.set(r * (1.06 + sq), r * (0.97 - sq), r);
    coreMat.uniforms.uRipe.value = lerp(0.12, 0.26, t / 3.5);
    glow.position.set(x, 0.75, 0.75);

    for (const [B, s, o] of [[L, -1, 0], [N, 1, 1.3]]) {
      B.head.rotation.z = 0.05 + 0.03 * Math.sin(t * 3 + o); B.head.rotation.x = 0.03 * Math.sin(t * 2.2 + o * 2);
      B.abdomen.scale.x = 1 + 0.025 * Math.sin(t * 7 + o);
      B.tongueExt = s < 0 ? 1 : ss(-0.2, 0.35, t);
      B.tongueTip.copy(drop.position).add(v3(s * r * 0.86, -0.03, 0));
      B.update(sub, t);
    }
    back[0].update(sub, t); back[1].update(sub, t + 3);

    for (let i = 0; i < P; i++) {
      const p = pairs[i], q = t - p.t0, open = q > 0 ? 1 - Math.exp(-q * 5) : 0;
      c.copy(p.c).applyAxisAngle(Y, 0.35 * Math.sin(t * 0.9)).multiplyScalar(r / 0.35);
      c.y += 0.012 * Math.sin(t * 2 + i * 2);
      ax.copy(p.ax).applyAxisAngle(Zx, p.spin * t * 0.5);
      const sep = 0.036 + 0.036 * open + (q < 0 && q > -0.18 ? 0.004 * Math.sin(q * 110) : 0);
      const pop = q > 0 ? Math.exp(-q * 7) : 0;
      a.copy(c).addScaledVector(ax, sep); b.copy(c).addScaledVector(ax, -sep);
      const lim = r * 0.8;
      if (a.length() > lim) a.setLength(lim); if (b.length() > lim) b.setLength(lim);
      a.add(drop.position); b.add(drop.position);
      setBall(beads, i * 2, a, 0.0315 * (1 + 0.35 * pop)); setBall(beads, i * 2 + 1, b, 0.0315 * (1 + 0.35 * pop));
      setStick(bonds, i, a, b, q > 0 ? 0.00001 : 0.013);
      c.add(drop.position);
      flash.set(i, c.x, c.y, c.z + 0.2, 0.17, 0.55 * pop, i);
    }
    beads.instanceMatrix.needsUpdate = bonds.instanceMatrix.needsUpdate = true; flash.commit();

    const z = sss(0, 3.4, t);
    dir.set(lerp(-0.06, 0.05, z), lerp(0.24, 0.18, z), 1);
    aim(cam, drop.position, dir, lerp(1.35, 0.98, z), 0, lerp(-0.04, 0.05, z));
    bg.userData.place(cam); bg.material.uniforms.uOff.value.set(z * 0.05, 0);
  } };
}

// ---------------------------------------------------------------- 4. drying

export const dryness = (t) => ss(0.55, 4.35, t);

function shot4(env) {
  const scene = new THREE.Scene(); scene.environment = env.hive; scene.environmentIntensity = 0.95;
  const cam = makeCam(FOV);
  const bg = backdrop({ top: '#2a1609', bottom: '#130904', b1: '#a45a17', b2: '#6b3811', amt: 0.22, scale: 3.0, gate: 0.6, spot: [0.45, 0.12, 0.5, 0.3], spotColor: '#c97a2c' });
  scene.add(bg);
  keyLight(scene, '#ffdfb4', 3.0, [-3, 8, 9], [1.5, 0, -1.5], 7);
  rimLight(scene, '#ffa040', 2.6, [8, 4, -6]);

  const L = 3.2, R = 0.95, Ri = 0.87, ap = Ri * 0.866, TILT = 0.16;
  const cell = new THREE.Group(); cell.rotation.z = TILT; // opening (+X) sits higher than the base
  cell.position.set(-Math.cos(TILT) * L / 2, -Math.sin(TILT) * L / 2, 0); scene.add(cell);
  const poly = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
  const mk = (g, m, z = 0) => { const o = new THREE.Mesh(g, m); o.position.z = z; o.castShadow = o.receiveShadow = true; cell.add(o); return o; };

  const slab = detail({ color: '#a66a24', roughness: 0.6 }, waxLook(0.16, { scale: 3.5, amt: 0.3, bump: 0.3 }));
  const lip = detail({ color: '#e3b061', roughness: 0.5 }, waxLook(0.3, { scale: 7, bump: 0.25 }));
  const inner = detail({ color: '#c98d3a', roughness: 0.5, side: THREE.DoubleSide }, waxLook(0.3, { scale: 4, amt: 0.25, bump: 0.25 }));
  const T = 2.6;
  mk(new THREE.ShapeGeometry(poly([[-2.6, -T], [L, -T], [L, -Ri], [0, -Ri], [-0.28, 0], [0, Ri], [L, Ri], [L, T], [-2.6, T]])), slab, -0.012);
  const rim = poly([[L, Ri + 0.12], [-0.08, Ri + 0.12], [-0.42, 0], [-0.08, -Ri - 0.12], [L, -Ri - 0.12], [L, -Ri - 0.015], [-0.01, -Ri - 0.015], [-0.295, 0], [-0.01, Ri + 0.015], [L, Ri + 0.015]]);
  mk(new THREE.ExtrudeGeometry(rim, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.022, bevelSegments: 3 }), lip, -0.03);
  const bead = new THREE.SphereGeometry(1, 24, 16);
  for (const s of [1, -1]) { const b = mk(bead, lip, 0.0); b.scale.set(0.1, 0.105, 0.12); b.position.set(L, s * (Ri + 0.055), 0); }
  for (const s of [1, -1]) { // faint borders of the neighbouring rows
    mk(new THREE.ExtrudeGeometry(poly([[-0.1, s * 1.93], [L, s * 1.93], [L, s * 2.03], [-0.1, s * 2.03]]), { depth: 0.04, bevelEnabled: false }), lip, -0.02);
  }

  // inner walls behind the cut, plus the angled base
  const prof = [[Ri, 0], [Ri / 2, -ap], [-Ri / 2, -ap], [-Ri, 0]], pos = [];
  for (let i = 0; i < 3; i++) {
    const [h0, z0] = prof[i], [h1, z1] = prof[i + 1];
    pos.push(0, h0, z0, L, h0, z0, L, h1, z1, 0, h0, z0, L, h1, z1, 0, h1, z1, -0.28, 0, 0, 0, h0, z0, 0, h1, z1);
  }
  const ig = new THREE.BufferGeometry(); ig.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ig.computeVertexNormals();
  mk(ig, inner);

  // liquid: cut face (cell space) and level top surface (world space)
  const U = { uRipe: { value: 0 }, uLevel: { value: 0 }, uTime: { value: 0 }, uLen: { value: L }, uR: { value: Ri }, uInv: { value: new THREE.Matrix4() } };
  const COMMON = /* glsl */`
    uniform float uRipe,uLevel,uTime,uLen,uR; ${NOISE}${ABSORB}
    float frontS(float q){ return uLen-.10-.17*(1.-q*q); }
    float amp(){ return .020*(1.-uRipe)*(1.-uRipe)+.0008; }
    float wave(float x,float z){ return amp()*(sin(x*5.+z*3.+uTime*6.)+.6*sin(x*9.-z*5.-uTime*8.)); }`;
  const faceMat = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vS; varying vec3 vP; void main(){ vS=position.xy; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: /* glsl */`varying vec2 vS; varying vec3 vP; ${COMMON}
      void main(){
        float s=vS.x,h=vS.y,q=h/uR, base=-.28*(1.-abs(q)), fr=frontS(q);
        if(s>fr) discard;
        float lev=uLevel+wave(vP.x,0.)+.05*exp(-max(s-base,0.)/.08)+.05*exp(-max(fr-s,0.)/.08);
        float d=lev-vP.y; if(d<0.) discard;
        float W=min(.866*uR,(uR-abs(h))*1.732);
        vec3 tr=exp(-honeyAbs(uRipe)*(.22+W*.85+min(d,1.)*.22));
        float n=vn(vec3(s*1.8+1.3*vn(vec3(s,h*2.,uTime*.35)),h*5.5-uTime*.12,uTime*.22));
        float light=.62+.42*exp(-d*1.7)+.34*smoothstep(.1,1.,s/uLen)+.32*(n-.5)*(.35+.65*uRipe);
        float e1=(abs(h+.018*sin(s*4.+uTime))-.5*uR)/.03;
        light*=1.-.20*exp(-e1*e1);
        light*=.62+.38*smoothstep(0.,.13,uR-abs(h))*smoothstep(0.,.12,s-base);
        vec3 col=tr*light*mix(vec3(.86,.70,.42),vec3(1.45,1.3,1.05),uRipe);
        float m1=(d-.016)/.012; col+=vec3(1.,.90,.68)*.75*exp(-m1*m1)*(.6+.4*uRipe);
        float e2=(d-.15-.02*sin(s*2.))/.03; col+=vec3(1.,.85,.6)*.13*exp(-e2*e2)*smoothstep(.5,1.2,s)*(1.-smoothstep(2.1,2.8,s));
        float e3=(fr-s-.04)/.02; col+=vec3(1.,.88,.62)*.45*exp(-e3*e3);
        for(int i=0;i<6;i++){ float k=float(i); vec2 c=vec2(.35+k*.42,-.62+.26*fract(k*.618)+.05*sin(uTime*.6+k)+.18*fract(uTime*.05+k*.37));
          float rb=.018+.016*fract(k*.41), D=length(vS-c)/rb;
          if(D<1.){ col*=.86+.3*D*D; vec2 g=(vS-c)/rb-vec2(-.35,.4); col+=.55*exp(-dot(g,g)*14.); } }
        gl_FragColor=vec4(col,1.);
      }` });
  const face = mk(new THREE.ShapeGeometry(poly([[L, -Ri], [L, Ri], [0, Ri], [-0.28, 0], [0, -Ri]])), faceMat, -0.004); face.castShadow = false;
  const topMat = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vP,vS; uniform mat4 uInv; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vS=(uInv*w).xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: /* glsl */`varying vec3 vP,vS; ${COMMON}
      void main(){
        float h=vS.y,q=h/uR,W=min(.866*uR,(uR-abs(h))*1.732);
        if(abs(h)>uR||-vS.z>W||vS.z>0.) discard;
        float base=-.28*(1.-max(abs(q),-vS.z/(.866*uR)));
        float fr=frontS(q); if(vS.x<base||vS.x>fr) discard;
        float e=.02, w0=wave(vP.x,vP.z);
        vec3 N=normalize(vec3(-(wave(vP.x+e,vP.z)-w0)/e,1.,-(wave(vP.x,vP.z+e)-w0)/e));
        vec3 V=normalize(cameraPosition-vP);
        float F=.05+.95*pow(1.-clamp(dot(N,V),0.,1.),4.);
        vec3 Rr=reflect(-V,N);
        vec3 tr=exp(-honeyAbs(uRipe)*.55);
        vec3 refl=mix(vec3(.30,.15,.05),vec3(1.5,1.0,.5),smoothstep(-.15,.55,Rr.x+.25*sin(vP.x*2.)));
        vec3 col=tr*mix(vec3(.80,.64,.38),vec3(1.2,1.05,.8),uRipe)*.85+refl*F;
        float rim=min(W+vS.z,min(vS.x-base,fr-vS.x)); col+=vec3(1.,.85,.55)*.35*exp(-max(rim,0.)/.025);
        gl_FragColor=vec4(col,1.);
      }` });
  const top = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.7, 1, 1).rotateX(-PI / 2), topMat); top.position.z = -0.8; scene.add(top);
  cell.updateMatrixWorld(true); U.uInv.value.copy(cell.matrixWorld).invert();

  // fanning bees on comb behind the opening
  const floor = makeComb({ R: 0.9, cols: 7, rows: 3, glow: 0.12, seed: 12, pick: (x, y, r) => (r() < 0.6 ? 'cap' : 'honey') });
  floor.group.rotation.x = -PI / 2; floor.group.position.set(5.5, -1.45, -6.3); scene.add(floor.group);
  const stage = new THREE.Group(); stage.position.y = -1.45; scene.add(stage);
  const fans = [new Bee({ hairs: 2200, seed: 5 }), new Bee({ hairs: 800, seed: 6 }), new Bee({ hairs: 800, seed: 7 })];
  fans[0].stand({ x: 3.75, z: -3.3, yaw: PI + 0.42, scale: 1.12, pitch: -0.1, seed: 5 });
  fans[1].stand({ x: 6.6, z: -5.6, yaw: PI + 0.3, scale: 1.12, pitch: -0.1, seed: 6 });
  fans[2].stand({ x: 2.6, z: -7.4, yaw: PI + 0.5, scale: 1.12, pitch: -0.1, seed: 7 });
  fans.forEach((b) => { stage.add(b.root); b.flap = 1; b.fold = 0; b.mid = 0.62; b.amp = 0.72; b.yaw = -0.62; });

  const N = 120, rand = rng(5), puffs = new Puffs(N, FOV, { wispy: true }); scene.add(puffs.points);
  const seeds = Array.from({ length: N }, () => [rand(), rand(), rand(), rand(), rand()]);
  const focus = v3(0, 0, 0), dir = v3(0, 0, 0);

  return { scene, cam, aperture: 0.045, exposure: 1.05, update(t, sub) {
    const k = dryness(t), level = lerp(0.44, -0.33, k);
    U.uRipe.value = Math.pow(k, 0.85); U.uLevel.value = level; U.uTime.value = t;
    top.position.y = level;
    fans.forEach((b, i) => { b.abdomen.scale.x = 1 + 0.03 * Math.sin(t * 8 + i * 2); b.head.rotation.z = -0.1 + 0.03 * Math.sin(t * 2 + i); b.update(fract(sub + i * 0.03), t + i); });

    const strength = 0.24 * ss(-0.3, 0.7, t) * (1 - 0.72 * k);
    for (let i = 0; i < N; i++) {
      const s = seeds[i], life = 1.5 + s[1], p = fract(t / life + s[0]);
      const x0 = lerp(-0.6, 1.25, s[2]);
      const x = lerp(x0, 2.0 + s[3] * 1.5, Math.pow(p, 1.25));
      const out = Math.max(0, x - 1.5);
      const y = lerp(level + 0.06, 0.55 + 0.35 * s[4], Math.min(1, p * 1.7)) + out * 0.75 + 0.07 * Math.sin(p * 9 + s[0] * 20);
      puffs.set(i, x, y, -0.32 + 0.1 * s[3] + out * 0.3, 0.26 + 0.75 * p, strength * Math.sin(PI * p), s[4]);
      puffs.col.set([1, 0.93, 0.8], i * 3);
    }
    puffs.commit();

    const z = sss(0, 4.9, t);
    focus.set(0, lerp(0.02, -0.12, z), 0);
    dir.set(lerp(-0.02, 0.03, z), lerp(0.25, 0.3, z), 1);
    aim(cam, focus, dir, lerp(1.72, 1.5, z), lerp(-0.27, -0.23, z), 0.05);
    bg.userData.place(cam); bg.material.uniforms.uOff.value.set(0.4 + z * 0.04, 0);
  } };
}

// ---------------------------------------------------------------- 5. sealing

function shot5(env) {
  const scene = new THREE.Scene(); scene.environment = env.hive; scene.environmentIntensity = 0.95;
  const cam = makeCam(FOV);
  keyLight(scene, '#ffe0b2', 2.9, [-13, 11, 12], [0, 0, 0], 14);
  rimLight(scene, '#ff9a3a', 1.5, [10, -5, 5]);

  const comb = makeComb({ R: 1, cols: 9, rows: 7, glow: 0.2, seed: 8, radial: 0.011,
    pick: (x, y, r) => {
      const k = r(), d = Math.hypot(x, y);
      if (d < 0.1) return 'none';
      const sealed = clamp(0.62 + y * 0.045 - x * 0.012, 0.25, 0.95);
      return k < sealed ? 'cap' : k < sealed + (1 - sealed) * 0.85 ? 'honey' : 'empty';
    } });
  scene.add(comb.group);
  const honey = new THREE.Mesh(hexDome(0.915, 0.17, 3, 24, 72), liquid('hive', { ripe: 0.95, thick: 0.75, glow: 0.62, wob: 0.0 })); scene.add(honey);
  const capMat = detail(CAP, waxLook(0.2, { radial: 0.011, bump: 0.3, scale: 6, hole: true }));
  const cap = new THREE.Mesh(hexDome(0.935, 0.14, 2.4, 60, 96), capMat); cap.position.z = -0.06; cap.receiveShadow = true; scene.add(cap);

  // holder maps "standing on the ground" to "standing on the comb face"
  const holder = new THREE.Group(); holder.rotation.x = PI / 2; scene.add(holder);
  const place = (b, x, y, heading, seed) => { b.stand({ x, z: -y, yaw: heading, scale: 1.25, pitch: -0.05, h: STAND, seed }); holder.add(b.root); };
  const main = new Bee({ hairs: 6500, seed: 1 }); place(main, 2.02, 1.42, Math.atan2(-1.42, -2.02), 1);
  const others = [[-6.6, 3.1, 0.5, 11], [6.4, -3.4, 2.5, 12], [-2.6, 6.3, -0.7, 13]].map(([x, y, h, s]) => { const b = new Bee({ hairs: 1500, seed: s }); place(b, x, y, h, s); return b; });
  const focus = v3(0, 0, 0), dir = v3(0, 0, 0);

  return { scene, cam, aperture: 0.03, exposure: 1.05, update(tt, sub) {
    const t = Math.min(tt, 3.0), live = 1 - ss(2.2, 2.95, t); // everything rests for the last second
    const fillUp = ss(0, 0.65, t);
    honey.position.z = lerp(-0.66, -0.245, fillUp);
    const close = ss(0.7, 2.05, t);
    capMat.userData.u.uHole.value = lerp(1.12, -0.16, close); cap.visible = t > 0.66;
    const g = lerp(0.2, 0.62, sss(1.5, 2.95, t)); comb.setGlow(g); capMat.userData.u.uGlow.value = g * 0.95;

    const work = live * (1 - ss(1.9, 2.3, t));
    main.head.rotation.set(0, 0.16 * Math.sin(t * 4.2) * work, -0.42 + 0.05 * Math.sin(t * 9) * work);
    main.antAmp = live; main.abdomen.scale.x = 1 + 0.02 * Math.sin(t * 7) * live;
    main.tongueExt = 1 - ss(0.45, 0.8, t);
    main.tongueTip.set(0.5, honey.position.z + 0.12, -0.36);
    main.update(sub, t);
    for (const b of others) { b.antAmp = live; b.update(sub, t); }

    const z = sss(1.25, 2.98, t), push = ss(0, 1.3, t);
    focus.set(0, 0, 0);
    dir.set(lerp(-0.1, 0.03, z), lerp(-0.24, -0.1, z), 1);
    aim(cam, focus, dir, lerp(lerp(1.6, 1.48, push), 5.9, z), 0, lerp(0.02, 0.0, z));
  } };
}

export const SHOTS = [
  { start: 0, end: 96, make: shot1, text: 'Nectar starts out mostly water' },
  { start: 96, end: 180, make: shot2, text: 'Carried home in a honey stomach' },
  { start: 180, end: 264, make: shot3, text: 'Bees pass it on. Enzymes split its sugars' },
  { start: 264, end: 384, make: shot4, text: 'Fanning wings dry it for days' },
  { start: 384, end: 480, make: shot5, text: 'Sealed with wax: honey' },
];
