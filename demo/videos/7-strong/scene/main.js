import * as THREE from './lib/three/build/three.module.js';
import { sceneVert, sceneFrag, shadowVert, shadowFrag, quadVert, accumFrag, finalFrag } from './shaders.js';

// ───────────────────────── constants ─────────────────────────
// World: 1 unit = cup radius. x = east, -z = north, y = up. Angles are clockwise from north.
const W = 1920, H = 1080, FPS = 24, FRAMES = 480;
const CUT = 84, FLAT_FROM = 360, HOLD = 408;
const DEG = Math.PI / 180;
const T_IMPACT = 0.95;
const A0 = 142;                 // the handle's wrong heading, degrees
const T_SWING = 7.0, T_REST = 14.7;
const STROKE = 0.2;             // handle, ring and letters share this
const COFFEE_Y = 0.9, COFFEE_R = 0.785;
const WINDOW_AZ = 112;

const BRAND = { table: '#C9D6DC', cup: '#F4F6F5', handle: '#D8321F', coffee: '#2A1712', ink: '#14242B' };

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * k * (k * (k * 6 - 15) + 10); };

// ───────────────────────── motion ─────────────────────────
// A magnetised needle released from rest.
const needle = (u, half, ratio) => {
  if (u <= 0) return 1;
  const w = Math.PI / half, g = -Math.log(ratio) / half;
  return Math.exp(-g * u) * (Math.cos(w * u) + (g / w) * Math.sin(w * u));
};
const twitch = (u, amp) => u <= 0 ? 0 : amp * Math.exp(-4.5 * u) * Math.sin(9 * u) * ease(0, 0.12, u);

function cupAngle(t) {          // degrees
  const pull = twitch(t - 4.6, -7) + twitch(t - 5.75, -15);
  return A0 * needle(t - T_SWING, 1.7, 0.4) * (1 - ease(12.6, T_REST, t)) + pull;
}

// How far each radius of the coffee has turned: viscous drag from the cup wall inwards.
const NR = 64, DT = 1 / 960, KEEP = 10, T_SIM = 17.2;
const twistTable = (() => {
  const rows = Math.ceil(T_SIM / (DT * KEEP)) + 2, out = new Float32Array(rows * NR);
  const dr = COFFEE_R / NR, nu = 0.012, c = nu * DT / (dr * dr);
  const om = new Float64Array(NR), th = new Float64Array(NR), flux = new Float64Array(NR + 1);
  let step = 0;
  for (let row = 0; row < rows; row++) {
    out.set(th, row * NR);
    for (let s = 0; s < KEEP; s++, step++) {
      const t = step * DT;
      const wall = (cupAngle(t + DT) - cupAngle(t)) / DT * DEG;
      flux[0] = 0;
      for (let i = 1; i < NR; i++) flux[i] = i * i * i * (om[i] - om[i - 1]);
      flux[NR] = NR * NR * NR * (wall - om[NR - 1]) * 2;
      for (let i = 0; i < NR; i++) {
        const r = i + 0.5;
        om[i] += c * (flux[i + 1] - flux[i]) / (r * r * r);
        th[i] += om[i] * DT;
      }
    }
  }
  return { rows, out };
})();
function twistAt(t, dst) {
  const x = clamp(t / (DT * KEEP), 0, twistTable.rows - 1.001), i = Math.floor(x), f = x - i;
  for (let k = 0; k < NR; k++) dst[k] = lerp(twistTable.out[i * NR + k], twistTable.out[(i + 1) * NR + k], f);
}

