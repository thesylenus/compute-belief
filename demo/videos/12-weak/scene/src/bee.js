import * as THREE from 'three';
import { v3, lerp, clamp, rng, gridGeo, setStick, fract } from './util.js';
import { detail, liquid } from './materials.js';

// Bee space: thorax centre at the origin, facing +X, up +Y, left side +Z.
// Whole animal is about 3.3 units long; it stands with feet ~0.95 below centre.
export const STAND = 0.95;
const HEAD = v3(0.74, -0.06, 0), MOUTH = v3(0.13, -0.38, 0);
const HIPS = [[0.3, -0.36, 0.2], [0.02, -0.42, 0.22], [-0.27, -0.38, 0.2]];
const LEN = [[0.52, 0.52], [0.58, 0.62], [0.7, 0.8]];
export const FEET = [[0.66, 0.42], [0.08, 0.92], [-0.95, 0.62]];
const DANGLE = [[0.42, -0.72, 0.24], [-0.05, -0.92, 0.38], [-0.85, -0.82, 0.32]];

const AB_LEN = 1.75;
const abR = (u) => 0.54 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, 0.7))), 0.75);
function abPoint(u, v) {
  const s = fract(u * 6 * 0.9999), a = v * Math.PI * 2;
  const r = Math.max(0.004, abR(u)) * (0.965 + 0.06 * s);
  return [-u * AB_LEN, r * Math.cos(a) * 0.96 - 0.2 * u * u, r * Math.sin(a)];
}

let shared = null;
function assets() {
  if (shared) return shared;
  const dark = new THREE.Color('#1c100a'), amber = new THREE.Color('#b9681a'), pale = new THREE.Color('#d9963a');
  const tmp = new THREE.Color();
  const abdomen = gridGeo(96, 48, abPoint, {
    wrap: true,
    color: (u, v) => {
      const k = Math.floor(u * 6 * 0.9999), s = fract(u * 6 * 0.9999);
      const front = k < 4 ? 1 : 0.3;
      const edge = clamp((0.62 - s) / 0.12) * front;
      tmp.copy(dark).lerp(amber, edge * (0.85 - 0.12 * k));
      if (Math.cos(v * Math.PI * 2) < -0.45) tmp.lerp(pale, 0.35 * front);
      return tmp;
    },
  });

  const thorax = new THREE.SphereGeometry(1, 40, 28); thorax.scale(0.55, 0.5, 0.49);
  const head = new THREE.SphereGeometry(1, 40, 28);
  { // rounded triangular face: narrow toward the mouth
    const p = head.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i), t = y < 0 ? 1 - 0.42 * y * y : 1;
      p.setXYZ(i, p.getX(i) * 0.27 * (y < 0 ? 1 - 0.15 * -y : 1), y * 0.42, p.getZ(i) * 0.41 * t);
    }
    head.computeVertexNormals();
  }
  const eye = new THREE.SphereGeometry(1, 24, 18); eye.scale(0.17, 0.3, 0.13);

  const prof = [[0.001, 0], [0.6, 0], [0.95, 0.07], [1, 0.25], [0.85, 0.7], [0.72, 0.94], [0.5, 1], [0.001, 1.01]];
  const stick = new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x, y)), 10);

  const hair = new THREE.ConeGeometry(1, 1, 3, 3, true);
  hair.translate(0, 0.5, 0);
  { // bend, soft normals along the hair, darker root
    const p = hair.attributes.position, n = hair.attributes.normal, c = [];
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      n.setXYZ(i, p.getX(i) * 0.03, 1, p.getZ(i) * 0.03);
      p.setX(i, p.getX(i) + 4 * y * y);
      const k = 0.4 + 0.75 * y; c.push(k, k, k);
    }
    hair.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  }

  // Wing: a cambered quad with the outline and veins painted in alpha.
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 384;
  const g = cv.getContext('2d');
  const outline = () => {
    g.beginPath(); g.moveTo(8, 170);
    g.bezierCurveTo(250, 50, 700, 14, 920, 74);
    g.bezierCurveTo(1012, 104, 1022, 178, 960, 240);
    g.bezierCurveTo(820, 350, 520, 372, 330, 300);
    g.bezierCurveTo(200, 250, 80, 204, 8, 184); g.closePath();
  };
  outline(); g.fillStyle = 'rgba(236,222,196,0.40)'; g.fill();
  g.save(); outline(); g.clip();
  g.lineCap = 'round'; g.lineJoin = 'round';
  const vein = (w, a, ...pts) => {
    g.lineWidth = w; g.strokeStyle = `rgba(84,50,22,${a})`; g.beginPath(); g.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.stroke();
  };
  vein(9, 0.95, 8, 176, 180, 118, 360, 82, 560, 58, 700, 52);
  vein(6, 0.9, 8, 178, 220, 138, 420, 112, 600, 104, 720, 60);
  vein(5, 0.85, 40, 182, 240, 186, 420, 178, 560, 172, 700, 160, 860, 130);
  vein(5, 0.85, 60, 188, 260, 232, 430, 256, 600, 262, 760, 250);
  vein(4, 0.8, 80, 196, 250, 262, 380, 300);
  vein(4, 0.8, 420, 112, 440, 178, 430, 256); vein(4, 0.8, 560, 106, 580, 172, 560, 262);
  vein(4, 0.8, 690, 78, 700, 160, 690, 256); vein(4, 0.7, 700, 160, 800, 200, 900, 210);
  vein(3, 0.7, 240, 186, 260, 232); vein(3, 0.7, 600, 262, 640, 320); vein(3, 0.6, 760, 250, 850, 280);
  g.restore();
  outline(); g.lineWidth = 4; g.strokeStyle = 'rgba(84,50,22,0.75)'; g.stroke();
  const wingTex = new THREE.CanvasTexture(cv);
  wingTex.colorSpace = THREE.SRGBColorSpace; wingTex.anisotropy = 8;
  const wing = gridGeo(12, 4, (u, v) => [v - 0.62, 0.06 * Math.sin(Math.PI * v) + 0.05 * u * (1 - u), u]);

  shared = { abdomen, thorax, head, eye, stick, hair, wing, wingTex };
  return shared;
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), UP = v3(0, 1, 0);
const col = new THREE.Color();

