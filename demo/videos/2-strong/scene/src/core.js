// Shared maths, sun path, sky model, materials and the geometry builder.
import * as THREE from 'three';

export const W = 1920, H = 1080;
export const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const fract = x => x - Math.floor(x);
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// piecewise linear interpolation through [[x, value|array], ...]
export function keys(tab, x) {
  if (x <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) {
    if (x <= tab[i][0]) {
      const k = (x - tab[i - 1][0]) / (tab[i][0] - tab[i - 1][0]);
      const a = tab[i - 1][1], b = tab[i][1];
      return Array.isArray(a) ? a.map((v, j) => lerp(v, b[j], k)) : lerp(a, b, k);
    }
  }
  return tab[tab.length - 1][1];
}

/* ------------------------------------------------------------------ sun */
const RAD = Math.PI / 180;
const LAT = 41.01 * RAD;
// azX is the compass azimuth (deg) of the scene's +X axis; +Z is azX + 90.
export function skyBody(hourAngleDeg, decDeg, azX) {
  const h = hourAngleDeg * RAD, d = decDeg * RAD;
  const sinAlt = Math.sin(LAT) * Math.sin(d) + Math.cos(LAT) * Math.cos(d) * Math.cos(h);
  const e = -Math.cos(d) * Math.sin(h);
  const n = Math.cos(LAT) * Math.sin(d) - Math.sin(LAT) * Math.cos(d) * Math.cos(h);
  const alt = Math.asin(sinAlt), az = Math.atan2(e, n);
  const c = Math.cos(alt);
  return { alt: alt / RAD, dir: V3(c * Math.cos(az - azX * RAD), sinAlt, c * Math.cos(az - (azX + 90) * RAD)) };
}
export const sunAt = (hour, azX) => skyBody((hour - 12.83) * 15, -8.6, azX);

/* ------------------------------------------------------------------ sky */
const SKY = [
  //  alt,  zenith rgb          horizon rgb         glow rgb            sun irradiance
  [-18, [.0035, .0062, .017, /**/ .0085, .0125, .028, /**/ .006, .005, .006, /**/ 0, 0, 0]],
  [-10, [.0095, .017, .044, /**/ .036, .046, .080, /**/ .105, .055, .038, /**/ 0, 0, 0]],
  [-5, [.032, .054, .120, /**/ .112, .132, .205, /**/ .56, .25, .115, /**/ 0, 0, 0]],
  [-1, [.078, .130, .265, /**/ .29, .31, .40, /**/ 1.45, .64, .25, /**/ .12, .035, .01]],
  [1.5, [.105, .185, .37, /**/ .43, .45, .51, /**/ 1.75, .84, .34, /**/ 2.3, .92, .30]],
  [5, [.135, .255, .50, /**/ .57, .60, .64, /**/ 1.55, .92, .46, /**/ 5.2, 2.9, 1.35]],
  [12, [.165, .32, .65, /**/ .72, .80, .90, /**/ .95, .72, .50, /**/ 8.0, 6.0, 4.0]],
  [40, [.155, .32, .70, /**/ .80, .93, 1.10, /**/ .42, .42, .40, /**/ 10.5, 9.4, 7.8]],
];
export function skyState(alt) {
  const v = keys(SKY, alt);
  return { zen: v.slice(0, 3), hor: v.slice(3, 6), glow: v.slice(6, 9), sun: v.slice(9, 12) };
}
export const exposureAt = alt => keys([[-18, 8.2], [-10, 5.6], [-5, 2.5], [-1, 1.45], [1.5, 1.05], [5, .74], [12, .50], [40, .37]], alt);

// same function as skyBase() in GLSL
export function skyRadiance(d, s, st) {
  const h = Math.max(d.y, 0);
  const dl = Math.hypot(d.x, d.z) + 1e-5, sl = Math.hypot(s.x, s.z) + 1e-5;
  const a = clamp((d.x * s.x + d.z * s.z) / (dl * sl) * .5 + .5);
  const m = Math.max(d.x * s.x + d.y * s.y + d.z * s.z, 0);
  const q = (h - .13) / .09;
  const kz = Math.pow(1 - h, 4.5), g = Math.pow(a, 5) * Math.exp(-h * 6) * .8 + .1 * (1 - a) * (1 - a) * Math.exp(-q * q);
  const mie = .012 * Math.pow(m, 24) + .1 * Math.pow(m, 400);
  return [0, 1, 2].map(i => lerp(st.zen[i], st.hor[i], kz) + st.glow[i] * g + st.sun[i] * mie);
}