// ───────────────────────── lettering ─────────────────────────
const S = STROKE, CAP = 1;
function outlineK() {
  const w = 0.80, xc = 0.38, dx = w - xc, len = Math.hypot(dx, CAP / 2);
  const hz = S * len / (CAP / 2), x1 = w - hz, y = CAP - (x1 - S) * (CAP / 2) / dx;
  return { w, p: [[0, 0], [S, 0], [S, CAP - y], [x1, 0], [w, 0], [xc, CAP / 2], [w, CAP], [x1, CAP], [S, y], [S, CAP], [0, CAP]] };
}
function outlineU() {
  const w = 0.76, R = w / 2, r = R - S, p = [[0, CAP]], n = 48;
  for (let i = 0; i <= n; i++) { const a = Math.PI + Math.PI * i / n; p.push([R + R * Math.cos(a), R + R * Math.sin(a)]); }
  p.push([w, CAP], [w - S, CAP]);
  for (let i = 0; i <= n; i++) { const a = 2 * Math.PI - Math.PI * i / n; p.push([R + r * Math.cos(a), R + r * Math.sin(a)]); }
  p.push([S, CAP]);
  return { w, p };
}
function outlineZ() {
  const w = 0.74, o = 0.257;
  return { w, p: [[0, 0], [w, 0], [w, S], [o, S], [w, CAP - S], [w, CAP], [0, CAP], [0, CAP - S], [w - o, CAP - S], [0, S]] };
}
function outlineE() {
  const w = 0.68, m = 0.60, a = (CAP - S) / 2, b = (CAP + S) / 2;
  return { w, p: [[0, 0], [w, 0], [w, S], [S, S], [S, a], [m, a], [m, b], [S, b], [S, CAP - S], [w, CAP - S], [w, CAP], [0, CAP]] };
}
function outlineY() {
  const w = 0.82, c = w / 2, h = S / 2, yj = 0.42, dx = w - (c + h), dy = CAP - yj;
  const hz = S * Math.hypot(dx, dy) / dy, yv = CAP - (w - hz - c) * dy / dx;
  return { w, p: [[c - h, 0], [c + h, 0], [c + h, yj], [w, CAP], [w - hz, CAP], [c, yv], [hz, CAP], [0, CAP], [c - h, yj]] };
}
const LETTER_Z = -2.4;
const LETTERS = [
  { ...outlineK(), gap: 0.52, from: 155 },
  { ...outlineU(), gap: 0.52, from: -125 },
  { ...outlineZ(), gap: 0.55, from: 90 },
  { ...outlineE(), gap: 0.55, from: -145 },
  { ...outlineY(), gap: 0, from: 168 },
];
{
  let x = -LETTERS.reduce((s, l) => s + l.w + l.gap, 0) / 2;
  LETTERS.forEach((l, i) => {
    l.x = x + l.w / 2; x += l.w + l.gap;
    l.release = 11.9 + 0.3 * i;
    l.bearing = Math.atan2(l.x, -LETTER_Z) / DEG;
  });
}
function letterAngle(l, t) {    // degrees
  const u = t - l.release;
  // the handle disturbs each letter a little as it sweeps past
  const d = (cupAngle(t) - l.bearing) / 20;
  const tremor = -Math.sign(l.from) * 5 * Math.exp(-d * d) * (1 - ease(l.release - 0.6, l.release, t)) * ease(T_SWING, T_SWING + 0.4, t);
  return l.from * needle(u, 0.75, 0.22) * (1 - ease(1.0, 1.7, u)) + tremor;
}

// ───────────────────────── camera ─────────────────────────
function cameraAt(t, macro) {
  if (macro) {
    const k = t / 3.5;
    return { el: lerp(33.5, 31.5, k), az: lerp(293.5, 290, k), D: lerp(2.8, 2.5, k), H: lerp(0.98, 0.84, k),
             T: [0.05, COFFEE_Y, 0.0], side: 0.10, focus: 0, A: 0.034 };
  }
  const e = ease(7.2, 12.6, t), drift = clamp((t - 3.5) / 5.5, 0, 1), d = 1 - (1 - drift) * (1 - drift);
  return {
    el: lerp(20, 90, e), az: lerp(lerp(201, 194, d), 180, e),
    D: Math.exp(lerp(Math.log(11), Math.log(400), e)),
    H: lerp(lerp(4.05, 3.65, d), 5.8, e),
    T: [0, lerp(0.42, 0, e), lerp(-0.4, -0.95, e)],
    side: 0, focus: lerp(0.6, 0, e), A: 0.25 * (1 - ease(7.2, 10.4, t)),
  };
}

