import * as THREE from 'three';
import { FPS, FRAMES, state, word, wipes, STROKE_R, WIPE_SOFT } from './timeline.js';

const W = 1920, H = 1080;
const SUB = 32;            // sub-renders averaged per frame
const BATCH = 4;           // sub-renders submitted before waiting for the GPU
const SHUTTER = 0.5;       // 180 degrees
const FOV = 28;
const COFFEE_Y = 0.98;
const ARCS = 300;

// ---------------------------------------------------------------- renderer
const canvas = document.getElementById('video');
const renderer = new THREE.WebGLRenderer({
  canvas, antialias: false, alpha: false, preserveDrawingBuffer: true,
});
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const makeRT = (w, h, type, depth, filter) => new THREE.WebGLRenderTarget(w, h, {
  type, format: THREE.RGBAFormat, depthBuffer: depth, stencilBuffer: false,
  minFilter: filter, magFilter: filter, generateMipmaps: false,
});
const sceneRT = makeRT(W, H, THREE.HalfFloatType, true, THREE.NearestFilter);
const maskRT = makeRT(W, H, THREE.HalfFloatType, false, THREE.NearestFilter);
const steamRT = makeRT(W / 2, H / 2, THREE.HalfFloatType, false, THREE.LinearFilter);
const accRT = [0, 1].map(() => makeRT(W, H, THREE.FloatType, false, THREE.NearestFilter));

// ---------------------------------------------------------------- helpers
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function halton(i, b) {
  let f = 1, r = 0;
  while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); }
  return r;
}
// One fixed sample pattern, reused by every frame so that nothing shimmers.
const SAMPLES = Array.from({ length: SUB }, (_, i) => ({
  time: (i + 0.5) / SUB,
  px: halton(i + 1, 2) - 0.5,
  py: halton(i + 1, 3) - 0.5,
  lu: (((i * 13) % SUB) + 0.5) / SUB * 2 - 1,
  lv: halton(i + 1, 5) * 2 - 1,
}));

const lin = (hex) => { const c = new THREE.Color(hex); return new THREE.Vector3(c.r, c.g, c.b); };
const COL = {
  table: 0x16303B, porcelain: 0xF1F3EF, coffee: 0x1E0F0A, crema: 0xC98A4B, point: 0xFFE2B0,
};

const NOISE = /* glsl */`
float kHash(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float kNoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(kHash(i), kHash(i + vec2(1., 0.)), f.x), mix(kHash(i + vec2(0., 1.)), kHash(i + vec2(1., 1.)), f.x), f.y);
}
float kFbm(vec2 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * kNoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.3; a *= 0.5; }
  return s / 0.9375;
}
`;

// ---------------------------------------------------------------- light setup
const EL = 38 * Math.PI / 180;
const Lh = new THREE.Vector3(-0.75, 0, -0.66).normalize();
const LDIR = Lh.clone().multiplyScalar(Math.cos(EL)).setY(Math.sin(EL)).normalize(); // towards the window
const LU = new THREE.Vector3(0, 1, 0).cross(LDIR).normalize();
const LV = LDIR.clone().cross(LU).normalize();

const scene = new THREE.Scene();
const sun = new THREE.DirectionalLight(0xffffff, 1);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -1.75, right: 1.75, top: 1.75, bottom: -1.75, near: 1, far: 18 });
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.012;
sun.shadow.radius = 5;
sun.target.position.set(0, 0.6, 0);
scene.add(sun, sun.target);

// Small procedural room with one window, converted once to an environment map.
function makeEnvironment() {
  const room = new THREE.Scene();
  const basic = (r, g, b, side = THREE.DoubleSide) => {
    const m = new THREE.MeshBasicMaterial({ side });
    m.color.setRGB(r, g, b);
    return m;
  };
  const wall = [0.13, 0.17, 0.22];
  const mats = [
    basic(...wall, THREE.BackSide), basic(...wall, THREE.BackSide),
    basic(0.17, 0.21, 0.26, THREE.BackSide), basic(0.03, 0.05, 0.06, THREE.BackSide),
    basic(...wall, THREE.BackSide), basic(...wall, THREE.BackSide),
  ];
  room.add(new THREE.Mesh(new THREE.BoxGeometry(12, 12, 12), mats));

  const win = new THREE.Group();
  const pane = new THREE.PlaneGeometry(0.95, 1.2);
  for (const x of [-0.55, 0.55]) for (const y of [-0.67, 0.67]) {
    const m = new THREE.Mesh(pane, basic(7.4, 7.0, 6.3));
    m.position.set(x, y, 0);
    win.add(m);
  }
  win.position.copy(LDIR).multiplyScalar(4.4);
  win.lookAt(0, 0, 0);
  room.add(win);

  const fill = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), basic(0.32, 0.46, 0.62));
  fill.position.set(4.2, 2.2, 3.0);
  fill.lookAt(0, 0, 0);
  room.add(fill);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(room, 0.01, 0.1, 50);
  return rt.texture;
}
const envMap = makeEnvironment();