/* ------------------------------------------------------- tileable 3D noise */
function noiseTexture() {
  const N = 64, r = rng(9137), out = new Float32Array(N * N * N);
  let amp = 1;
  for (const f of [4, 8, 16]) {
    const lat = new Float32Array(f * f * f).map(() => r());
    for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const px = x / N * f, py = y / N * f, pz = z / N * f;
      const ix = px | 0, iy = py | 0, iz = pz | 0;
      let fx = px - ix, fy = py - iy, fz = pz - iz;
      fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
      const L = (a, b, c) => lat[(a % f) + (b % f) * f + (c % f) * f * f];
      const v = lerp(
        lerp(lerp(L(ix, iy, iz), L(ix + 1, iy, iz), fx), lerp(L(ix, iy + 1, iz), L(ix + 1, iy + 1, iz), fx), fy),
        lerp(lerp(L(ix, iy, iz + 1), L(ix + 1, iy, iz + 1), fx), lerp(L(ix, iy + 1, iz + 1), L(ix + 1, iy + 1, iz + 1), fx), fy), fz);
      out[x + y * N + z * N * N] += v * amp;
    }
    amp *= .5;
  }
  let lo = 1e9, hi = -1e9;
  for (const v of out) { if (v < lo) lo = v; if (v > hi) hi = v; }
  const data = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) data[i] = Math.round((out[i] - lo) / (hi - lo) * 255);
  const t = new THREE.Data3DTexture(data, N, N, N);
  t.format = THREE.RedFormat; t.type = THREE.UnsignedByteType;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.unpackAlignment = 1; t.needsUpdate = true;
  return t;
}

/* -------------------------------------------------------- shared uniforms */
const u = v => ({ value: v });
export const U = {
  uSun: u(V3(0, 1, 0)), uSunCol: u(V3()), uZen: u(V3()), uHor: u(V3()), uGlow: u(V3()),
  uCloudSun: u(V3()), uCloudAmb: u(V3()), uStars: u(0), uStarRot: u(new THREE.Matrix3()),
  uMoon: u(V3(0, -1, 0)), uMoonK: u(0),
  uNoise: u(noiseTexture()), uCloudOff: u(new THREE.Vector2()), uCov: u(.55), uJit: u(0),
  uHour: u(12), uWinK: u(.5), uHis: u(0), uDark: u(0), uFogC: u(V3()), uFogD: u(.0003),
  uRand: u(new THREE.Vector4()), uWT: u(0), uWOff: u(new THREE.Vector2()), uWAmp: u(.16), uBody: u(V3()), uFoam: u(0),
  tRefl: u(null), uReflMat: u(new THREE.Matrix4()), uFocal: u(new THREE.Vector2(1, 1)),
  uLampK: u(new THREE.Vector4()), uDeckK: u(0),
  uFarWarm: u(V3()), uRust: u(1), uInvP: u(new THREE.Matrix4()), uCamW: u(new THREE.Matrix4()),
};

export const SKY_GLSL = /* glsl */`
uniform vec3 uSun, uSunCol, uZen, uHor, uGlow, uCloudSun, uCloudAmb;
uniform highp sampler3D uNoise;
uniform vec2 uCloudOff;
uniform float uCov, uJit;
vec3 skyBase(vec3 d){
  float h = max(d.y, 0.);
  vec3 c = mix(uZen, uHor, pow(1. - min(h, 1.), 4.5));
  vec2 hd = normalize(d.xz + 1e-5), hs = normalize(uSun.xz + 1e-5);
  float a = clamp(dot(hd, hs) * .5 + .5, 0., 1.);
  float q = (h - .13) / .09;
  c += uGlow * (pow(a, 5.) * exp(-h * 6.) * .8 + .1 * (1. - a) * (1. - a) * exp(-q * q));
  float m = max(dot(d, uSun), 0.);
  c += uSunCol * (.012 * pow(m, 24.) + .1 * pow(m, 400.));
  return c;
}
float cloudDensity(vec3 p, float detail){
  vec3 q = p; q.xz += uCloudOff;
  float n = texture(uNoise, q / vec3(9400., 3700., 9400.)).r * .62 + texture(uNoise, q / vec3(2700., 1500., 2700.) + .37).r * .38;
  if (detail > .5) n += (texture(uNoise, q / vec3(780., 620., 780.)).r - .5) * .17;
  float hh = (p.y - 1500.) / 900.;
  float prof = smoothstep(0., .22, hh) * (1. - smoothstep(.35, 1., hh));
  return smoothstep(uCov, uCov + .2, n) * prof;
}
// premultiplied colour, alpha
vec4 cloudMarch(vec3 d, int steps, float detail){
  if (d.y < .025) return vec4(0.);
  float t0 = 1500. / d.y, t1 = 2400. / d.y;
  float dt = (t1 - t0) / float(steps), t = t0 + dt * uJit;
  float T = 1.; vec3 C = vec3(0.);
  float m = max(dot(d, uSun), 0.);
  vec3 ls = normalize(vec3(uSun.x, max(uSun.y, .08), uSun.z));
  for (int i = 0; i < steps; i++) {
    vec3 p = d * t;
    float r = cloudDensity(p, detail);
    if (r > .004) {
      float tau = (cloudDensity(p + ls * 130., 0.) * 170. + cloudDensity(p + ls * 380., 0.) * 330.) * .0062;
      float lit = exp(-tau) + .28 * exp(-tau * .22);
      float hh = (p.y - 1500.) / 900.;
      vec3 col = uCloudSun * lit * (.65 + 1.5 * pow(m, 9.)) + uCloudAmb * (.55 + .6 * hh);
      float a = 1. - exp(-r * min(dt, 420.) * .0062);
      C += T * a * col; T *= 1. - a;
    }
    t += dt;
  }
  float far = smoothstep(.025, .16, d.y);
  float al = (1. - T) * far;
  vec3 col = C * far;
  float haze = 1. - exp(-t0 / 21000.);
  return vec4(mix(col, skyBase(d) * al, haze), al);
}
`;
const NOISE_GLSL = /* glsl */`
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float h21(vec2 p){ return h31(vec3(p, 7.13)); }
float vn(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fb(vec3 p){ return vn(p) * .55 + vn(p * 2.13 + 3.7) * .29 + vn(p * 4.41 + 9.1) * .16; }
float winLit(float h, float t){
  float r2 = fract(h * 57.31), r3 = fract(h * 131.7);
  float on = 17.5 + r2 * 2., off = 21. + r3 * 1.5;
  float eve = smoothstep(on, on + .02, t) * (1. - smoothstep(off, off + .02, t));
  if (h < .035) eve = smoothstep(on, on + .02, t);
  float on2 = 5.4 + r3 * 1.5, off2 = 7. + r2 * .5;
  float dawn = smoothstep(on2, on2 + .02, t) * (1. - smoothstep(off2, off2 + .02, t)) * step(r2, .55);
  return step(h, .66) * max(eve, dawn);
}
`;

