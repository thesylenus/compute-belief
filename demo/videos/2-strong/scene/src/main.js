// Offline renderer: every video frame is the average of 128 full-resolution subframes.
import * as THREE from 'three';
import { W, H, V3, U, clamp, lerp, ss, rng, sunAt, skyBody, skyState, skyRadiance, exposureAt } from './core.js';
import { Worker } from './worker.js';
import { Street, Ferry, Yard, SHOTS } from './scenes.js';

const FRAMES = 480, SUBS = 128;

const canvas = document.getElementById('video');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
renderer.setClearColor(0x000000, 0);
const gl = renderer.getContext();
for (const e of ['EXT_color_buffer_float', 'OES_texture_float_linear']) gl.getExtension(e);

/* ---------------------------------------------------- sample sequences */
// R2 low-discrepancy pairs, shuffled independently so the dimensions stay uncorrelated.
// The same set is used for every frame, so nothing shimmers from frame to frame.
const shuffled = seed => { const r = rng(seed), a = [...Array(SUBS).keys()]; for (let i = SUBS - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pair = seed => { const o = shuffled(seed); return i => { const k = o[i] + .5; return [(k * .7548776662466927) % 1, (k * .5698402909980532) % 1]; }; };
const line = seed => { const o = shuffled(seed); return i => (o[i] + .5) / SUBS; };
const sPixel = pair(1), sLens = pair(2), sSun = pair(3), sSky = pair(4), sWave = pair(5), tWorld = line(6), tMan = line(7), sJit = line(8), tCrowd = line(9);
const disk = ([a, b]) => { const r = Math.sqrt(a), t = b * Math.PI * 2; return [r * Math.cos(t), r * Math.sin(t)]; };
const gauss = ([a, b]) => { const r = Math.sqrt(-2 * Math.log(1 - a * .995)), t = b * Math.PI * 2; return [r * Math.cos(t), r * Math.sin(t)]; };

/* -------------------------------------------------------- render targets */
const target = (w, h, type, depth = false) => new THREE.WebGLRenderTarget(w, h, {
  type, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, depthBuffer: depth, stencilBuffer: false,
});
const HF = THREE.HalfFloatType;
const rtSub = target(W, H, HF, true); rtSub.depthTexture = new THREE.DepthTexture(W, H, THREE.FloatType);
const rtRefl = target(W / 2, H / 2, HF, true); rtRefl.depthTexture = new THREE.DepthTexture(W / 2, H / 2, THREE.FloatType);
let accA = target(W, H, THREE.FloatType), accB = target(W, H, THREE.FloatType);
const bloom = [2, 4, 8, 16, 32, 64].map(d => [target(W / d | 0, H / d | 0, HF), target(W / d | 0, H / d | 0, HF)]);

const fsGeo = new THREE.BufferGeometry(); fsGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const fsScene = new THREE.Scene(), fsCam = new THREE.Camera(), fsMesh = new THREE.Mesh(fsGeo); fsMesh.frustumCulled = false; fsScene.add(fsMesh);
const pass = (uniforms, frag) => new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending, vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'varying vec2 vUv;\n' + frag });
const draw = (m, rt) => { fsMesh.material = m; renderer.setRenderTarget(rt); renderer.render(fsScene, fsCam); };

const mAdd = pass({ tA: { value: null }, tB: { value: null }, uFirst: { value: 0 } }, `
  uniform sampler2D tA, tB; uniform float uFirst;
  void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec3 c = texelFetch(tB, p, 0).rgb;
    if (!(c.r + c.g + c.b < 1e6)) c = vec3(0.);
    c = clamp(c, 0., 60.); vec3 a = uFirst > .5 ? vec3(0.) : texelFetch(tA, p, 0).rgb; gl_FragColor = vec4(a + c, 1.); }`);
const mDown = pass({ t: { value: null }, uS: { value: 1 }, uPx: { value: new THREE.Vector2() } }, `
  uniform sampler2D t; uniform float uS; uniform vec2 uPx;
  void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) c += texture2D(t, vUv + uPx * vec2(i % 2 == 0 ? -.5 : .5, i < 2 ? -.5 : .5)).rgb; gl_FragColor = vec4(c * .25 * uS, 1.); }`);