// ---------------------------------------------------------------- shared uniforms
const U = {
  uT: { value: 0 }, uFlat: { value: 0 }, uCookieShift: { value: 0 },
  uLU: { value: LU }, uLV: { value: LV },
  uInvRes: { value: new THREE.Vector2(1 / W, 1 / H) },
  uMask: { value: maskRT.texture },
  uAng: { value: 0 }, uPhi: { value: 0 }, uWarm: { value: 0 }, uCrema: { value: 0 },
  uArcFade: { value: 1 }, uRetract: { value: 0 }, uPx: { value: 0.001 },
  uNight: { value: 1 }, uRipple: { value: 0 },
  uPtR: { value: 0.01 }, uPtSoft: { value: 0.5 }, uPtAmp: { value: 0 }, uPtGlow: { value: 0 },
  uTableCol: { value: lin(COL.table) }, uPorcelain: { value: lin(COL.porcelain) },
  uCoffeeCol: { value: lin(COL.coffee) }, uCremaCol: { value: lin(COL.crema) },
  uPointCol: { value: lin(COL.point) },
};

const COMMON = /* glsl */`
varying vec3 vWPos;
uniform float uT, uFlat, uCookieShift;
uniform vec3 uLU, uLV;
${NOISE}
float kBox(float x, float a, float b){ const float s = 0.075; return smoothstep(a - s, a + s, x) * (1.0 - smoothstep(b - s, b + s, x)); }
// window panes projected along the light direction
float kWindow(vec3 p){
  float u = dot(p, uLU) + uCookieShift, v = dot(p, uLV);
  float pu = kBox(u, -2.1, 1.36) + kBox(u, 1.54, 5.0);
  float pv = kBox(v, -1.25, 2.3) + kBox(v, -4.4, -1.43);
  return mix(0.16, 1.0, clamp(pu * pv, 0.0, 1.0));
}
`;

// Adds world position, window light and the lit-to-flat blend to a stock material.
function patch(material, name, parts) {
  material.customProgramCacheKey = () => 'kuzey-' + name;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, U);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;');
    const after = (src, chunk, code) => src.replace('#include <' + chunk + '>', '#include <' + chunk + '>\n' + (code || ''));
    let f = shader.fragmentShader;
    f = after(f, 'common', COMMON + (parts.head || ''));
    f = after(f, 'color_fragment', parts.color);
    f = after(f, 'roughnessmap_fragment', parts.rough);
    f = after(f, 'normal_fragment_maps', parts.normal);
    f = after(f, 'emissivemap_fragment', parts.emissive);
    f = after(f, 'lights_fragment_begin',
      'float kWin = kWindow( vWPos );\nreflectedLight.directDiffuse *= kWin;\nreflectedLight.directSpecular *= kWin;\n' + (parts.direct || ''));
    f = after(f, 'aomap_fragment', parts.ao);
    f = f.replace('#include <opaque_fragment>',
      'outgoingLight = mix( outgoingLight, ' + parts.flat + ', uFlat );\n#include <opaque_fragment>');
    shader.fragmentShader = f;
  };
  return material;
}