/* -------------------------------------------------- surface materials */
// KIND: 0 plaster, 1 cobble, 2 boards, 3 roof tile, 4 painted steel, 5 yard concrete, 6 foliage,
//       7 planks, 8 cloth, 9 knit, 10 facade (needs aF), 11 painted hull, 12 far stone, 13 plain/skin
const DETAIL = /* glsl */`
  vec3 P = vLP; vec3 Nn = normalize(vLN + 1e-6); float bH = 0.; float rMul = 1.; vec3 eAdd = vec3(0.);
#if KIND == 0
  { float g1 = fb(P * .5), g2 = fb(P * 3.3);
    float st = fb(vec3(P.x * 2.3, P.y * .2, P.z * 2.3));
    diffuseColor.rgb *= .80 + .38 * g1;
    diffuseColor.rgb *= 1. - .34 * smoothstep(.48, .8, st) * (1. - abs(Nn.y));
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .58, .52), smoothstep(.62, .7, g2) * .6);
    bH = g2 * .007 + vn(P * 31.) * .0016; }
#elif KIND == 1
  { vec2 q = (abs(Nn.y) > .5 ? P.xz : vec2(P.x + P.z, P.y)) / vec2(.19, .15);
    vec2 ci = floor(q); float f1 = 9., f2 = 9.; vec2 id = ci;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 c = ci + vec2(float(i), float(j));
      vec2 o = vec2(h21(c), h21(c + 41.7)) * .55 + .22;
      vec2 r = c + o - q; float d = dot(r, r);
      if (d < f1) { f2 = f1; f1 = d; id = c; } else if (d < f2) f2 = d;
    }
    float e = sqrt(f2) - sqrt(f1);
    diffuseColor.rgb *= mix(.38, 1., smoothstep(.02, .2, e)) * (.68 + .55 * h21(id * 1.7)) * (.75 + .5 * fb(P * .7));
    bH = .017 * smoothstep(0., .32, e) + .002 * vn(P * 45.);
    rMul = mix(1., .62, smoothstep(.45, .7, fb(P * .5 + 4.))); }
#elif KIND == 2
  { float y = P.y / .17; float f = fract(y), row = floor(y);
    float a = P.x + P.z;
    float gr = fb(vec3(a * 1.3, P.y * 34., row * 3.));
    diffuseColor.rgb *= (.72 + .5 * gr) * (.82 + .34 * h21(vec2(row, floor(a / 2.7 + h21(vec2(row, 3.)) * 5.))));
    diffuseColor.rgb *= mix(.35, 1., smoothstep(0., .09, f));
    bH = -.014 * f + .0016 * gr; }
#elif KIND == 3
  { vec2 dn = Nn.xz; dn = length(dn) > .02 ? normalize(dn) : vec2(1., 0.);
    float al = dot(P.xz, dn) / .34, ac = dot(P.xz, vec2(-dn.y, dn.x)) / .21;
    vec2 id = floor(vec2(al, ac));
    diffuseColor.rgb *= (.6 + .7 * h21(id)) * (.72 + .5 * fb(P * .8));
    diffuseColor.rgb *= mix(.45, 1., smoothstep(0., .13, fract(al))) * mix(.6, 1., abs(sin(ac * 3.14159)));
    bH = .035 * abs(sin(ac * 3.14159)) + .02 * fract(al); }
#elif KIND == 4
  { float g = fb(P * 2.1), g2 = fb(vec3(P.x * 5., P.y * 1.1, P.z * 5.) + 11.);
    diffuseColor.rgb *= .88 + .2 * g;
    float ru = smoothstep(.56, .68, g * .55 + g2 * .5) * uRust;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.21, .085, .035) * (.6 + .8 * g2), ru * .85);
    rMul = mix(1., 1.6, ru); bH = .0012 * vn(P * 20.) + ru * .002; }
#elif KIND == 5
  { float g = fb(P * .35), g2 = fb(P * 4.);
    float pud = smoothstep(.60, .64, fb(P * vec3(.33, 1., .33) + 7.)) * step(.7, Nn.y);
    float seam = min(abs(fract(P.x / 4.) - .5), abs(fract(P.z / 4.) - .5));
    diffuseColor.rgb *= (.62 + .62 * g) * (.8 + .4 * g2);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.12, .075, .05), smoothstep(.55, .75, fb(P * .9 + 21.)) * .45);
    diffuseColor.rgb *= mix(.55, 1., smoothstep(0., .008, seam));
    diffuseColor.rgb *= mix(1., .42, pud);
    rMul = mix(1., .36, pud); bH = (g2 * .008 + vn(P * 26.) * .003) * (1. - pud); }
#elif KIND == 6
  { float l = vn(P * 2.3), l2 = vn(P * 7.);
    diffuseColor.rgb *= .38 + .7 * l + .45 * l2; bH = .25 * l + .08 * l2; }
#elif KIND == 7
  { float gr = fb(P * vec3(6., 11., 6.)), g2 = vn(P * 55.);
    diffuseColor.rgb *= .62 + .55 * gr + .16 * g2; bH = .0015 * gr + .0005 * g2; }
#elif KIND == 8
  { float w = vn(P * 130.), g = fb(P * 7.);
    diffuseColor.rgb *= .74 + .3 * g + .18 * w;
    float zip = (1. - smoothstep(.004, .008, abs(P.x))) * step(.02, P.z) * step(.9, P.y);
    diffuseColor.rgb *= 1. - .55 * zip;
    float pocket = 1. - smoothstep(0., .003, abs(max(abs(abs(P.x) - .085) - .045, abs(P.y - 1.29) - .05))) * step(.03, P.z);
    diffuseColor.rgb *= 1. - .45 * pocket;
    float sp = smoothstep(.60, .635, fb(P * 19.)) * smoothstep(.22, .34, abs(P.x)) + smoothstep(.70, .72, fb(P * 31. + 5.)) * step(.02, P.z);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.74, .74, .71), clamp(sp, 0., 1.) * uStain);
    bH = .0011 * w + .004 * g; }
#elif KIND == 9
  { float an = atan(P.x, P.z) * 34.; float rib = abs(sin(an));
    float row = abs(sin(P.y * 520. + sin(an * 2.) * .8));
    diffuseColor.rgb *= .62 + .36 * rib + .12 * row; bH = .0028 * rib + .0007 * row; }
#elif KIND == 10
  { float sd = vF.z;
    diffuseColor.rgb *= .8 + .4 * vn(P * .11);
    if (vF.w > .5) {
      vec2 c = floor(vF.xy), f = fract(vF.xy) - vec2(.5, .53);
      vec2 ws = vec2(.2 + .09 * fract(sd * 3.7), .27 + .06 * fract(sd * 5.1));
      float inW = step(abs(f.x), ws.x) * step(abs(f.y), ws.y);
      float fr = step(abs(f.x), ws.x + .05) * step(abs(f.y), ws.y + .045) - inW;
      float bar = step(abs(f.x), .018);
      float id = h31(vec3(c * 1.31, sd * 91.7));
      float lit = winLit(id, uHour) * inW * (1. - .7 * bar);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.25 + .03, fr);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.035, .045, .055), inW * (1. - bar));
      diffuseColor.rgb *= 1. - .25 * step(fract(vF.y), .05);
      rMul = mix(1., .42, inW);
      vec3 wc = mix(vec3(1., .52, .19), vec3(1., .74, .42), fract(id * 17.));
      eAdd = wc * lit * uWinK * (.5 + .7 * fract(id * 29.));
    }
    eAdd += diffuseColor.rgb * uFarWarm * max(0., Nn.x) ; }
#elif KIND == 11
  { vec2 tuv = (P.xy - vec2(-20., 0.)) / vec2(34., 4.8);
    vec4 tt = texture2D(uPaint, tuv);
    float n1 = fb(P * 1.4), n2 = fb(P * vec3(9., 9., 9.)), n3 = fb(vec3(P.x * 4., P.y * .5, P.z * 4.));
    float hh = uHour + (n2 - .5) * .12;
    float pr = smoothstep(tt.r, tt.r + .02, hh), wh = smoothstep(tt.g, tt.g + .02, hh);
    vec3 rust = mix(vec3(.115, .042, .020), vec3(.33, .145, .062), clamp(n2 * .9 + n1 * .5 - .2, 0., 1.));
    rust = mix(rust, vec3(.43, .45, .43) * (.7 + .4 * n2), smoothstep(.57, .61, n1 * .6 + n2 * .42) * .85);
    rust *= .8 + .5 * n3;
    vec3 prim = vec3(.30, .315, .31) * (.88 + .22 * n1);
    vec3 fin = P.y < .47 ? vec3(.055, .075, .085) : vec3(.80, .795, .765) * (.96 + .06 * n1);
    diffuseColor.rgb = mix(mix(rust, prim, pr), fin, wh);
    float wet = max(pr * (1. - wh) * exp(-max(hh - tt.r, 0.) * 2.2), wh * exp(-max(hh - tt.g, 0.) * 1.6));
    rMul = mix(mix(1.25, .8, max(pr, wh)), .36, wet);
    float sx = abs(fract(P.x / 2.4) - .5) * 2.4, sy = abs(fract((P.y - .3) / 1.32) - .5) * 1.32;
    float sm = min(sx, sy);
    diffuseColor.rgb *= mix(.62, 1., smoothstep(0., .018, sm));
    vec2 rv = vec2(sx < sy ? fract(P.y / .11) - .5 : fract(P.x / .11) - .5, (sm - .05) / .11);
    float riv = 1. - smoothstep(.12, .2, length(rv));
    float den = vn(vec3(P.x * .9, P.y * 1.1, 3.));
    bH = .006 * (1. - smoothstep(0., .022, sm)) + .005 * riv + .03 * den + (1. - max(pr, wh)) * .008 * n2 + .0009 * vn(P * vec3(18., 70., 18.)); }
#elif KIND == 12
  { float g = fb(P * .09), g2 = fb(P * .6);
    diffuseColor.rgb *= (.7 + .5 * g) * (.84 + .3 * g2);
    eAdd += diffuseColor.rgb * uFarWarm * max(0., Nn.x); }
#elif KIND == 13
  { diffuseColor.rgb *= .92 + .16 * vn(P * 60.); bH = .0004 * vn(P * 160.); }
#endif
`;

