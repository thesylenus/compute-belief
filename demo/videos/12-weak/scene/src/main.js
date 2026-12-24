import * as THREE from 'three';
import { W, H, clamp, lerp, ss } from './util.js';
import { SHOTS, makeEnvs, dryness } from './shots.js';

const FPS = 24, FRAMES = 480, SUB = 8, SHUTTER = 0.5;

const canvas = document.getElementById('video');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
const gl = renderer.getContext();

// Wait for the GPU between passes so no single submission grows long.
const channel = new MessageChannel();
const yieldTask = () => new Promise((r) => { channel.port1.onmessage = () => r(); channel.port2.postMessage(0); });
async function gpuSync() {
  const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  if (!s) return;
  gl.flush();
  while (!gl.isContextLost()) {
    const r = gl.clientWaitSync(s, 0, 0);
    if (r !== gl.TIMEOUT_EXPIRED) break;
    await yieldTask();
  }
  gl.deleteSync(s);
}

// ---- render targets and full-screen passes
const rt = (w, h, depth) => new THREE.WebGLRenderTarget(w, h, {
  type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
  depthBuffer: depth, generateMipmaps: false });
const sceneRT = rt(W, H, true), accRT = rt(W, H, false);
const bloomA = rt(W / 4, H / 4, false), bloomB = rt(W / 4, H / 4, false), wideA = rt(W / 16, H / 16, false), wideB = rt(W / 16, H / 16, false);

const fsScene = new THREE.Scene(), fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsQuad.frustumCulled = false; fsScene.add(fsQuad);
const VERT = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const pass = (uniforms, fragmentShader, extra = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader, depthTest: false, depthWrite: false, ...extra });
function runPass(mat, target) {
  fsQuad.material = mat;
  renderer.setRenderTarget(target);
  renderer.render(fsScene, fsCam);
}