const mBlur = pass({ t: { value: null }, uD: { value: new THREE.Vector2() } }, `
  uniform sampler2D t; uniform vec2 uD;
  void main(){ vec3 c = vec3(0.); float w = 0.; for (int i = -6; i <= 6; i++) { float g = exp(-float(i * i) / 11.); c += texture2D(t, vUv + uD * float(i)).rgb * g; w += g; } gl_FragColor = vec4(c / w, 1.); }`);
const mFinal = pass({ t: { value: null }, uS: { value: 1 / SUBS }, uExp: { value: 1 }, uBloom: { value: .06 }, uFrame: { value: 0 }, uTint: { value: V3(1, 1, 1) }, uSat: { value: 1.2 }, ...Object.fromEntries(bloom.map((_, i) => ['b' + i, { value: null }])) }, `
  uniform sampler2D t, b0, b1, b2, b3, b4, b5; uniform float uS, uExp, uBloom, uFrame, uSat; uniform vec3 uTint;
  float hash(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  vec3 agx(vec3 c){
    const mat3 toR = mat3(.6274, .0691, .0164, .3293, .9195, .0880, .0433, .0113, .8956);
    const mat3 fromR = mat3(1.6605, -.1246, -.0182, -.5876, 1.1329, -.1006, -.0728, -.0083, 1.1187);
    const mat3 inset = mat3(.856627153315983, .137318972929847, .11189821299995, .0951212405381588, .761241990602591, .0767994186031903, .0482516061458583, .101439036467562, .811302368396859);
    const mat3 outset = mat3(1.1271005818144368, -.1413297634984383, -.14132976349843826, -.11060664309660323, 1.157823702216272, -.11060664309660294, -.016493938717834573, -.016493938717834257, 1.2519364065950405);
    c = inset * (toR * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0., 1.);
    vec3 x2 = c * c, x4 = x2 * x2;
    c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232;
    c = pow(max(outset * c, 0.), vec3(2.2)); return clamp(fromR * c, 0., 1.);
  }
  void main(){
    vec3 c = texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb * uS;
    vec3 b = texture2D(b0, vUv).rgb * .26 + texture2D(b1, vUv).rgb * .22 + texture2D(b2, vUv).rgb * .18 + texture2D(b3, vUv).rgb * .14 + texture2D(b4, vUv).rgb * .11 + texture2D(b5, vUv).rgb * .09;
    c = mix(c, b, uBloom) * uTint;
    vec2 q = vUv - .5; c *= 1. - .30 * dot(q, q);
    c = agx(c * uExp * 1.12);
    c = mix(12.92 * c, 1.055 * pow(max(c, 1e-6), vec3(1. / 2.4)) - .055, step(.0031308, c));
    // gentle contrast and colour after the flat AgX base, with shadow detail kept off black
    vec3 s = c * c * (3. - 2. * c); c = mix(c, s, .38);
    float l = dot(c, vec3(.2126, .7152, .0722)); c = clamp(mix(vec3(l), c, uSat), 0., 1.); c = .008 + c * .992;
    vec3 p = vec3(gl_FragCoord.xy, uFrame);
    float g = hash(p) + hash(p + 71.3) - 1.; c += g * .0085 * (1. - .55 * l);
    vec3 d = vec3(hash(p + 11.1) + hash(p + 23.7), hash(p + 37.9) + hash(p + 41.3), hash(p + 53.1) + hash(p + 67.7)) - 1.;
    gl_FragColor = vec4(clamp(c + d / 255., 0., 1.), 1.);
  }`);

/* ---------------------------------------------------------------- lights */
// One rig, carried from scene to scene, so shadow maps and programs are shared.
const sun = new THREE.DirectionalLight(0xffffff, 1), sky = new THREE.DirectionalLight(0xffffff, 1), fill = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
const spot = new THREE.SpotLight(0xffffff, 1, 0, 1.28, .7, 2), glow = new THREE.PointLight(0xffffff, 1, 0, 2);
sun.castShadow = sky.castShadow = spot.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sky.shadow.mapSize.set(2048, 2048); spot.shadow.mapSize.set(1024, 1024);
sun.shadow.radius = 1; sky.shadow.radius = 1.5; spot.shadow.radius = 1.5; spot.shadow.camera.near = .12; spot.shadow.camera.far = 40; spot.shadow.bias = -.002; spot.shadow.normalBias = .02;
const rig = new THREE.Group(); rig.add(sun, sun.target, sky, sky.target, fill, spot, spot.target, glow);