// ---------------------------------------------------------------- table
const tableMat = patch(new THREE.MeshStandardMaterial({
  color: COL.table, roughness: 0.68, metalness: 0, envMap, envMapIntensity: 0.6,
}), 'table', {
  head: 'uniform vec3 uTableCol;\n',
  color: /* glsl */`
    float kMott = kFbm( vWPos.xz * 0.9 + 4.0 );
    float kGrain = kNoise( vec2( vWPos.x * 1.3 + kMott * 2.0, vWPos.z * 30.0 + kMott * 5.0 ) );
    float kFine = kNoise( vec2( vWPos.x * 9.0, vWPos.z * 120.0 ) );
    diffuseColor.rgb *= 1.0 + ( kMott - 0.5 ) * 0.5 + ( kGrain - 0.5 ) * 0.2 + ( kFine - 0.5 ) * 0.1;`,
  rough: 'roughnessFactor += ( kGrain - 0.5 ) * 0.14;',
  ao: 'reflectedLight.indirectDiffuse *= mix( 0.25, 1.0, smoothstep( 0.5, 1.9, length( vWPos.xz ) ) );\nreflectedLight.indirectSpecular *= mix( 0.2, 1.0, smoothstep( 0.5, 1.7, length( vWPos.xz ) ) );',
  flat: 'uTableCol',
});
const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), tableMat);
table.rotation.x = -Math.PI / 2;
table.receiveShadow = true;
scene.add(table);

// ---------------------------------------------------------------- cup
const cupMat = patch(new THREE.MeshPhysicalMaterial({
  color: COL.porcelain, roughness: 0.42, metalness: 0,
  clearcoat: 1, clearcoatRoughness: 0.09, envMap, envMapIntensity: 0.85,
  shadowSide: THREE.DoubleSide,
}), 'cup', {
  head: 'uniform vec3 uPorcelain;\n',
  // The window's highlight comes from the environment map only, never twice.
  direct: 'reflectedLight.directSpecular *= 0.0;\nclearcoatSpecularDirect *= 0.0;',
  ao: 'reflectedLight.indirectDiffuse *= mix( 0.4, 1.0, smoothstep( 0.0, 0.95, vWPos.y ) );',
  flat: 'uPorcelain',
});

const cup = new THREE.Group();
{
  const profile = [
    [0.50, 0.0], [0.53, 0.03], [0.54, 0.08], [0.62, 0.15], [0.78, 0.33], [0.89, 0.56],
    [0.95, 0.80], [0.985, 1.02], [1.0, 1.115], [0.99, 1.142], [0.972, 1.15], [0.952, 1.142],
    [0.938, 1.11], [0.915, 1.05], [0.88, 0.98], [0.84, 0.88], [0.75, 0.72], [0.5, 0.58], [0.0, 0.54],
  ].map(([r, y]) => new THREE.Vector3(r, y, 0));
  const pts = new THREE.CatmullRomCurve3(profile, false, 'centripetal')
    .getPoints((profile.length - 1) * 5)
    .map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 256), cupMat);

  // A round tube seen from above is a straight bar with a round end:
  // the same stroke the letters are drawn with.
  const path = new THREE.CatmullRomCurve3([
    [0.93, 0.88], [1.15, 0.97], [1.32, 0.92], [1.40, 0.74], [1.33, 0.53], [1.08, 0.40], [0.74, 0.32],
  ].map(([r, y]) => new THREE.Vector3(r, y, 0)), false, 'centripetal');
  const handle = new THREE.Mesh(new THREE.TubeGeometry(path, 96, 0.1, 28, false), cupMat);
  handle.rotation.y = Math.PI / 2; // local +x -> north (-z)

  for (const m of [body, handle]) { m.castShadow = true; m.receiveShadow = true; cup.add(m); }
}
scene.add(cup);