// ───────────────────────── renderer ─────────────────────────
const canvas = document.getElementById('video');
const renderer = new THREE.WebGLRenderer({
  canvas, antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance',
});
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.setClearColor(0x000000, 1);
renderer.toneMapping = THREE.NoToneMapping;
const gl = renderer.getContext();

const rtOpts = { format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false };
const sceneRT = new THREE.WebGLRenderTarget(W, H, { ...rtOpts, type: THREE.HalfFloatType, count: 2, depthBuffer: true });
const accRT = [0, 1].map(() => new THREE.WebGLRenderTarget(W, H, { ...rtOpts, type: THREE.FloatType, count: 2, depthBuffer: false }));
const SHADOW = 2048;
const mapOpts = { ...rtOpts, format: THREE.RedFormat, type: THREE.FloatType, depthBuffer: true };
const sunRT = new THREE.WebGLRenderTarget(SHADOW, SHADOW, mapOpts);
const skyRT = new THREE.WebGLRenderTarget(SHADOW, SHADOW, mapOpts);

const v3 = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) });
const f1 = (x = 0) => ({ value: x });
const U = {
  uTime: f1(), uImpact: f1(), uCam: v3(),
  uSunMap: { value: sunRT.texture }, uSkyMap: { value: skyRT.texture },
  uShC: v3(), uShR: f1(1),
  uSunR: v3(), uSunU: v3(), uSunD: v3(), uSunC: v3(),
  uSkyR: v3(), uSkyU: v3(), uSkyD: v3(), uSkyC: v3(),
  uSunF: v3(), uSunS: v3(), uSunTan: f1(), uGobo: f1(), uGoboJ: { value: new THREE.Vector2() },
  uWinF: v3(), uWinR: v3(),
  uTwist: { value: new Float32Array(NR) }, uBub: f1(1),
};
const heading = (az, v) => v.set(Math.sin(az * DEG), 0, -Math.cos(az * DEG));
heading(WINDOW_AZ, U.uWinF.value); heading(WINDOW_AZ + 90, U.uWinR.value);

const material = (kind, hex) => new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3, vertexShader: sceneVert, fragmentShader: sceneFrag,
  defines: { KIND: kind }, side: THREE.DoubleSide, blending: THREE.NoBlending,
  uniforms: { ...U, uFlat: { value: new THREE.Color(hex) } },
});
const shadowMat = new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3, vertexShader: shadowVert, fragmentShader: shadowFrag,
  side: THREE.DoubleSide, blending: THREE.NoBlending,
  uniforms: { uLR: v3(), uLU: v3(), uLD: v3(), uShC: U.uShC, uShR: U.uShR },
});

// ───────────────────────── geometry ─────────────────────────
const scene = new THREE.Scene();
const add = (parent, geo, mat) => { const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; parent.add(m); return m; };

const table = add(scene, new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), material(0, BRAND.table));