export function mat(kind, o = {}) {
  const m = new THREE.MeshStandardMaterial({
    roughness: o.rough ?? .85, metalness: o.metal ?? 0, vertexColors: o.vertexColors ?? true,
    side: o.side ?? THREE.FrontSide, color: o.color ?? 0xffffff,
  });
  m.defines = { ...m.defines, KIND: kind };
  const extra = { uPaint: { value: null }, uStain: { value: 0 }, ...(o.uniforms || {}) };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, {
      uHour: U.uHour, uWinK: U.uWinK, uFarWarm: U.uFarWarm, uRust: U.uRust, ...extra,
    });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
varying vec3 vLP; varying vec3 vLN;
#if KIND == 10
attribute vec4 aF; varying vec4 vF;
#endif`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vLP = position; vLN = normal;
#if KIND == 10
vF = aF;
#endif`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vLP; varying vec3 vLN;
#if KIND == 10
varying vec4 vF;
#endif
uniform float uHour, uWinK, uRust, uStain; uniform vec3 uFarWarm; uniform sampler2D uPaint;
${NOISE_GLSL}
vec3 bumpN(vec3 N, vec3 vp, float h){
  vec3 sx = dFdx(vp), sy = dFdy(vp); float hx = dFdx(h), hy = dFdy(h);
  vec3 r1 = cross(sy, N), r2 = cross(N, sx); float det = dot(sx, r1);
  vec3 g = sign(det) * (hx * r1 + hy * r2);
  vec3 r = abs(det) * N - g; float l = length(r);
  return l > 1e-12 ? r / l : N;
}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + DETAIL)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor * rMul, .2, 1.);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = bumpN(normal, -vViewPosition, bH);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += eAdd;');
  };
  m.userData.u = extra;
  return m;
}