function makeHair(n, width, sample, mat) {
  const mesh = new THREE.InstancedMesh(assets().hair, mat, n);
  const spin = new THREE.Quaternion(), s = v3();
  for (let i = 0; i < n; i++) {
    const h = sample();
    _q.setFromUnitVectors(UP, h.dir.normalize());
    spin.setFromAxisAngle(UP, h.spin); _q.multiply(spin);
    _m.compose(h.p, _q, s.set(width, h.len, width));
    mesh.setMatrixAt(i, _m);
    mesh.setColorAt(i, col.set(h.color).multiplyScalar(h.shade));
  }
  mesh.frustumCulled = false; mesh.receiveShadow = true;
  return mesh;
}

export class Bee {
  constructor({ hairs = 6000, seed = 1, xray = false } = {}) {
    const A = assets(), R = rng(seed * 7919 + 13);
    this.root = new THREE.Group();
    this.head = new THREE.Group(); this.head.position.copy(HEAD);
    this.abdomen = new THREE.Group(); this.abdomen.position.set(-0.47, -0.02, 0);
    this.root.add(this.head, this.abdomen);
    this.phase = seed * 1.7;

    const chitin = detail({ color: '#2b190f', roughness: 0.42 }, { scale: 9, amt: 0.2, bump: 0.12, sss: '#3a1c08', glow: 0.25 });
    this.abMat = detail({ color: '#ffffff', vertexColors: true, roughness: 0.36, transparent: xray },
      { scale: 11, amt: 0.14, bump: 0.12, sss: '#6b330a', glow: 0.25 });
    const add = (parent, geo, mat, shadow = true) => {
      const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
    };
    add(this.root, A.thorax, chitin); add(this.head, A.head, chitin);
    this.shell = add(this.abdomen, A.abdomen, this.abMat); this.shell.renderOrder = 1;
    const eyeMat = new THREE.MeshStandardMaterial({ color: '#120a08', roughness: 0.16 });
    for (const s of [1, -1]) {
      const e = add(this.head, A.eye, eyeMat, false);
      e.position.set(0.02, 0.08, 0.325 * s); e.rotation.x = 0.16 * s; e.rotation.y = -0.2 * s;
    }

    // hair
    const hairMat = new THREE.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, roughness: 0.75 });
    this.abHairMat = xray ? hairMat.clone() : hairMat;
    if (xray) this.abHairMat.transparent = true;
    const nT = Math.round(hairs * 0.55), nA = Math.round(hairs * 0.27), nH = Math.round(hairs * 0.18);
    const w = 0.0105 * Math.pow(6000 / hairs, 0.33);
    const sphere = () => { const z = R() * 2 - 1, a = R() * 6.2832, r = Math.sqrt(1 - z * z); return v3(r * Math.cos(a), r * Math.sin(a), z); };
    const jit = (k) => v3((R() - 0.5) * k, (R() - 0.5) * k, (R() - 0.5) * k);
    const ell = (n, a, b, c) => ({ p: v3(n.x * a, n.y * b, n.z * c), d: v3(n.x / a, n.y / b, n.z / c).normalize() });
    this.root.add(makeHair(nT, w, () => {
      const e = ell(sphere(), 0.545, 0.495, 0.485);
      const under = e.d.y < -0.3;
      return { p: e.p, dir: e.d.add(jit(0.7)).add(v3(-0.18, 0, 0)), len: (0.17 + R() * 0.11) * (under ? 0.7 : 1),
        spin: R() * 6.28, color: R() < 0.8 ? '#d49a4c' : '#a8702f', shade: 0.75 + R() * 0.5 };
    }, hairMat));
    this.head.add(makeHair(nH, w * 0.9, () => {
      let n; do { n = sphere(); } while ((n.x > 0.75 && R() < 0.6) || Math.abs(n.z) > 0.8);
      const e = ell(n, 0.265, 0.415, 0.40);
      return { p: e.p, dir: e.d.add(jit(0.6)), len: 0.07 + R() * 0.08, spin: R() * 6.28,
        color: '#c99a5a', shade: 0.7 + R() * 0.5 };
    }, hairMat));
    this.abHair = makeHair(nA, w * 0.85, () => {
      const k = R() < 0.4 ? 0 : 1 + Math.floor(R() * 5);
      const u = clamp((k + R() * (k ? 0.45 : 0.9)) / 6, 0.03, 0.95), v = R();
      const p = v3(...abPoint(u, v)), a = v * Math.PI * 2;
      return { p, dir: v3(-0.9, Math.cos(a), Math.sin(a)).add(jit(0.5)), len: (k ? 0.09 : 0.15) * (0.7 + R() * 0.6),
        spin: R() * 6.28, color: k ? '#e2c48e' : '#cf9a50', shade: 0.75 + R() * 0.4 };
    }, this.abHairMat);
    this.abHair.renderOrder = 2;
    this.abdomen.add(this.abHair);

    // limbs: one instanced draw each for legs, head parts and tongue
    const limbMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.42 });
    const sticks = (n, parent, color) => {
      const m = new THREE.InstancedMesh(A.stick, limbMat, n);
      for (let i = 0; i < n; i++) m.setColorAt(i, col.set(color(i)));
      m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
    };
    this.legs = sticks(24, this.root, (i) => ['#2e1a0d', '#3d2411', '#4a2d15', '#5a381b'][i % 4]);
    this.parts = sticks(10, this.head, (i) => (i < 8 ? '#26150c' : '#4b2a12'));
    this.tongueMesh = sticks(9, this.head, (i) => (i < 3 ? '#6e3a14' : '#a35a22'));

    // wings: 4 wings, each drawn as 3 blade positions
    this.wingMat = new THREE.MeshStandardMaterial({ map: A.wingTex, transparent: true, depthWrite: false,
      side: THREE.DoubleSide, roughness: 0.28, opacity: 0.4 });
    this.wings = [];
    for (const side of [1, -1]) {
      const flip = new THREE.Group(); flip.scale.z = side; this.root.add(flip);
      for (const hind of [0, 1]) for (let b = 0; b < 3; b++) {
        const m = new THREE.Mesh(A.wing, this.wingMat);
        m.rotation.order = 'YXZ'; m.renderOrder = 10;
        m.scale.set(hind ? 0.44 : 0.68, 1, hind ? 1.4 : 2.0);
        m.position.set(hind ? -0.17 : 0.03, hind ? 0.32 : 0.36, 0.3);
        flip.add(m); this.wings.push({ m, hind, b });
      }
    }

    if (xray) this.buildOrgans();
    this.xray = xray;

    // animated state
    this.feet = [0, 1, 2, 3, 4, 5].map(() => v3(0, 0, 0)); // parent space: L front/mid/hind, R front/mid/hind
    this.contact = 1;
    this.tongueExt = 0; this.tongueTip = v3(0, 0, 0);      // tip in parent space
    this.flap = 0; this.fold = 1; this.mid = 0.3; this.amp = 0.85; this.yaw = -0.25;
    this.antT = 0; this.antAmp = 1;
  }

  // Honey stomach (crop) at the front, then a narrow valve, then the separate gut.
  buildOrgans() {
    this.organs = new THREE.Group(); this.abdomen.add(this.organs);
    this.cropMat = liquid('day', { ripe: 0.05, thick: 0.9, glow: 0.85, wob: 0.012 });
    this.crop = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), this.cropMat);
    this.organs.add(this.crop);
    const tube = (pts, r) => {
      const c = new THREE.CatmullRomCurve3(pts.map((p) => v3(...p)));
      const m = new THREE.Mesh(new THREE.TubeGeometry(c, 70, r, 12), gut); this.organs.add(m); return m;
    };
    const gut = detail({ color: '#8a5560', roughness: 0.5 }, { scale: 14, amt: 0.3, bump: 0.3, sss: '#5a2430', glow: 0.5 });
    tube([[-0.80, -0.02, 0], [-0.87, -0.03, 0], [-0.95, -0.04, 0]], 0.03);
    tube([[-0.94, -0.04, 0], [-1.0, 0.1, 0.07], [-1.11, 0.13, -0.05], [-1.16, -0.05, -0.11], [-1.08, -0.2, 0.02],
      [-1.18, -0.24, 0.1], [-1.29, -0.12, 0.07], [-1.35, 0.0, 0], [-1.43, -0.07, 0]], 0.06);
    const rect = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), gut);
    rect.scale.set(0.14, 0.09, 0.09); rect.position.set(-1.48, -0.12, 0); this.organs.add(rect);
    this.feed = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.74, 14), this.cropMat);
    this.feed.rotation.z = Math.PI / 2; this.feed.position.set(-0.32, -0.01, 0); this.organs.add(this.feed);
    this.rimMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uA: { value: 0 } },
      vertexShader: 'varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); v=-p.xyz; n=normalMatrix*normal; gl_Position=projectionMatrix*p; }',
      fragmentShader: `varying vec3 n,v; uniform float uA; void main(){ float k=1.-abs(dot(normalize(n),normalize(v)));
        gl_FragColor=vec4(vec3(1.25,.95,.62),uA*(.04+.75*k*k*k)); }`,
    });
    const rim = new THREE.Mesh(assets().abdomen, this.rimMat); rim.renderOrder = 3; this.abdomen.add(rim);
    this.setXray(0, 0.15);
  }

  setXray(x, r) {
    this.abMat.opacity = lerp(1, 0.2, x); this.abMat.depthWrite = x < 0.02;
    this.abHairMat.opacity = lerp(1, 0.14, x); this.abHairMat.depthWrite = x < 0.02;
    this.organs.visible = x > 0.001;
    this.rimMat.uniforms.uA.value = x;
    this.crop.scale.set(r * 1.08, r, r); this.crop.position.set(-0.83 + r * 1.08, -0.01, 0);
  }

  cropWorld(out) { this.root.updateWorldMatrix(true, true); return this.crop.getWorldPosition(out); }

  // Stand on the parent's plane y=0.
  stand({ x = 0, z = 0, yaw = 0, scale = 1, pitch = 0, h = STAND, seed = 0 }) {
    this.root.position.set(x, h * scale, z); this.root.rotation.set(0, yaw, pitch); this.root.scale.setScalar(scale);
    const c = Math.cos(yaw), s = Math.sin(yaw), R = rng(seed + 5);
    for (let k = 0; k < 6; k++) {
      const f = FEET[k % 3], fx = (f[0] + (R() - 0.5) * 0.14) * scale, fz = f[1] * (k < 3 ? 1 : -1) * scale;
      this.feet[k].set(x + fx * c + fz * s, 0.02, z - fx * s + fz * c);
    }
  }

  update(sub = 0, t = 0) {
    const inv = this._inv ??= new THREE.Matrix4();
    this.root.updateMatrix(); inv.copy(this.root.matrix).invert();

    // legs: two-bone solve, then two small foot segments
    const a = v3(), b = v3(), hip = v3(), ank = v3(), foot = v3(), dir = v3(), pole = v3(), knee = v3(), heel = v3();
    for (let i = 0; i < 6; i++) {
      const k = i % 3, sd = i < 3 ? 1 : -1;
      hip.set(HIPS[k][0], HIPS[k][1], HIPS[k][2] * sd);
      foot.copy(this.feet[i]).applyMatrix4(inv);
      a.set(DANGLE[k][0], DANGLE[k][1] + 0.03 * Math.sin(t * 9 + i * 2), DANGLE[k][2] * sd);
      foot.lerpVectors(a, foot, this.contact);
      a.set(k === 0 ? -0.1 : k === 1 ? 0 : 0.16, 0.13, -0.16 * sd);
      ank.copy(foot).add(a);
      const [l1, l2] = LEN[k];
      dir.subVectors(ank, hip); let d = dir.length(); dir.divideScalar(d);
      const max = (l1 + l2) * 0.985;
      if (d > max) { d = max; ank.copy(hip).addScaledVector(dir, d); foot.copy(ank).sub(a); }
      const q = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - q * q));
      pole.set(k === 0 ? 0.5 : k === 1 ? 0 : -0.55, 0.9, 0.75 * sd);
      pole.addScaledVector(dir, -pole.dot(dir)).normalize();
      knee.copy(hip).addScaledVector(dir, q).addScaledVector(pole, h);
      heel.lerpVectors(ank, foot, 0.55); heel.y -= 0.015;
      const fat = k === 2 ? 1.25 : 1;
      setStick(this.legs, i * 4, hip, knee, 0.072);
      setStick(this.legs, i * 4 + 1, ank, knee, 0.066 * fat);
      setStick(this.legs, i * 4 + 2, ank, heel, 0.045 * fat);
      setStick(this.legs, i * 4 + 3, heel, foot, 0.028);
    }
    this.legs.instanceMatrix.needsUpdate = true;

    // antennae and mandibles
    for (const sd of [1, -1]) {
      const o = sd > 0 ? 0 : 4, w = this.antAmp * Math.sin(t * 5.2 + this.phase + sd) * 0.05, w2 = this.antAmp * Math.sin(t * 7.1 + this.phase * 2 - sd) * 0.05;
      a.set(0.25, 0.1, 0.07 * sd); b.set(0.4, 0.38 + w, 0.2 * sd); setStick(this.parts, o, a, b, 0.03);
      a.set(0.56, 0.32 + w + w2, 0.27 * sd); setStick(this.parts, o + 1, b, a, 0.032);
      b.set(0.7, 0.22 + w + w2 * 1.6, 0.32 * sd); setStick(this.parts, o + 2, a, b, 0.032);
      a.set(0.8, 0.09 + w + w2 * 2.2, 0.35 * sd); setStick(this.parts, o + 3, b, a, 0.03);
      a.set(0.12, -0.3, 0.13 * sd); b.set(0.22, -0.46, 0.035 * sd); setStick(this.parts, sd > 0 ? 8 : 9, a, b, 0.055);
    }
    this.parts.instanceMatrix.needsUpdate = true;

    // tongue
    this.tongueMesh.visible = this.tongueExt > 0.02;
    if (this.tongueMesh.visible) {
      this.head.updateMatrix(); inv.multiplyMatrices(this.root.matrix, this.head.matrix).invert();
      const tip = foot.copy(this.tongueTip).applyMatrix4(inv);
      a.copy(MOUTH).add(v3(0.03, -0.08, 0)); tip.lerpVectors(a, tip, this.tongueExt);
      const ctrl = pole.lerpVectors(MOUTH, tip, 0.5); ctrl.y -= 0.02; ctrl.x += 0.09 * this.tongueExt;
      const at = (s, out) => out.set(0, 0, 0).addScaledVector(MOUTH, (1 - s) * (1 - s)).addScaledVector(ctrl, 2 * s * (1 - s)).addScaledVector(tip, s * s);
      for (let i = 0; i < 6; i++) {
        at(i / 6, a); at((i + 1.1) / 6, b);
        setStick(this.tongueMesh, i + 3, a, b, lerp(0.034, 0.017, i / 5));
      }
      for (let i = 0; i < 3; i++) { // sheath over the upper half
        const off = (i - 1) * 0.028;
        at(0, a); at(0.55, b); a.z += off * 1.3; b.z += off * 0.6;
        setStick(this.tongueMesh, i, a, b, 0.036);
      }
      this.tongueMesh.instanceMatrix.needsUpdate = true;
    }

    // wings
    const f = this.flap;
    this.wingMat.opacity = lerp(0.42, 0.72, f);
    for (const { m, hind, b: n } of this.wings) {
      const ph = fract((n + sub) / 3 + (hind ? 0.04 : 0));
      const stroke = this.mid + (this.amp + 0.05 * Math.sin(t * 41 + this.phase)) * Math.cos(Math.PI * ph);
      const restYaw = hind ? -1.2 : -1.33;
      m.rotation.set(-lerp(0.05 - (hind ? 0.02 : 0), stroke, f), lerp(restYaw, this.yaw - (hind ? 0.28 : 0), Math.max(f, 1 - this.fold)),
        0.25 * f * Math.sin(Math.PI * ph));
    }
  }
}
