// All GLSL for the film. Lighting is evaluated for ONE sun position and ONE sky
// direction per pass; main.js averages hundreds of passes per frame, which gives
// true soft shadows, sky occlusion, depth of field, motion blur and antialiasing.

// KIND: 0 table, 1 cup, 2 coffee, 3 handle, 4 letter, 5 drop

const LIQUID = /* glsl */`
uniform float uTime;     // seconds
uniform float uImpact;   // seconds since the drop landed
const float COFFEE_R = .785;

float ringWave(float r, float u){
  float w = .07 + .05*u;
  float f = r - .42*u;
  return .0032 * exp(-f*f/(w*w)) * exp(-.55*u) / sqrt(.25 + 2.*r) * cos(52.*(r - .47*u));
}
float liquidH(vec2 p){
  float r = length(p);
  float h = .0005*sin(p.x*7. + uTime*1.3) * sin(p.y*6. - uTime*1.1);
  float u = uImpact;
  if (u > 0. && u < 7.) {
    float on = smoothstep(0., .12, u);
    h += on * (ringWave(r, u) + .45*ringWave(2.*COFFEE_R - r, u));       // ring + its echo off the wall
    h -= .085 * exp(-r*r/.0042) * exp(-3.2*u) * sin(8.5*u);              // crater, then a small jet
  }
  h += .012 * exp(min((r - COFFEE_R)/.018, 0.));                         // meniscus
  return h;
}
`;

export const sceneVert = /* glsl */`
out vec3 vW; out vec3 vN; out vec3 vL;
${LIQUID}
void main(){
  vec3 p = position;
  #if KIND == 2
    p.y += liquidH(p.xz);
  #endif
  vL = p;
  vN = mat3(modelMatrix) * normal;
  vec4 w = modelMatrix * vec4(p, 1.);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const sceneFrag = /* glsl */`
precision highp sampler2D;
in vec3 vW; in vec3 vN; in vec3 vL;
layout(location = 0) out vec4 oLit;
layout(location = 1) out vec4 oFlat;

uniform vec3 uCam;
uniform vec3 uFlat;
uniform sampler2D uSunMap, uSkyMap;
uniform vec3 uShC; uniform float uShR;
uniform vec3 uSunR, uSunU, uSunD, uSunC;
uniform vec3 uSkyR, uSkyU, uSkyD, uSkyC;
uniform vec3 uSunF, uSunS;          // horizontal sun heading and its right-hand side
uniform float uSunTan, uGobo; uniform vec2 uGoboJ;
uniform vec3 uWinF, uWinR;          // window heading for reflections
uniform float uTwist[64];
uniform float uBub;
${LIQUID}

const vec3 TABLE = vec3(.584, .672, .716);
const vec3 RED   = vec3(.687, .032, .0137);

// ---------- noise ----------
float h21(vec2 p){
  uvec2 q = uvec2(ivec2(floor(p)) + 40000);
  uint n = (q.x*1597334677u) ^ (q.y*3812015801u);
  n = (n ^ (n >> 15u)) * 2654435769u;
  n = (n ^ (n >> 13u)) * 3266489917u;
  n ^= n >> 16u;
  return float(n >> 8u) / 16777216.;
}
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*f*(f*(f*6. - 15.) + 10.);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x),
             mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){
  float a = .5, s = 0.;
  for (int i = 0; i < 5; i++) { s += a*vnoise(p); p = mat2(.8,-.6,.6,.8)*p*2.03 + 17.3; a *= .5; }
  return s / .96875;
}

// ---------- light ----------
float shadowAt(sampler2D m, vec3 P, vec3 N, vec3 R, vec3 U, vec3 D){
  vec3 q = P + N*.012 - uShC;
  vec2 uv = vec2(dot(q, R), dot(q, U)) / uShR;
  if (max(abs(uv.x), abs(uv.y)) > .999) return 1.;
  float s = texture(m, uv*.5 + .5).r;
  return s > dot(q, D) + 100. + .008 ? 0. : 1.;
}
// window frame thrown on to the table by the sun
float goboAt(vec3 P){
  float u = dot(P, uSunS) + uGoboJ.x;
  float v = dot(P, uSunF)*uSunTan - P.y + .5 + uGoboJ.y;
  float a = abs(fract(u/3.2 + .5) - .5)*3.2;
  float b = abs(fract(v/2.6 + .5) - .5)*2.6;
  float m = (1. - smoothstep(1.44, 1.50, a)) * (1. - smoothstep(1.15, 1.21, b));
  m *= (1. - smoothstep(4.7, 4.8, abs(u))) * (1. - smoothstep(3.8, 3.9, abs(v)));
  return mix(1., m, uGobo);
}
float gSun;   // sun visibility, kept for the highlight
vec3 diffuseAt(vec3 P, vec3 N){
  gSun = shadowAt(uSunMap, P, N, uSunR, uSunU, uSunD) * goboAt(P);
  float sky = shadowAt(uSkyMap, P, N, uSkyR, uSkyU, uSkyD);
  vec3 L = uSunC * max(dot(N, uSunD), 0.) * gSun;
  L += uSkyC * 2. * max(dot(N, uSkyD), 0.) * sky;
  L += TABLE * .55 * (.5 - .5*N.y) * mix(.3, 1., smoothstep(0., .6, P.y));  // bounce off the table
  return L;
}