// ---------------------------------------------------------------- coffee
const coffeeMat = patch(new THREE.MeshStandardMaterial({
  color: COL.coffee, roughness: 0.08, metalness: 0, envMap, envMapIntensity: 1.1,
}), 'coffee', {
  head: /* glsl */`
    uniform sampler2D uMask; uniform vec2 uInvRes;
    uniform float uAng, uCrema, uArcFade, uNight, uRipple, uPtR, uPtSoft, uPtAmp, uPtGlow;
    uniform vec3 uCoffeeCol, uCremaCol, uPointCol;
  `,
  color: /* glsl */`
    vec2 cp = vWPos.xz;
    float cr = length( cp );
    vec4 mk = texture2D( uMask, gl_FragCoord.xy * uInvRes );
    float ca = cos( uAng ), sa = sin( uAng );
    vec2 rp = vec2( cp.x * ca - cp.y * sa, -cp.x * sa - cp.y * ca ); // frame that turns with the liquid
    float foam = kNoise( rp * 70.0 ) * 0.6 + kNoise( rp * 150.0 ) * 0.4;
    float rim = smoothstep( 0.80, 0.885, cr ) * ( 0.25 + 0.75 * kNoise( rp * 8.0 ) ) * uCrema * uArcFade;
    float cov = clamp( max( ( 1.0 - exp( -mk.a * 1.25 ) ) * ( 0.68 + 0.5 * foam ), rim * ( 0.6 + 0.4 * foam ) ), 0.0, 1.0 );
    diffuseColor.rgb = mix( uCoffeeCol, uCremaCol * mix( 0.5, 1.0, cov ), cov * 0.92 );`,
  rough: 'roughnessFactor = mix( roughnessFactor, 0.45, cov );',
  normal: /* glsl */`
    float men = smoothstep( 0.79, 0.885, cr );
    float slope = 0.6 * men * men + uRipple * sin( cr * 44.0 - uT * 11.0 ) * smoothstep( 0.02, 0.2, cr );
    vec2 cdir = cp / max( cr, 1e-4 );
    normal = normalize( ( viewMatrix * vec4( normalize( vec3( -cdir.x * slope, 1.0, -cdir.y * slope ) ), 0.0 ) ).xyz );`,
  emissive: /* glsl */`
    float ptCore = 1.0 - smoothstep( uPtR * ( 1.0 - uPtSoft ), uPtR * ( 1.0 + uPtSoft ), cr );
    float ptHalo = exp( -cr / ( uPtR * 3.4 ) ) * uPtGlow;
    totalEmissiveRadiance += mk.rgb + uPointCol * ( ptCore * 1.25 * uPtAmp + ptHalo );
    if ( uNight > 0.0 ) totalEmissiveRadiance += uNight * vec3( 0.0011, 0.0021, 0.0040 ) * ( 0.35 + 1.9 * kFbm( cp * 3.2 + 9.0 ) );`,
  direct: 'reflectedLight.directSpecular *= 0.0;',
  flat: 'mix( uCoffeeCol + uPointCol * ptHalo, uPointCol, ptCore )',
});
const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.90, 256), coffeeMat);
coffee.rotation.x = -Math.PI / 2;
coffee.position.y = COFFEE_Y;
coffee.receiveShadow = true;
scene.add(coffee);

// ---------------------------------------------------------------- stars -> trails -> crema
const maskScene = new THREE.Scene();
{
  const N = 72;
  const pos = [], idx = [];
  for (let i = 0; i <= N; i++) pos.push(i / N, -1, 0, i / N, 1, 0);
  for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);

  const rnd = mulberry(4190);
  const A = new Float32Array(ARCS * 4), B = new Float32Array(ARCS * 4);
  for (let i = 0; i < ARCS; i++) {
    const r = 0.045 + 0.825 * Math.pow((i + rnd()) / ARCS, 0.64);
    const b = 0.10 + 1.6 * Math.pow(rnd(), 3.4);
    A.set([r, rnd() * Math.PI * 2, b, 0.6 + 1.7 * rnd()], i * 4);
    const onset = rnd() < 0.14 ? -1 : 0.1 + 2.2 * Math.pow(rnd(), 0.8);
    B.set([onset, rnd(), rnd(), 0.0028 + 0.0075 * Math.pow(rnd(), 1.6)], i * 4);
  }
  geo.setAttribute('aA', new THREE.InstancedBufferAttribute(A, 4));
  geo.setAttribute('aB', new THREE.InstancedBufferAttribute(B, 4));
  geo.instanceCount = ARCS;

  const mat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: /* glsl */`
      attribute vec4 aA; // radius, angle, brightness, longest trail (rad)
      attribute vec4 aB; // onset, seed, tint, crema width
      uniform float uT, uAng, uPhi, uWarm, uCrema, uRetract, uArcFade, uNight, uPx;
      varying vec2 vQ; varying vec4 vP; varying vec3 vCol;
      void main(){
        float r = aA.x;
        float on = smoothstep( aB.x, aB.x + 0.9, uT );
        float len = aA.w * ( 1.0 - exp( -uPhi / aA.w ) ) * ( 1.0 - uRetract );
        float w = max( mix( 0.0008 + 0.0011 * min( aA.z, 1.4 ), aB.w, uCrema ), uPx * 0.85 );
        float arc = len * r, pad = 4.0 * w;
        float s = mix( -pad, arc + pad, position.x );
        float a = aA.y + uAng - len + s / r;
        float rr = r + position.y * pad;
        float tw = 1.0 + 0.22 * uNight * ( 1.0 - smoothstep( 2.6, 4.2, uT ) ) * sin( uT * ( 1.6 + 2.6 * aB.y ) + aB.y * 40.0 );
        vQ = vec2( s, position.y * pad );
        vP = vec4( arc, w, aA.z * on * tw * ( 1.0 - 0.97 * uCrema ) * uArcFade, ( 0.4 + 0.6 * aB.y ) * uCrema * uArcFade );
        vec3 star = mix( vec3( 0.72, 0.85, 1.0 ), vec3( 1.0, 0.95, 0.86 ), aB.z );
        vCol = mix( star, vec3( 1.0, 0.55, 0.21 ), uWarm );
        gl_Position = projectionMatrix * viewMatrix * vec4( rr * cos( a ), ${COFFEE_Y.toFixed(3)}, -rr * sin( a ), 1.0 );
      }`,
    fragmentShader: /* glsl */`
      uniform float uCrema;
      varying vec2 vQ; varying vec4 vP; varying vec3 vCol;
      void main(){
        float dx = max( max( -vQ.x, vQ.x - vP.x ), 0.0 );
        float q = length( vec2( dx, vQ.y ) ) / vP.y;
        float core = exp( -q * q );
        float halo = 0.08 * exp( -q * 1.1 ) * max( 0.0, 1.0 - q * 0.25 ) * ( 1.0 - uCrema );
        float along = clamp( vQ.x / ( vP.x + 1e-4 ), 0.0, 1.0 );
        float taper = mix( 1.0, mix( 0.3, 1.0, along ), smoothstep( 0.0, 0.03, vP.x ) );
        gl_FragColor = vec4( vCol * vP.z * ( core + halo ) * taper, vP.w * core * taper );
      }`,
    side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  maskScene.add(mesh);
}