// Window panes: sky reflection, dark interior, scheduled light. aF = (u, v, seed, mode)
export function paneMaterial(clear = false) {
  return new THREE.ShaderMaterial({
    uniforms: U, transparent: clear, depthWrite: !clear, side: clear ? THREE.DoubleSide : THREE.FrontSide,
    defines: clear ? { CLEAR: 1 } : {},
    vertexShader: /* glsl */`
      attribute vec4 aF; varying vec4 vF; varying vec3 vW, vN;
      void main(){ vF = aF; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: SKY_GLSL + NOISE_GLSL + /* glsl */`
      varying vec4 vF; varying vec3 vW, vN;
      uniform float uHour, uWinK, uHis, uDark, uFogD, uDeckK; uniform vec4 uLampK; uniform vec3 uFogC;
      void main(){
#ifndef CLEAR
        if (vF.w > 3.5) { // lamp glass
          float on = vF.w < 4.5 ? uLampK.y : uDeckK;
          gl_FragColor = vec4(vec3(.05) * uHor + (vF.w < 4.5 ? vec3(1., .56, .2) : vec3(1., .74, .45)) * on * uWinK * 11., 1.);
          return;
        }
#endif
        vec3 V = cameraPosition - vW; float d = length(V); V /= d;
        vec3 N = normalize(vN); if (dot(N, V) < 0.) N = -N;
        N = normalize(N + (vn(vW * 1.7) - .5) * .03);
        float F = .04 + .96 * pow(1. - clamp(dot(N, V), 0., 1.), 5.);
        vec3 R = reflect(-V, N);
        vec3 sky = R.y > 0. ? skyBase(R) : skyBase(vec3(R.x, .02, R.z)) * .32;
#ifdef CLEAR
        float smear = fb(vec3(vW.z * 3., vW.y * 1.2, 2.)) * .05;
        gl_FragColor = vec4((sky * F + uHor * smear) / max(F + smear, .001), clamp(F * .8 + smear, 0., 1.));
#else
        float lit = vF.w < .5 ? winLit(vF.z, uHour) : vF.w < 1.5 ? uDark : vF.w < 2.5 ? uHis : 0.;
        float cur = smoothstep(.16, .3, abs(vF.x - .5));
        float fold = .8 + .2 * sin(vF.x * 70. + vF.z * 40.);
        vec3 warm = mix(vec3(1., .55, .22), vec3(1., .72, .4), fract(vF.z * 13.));
        vec3 inn = mix(vec3(.014), vec3(.07, .065, .055) * fold * dot(uHor, vec3(.33)) , cur);
        inn += warm * lit * uWinK * mix(1. - .35 * vF.y, .62 * fold, cur);
        vec3 c = inn * (1. - F) + sky * F * .9;
        float f = 1. - exp(-uFogD * uFogD * d * d);
        gl_FragColor = vec4(mix(c, uFogC, f), 1.);
#endif
      }`,
  });
}

export function skyMesh() {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const m = new THREE.ShaderMaterial({
    uniforms: U, depthWrite: false,
    vertexShader: /* glsl */`uniform mat4 uInvP, uCamW; varying vec3 vD;
      void main(){ vec4 v = uInvP * vec4(position.xy, 1., 1.); vD = mat3(uCamW) * (v.xyz / v.w); gl_Position = vec4(position.xy, 1., 1.); }`,
    fragmentShader: SKY_GLSL + NOISE_GLSL + /* glsl */`
      varying vec3 vD; uniform float uStars, uMoonK; uniform mat3 uStarRot; uniform vec3 uMoon;
      void main(){
        vec3 d = normalize(vD); if (d.y < 0.) d = normalize(vec3(d.x, 0., d.z));
        vec3 c = skyBase(d);
        float m = dot(d, uSun);
        c += min(uSunCol, vec3(6.)) * 9. * smoothstep(.99996, .99998, m);
        if (uStars > .001) {
          vec3 s = uStarRot * d * 170.; vec3 id = floor(s); float h = h31(id);
          if (h > .955) { vec3 o = vec3(h31(id + 3.1), h31(id + 5.7), h31(id + 9.3)) * .6 + .2;
            float r = length(fract(s) - o);
            c += uStars * vec3(.9, .95, 1.1) * exp(-r * r * 90.) * pow(fract(h * 91.), 3.) * smoothstep(.02, .2, d.y); }
        }
        if (uMoonK > .001) {
          vec3 mr = normalize(cross(vec3(0,1,0), uMoon)), mu = cross(uMoon, mr);
          vec2 q = vec2(dot(d, mr), dot(d, mu)) / .0078; float r2 = dot(q, q);
          if (dot(d, uMoon) > 0.) {
            if (r2 < 1.) { vec3 n = vec3(q, sqrt(1. - r2)); float l = max(0., dot(n, normalize(vec3(-.45, -.62, .28))));
              c += uMoonK * vec3(1., .93, .8) * (l * .75 + .015) * (.8 + .3 * fb(n * 3.)); }
            c += uMoonK * vec3(.5, .55, .7) * .035 * exp(-sqrt(r2) * .22);
          }
        }
        vec4 cl = cloudMarch(d, 11, 1.);
        c = c * (1. - cl.a) + cl.rgb;
        gl_FragColor = vec4(c, 1.);
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = 1000; mesh.userData.noReflect = true;
  return mesh;
}

export function waterMesh() {
  const g = new THREE.PlaneGeometry(16000, 16000); g.rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: /* glsl */`uniform mat4 uReflMat; varying vec3 vW; varying vec4 vR;
      void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vR = uReflMat * w; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: SKY_GLSL + /* glsl */`
      varying vec3 vW; varying vec4 vR;
      uniform sampler2D tRefl; uniform vec2 uWOff, uFocal; uniform vec4 uRand; uniform float uWT, uWAmp, uFogD, uFoam; uniform vec3 uBody, uFogC;
      vec2 T(vec2 p, float t){ return vec2(texture(uNoise, vec3(p, t)).r, texture(uNoise, vec3(p.yx + .41, t + .53)).r) - .5; }
      void main(){
        vec3 V = cameraPosition - vW; float d = length(V); V /= d;
        vec2 p = vW.xz + uWOff;
        float k1 = exp(-d / 900.), k2 = exp(-d / 170.), k3 = exp(-d / 45.);
        vec2 s = T(p / 67., uWT * .011) * k1 + T(p / 18.3, uWT * .027) * .9 * k2 + T(p / 5.1, uWT * .061) * .8 * k3 + T(p / 1.4, uWT * .11) * .5 * k3;
        s = s * uWAmp + uRand.xy * uWAmp * .2 * (1.3 - .7 * k2);
        vec3 N = normalize(vec3(-s.x, 1., -s.y));
        float F = min(.02 + .98 * pow(1. - clamp(dot(N, V), 0., 1.), 5.), .86);
        vec3 R = reflect(-V, N); R.y = abs(R.y) + .012; R = normalize(R);
        vec3 sky = skyBase(R); vec4 cl = cloudMarch(R, 4, 0.); sky = sky * (1. - cl.a) + cl.rgb;
        vec2 vd = normalize(V.xz + 1e-5);
        float al = dot(s, vd), la = dot(s, vec2(-vd.y, vd.x));
        vec2 uv = vR.xy / vR.w + vec2(la * (2. * V.y + .12), al * 1.7) * uFocal;
        vec4 rf = texture2D(tRefl, clamp(uv, .003, .997));
        float in01 = step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
        vec3 refl = mix(sky, min(rf.rgb, vec3(20.)), rf.a * in01);
        vec3 c = mix(uBody, refl, F);
        c += uSunCol * pow(max(dot(R, uSun), 0.), 500.) * .9 * F * (1. - rf.a * in01);
        float band = texture(uNoise, vec3(p / 260., .2)).r;
        c *= .86 + .28 * band;
        if (uFoam > 0.) {
          float n = texture(uNoise, vec3(p.x / 21., p.y / 5., uWT * .03)).r * .6 + texture(uNoise, vec3(p.x / 6., p.y / 2.2, uWT * .05)).r * .4;
          float w = smoothstep(.55, .8, n) * exp(-max(vW.z - 3., 0.) / 9.) * uFoam;
          c = mix(c, (uHor + uGlow * .1 + uSunCol * .05) * .75, w * .8);
        }
        float f = 1. - exp(-uFogD * uFogD * d * d);
        gl_FragColor = vec4(mix(c, uFogC, f), 1.);
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.userData.noReflect = true;
  return mesh;
}

/* ------------------------------------------------------------ builder */
const colCache = new Map();
const C = c => {
  if (Array.isArray(c)) return c;
  if (!colCache.has(c)) { const k = new THREE.Color(c); colCache.set(c, [k.r, k.g, k.b]); }
  return colCache.get(c);
};
const YUP = V3(0, 1, 0);
export class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.f = []; this.i = []; }
  geo(g, m, col, ex = [0, 0, 0, 0]) {
    const P = g.attributes.position, N = g.attributes.normal, base = this.p.length / 3, c = C(col);
    const nm = new THREE.Matrix3().getNormalMatrix(m), v = V3();
    for (let k = 0; k < P.count; k++) {
      v.fromBufferAttribute(P, k).applyMatrix4(m); this.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(N, k).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z);
      this.c.push(c[0], c[1], c[2]); this.f.push(ex[0], ex[1], ex[2], ex[3]);
    }
    if (g.index) for (let k = 0; k < g.index.count; k++) this.i.push(base + g.index.getX(k));
    else for (let k = 0; k < P.count; k++) this.i.push(base + k);
    return this;
  }
  box(x, y, z, w, h, d, col, ry = 0, rx = 0, rz = 0) {
    const m = new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V3(w, h, d));
    return this.geo(BOX, m, col);
  }
  // box given by its min/max corners
  span(x0, y0, z0, x1, y1, z1, col) {
    return this.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), col);
  }
  cyl(a, b, r0, r1, col, seg = 8) {
    const d = V3().subVectors(b, a), L = d.length();
    const g = new THREE.CylinderGeometry(r1, r0, L, seg);
    const m = new THREE.Matrix4().compose(V3().addVectors(a, b).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(YUP, d.divideScalar(L)), V3(1, 1, 1));
    return this.geo(g, m, col);
  }
  tube(pts, r, col, seg = 6) { for (let i = 1; i < pts.length; i++) this.cyl(pts[i - 1], pts[i], r, r, col, seg); return this; }
  sph(x, y, z, rx, ry, rz, col, half = false, ws = 20, hs = 12) {
    const g = new THREE.SphereGeometry(1, ws, half ? Math.ceil(hs / 2) : hs, 0, Math.PI * 2, 0, half ? Math.PI / 2 : Math.PI);
    return this.geo(g, new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion(), V3(rx, ry, rz)), col);
  }
  quad(a, b, c, d, col, ex) { // counter-clockwise from outside; ex = four [u,v,seed,mode]
    const n = V3().crossVectors(V3().subVectors(b, a), V3().subVectors(d, a)).normalize(), k = C(col), base = this.p.length / 3;
    [a, b, c, d].forEach((v, j) => {
      this.p.push(v.x, v.y, v.z); this.n.push(n.x, n.y, n.z); this.c.push(k[0], k[1], k[2]);
      const e = ex ? ex[j] : [0, 0, 0, 0]; this.f.push(e[0], e[1], e[2], e[3]);
    });
    this.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
    return this;
  }
  tri(a, b, c, col) { return this.quad(a, b, c, V3().lerpVectors(c, a, .5), col); }
  // building with window cells for the facade material
  house(x, y0, z, w, h, d, ry, col, seed, floors) {
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const q = (lx, y, lz) => V3(x + lx * cs + lz * sn, y, z - lx * sn + lz * cs);
    const co = [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]];
    for (let k = 0; k < 4; k++) {
      const a = co[k], b = co[(k + 1) % 4], n = Math.max(1, Math.round((k % 2 ? d : w) / 2.5)), s = seed + k * .137;
      this.quad(q(a[0], y0, a[1]), q(b[0], y0, b[1]), q(b[0], y0 + h, b[1]), q(a[0], y0 + h, a[1]), col,
        [[0, 0, s, 1], [n, 0, s, 1], [n, floors, s, 1], [0, floors, s, 1]]);
    }
    this.quad(q(-w / 2, y0 + h, d / 2), q(w / 2, y0 + h, d / 2), q(w / 2, y0 + h, -d / 2), q(-w / 2, y0 + h, -d / 2), 0x77706a);
    return this;
  }
  hip(x, y, z, w, d, h, ry, col) {
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const q = (lx, yy, lz) => V3(x + lx * cs + lz * sn, y + yy, z - lx * sn + lz * cs);
    const a = w / 2, b = d / 2, long = w >= d, r = long ? a - b * .9 : b - a * .9;
    const r0 = long ? q(-r, h, 0) : q(0, h, r), r1 = long ? q(r, h, 0) : q(0, h, -r);
    const c0 = q(-a, 0, b), c1 = q(a, 0, b), c2 = q(a, 0, -b), c3 = q(-a, 0, -b);
    if (long) { this.quad(c0, c1, r1, r0, col); this.quad(c2, c3, r0, r1, col); this.tri(c1, c2, r1, col); this.tri(c3, c0, r0, col); }
    else { this.quad(c1, c2, r1, r0, col); this.quad(c3, c0, r0, r1, col); this.tri(c0, c1, r0, col); this.tri(c2, c3, r1, col); }
    return this;
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.p), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.n), 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.c), 3));
    g.setAttribute('aF', new THREE.BufferAttribute(new Float32Array(this.f), 4));
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(this.i), 1));
    return g;
  }
  mesh(material, cast = true, receive = true) {
    const m = new THREE.Mesh(this.geometry(), material);
    m.castShadow = cast; m.receiveShadow = receive;
    return m;
  }
}
const BOX = new THREE.BoxGeometry(1, 1, 1);

// A set of builders keyed by surface; group() turns the non-empty ones into meshes.
export const MATS = {
  plaster: mat(0), cobble: mat(1), boards: mat(2, { rough: .75 }), tile: mat(3, { rough: .8 }),
  steel: mat(4, { rough: .5 }), clean: mat(13, { rough: .42 }), ground: mat(5, { rough: .9 }), leaf: mat(6, { rough: .8 }),
  plank: mat(7, { rough: .6 }), facade: mat(10, { rough: .85 }), far: mat(12, { rough: .85 }), pane: paneMaterial(false), glass: paneMaterial(true),
};
export class Kit {
  constructor() { for (const k in MATS) this[k] = new Builder(); }
  group(noShadow = false) {
    const g = new THREE.Group();
    for (const k in MATS) {
      if (!this[k].i.length) continue;
      const cast = !noShadow && k !== 'pane' && k !== 'glass';
      const m = this[k].mesh(MATS[k], cast, true);
      if (k === 'glass') m.renderOrder = 5;
      g.add(m);
    }
    return g;
  }
}