const accMat = pass({ tex: { value: sceneRT.texture }, k: { value: 1 / SUB } },
  `varying vec2 vUv; uniform sampler2D tex; uniform float k;
   void main(){ vec3 c=texture2D(tex,vUv).rgb; float s=c.r+c.g+c.b; if(!(s>=0.&&s<1e4)) c=vec3(0.);
   gl_FragColor=vec4(clamp(c,0.,9.)*k,k); }`,
  { transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
const brightMat = pass({ tex: { value: accRT.texture }, px: { value: new THREE.Vector2(1 / W, 1 / H) } },
  `varying vec2 vUv; uniform sampler2D tex; uniform vec2 px;
   void main(){ vec3 c=vec3(0.);
   for(int i=0;i<2;i++) for(int j=0;j<2;j++) c+=texture2D(tex,vUv+px*(vec2(float(i),float(j))*2.-1.)).rgb*.25;
   float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.75,1.9,l),1.); }`);
const blurMat = pass({ tex: { value: null }, d: { value: new THREE.Vector2() } },
  `varying vec2 vUv; uniform sampler2D tex; uniform vec2 d;
   void main(){ vec3 c=vec3(0.); float w=0.;
   for(int i=-6;i<=6;i++){ float x=float(i); float g=exp(-x*x/14.); c+=texture2D(tex,vUv+d*x).rgb*g; w+=g; }
   gl_FragColor=vec4(c/w,1.); }`);
function blur(src, tmp, dst, w, h) {
  blurMat.uniforms.tex.value = src.texture; blurMat.uniforms.d.value.set(1 / w, 0); runPass(blurMat, tmp);
  blurMat.uniforms.tex.value = tmp.texture; blurMat.uniforms.d.value.set(0, 1 / h); runPass(blurMat, dst);
}

// ---- captions and gauge, drawn at native resolution
const hud = document.createElement('canvas'); hud.width = W; hud.height = H;
const ctx = hud.getContext('2d');
const hudTex = new THREE.CanvasTexture(hud);
hudTex.colorSpace = THREE.NoColorSpace; hudTex.premultiplyAlpha = true;
hudTex.generateMipmaps = false; hudTex.minFilter = hudTex.magFilter = THREE.LinearFilter;

const finalMat = pass({
  tex: { value: accRT.texture }, b1: { value: bloomA.texture }, b2: { value: wideA.texture }, hud: { value: hudTex },
  uExp: { value: 1 }, uSeed: { value: 0 },
}, /* glsl */`
  varying vec2 vUv; uniform sampler2D tex,b1,b2,hud; uniform float uExp,uSeed;
  float hs(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
  void main(){
    vec3 c=texture2D(tex,vUv).rgb+texture2D(b1,vUv).rgb*.16+texture2D(b2,vUv).rgb*.14;
    vec2 p=vUv-.5;
    c*=uExp*(1.-.75*dot(p,p));
    vec2 q=(vUv-vec2(.20,.10))/vec2(.42,.17);          // quiet area behind captions
    c*=1.-.62*exp(-dot(q,q)*1.1);
    c=film(c*.82);
    float l=dot(c,vec3(.2126,.7152,.0722));
    c=mix(vec3(l),c,1.05);
    c=clamp(c,0.,1.);
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),c));
    vec2 g=floor(gl_FragCoord.xy);
    float n=hs(g+uSeed*vec2(17.,31.))+hs(g+uSeed*vec2(41.,13.)+71.)-1.;
    c+=n*mix(.016,.008,l);
    vec4 h=texture2D(hud,vUv);
    gl_FragColor=vec4(h.rgb+c*(1.-h.a),1.);
  }`);

function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function mixRGB(a, b, t) { return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`; }

function drawHud(shot, frame) {
  ctx.clearRect(0, 0, W, H);
  const f = frame - shot.start, len = shot.end - shot.start, last = shot === SHOTS[SHOTS.length - 1];
  const alpha = ss(3, 12, f) * (last ? 1 : 1 - ss(len - 7, len - 1, f));
  if (alpha > 0) {
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.font = '700 54px "Lato"'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    ctx.shadowColor = 'rgba(10,5,2,0.75)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 2;
    ctx.fillStyle = '#fff4e2';
    ctx.fillText(shot.text, 112, 966);
    ctx.restore();
  }
  if (shot === SHOTS[3]) {
    const k = dryness(f / FPS), pct = Math.round(lerp(70, 18, k)), a = ss(5, 15, f);
    const x = 1716, y = 118, w = 40, h = 250, frac = lerp(0.70, 0.18, k);
    ctx.save(); ctx.globalAlpha = a;
    ctx.shadowColor = 'rgba(10,5,2,0.7)'; ctx.shadowBlur = 16;
    ctx.fillStyle = 'rgba(28,15,7,0.62)'; roundRect(x, y, w, h, 20); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.save(); roundRect(x + 5, y + 5, w - 10, h - 10, 15); ctx.clip();
    ctx.fillStyle = mixRGB([214, 232, 240], [240, 158, 40], k);
    const fh = (h - 10) * frac; ctx.fillRect(x + 5, y + h - 5 - fh, w - 10, fh);
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(x + 11, y + h - 5 - fh, 5, fh);
    ctx.restore();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,244,226,0.9)'; roundRect(x, y, w, h, 20); ctx.stroke();
    ctx.shadowBlur = 16; ctx.fillStyle = '#fff4e2'; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.font = '700 76px "Lato"'; ctx.fillText(`${pct}%`, x - 26, y + 176);
    ctx.font = '400 38px "Lato"'; ctx.fillText('water', x - 28, y + 224);
    ctx.restore();
  }
  hudTex.needsUpdate = true;
}

// ---- frame rendering
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const SAMPLES = Array.from({ length: SUB }, (_, i) => {
  const j = (i * 3) % SUB, r = Math.sqrt((j + 0.5) / SUB), a = j * 2.399963;
  return { jx: (halton(i + 1, 2) - 0.5) * 1.2, jy: (halton(i + 1, 3) - 0.5) * 1.2, lx: r * Math.cos(a), ly: r * Math.sin(a), wing: (((i * 5) % SUB) + 0.5) / SUB };
});
const right = new THREE.Vector3(), up = new THREE.Vector3(), back = new THREE.Vector3();

function renderSub(shot, frame, i) {
  const S = SAMPLES[i], live = shot.live, cam = live.cam;
  live.update((frame - shot.start + ((i + 0.5) / SUB) * SHUTTER) / FPS, S.wing);
  cam.matrixWorld.extractBasis(right, up, back);
  cam.position.addScaledVector(right, S.lx * live.aperture).addScaledVector(up, S.ly * live.aperture);
  cam.lookAt(cam.userData.target);
  cam.setViewOffset(W, H, S.jx, S.jy, W, H);
  renderer.shadowMap.needsUpdate = i === 0;
  renderer.setRenderTarget(sceneRT);
  renderer.setClearColor(0x050301, 1); renderer.clear();
  renderer.render(live.scene, cam);
}

async function drawFrame(n) {
  const frame = clamp(Math.round(Number(n) || 0), 0, FRAMES - 1);
  const shot = SHOTS.find((s) => frame < s.end);
  renderer.setRenderTarget(accRT); renderer.setClearColor(0x000000, 0); renderer.clear();
  for (let i = 0; i < SUB; i++) {
    renderSub(shot, frame, i);
    runPass(accMat, accRT);
    await gpuSync();
  }
  runPass(brightMat, bloomA);
  blur(bloomA, bloomB, bloomA, W / 4, H / 4);
  blurMat.uniforms.tex.value = bloomA.texture; blurMat.uniforms.d.value.set(1.5 / W * 4, 0); runPass(blurMat, wideA);
  blur(wideA, wideB, wideA, W / 16, H / 16);
  drawHud(shot, frame);
  finalMat.uniforms.uExp.value = shot.live.exposure;
  finalMat.uniforms.uSeed.value = frame % 97;
  runPass(finalMat, null);
  await gpuSync();
}

async function init() {
  const base = new URL('../lib/fonts/', import.meta.url);
  const fonts = [new FontFace('Lato', `url("${new URL('Lato-Regular.ttf', base).href}")`, { weight: '400' }),
    new FontFace('Lato', `url("${new URL('Lato-Bold.ttf', base).href}")`, { weight: '700' })];
  for (const f of fonts) document.fonts.add(await f.load());

  const envs = makeEnvs(renderer);
  renderer.autoClear = false;
  for (const s of SHOTS) s.live = s.make(envs);
  for (const s of SHOTS) { // build every shader and upload every buffer before frame 0
    await drawFrame(s.start);
    await drawFrame(s.end - 1);
  }
  await drawFrame(0);

  // Frames are drawn one at a time, in the order requested.
  let queue = Promise.resolve();
  window.renderFrame = (n) => {
    const job = queue.then(() => drawFrame(n));
    queue = job.catch(() => {});
    return job;
  };
}

init().catch((e) => { console.error(e); window.renderError = String((e && e.stack) || e); });