// ---------------------------------------------------------------- full-screen passes
const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
function makePass(uniforms, fragmentShader) {
  const material = new THREE.ShaderMaterial({
    uniforms, fragmentShader,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4( position.xy, 0.0, 1.0 ); }',
    depthTest: false, depthWrite: false, blending: THREE.NoBlending,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  const s = new THREE.Scene();
  s.add(mesh);
  return { uniforms, render(target) { renderer.setRenderTarget(target); renderer.render(s, quadCam); } };
}

const accumulate = makePass({
  tPrev: { value: null }, tCur: { value: sceneRT.texture }, uKeep: { value: 0 }, uWeight: { value: 1 / SUB },
}, /* glsl */`
  uniform sampler2D tPrev, tCur; uniform float uKeep, uWeight; varying vec2 vUv;
  void main(){
    vec3 cur = clamp( texture2D( tCur, vUv ).rgb, 0.0, 8.0 ) * uWeight;
    if ( uKeep > 0.5 ) cur += texture2D( tPrev, vUv ).rgb;
    gl_FragColor = vec4( cur, 1.0 );
  }`);

const steam = makePass({
  uT: { value: 0 }, uStrength: { value: 0 },
  uInvProj: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() },
}, /* glsl */`
  uniform float uT, uStrength; uniform mat4 uInvProj, uCamWorld; varying vec2 vUv;
  ${NOISE}
  void main(){
    float d = 0.0;
    if ( uStrength > 0.0 ) {
      vec4 v = uInvProj * vec4( vUv * 2.0 - 1.0, 1.0, 1.0 );
      vec3 dir = mat3( uCamWorld ) * ( v.xyz / v.w );
      vec3 org = uCamWorld[3].xyz;
      vec2 p = ( org + dir * ( ( 1.55 - org.y ) / dir.y ) ).xz;
      vec2 drift = vec2( 0.20, -0.26 ) * uT;
      vec2 q = p * 1.25 - drift;
      vec2 warp = vec2( kFbm( q + vec2( 3.1, uT * 0.16 ) ), kFbm( q + vec2( 8.7, -uT * 0.13 ) ) ) - 0.5;
      float n = kFbm( q * vec2( 1.5, 1.0 ) + warp * 2.6 );
      float wisps = smoothstep( 0.42, 0.80, n );
      vec2 c = p - vec2( 0.12, -0.16 );
      d = wisps * exp( -dot( c, c ) * 1.15 ) * uStrength;
    }
    gl_FragColor = vec4( d, d, d, 1.0 );
  }`);