const cup = new THREE.Group(); scene.add(cup);
{
  // foot → outer wall → rim → inner wall (this order gives outward normals)
  const prof = [
    [.485, 0], [.49, .04], [.505, .08], [.56, .13], [.70, .26], [.83, .46], [.92, .68], [.975, .90], [.998, 1.06], [1.0, 1.12],
    [.98, 1.145], [.955, 1.15], [.93, 1.13], [.895, 1.08], [.845, 1.0], [.785, .90], [.73, .82], [.66, .72],
  ].map(([x, y]) => new THREE.Vector3(x, y, 0));
  const pts = new THREE.CatmullRomCurve3(prof, false, 'centripetal').getPoints(200).map(p => new THREE.Vector2(p.x, Math.max(0, p.y)));
  add(cup, new THREE.LatheGeometry(pts, 288), material(1, BRAND.cup));
}
{
  // handle: a rounded strap swept in the plane of the cup's axis, pointing to local north
  const path = [[.88, .93], [1.08, .975], [1.28, .96], [1.43, .87], [1.485, .71], [1.42, .54], [1.23, .42], [.98, .37], [.70, .37]];
  const curve = new THREE.CatmullRomCurve3(path.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, 'centripetal');
  const NS = 120, NC = 64, n = 5, hw = STROKE / 2, ht = 0.065;
  const pos = [], nor = [], idx = [];
  for (let i = 0; i <= NS; i++) {
    const c = curve.getPoint(i / NS), T = curve.getTangent(i / NS);
    for (let j = 0; j <= NC; j++) {
      const a = 2 * Math.PI * j / NC, ca = Math.cos(a), sa = Math.sin(a);
      const ex = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n), ey = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n);
      const x = ex * hw, q = ey * ht;
      let nx = Math.sign(ex) * Math.pow(Math.abs(ex), n - 1) / hw, nq = Math.sign(ey) * Math.pow(Math.abs(ey), n - 1) / ht;
      const l = Math.hypot(nx, nq) || 1; nx /= l; nq /= l;
      const r = c.x - T.y * q, y = c.y + T.x * q;
      pos.push(x, y, -r);
      nor.push(nx, T.x * nq, T.y * nq);
    }
  }
  for (let i = 0; i < NS; i++) for (let j = 0; j < NC; j++) {
    const a = i * (NC + 1) + j, b = a + NC + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  add(cup, g, material(3, BRAND.handle));
}

const coffee = add(scene, new THREE.RingGeometry(1e-5, 0.80, 288, 200).rotateX(-Math.PI / 2), material(2, BRAND.coffee));
coffee.position.y = COFFEE_Y;

const drop = add(scene, new THREE.SphereGeometry(0.05, 64, 48), material(5, BRAND.coffee));

const inkMat = material(4, BRAND.ink);
for (const l of LETTERS) {
  const b = 0.022, depth = 0.17;
  const shape = new THREE.Shape(l.p.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: depth - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 5, steps: 1,
  });
  g.translate(-l.w / 2, -CAP / 2, b).rotateX(-Math.PI / 2);
  l.mesh = add(scene, g, inkMat);
  l.mesh.position.set(l.x, 0, LETTER_Z);
}

// full-screen passes
const quadScene = new THREE.Scene(), quadCam = new THREE.Camera();
const quad = add(quadScene, new THREE.PlaneGeometry(2, 2), null);
const quadMat = (frag, uniforms) => new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3, vertexShader: quadVert, fragmentShader: frag, uniforms,
  depthTest: false, depthWrite: false, blending: THREE.NoBlending,
});
const accumMat = quadMat(accumFrag, { uA0: { value: null }, uA1: { value: null }, uS0: { value: sceneRT.textures[0] }, uS1: { value: sceneRT.textures[1] }, uKeep: f1() });
const finalMat = quadMat(finalFrag, { uA0: { value: null }, uA1: { value: null }, uInvN: f1(1), uK: f1(), uFrame: f1() });
function runQuad(mat, target) {
  quad.material = mat;
  renderer.setRenderTarget(target);
  renderer.render(quadScene, quadCam);
}

// ───────────────────────── sampling ─────────────────────────
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const sampleSets = new Map();
function samplesFor(N) {        // the same well-spread set on every frame, so nothing flickers
  if (sampleSets.has(N)) return sampleSets.get(N);
  const rand = rng(1977 + N), G = 1.32471795724474602596;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const set2 = () => { const ox = rand(), oy = rand(); return shuffle(Array.from({ length: N }, (_, i) => [(ox + i / G) % 1, (oy + i / (G * G)) % 1])); };
  const disc = ([a, b]) => { const r = Math.sqrt(a), p = 2 * Math.PI * b; return [r * Math.cos(p), r * Math.sin(p)]; };
  const s = {
    time: shuffle(Array.from({ length: N }, (_, i) => (i + 0.5) / N)),
    pix: set2(), lens: set2().map(disc), sun: set2().map(disc), sky: set2(),
  };
  sampleSets.set(N, s);
  return s;
}