// ---------- the room, as seen in reflections ----------
float boxe(float x, float a, float b, float e){
  return smoothstep(a - e, a + e, x) * (1. - smoothstep(b - e, b + e, x));
}
vec3 envAt(vec3 d, float ro){
  vec3 c = mix(vec3(.46,.50,.54), vec3(.30,.32,.35), smoothstep(0., .9, d.y));
  c = mix(TABLE*.7, c, smoothstep(-.08 - ro, .04 + ro, d.y));
  float w = dot(d, uWinF);
  if (w > .05) {
    float u = dot(d, uWinR)/w, v = d.y/w, e = .008 + ro;
    float m = boxe(u, -.19, .19, e) * boxe(v, .46, .78, e);
    float k = max(0., 1. - ro*12.);
    m *= 1. - k*boxe(u, -.016, .016, .004);
    m *= 1. - k*boxe(v, .604, .634, .004);
    c += vec3(.92,.98,1.05) * 14. * m * mix(.72, 1.1, smoothstep(.46, .78, v));
    c += vec3(.5,.53,.56) * exp(-3.*(u*u + (v-.62)*(v-.62)));
  }
  return c;
}
// reflection from inside the cup: rays that do not clear the rim see porcelain
vec3 innerEnv(vec3 P, vec3 R, float ro){
  vec3 e = envAt(R, ro);
  float a = dot(R.xz, R.xz);
  if (a < 1e-5) return e;
  const float RW = .88;
  float b = dot(P.xz, R.xz), c = dot(P.xz, P.xz) - RW*RW;
  float t = (-b + sqrt(max(b*b - a*c, 0.)))/a;
  vec2 hit = P.xz + t*R.xz;
  float y = P.y + t*R.y;
  vec3 wn = normalize(vec3(-hit.x, .35*RW, -hit.y));
  vec3 wall = .8*(vec3(.34,.37,.40) + uSunC*max(dot(wn, uSunD), 0.)*smoothstep(.85, 1.1, y)*.8);
  return mix(wall, e, smoothstep(1.11, 1.15, y));
}
float fres(float f0, float nv){ return f0 + (1. - f0)*pow(clamp(1. - nv, 0., 1.), 5.); }
vec3 sunSpec(vec3 N, vec3 V, float rough, float f0){
  float nl = max(dot(N, uSunD), 0.);
  vec3 H = normalize(uSunD + V);
  float nh = max(dot(N, H), 0.), a2 = rough*rough*rough*rough;
  float d = nh*nh*(a2 - 1.) + 1.;
  float D = a2/(d*d);
  return uSunC * gSun * nl * min(D*fres(f0, max(dot(V, H), 0.))*.25, 10.);
}

// ---------- coffee ----------
float twistAt(float r){
  float x = clamp(r/COFFEE_R*64. - .5, 0., 62.999);
  int i = int(x);
  return mix(uTwist[i], uTwist[i + 1], fract(x));
}
// domed bubbles: xy tilt, z rim, w inside
vec4 bubbles(vec2 p, float dens){
  vec2 c = floor(p); vec4 o = vec4(0.);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = c + vec2(float(i), float(j));
    if (h21(g) > dens) continue;
    vec2 q = g + .5 + .35*(vec2(h21(g + 71.), h21(g + 133.)) - .5);
    float s = h21(g + 211.);
    float R = .12 + .33*s*s;
    vec2 d = (p - q)/R; float l = length(d);
    if (l < 1.) o = vec4(d*l, smoothstep(.7, 1., l), 1.);
  }
  return o;
}