const worker = new Worker();
const places = { street: new Street(worker), ferry: new Ferry(worker), yard: new Yard(worker) };

const cam = new THREE.PerspectiveCamera(34, W / H, .4, 20000), vcam = new THREE.PerspectiveCamera(34, W / H, .4, 20000);
const v3 = (u, a, k = 1) => u.value.set(a[0] * k, a[1] * k, a[2] * k);
const tick = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });
let current = null;

function aimLight(L, focus, dir, span, map) {
  L.position.copy(focus).addScaledVector(dir, 140); L.target.position.copy(focus);
  const c = L.shadow.camera;
  if (c.right !== span) { c.left = c.bottom = -span; c.right = c.top = span; c.near = 5; c.far = 320; c.updateProjectionMatrix(); }
  L.shadow.normalBias = Math.max(.006, span * 2 / map * 1.6); L.shadow.bias = -.00012 - span * .000006;
}

function mirrorCamera(P) {
  const e = cam.matrixWorld.elements, pos = V3(e[12], e[13], e[14]), look = V3(-e[8], -e[9], -e[10]).add(pos), up = V3(e[4], e[5], e[6]);
  pos.y *= -1; look.y *= -1; up.y *= -1; up.negate();
  vcam.position.copy(pos); vcam.up.copy(up); vcam.lookAt(look); vcam.updateMatrixWorld(true); vcam.projectionMatrix.copy(P);
  U.uReflMat.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(P).multiply(vcam.matrixWorldInverse);
  // oblique near plane at the water surface
  const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(V3(0, 1, 0), V3(0, -.02, 0)).applyMatrix4(vcam.matrixWorldInverse);
  const cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), p = vcam.projectionMatrix.elements, q = new THREE.Vector4();
  q.x = (Math.sign(cp.x) + p[8]) / p[0]; q.y = (Math.sign(cp.y) + p[9]) / p[5]; q.z = -1; q.w = (1 + p[10]) / p[14];
  cp.multiplyScalar(2 / cp.dot(q)); p[2] = cp.x; p[6] = cp.y; p[10] = cp.z + 1; p[14] = cp.w;
  vcam.projectionMatrixInverse.copy(vcam.projectionMatrix).invert();
}