// ───────────────────────── one sub-sample ─────────────────────────
const cam = new THREE.PerspectiveCamera();
const basis = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);
const vR = new THREE.Vector3(), vU = new THREE.Vector3(), vB = new THREE.Vector3(), vT = new THREE.Vector3();

function lightBasis(D, R, Up) {
  R.crossVectors(UP, D);
  if (R.lengthSq() < 1e-8) R.set(1, 0, 0);
  R.normalize(); Up.crossVectors(D, R).normalize();
}

function setCamera(t, macro, pix, lens) {
  const c = cameraAt(t, macro), el = c.el * DEG, az = c.az * DEG;
  vB.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));   // target → eye
  vU.set(-Math.sin(az) * Math.sin(el), Math.cos(el), Math.cos(az) * Math.sin(el));
  vR.crossVectors(vU, vB).normalize();
  vT.set(...c.T).addScaledVector(vR, c.side);
  const lx = lens[0] * c.A, ly = lens[1] * c.A;
  cam.position.copy(vT).addScaledVector(vB, c.D).addScaledVector(vR, lx).addScaledVector(vU, ly);
  cam.quaternion.setFromRotationMatrix(basis.makeBasis(vR, vU, vB));
  // sheared frustum: the plane in focus stays put while the eye moves across the lens
  const fd = c.D - c.focus, hh = c.H / 2 * fd / c.D, hw = hh * W / H;
  const near = Math.max(0.5, c.D - 15), far = c.D + 200, k = near / fd;
  const jx = (pix[0] - 0.5) * 2 * hw / W - lx, jy = (pix[1] - 0.5) * 2 * hh / H - ly;
  cam.projectionMatrix.makePerspective((-hw + jx) * k, (hw + jx) * k, (hh + jy) * k, (-hh + jy) * k, near, far);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  U.uCam.value.copy(cam.position);
}

function setLight(t, macro, sunJ, skyJ) {
  const move = ease(7.6, 14.0, t);
  const az = lerp(WINDOW_AZ, 180, move);
  const el = (lerp(28, 55, move) + 27 * ease(14.8, 16.8, t)) * DEG;
  heading(az, U.uSunF.value); heading(az + 90, U.uSunS.value);
  const D = U.uSunD.value, R = U.uSunR.value, Up = U.uSunU.value;
  D.copy(U.uSunF.value).multiplyScalar(Math.cos(el)); D.y = Math.sin(el);
  lightBasis(D, R, Up);
  D.addScaledVector(R, sunJ[0] * 0.024).addScaledVector(Up, sunJ[1] * 0.024).normalize();
  lightBasis(D, R, Up);
  const s = lerp(0.52, 0.63, move) / Math.sin(el);
  U.uSunC.value.set(1.08 * s, 1.0 * s, 0.89 * s);
  U.uSunTan.value = Math.tan(el);
  U.uGobo.value = 1 - ease(7.6, 11.6, t);
  U.uGoboJ.value.set(sunJ[0] * 0.09, sunJ[1] * 0.09);

  const y = lerp(0.015, 1, skyJ[0]), h = Math.sqrt(1 - y * y), p = 2 * Math.PI * skyJ[1];
  const K = U.uSkyD.value.set(h * Math.cos(p), y, h * Math.sin(p));
  lightBasis(K, U.uSkyR.value, U.uSkyU.value);
  const w = 0.6 + 0.9 * Math.max(0, K.dot(U.uWinF.value));
  U.uSkyC.value.set(0.42 * w, 0.47 * w, 0.53 * w);

  if (macro) { U.uShC.value.set(0, 0.7, 0); U.uShR.value = 1.75; }
  else { U.uShC.value.set(0, 0.5, -1); U.uShR.value = 3.85; }
}