void main(){
  vec3 N = normalize(vN);
  vec3 V = normalize(uCam - vW);
  vec3 col;

#if KIND == 0
  // painted wood
  float grain = fbm(vec2(vW.x*.55, vW.z*13.) + 5.);
  float broad = fbm(vW.xz*.45 + 31.);
  vec3 alb = TABLE * (1. + (grain - .5)*.075 + (broad - .5)*.06);
  float dist = length(vW.xz);
  float room = mix(1., .5, smoothstep(5., 22., dist));
  N = normalize(vec3((broad - .5)*.01, 1., (grain - .5)*.05));
  col = alb * diffuseAt(vW, vec3(0,1,0)) * room;
  col += envAt(reflect(-V, N), .35) * fres(.03, max(dot(N, V), 0.)) * .45 * room;

#elif KIND == 1
  // glazed porcelain
  bool inside = dot(N.xz, vW.xz) < 0. && vL.y > .7;
  vec2 gp = vec2(atan(vL.x, vL.z)*3., vL.y*4.);
  vec3 wob = vec3(vnoise(vL.xy*5. + vL.z*3.), vnoise(vL.yz*5. + 9.), vnoise(vL.zx*5. + 23.)) - .5;
  vec3 Ns = normalize(N + wob*.03);
  float foot = 1. - smoothstep(.035, .055, vL.y);
  vec3 alb = mix(vec3(.83,.845,.84), vec3(.66,.60,.52)*(.9 + .2*vnoise(gp*30.)), foot);
  vec3 L = diffuseAt(vW, N);
  if (inside) L += vec3(.17,.165,.155);
  else {
    vec3 hd = vL - vec3(0., .68, -.98);
    L += RED*.16*exp(-dot(hd, hd)/.09);
  }
  float F = fres(.04, max(dot(Ns, V), 0.)) * (1. - foot);
  vec3 R = reflect(-V, Ns);
  vec3 e = inside ? innerEnv(vW, R, .012) : envAt(R, .012);
  col = alb*L*(1. - F) + F*e + sunSpec(Ns, V, .2, .04)*(1. - foot);

#elif KIND == 2
  float r = length(vW.xz);
  const float E = .002;
  vec2 g = vec2(liquidH(vW.xz + vec2(E,0)) - liquidH(vW.xz - vec2(E,0)),
                liquidH(vW.xz + vec2(0,E)) - liquidH(vW.xz - vec2(0,E)))/(2.*E);
  N = normalize(vec3(-g.x, 1., -g.y));
  // follow the liquid back to where it started
  float an = twistAt(r), ca = cos(an), sa = sin(an);
  vec2 p = vec2(vW.x, -vW.z);
  vec2 q = vec2(p.x*ca - p.y*sa, p.x*sa + p.y*ca);
  vec2 wq = vec2(fbm(q*2.3 + 3.), fbm(q*2.3 + 41.)) - .5;
  float f = fbm(q*2.7 + wq*2.6 + 11.);
  float f2 = fbm(q*4.6 + wq*4. + 67.);
  float m = smoothstep(.46, .63, f + .17*smoothstep(.52, .78, r) - .09*exp(-r*r/.06));
  m = max(m, .5*(1. - smoothstep(0., .035, abs(f2 - .5)))*smoothstep(.1, .5, r));
  float fine = fbm(q*38.);
  vec3 dark = vec3(.023,.0086,.006);
  vec3 crema = mix(vec3(.20,.080,.024), vec3(.46,.235,.095), smoothstep(.3, .75, .55*f2 + .45*fine));
  vec3 alb = mix(dark, crema, m*(.72 + .28*fine));
  // foam, only legible in the macro
  vec4 b1 = bubbles(q*30., .20 + .45*m), b2 = bubbles(q*72. + 9., .25 + .6*m);
  float foam = uBub*smoothstep(.12, .5, m);
  vec2 tilt = b1.xy*b1.w*.55 + b2.xy*b2.w*.4*(1. - b1.w);
  alb *= 1. - foam*(.38*b1.z*b1.w + .30*b2.z*b2.w);
  alb += foam*vec3(.05,.028,.012)*b1.w*(1. - b1.z);
  vec3 Nb = normalize(N + foam*vec3(tilt.x, 0., -tilt.y)*.55);
  vec3 L = diffuseAt(vW, normalize(mix(N, Nb, .6))) + vec3(.10,.095,.085);
  float F = fres(.022, max(dot(Nb, V), 0.));
  vec3 R = reflect(-V, Nb); R.y = abs(R.y);
  float gl = mix(1., mix(.62, .4, 1. - uBub), m);
  col = alb*L*(1. - F) + F*gl*innerEnv(vW, R, .004 + .05*m);
  col += sunSpec(Nb, V, .22, .022)*gl;

#elif KIND == 5
  vec3 L = diffuseAt(vW, N);
  float nv = max(dot(N, V), 0.);
  col = vec3(.06,.022,.010)*L + vec3(.22,.075,.018)*pow(1. - nv, 2.)*.7;
  col += fres(.022, nv)*envAt(reflect(-V, N), .01) + sunSpec(N, V, .2, .022);

#else
  // glazed handle and satin letters
  #if KIND == 3
    vec3 alb = RED; const float RO = .015; const float SR = .22;
  #else
    vec3 alb = vec3(.0070,.0180,.0242)*1.25; const float RO = .09; const float SR = .36;
  #endif
  vec3 wob = vec3(vnoise(vL.xy*7.), vnoise(vL.yz*7. + 9.), vnoise(vL.zx*7. + 23.)) - .5;
  vec3 Ns = normalize(N + wob*.025);
  vec3 L = diffuseAt(vW, N);
  float F = fres(.04, max(dot(Ns, V), 0.));
  float ao = mix(.35, 1., smoothstep(0., .25, vW.y));
  col = alb*L*(1. - F) + F*envAt(reflect(-V, Ns), RO)*ao + sunSpec(Ns, V, SR, .04);
#endif

  oLit = vec4(clamp(col, 0., 12.), 1.);
  oFlat = vec4(uFlat, 1.);
}
`;

// Shadow pass: writes distance towards the light, 0 = nothing there.
export const shadowVert = /* glsl */`
uniform vec3 uLR, uLU, uLD, uShC; uniform float uShR;
out float vD;
void main(){
  vec3 q = (modelMatrix * vec4(position, 1.)).xyz - uShC;
  float d = dot(q, uLD);
  vD = d + 100.;
  gl_Position = vec4(dot(q, uLR)/uShR, dot(q, uLU)/uShR, -d/(uShR*1.6), 1.);
}
`;
export const shadowFrag = /* glsl */`
in float vD;
layout(location = 0) out vec4 o;
void main(){ o = vec4(vD, 0., 0., 1.); }
`;

export const quadVert = /* glsl */`
void main(){ gl_Position = vec4(position.xy, 0., 1.); }
`;
export const accumFrag = /* glsl */`
precision highp sampler2D;
uniform sampler2D uA0, uA1, uS0, uS1; uniform float uKeep;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  o0 = texelFetch(uS0, p, 0); o1 = texelFetch(uS1, p, 0);
  if (uKeep > .5) { o0 += texelFetch(uA0, p, 0); o1 += texelFetch(uA1, p, 0); }
}
`;
export const finalFrag = /* glsl */`
precision highp sampler2D;
uniform sampler2D uA0, uA1; uniform float uInvN, uK, uFrame;
layout(location = 0) out vec4 o;
vec3 oetf(vec3 c){
  c = clamp(c, 0., 1.);
  return mix(c*12.92, 1.055*pow(max(c, vec3(1e-6)), vec3(1./2.4)) - .055, step(vec3(.0031308), c));
}
float hash(uvec3 v){
  v = v*1664525u + 1013904223u;
  v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y;
  v ^= v >> 16u;
  v.x += v.y*v.z;
  return float(v.x >> 8u)/16777216.;
}
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec3 fl = oetf(texelFetch(uA1, p, 0).rgb*uInvN);
  if (uK >= 1.) { o = vec4(fl, 1.); return; }
  vec3 c = texelFetch(uA0, p, 0).rgb*uInvN;
  // straight through the mid-tones, soft shoulder above .6
  vec3 sh = .6 + .4*(1. - exp(-(max(c, vec3(.6)) - .6)/.4));
  c = oetf(mix(c, sh, step(vec3(.6), c)));
  vec2 v = (gl_FragCoord.xy/vec2(1920., 1080.) - .5)*2.;
  c *= 1. - .055*smoothstep(.5, 2., dot(v, v));
  uvec3 s = uvec3(uvec2(p), uint(uFrame));
  float g = hash(s) + hash(s + uvec3(0u, 0u, 1000u)) - 1.;
  o = vec4(mix(c + g*.011, fl, uK), 1.);
}
`;