async function render(frame) {
  frame = clamp(Math.round(frame), 0, FRAMES - 1);
  const S = SHOTS.find(s => frame >= s.a && frame < s.b), P = places[S.place], base = S.place === 'yard' ? S.a : 0, lf = frame - S.a, sh = S.shutter;
  if (current !== P) { if (current) current.scene.remove(rig); (P.deck ?? P.scene).add(worker.group); P.scene.add(rig); current = P; }
  U.uCov.value = S.cov; U.uFogD.value = S.fog; P.scene.fog.density = S.fog; U.uRust.value = .3; U.uHis.value = 0; U.uDeckK.value = 0;
  const vp = new THREE.Matrix4(), offs = V3(), fdir = V3();

  for (let i = 0; i < SUBS; i++) {
    // times: the city, the water traffic, the crowd and the man each have their own shutter
    const fw = lf + (tWorld(i) - .5) * sh.world, hour = S.hour(clamp(fw, 0, S.b - S.a - .001));
    const c = { shot: S.shot, lf, hour, fw: base + fw, fs: base + lf + (tWorld(i) - .5) * sh.ship, fm: base + Math.max(0, lf + (tMan(i) - .5) * sh.man), fc: base + lf + (tCrowd(i) - .5) * sh.crowd };

    // sun, moon, sky colours
    const sb = sunAt(hour, P.azX), st = skyState(sb.alt), night = 1 - ss(-9, -4, sb.alt);
    U.uSun.value.copy(sb.dir); v3(U.uSunCol, st.sun); v3(U.uZen, st.zen); v3(U.uHor, st.hor); v3(U.uGlow, st.glow);
    U.uCloudSun.value.set(...[0, 1, 2].map(k => st.sun[k] * .23 + st.glow[k] * .42)); U.uCloudAmb.value.set(...[0, 1, 2].map(k => lerp(st.hor[k], st.zen[k], .45)));
    U.uHour.value = hour; U.uWinK.value = S.winK * (.55 + .45 * night) * (1 + 1.1 * ss(-6, 2, sb.alt)); U.uDark.value = 1 - ss(-4.6, -2.2, sb.alt); U.uStars.value = .10 * night;
    U.uFarWarm.value.set(0, 0, 0); if (S.warm) { const k = ss(6.62, 7.0, hour); U.uFarWarm.value.set(.62, .235, .095).multiplyScalar(k); }
    U.uStarRot.value.setFromMatrix4(new THREE.Matrix4().makeRotationAxis(V3(0, .656, -.755).normalize(), hour * Math.PI / 12)); // the sky turns about the pole
    U.uMoonK.value = 0; if (S.shot === 4) { const m = skyBody(82 + (hour - 22.45) * 14.5, -8, P.azX); U.uMoon.value.copy(m.dir); U.uMoonK.value = .55 * ss(.3, 3, m.alt); }
    U.uJit.value = sJit(i); const wv = gauss(sWave(i)); U.uRand.value.set(wv[0], wv[1], 0, 0);

    P.update(c);
    const view = P.camera(c);

    // camera with pixel and lens offsets
    cam.fov = view.fov; cam.updateProjectionMatrix(); const clean = cam.projectionMatrix.clone();
    cam.position.copy(view.pos); cam.up.set(0, 1, 0); cam.lookAt(view.look);
    if (view.parent) { view.parent.updateMatrixWorld(true); cam.position.applyMatrix4(view.parent.matrixWorld); cam.quaternion.premultiply(view.parent.getWorldQuaternion(new THREE.Quaternion())); }
    cam.updateMatrixWorld(true);
    fdir.set(0, 0, -1).applyQuaternion(cam.quaternion); fdir.y = .025; fdir.normalize();
    const fg = skyRadiance(fdir, sb.dir, st); v3(U.uFogC, fg, .96); P.scene.fog.color.setRGB(fg[0] * .96, fg[1] * .96, fg[2] * .96);
    U.uFocal.value.set(clean.elements[0] * .5, clean.elements[5] * .5);
    const irr = [0, 1, 2].map(k => st.zen[k] * .55 + st.hor[k] * .45 + st.sun[k] * .05); U.uBody.value.set(irr[0] * .018, irr[1] * .052, irr[2] * .062);

    // sun: one point on its (slightly widened) disc
    const sd = disk(sSun(i)), d = sb.dir.clone(); d.y = Math.max(d.y, .012); d.normalize();
    const t1 = V3().crossVectors(V3(0, 1, 0), d).normalize(), t2 = V3().crossVectors(d, t1); d.addScaledVector(t1, sd[0] * .0075).addScaledVector(t2, sd[1] * .0075).normalize();
    aimLight(sun, P.focus, d, P.span, 4096); sun.color.setRGB(...st.sun); sun.intensity = ss(-1.6, .4, sb.alt);
    // sky: one direction of the hemisphere with its own shadow
    const [a, b] = sSky(i), y = .05 + .95 * a, rr = Math.sqrt(1 - y * y), kd = V3(rr * Math.cos(b * 6.2831853), y, rr * Math.sin(b * 6.2831853));
    const L = skyRadiance(kd, sb.dir, st).map((v, k) => v * .72 + .28 * (U.uCloudAmb.value.getComponent(k) + U.uCloudSun.value.getComponent(k) * .35));
    aimLight(sky, P.focus, kd, P.span * 1.15, 2048); sky.color.setRGB(...L); sky.intensity = Math.PI * 2 * .95;
    // weak bounce so that sheltered corners never go black
    fill.color.setRGB(...st.hor); fill.groundColor.setRGB(...[0, 1, 2].map(k => (st.hor[k] * .8 + st.sun[k] * .16 * ss(0, 12, sb.alt)) * [1, .93, .82][k])); fill.intensity = .42;
    // lamps: a different one each subframe
    const li = i % P.lamps.length, lp = P.lamps[li], q = lp.p.clone(); if (P.lampParent) q.applyMatrix4(P.lampParent.matrixWorld);
    const I = lp.I * P.lampOn(hour, li) * P.lamps.length; spot.position.copy(q); spot.target.position.set(q.x + .001, q.y - 1, q.z); spot.color.setRGB(...lp.c); spot.intensity = I;
    glow.position.copy(q); glow.color.setRGB(...lp.c); glow.intensity = I * .10;
    P.scene.updateMatrixWorld();

    // reflection
    renderer.shadowMap.needsUpdate = true;
    if (P.water && S.shot !== 'b') {
      mirrorCamera(clean); const hid = P.scene.children.filter(o => o.userData.noReflect); hid.forEach(o => { o.visible = false; });
      renderer.setRenderTarget(rtRefl); renderer.clear(); renderer.render(P.scene, vcam); hid.forEach(o => { o.visible = true; });
    }
    U.tRefl.value = rtRefl.texture;

    const ld = disk(sLens(i)), e = cam.projectionMatrix.elements, dx = ld[0] * view.ap, dy = ld[1] * view.ap, px = sPixel(i);
    e[8] += -e[0] * dx / view.focus + (px[0] - .5) * 2.2 / W; e[9] += -e[5] * dy / view.focus + (px[1] - .5) * 2.2 / H;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    offs.set(dx, dy, 0).applyQuaternion(cam.quaternion); cam.position.add(offs); cam.updateMatrixWorld(true);
    U.uInvP.value.copy(cam.projectionMatrixInverse); U.uCamW.value.copy(cam.matrixWorld);
    renderer.setRenderTarget(rtSub); renderer.clear(); renderer.render(P.scene, cam);

    mAdd.uniforms.tA.value = accA.texture; mAdd.uniforms.tB.value = rtSub.texture; mAdd.uniforms.uFirst.value = i === 0 ? 1 : 0;
    draw(mAdd, accB); [accA, accB] = [accB, accA];
    if (i % 16 === 15) { renderer.readRenderTargetPixels(accA, 0, 0, 1, 1, new Float32Array(4)); await tick(); }
  }

  // finishing
  let src = accA.texture, sw = W, shh = H;
  bloom.forEach(([A, B], i) => {
    mDown.uniforms.t.value = src; mDown.uniforms.uS.value = i === 0 ? 1 / SUBS : 1; mDown.uniforms.uPx.value.set(1 / sw, 1 / shh); draw(mDown, A);
    mBlur.uniforms.t.value = A.texture; mBlur.uniforms.uD.value.set(1 / A.width, 0); draw(mBlur, B);
    mBlur.uniforms.t.value = B.texture; mBlur.uniforms.uD.value.set(0, 1 / A.height); draw(mBlur, A);
    src = A.texture; sw = A.width; shh = A.height; mFinal.uniforms['b' + i].value = A.texture;
  });
  const alt = sunAt(S.hour(lf), P.azX).alt, nt = 1 - ss(-9, -3, alt), low = ss(-6, 0, alt) * (1 - ss(6, 16, alt));
  mFinal.uniforms.t.value = accA.texture; mFinal.uniforms.uExp.value = exposureAt(alt) * S.ev; mFinal.uniforms.uFrame.value = frame % 97;
  mFinal.uniforms.uBloom.value = .05 + .05 * nt; mFinal.uniforms.uTint.value.set(1 + .03 * low - .02 * nt, 1, 1 - .03 * low + .03 * nt); mFinal.uniforms.uSat.value = 1.18;
  draw(mFinal, null);
  gl.finish();
  await tick();
}

// calls are queued, so overlapping requests cannot disturb each other
let queue = Promise.resolve();
window.renderFrame = n => { const job = queue.then(() => render(n)); queue = job.catch(() => {}); return job; };