function setScene(t) {
  U.uTime.value = t;
  U.uImpact.value = t - T_IMPACT;
  U.uBub.value = 1 - ease(7.0, 8.5, t);
  twistAt(t, U.uTwist.value);
  cup.rotation.y = -cupAngle(t) * DEG;
  for (const l of LETTERS) l.mesh.rotation.y = -letterAngle(l, t) * DEG;
  // the last drop, falling in slow motion
  const u = t - 0.35;
  const y = COFFEE_Y + 1 - 2.8 * u * u;
  drop.visible = u > 0 && y > COFFEE_Y - 0.09;
  drop.position.set(0, y, 0);
  const st = 1 + 0.22 * clamp(u / 0.6, 0, 1);
  drop.scale.set(1 / Math.sqrt(st), st, 1 / Math.sqrt(st));
}

function shadowPass(target, R, Up, D) {
  shadowMat.uniforms.uLR.value.copy(R); shadowMat.uniforms.uLU.value.copy(Up); shadowMat.uniforms.uLD.value.copy(D);
  renderer.setRenderTarget(target);
  renderer.render(scene, cam);
}

// Let the GPU finish a batch before queueing more.
const channel = new MessageChannel(), waiting = [];
channel.port1.onmessage = () => { const f = waiting.shift(); if (f) f(); };
const tick = () => new Promise(r => { waiting.push(r); channel.port2.postMessage(0); });
async function gpuDone() {
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  if (!sync) return;
  gl.flush();
  for (;;) {
    await tick();
    const s = gl.clientWaitSync(sync, 0, 0);
    if (s !== gl.TIMEOUT_EXPIRED) break;
  }
  gl.deleteSync(sync);
}

// ───────────────────────── one finished frame ─────────────────────────
async function draw(frame) {
  const f = clamp(Math.round(Number(frame) || 0), 0, FRAMES - 1);
  const macro = f < CUT, hold = f >= HOLD;
  const N = f < 200 ? 400 : 256;
  const S_ = samplesFor(N);
  let cur = 0;

  for (let i = 0; i < N; i++) {
    const t = hold ? HOLD / FPS : (f + 0.5 * S_.time[i]) / FPS;     // 180° shutter
    setScene(t);
    setLight(t, macro, S_.sun[i], S_.sky[i]);
    setCamera(t, macro, S_.pix[i], S_.lens[i]);

    if (!hold) {
      table.visible = coffee.visible = false;
      scene.overrideMaterial = shadowMat;
      shadowPass(sunRT, U.uSunR.value, U.uSunU.value, U.uSunD.value);
      shadowPass(skyRT, U.uSkyR.value, U.uSkyU.value, U.uSkyD.value);
      scene.overrideMaterial = null;
      table.visible = coffee.visible = true;
    }
    renderer.setRenderTarget(sceneRT);
    renderer.render(scene, cam);

    const a = accumMat.uniforms;
    a.uA0.value = accRT[cur].textures[0]; a.uA1.value = accRT[cur].textures[1];
    a.uKeep.value = i === 0 ? 0 : 1;
    cur = 1 - cur;
    runQuad(accumMat, accRT[cur]);
    if (i % 16 === 15) await gpuDone();
  }

  const u = finalMat.uniforms;
  u.uA0.value = accRT[cur].textures[0]; u.uA1.value = accRT[cur].textures[1];
  u.uInvN.value = 1 / N;
  u.uK.value = hold ? 1 : ease(FLAT_FROM + 6, HOLD, f);
  u.uFrame.value = f;
  runQuad(finalMat, null);
  await gpuDone();
}

// Calls are queued so overlapping requests cannot mix their samples.
let queue = Promise.resolve();
window.renderFrame = frame => {
  const job = queue.then(() => draw(frame));
  queue = job.catch(() => {});
  return job;
};