const NSEG = word.segs.length;
const finish = makePass({
  tAcc: { value: null }, tSteam: { value: steamRT.texture },
  uFlat: { value: 0 }, uLight: { value: 0 }, uWordOn: { value: 0 },
  uSeg: { value: word.segs.map((s) => new THREE.Vector4(...s)) },
  uSegId: { value: word.ids.slice() },
  uBowl: { value: new THREE.Vector3(...word.bowl) },
  uWipe: { value: [0, 0, 0, 0, 0] },
  uInk: { value: lin(COL.porcelain) },
}, /* glsl */`
  uniform sampler2D tAcc, tSteam;
  uniform float uFlat, uLight, uWordOn;
  uniform vec4 uSeg[ ${NSEG} ]; uniform float uSegId[ ${NSEG} ]; uniform vec3 uBowl; uniform float uWipe[ 5 ];
  uniform vec3 uInk;
  varying vec2 vUv;
  ${NOISE}
  float sdSeg( vec2 p, vec2 a, vec2 b ){ vec2 pa = p - a, ba = b - a; return length( pa - ba * clamp( dot( pa, ba ) / dot( ba, ba ), 0.0, 1.0 ) ); }
  float reveal( float x, float edge ){ return 1.0 - smoothstep( edge - ${WIPE_SOFT.toFixed(1)}, edge, x ); }
  // Neutral below 0.6, then a soft shoulder, so brand colours keep their hue.
  vec3 shoulder( vec3 x ){ vec3 hi = 0.6 + 0.4 * ( 1.0 - exp( -( x - 0.6 ) / 0.4 ) ); return mix( x, hi, step( vec3( 0.6 ), x ) ); }
  vec3 toSRGB( vec3 c ){ return mix( c * 12.92, 1.055 * pow( max( c, vec3( 1e-6 ) ), vec3( 1.0 / 2.4 ) ) - 0.055, step( vec3( 0.0031308 ), c ) ); }
  void main(){
    vec3 lit = texture2D( tAcc, vUv ).rgb;
    vec3 col = lit;
    float st = texture2D( tSteam, vUv ).r;
    lit += st * uLight * ( vec3( 0.86, 0.90, 0.95 ) - min( lit, vec3( 0.86 ) ) );
    vec2 vq = ( vUv - 0.5 ) * vec2( 1.0, 0.72 );
    lit *= 1.0 - 0.6 * smoothstep( 0.18, 0.95, length( vq ) );
    col = mix( shoulder( lit ), col, uFlat );

    vec2 p = vec2( gl_FragCoord.x, ${H.toFixed(1)} - gl_FragCoord.y );
    if ( uWordOn > 0.5 && p.y > 760.0 && p.y < 872.0 ) {
      float ink = 0.0;
      for ( int i = 0; i < ${NSEG}; i++ ) {
        float d = sdSeg( p, uSeg[ i ].xy, uSeg[ i ].zw ) - ${STROKE_R.toFixed(2)};
        float edge = uWipe[ int( uSegId[ i ] + 0.5 ) ];
        ink = max( ink, clamp( 0.5 - d, 0.0, 1.0 ) * reveal( p.x, edge ) );
      }
      if ( p.y >= uBowl.y ) {
        float d = abs( length( p - uBowl.xy ) - uBowl.z ) - ${STROKE_R.toFixed(2)};
        ink = max( ink, clamp( 0.5 - d, 0.0, 1.0 ) * reveal( p.x, uWipe[ 1 ] ) );
      }
      col = mix( col, uInk, ink );
    }

    // Fixed dither pattern: hides banding in the dark opening, never shimmers.
    vec3 h1 = vec3( kHash( gl_FragCoord.xy ), kHash( gl_FragCoord.xy + 71.7 ), kHash( gl_FragCoord.xy + 153.1 ) );
    vec3 h2 = vec3( kHash( gl_FragCoord.xy + 211.3 ), kHash( gl_FragCoord.xy + 307.9 ), kHash( gl_FragCoord.xy + 419.5 ) );
    vec3 dither = mix( h1 + h2 - 1.0, ( h1 - 0.5 ) * 0.9, uFlat );
    gl_FragColor = vec4( clamp( toSRGB( clamp( col, 0.0, 1.0 ) ) + dither / 255.0, 0.0, 1.0 ), 1.0 );
  }`);

