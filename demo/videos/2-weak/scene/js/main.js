// Timeline, sub-frame accumulation and finishing. Everything depends only on the frame number.
import * as THREE from 'three';
import { NOISE } from './util.js';
import { makeStreet } from './street.js';
import { makeFerry } from './ferry.js';
import { makeScaffold } from './scaffold.js';

const W = 1920, H = 1080, FRAMES = 480, SUB = 8;
const canvas = document.getElementById('video');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.autoClear = false;
renderer.setClearColor(0x000000, 1);
renderer.shadowMap.enabled = true;

const street = makeStreet(), ferry = makeFerry(), scaffold = makeScaffold();
const SHOTS = [
  { a: 0, b: 72, set: street, exp: 1.12, sat: 1.08, bloom: .5 },
  { a: 72, b: 168, set: ferry, exp: 1.02, sat: 1.1, bloom: .28 },
  { a: 168, b: 312, set: scaffold, exp: 1.0, sat: 1.1, bloom: .22 },
  { a: 312, b: 408, set: ferry, exp: 1.08, sat: 1.1, bloom: .48 },
  { a: 408, b: 480, set: street, exp: 1.12, sat: 1.08, bloom: .5 }
];

// ---------------------------------------------------------------- render targets and passes
const rt = (w, h, depth) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: depth, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
const rtScene = rt(W, H, true), rtSum = rt(W, H, false), rtA = rt(W / 2, H / 2, false), rtB = rt(W / 4, H / 4, false), rtC = rt(W / 4, H / 4, false);
const fsScene = new THREE.Scene(), fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; fsScene.add(quad);
const pass = (uniforms, frag, extra = {}) => new THREE.ShaderMaterial({
  uniforms, depthTest: false, depthWrite: false, ...extra,
  vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'varying vec2 vU;\n' + frag
});
function draw(mat, target) { quad.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); }

const addMat = pass({ t: { value: rtScene.texture }, k: { value: 1 / SUB } },
  'uniform sampler2D t; uniform float k; void main(){ gl_FragColor=vec4(clamp(texture2D(t,vU).rgb,0.,8.)*k,1.); }',
  { transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
const brightMat = pass({ t: { value: rtSum.texture } },
  `uniform sampler2D t; void main(){ vec2 e=vec2(.5/1920.,.5/1080.);
    vec3 c=(texture2D(t,vU+e).rgb+texture2D(t,vU-e).rgb+texture2D(t,vU+vec2(e.x,-e.y)).rgb+texture2D(t,vU+vec2(-e.x,e.y)).rgb)*.25;
    float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(min(c*smoothstep(.72,1.5,l),vec3(4.)),1.); }`);
const blurMat = pass({ t: { value: null }, d: { value: new THREE.Vector2() } },
  `uniform sampler2D t; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.;
    for(int i=-8;i<=8;i++){ float x=float(i), g=exp(-x*x/26.); s+=texture2D(t,vU+d*x).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }`);
const finalMat = pass({
  t: { value: rtSum.texture }, b0: { value: rtA.texture }, b1: { value: rtB.texture }, uExp: { value: 1 }, uSat: { value: 1 }, uBloom: { value: .3 }, uF: { value: 0 }
}, `uniform sampler2D t,b0,b1; uniform float uExp,uSat,uBloom,uF;
  ${NOISE}
  vec3 toS(vec3 c){ return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); }
  void main(){
    vec3 c=texture2D(t,vU).rgb+(texture2D(b0,vU).rgb*.25+texture2D(b1,vU).rgb)*uBloom;
    vec2 q=(vU-.5)*vec2(1.,.9); c*=1.-.62*dot(q,q);
    c*=uExp;
    float l=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(l),c,uSat),0.);
    vec3 hi=.58+.42*(1.-exp(-(max(c,.58)-.58)/.42)); c=mix(c,hi,step(.58,c));
    c=toS(c);
    c=mix(c,c*c*(3.-2.*c),.14);
    float n=uaH(gl_FragCoord.xy+vec2(uF*7.13,uF*3.71))+uaH(gl_FragCoord.xy+vec2(uF*5.31+91.,uF*9.17+37.))-1.;
    gl_FragColor=vec4(clamp(c+n/255.,0.,1.),1.);
  }`);

const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const JIT = Array.from({ length: SUB }, (_, i) => [halton(i + 1, 2) - .5, halton(i + 1, 3) - .5]);
const px = new Uint8Array(4);

function drawFrame(frame) {
  const f = Math.min(FRAMES - 1, Math.max(0, Math.round(frame)));
  const si = SHOTS.findIndex(s => f >= s.a && f < s.b), S = SHOTS[si], set = S.set, lf = f - S.a;
  const gl = renderer.getContext();

  if (set.pre) { set.update(si, lf + .5, lf, [0, 0], [0, 0]); set.pre(renderer); }
  renderer.setRenderTarget(rtSum); renderer.clear();
  for (let i = 0; i < SUB; i++) {
    const [jx, jy] = JIT[i];
    set.update(si, lf + i / SUB, lf, [jx * 1.15 * 2 / W, jy * 1.15 * 2 / H], [jx, jy]);
    renderer.setRenderTarget(rtScene); renderer.clear(); renderer.render(set.scene, set.camera);
    draw(addMat, rtSum);
    gl.flush(); // keeps each GPU job short
  }
  // bloom
  draw(brightMat, rtA);
  blurMat.uniforms.t.value = rtA.texture; blurMat.uniforms.d.value.set(5 / W, 0); draw(blurMat, rtB);
  blurMat.uniforms.t.value = rtB.texture; blurMat.uniforms.d.value.set(0, 5 / H); draw(blurMat, rtC);
  blurMat.uniforms.t.value = rtC.texture; blurMat.uniforms.d.value.set(11 / W, 0); draw(blurMat, rtB);
  blurMat.uniforms.t.value = rtB.texture; blurMat.uniforms.d.value.set(0, 11 / H); draw(blurMat, rtC);
  finalMat.uniforms.b1.value = rtC.texture;

  const u = finalMat.uniforms; u.uExp.value = S.exp; u.uSat.value = S.sat; u.uBloom.value = S.bloom; u.uF.value = f;
  draw(finalMat, null);
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); // wait until the frame is really finished
}

window.renderFrame = async frame => { drawFrame(frame); };