// ---------------------------------------------------------------- camera
const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.05, 80);
camera.up.set(0, 0, -1); // north is up
const target = new THREE.Vector3(0, COFFEE_Y, 0);
const PX_PER_DIST = 2 * Math.tan(FOV * Math.PI / 360) / H;

function placeCamera(s, jx, jy) {
  camera.position.set(0, target.y + s.dist * Math.cos(s.tilt), s.dist * Math.sin(s.tilt));
  camera.lookAt(target);
  // Lens shift instead of a camera move: the cup stays exactly overhead.
  camera.setViewOffset(W, H, jx, jy + s.shift, W, H);
  camera.updateMatrixWorld(true);
}

const sunDir = new THREE.Vector3();
function applyState(s, smp) {
  placeCamera(s, smp.px, smp.py);

  sunDir.copy(LDIR).addScaledVector(LU, smp.lu * 0.15).addScaledVector(LV, smp.lv * 0.15).normalize();
  sun.position.copy(sun.target.position).addScaledVector(sunDir, 8);
  sun.intensity = 4.1 * s.dawn;
  sun.color.setRGB(1, 0.94 - 0.12 * s.sunWarm, 0.85 - 0.24 * s.sunWarm);
  tableMat.envMapIntensity = 0.6 * s.dawn;
  cupMat.envMapIntensity = 0.85 * s.dawn;
  coffeeMat.envMapIntensity = 1.1 * s.dawn;

  cup.rotation.y = -s.handle;

  U.uT.value = s.t;
  U.uFlat.value = s.flat;
  U.uCookieShift.value = s.cookieShift;
  U.uAng.value = s.phi + s.lag;
  U.uPhi.value = s.phi;
  U.uWarm.value = s.warm;
  U.uCrema.value = s.crema;
  U.uArcFade.value = s.arcFade;
  U.uRetract.value = s.retract;
  U.uPx.value = s.dist * PX_PER_DIST;
  U.uNight.value = s.night;
  U.uRipple.value = s.ripple;
  U.uPtR.value = s.ptR;
  U.uPtSoft.value = s.ptSoft;
  U.uPtAmp.value = s.ptAmp;
  U.uPtGlow.value = s.ptGlow;
}

// ---------------------------------------------------------------- frame
const gl = renderer.getContext();
const pixelF = new Float32Array(4);
const pixelB = new Uint8Array(4);
const CENTRE = { px: 0, py: 0, lu: 0, lv: 0 };

function drawFrame(n) {
  const frame = Math.min(FRAMES - 1, Math.max(0, Math.round(Number(n) || 0)));

  let read = 0;
  for (let i = 0; i < SUB; i++) {
    const smp = SAMPLES[i];
    applyState(state((frame + SHUTTER * smp.time) / FPS), smp);

    renderer.setRenderTarget(maskRT);
    renderer.render(maskScene, camera);
    renderer.setRenderTarget(sceneRT);
    renderer.render(scene, camera);

    const write = 1 - read;
    accumulate.uniforms.tPrev.value = accRT[read].texture;
    accumulate.uniforms.uKeep.value = i === 0 ? 0 : 1;
    accumulate.render(accRT[write]);
    read = write;

    // Reading one pixel makes the CPU wait, so the GPU queue stays short.
    if ((i + 1) % BATCH === 0) renderer.readRenderTargetPixels(accRT[read], 0, 0, 1, 1, pixelF);
  }

  const mid = state((frame + SHUTTER * 0.5) / FPS);
  placeCamera(mid, CENTRE.px, CENTRE.py);
  steam.uniforms.uT.value = mid.t;
  steam.uniforms.uStrength.value = mid.steam;
  steam.uniforms.uInvProj.value.copy(camera.projectionMatrixInverse);
  steam.uniforms.uCamWorld.value.copy(camera.matrixWorld);
  steam.render(steamRT);

  finish.uniforms.tAcc.value = accRT[read].texture;
  finish.uniforms.uFlat.value = mid.flat;
  finish.uniforms.uLight.value = mid.dawn;
  finish.uniforms.uWordOn.value = mid.t > 15.4 ? 1 : 0;
  finish.uniforms.uWipe.value = wipes(mid.t);
  finish.render(null);
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixelB);
}

drawFrame(0); // compiles every shader before the page reports ready
window.renderFrame = async (n) => { drawFrame(n); };
