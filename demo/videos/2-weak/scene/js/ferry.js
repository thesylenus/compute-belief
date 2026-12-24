// Shots 2 and 4: at the ferry rail, with the old city to the west.
// Scene axes: -Z = west, +X = north. The ferry stays put and the world slides past.
import * as THREE from 'three';
import { Builder, WindowSet, worldMat, makeCrowd, makeGulls, setLens, rng, hash, smooth, lerp, mod, noise1, ridge, NOISE } from './util.js';
import { Env } from './env.js';
import { makeWorker, stand, toLocal } from './worker.js';

const WY = -4, SHORE = -560;

export function makeFerry() {
  const scene = new THREE.Scene();
  const env = new Env(scene, {
    enu: (E, N, U) => new THREE.Vector3(N, U, E), moon: [-.4, .8, .6], target: [0, 1, 0], size: 6, dist: 40, fog: .00072, cloudScale: .8
  });
  const world = new THREE.Group(); scene.add(world);
  const ferry = new THREE.Group(); scene.add(ferry);
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, .3, 5000);
  camera.position.set(0, 1.45, 6.5); ferry.add(camera);
  const r = rng(1453);

  // ================================================= the old city
  const cityMat = worldMat('wear', .03), monMat = worldMat('wear', .05), treeMat = worldMat('wear', .12);
  const B = new Builder(), T = new Builder(), M = new Builder(), W = new WindowSet();
  const hill = x => 33 * smooth(640, 470, x) * (.72 + .28 * smooth(-700, -250, x)) + 5 * (noise1(x * .012) - .5);
  const yT = (x, d) => WY + 5 * smooth(650, 600, x) + hill(x) * smooth(4, 150, d) + 1.5 * noise1(x * .05 + d * .03) * smooth(4, 40, d);
  {
    const nx = 90, nd = 14, x0 = -1150, dx = 20, dd = 28, P = [], C = [], I = [];
    const g1 = new THREE.Color('#5f7048'), g2 = new THREE.Color('#8a8260'), c = new THREE.Color();
    for (let i = 0; i <= nx; i++) for (let k = 0; k <= nd; k++) {
      const x = x0 + i * dx, d = k * dd; P.push(x, yT(x, d), SHORE - d);
      c.lerpColors(g1, g2, noise1(x * .03 + k * 1.7)); C.push(c.r, c.g, c.b);
      if (i < nx && k < nd) { const a = i * (nd + 1) + k, b = a + nd + 1; I.push(a, b, b + 1, a, b + 1, a + 1); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
    g.setIndex(I); g.computeVertexNormals(); world.add(new THREE.Mesh(g, treeMat));
  }
  // sea wall
  B.box(-275, WY + 4, SHORE + 1, 1750, 8, 5, '#b7a482');
  for (let x = -1130; x < 600; x += 46) B.box(x, WY + 6, SHORE + 3, 9, 12, 8, '#a99672');
  B.box(-275, WY + .6, SHORE + 9, 1750, 1.2, 12, '#8d8878');
  const cols = ['#d9c2a0', '#c69a7e', '#b4bcae', '#dccfac', '#c08f78', '#a9b3ba', '#e2d6c0'];
  for (let i = 0; i < 620; i++) {
    const x = -1100 + r() * 1660, park = smooth(150, 230, x); if (r() < park * .88) continue;
    const d = 14 + r() * 98, w = 9 + r() * 9, h = 8 + r() * 8, dp = 9 + r() * 5, y = yT(x, d), z = SHORE - d;
    B.box(x, y + h / 2 - 2, z, w, h + 4, dp, cols[Math.floor(r() * 7)]);
    B.gable(x, y + h, z, w + .8, 3, dp + .8, r() < .8 ? '#B4553A' : '#9b5b45', { ry: r() < .45 ? 0 : Math.PI / 2 });
    const n = 2 + Math.floor(w / 6);
    for (let a = 0; a < n; a++) for (let f = 0; f < 2; f++) {
      const on = r() < .62 ? 18.55 + Math.pow(r(), .8) * .7 : 98;
      W.quad(x + (a - (n - 1) / 2) * w / n, y + h - 2.6 - f * 3.6, z + dp / 2 + .25, '+z', 1.5, 2.1, [0, 0, on, 99], r());
    }
  }
  for (let i = 0; i < 760; i++) {
    const inPark = r() < .55, x = inPark ? 170 + r() * 420 : -1120 + r() * 1700, d = 8 + r() * 105, y = yT(x, d), z = SHORE - d, s = .7 + r() * .7;
    const c = ['#3f5a38', '#4d6a3e', '#38523a', '#5c7344'][Math.floor(r() * 4)];
    if (r() < .3) T.cyl([x, y - 1, z], [x, y + 17 * s, z], 2.4 * s, '#2f4a34', 7, .3); else T.ball(x, y + 5 * s, z, 6 * s, 5.4 * s, 6 * s, c, 8);
  }
  const lead = '#75818a', gold = '#c9a550';
  function minaret(x, y, z, R, H, balc, c) {
    M.box(x, y + H * .09, z, R * 2.5, H * .22, R * 2.5, c); M.tube(x, y + H * .18, z, R, H * .62, c, 12, R * .86);
    for (const b of balc) { M.tube(x, y + H * b, z, R * .95, H * .025, c, 12, R * 1.75); M.tube(x, y + H * b + H * .025, z, R * 1.75, H * .018, '#eee6d4', 12); }
    M.tube(x, y + H * .8, z, R * 1.08, H * .17, '#5d6a76', 12, .05); M.tube(x, y + H * .96, z, .22, H * .05, gold, 5, .08);
  }
  const winRing = (x, y, z, R, n, w, h) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; M.box(x + Math.sin(a) * R, y, z + Math.cos(a) * R, w, h, .8, '#4d4a48', { ry: a }); } };
  function sultanahmet(x, z, k = 1, six = true) { // Blue Mosque: a cascade of domes
    const y = yT(x, SHORE - z) - 2, c = '#c9c6bb', b = (a, h0, e, w, h, d) => M.box(x + a * k, y + (h0 + h / 2) * k, z + e * k, w * k, h * k, d * k, c);
    const dm = (a, h0, e, R, h) => { M.tube(x + a * k, y + (h0 - 2.4) * k, z + e * k, R * 1.03 * k, 2.6 * k, c, 24); M.dome(x + a * k, y + h0 * k, z + e * k, R * k, h * k, lead, 24); };
    b(0, 0, 0, 66, 19, 60); b(0, 19, 0, 46, 7, 44); b(0, 26, 0, 30, 5, 30);
    dm(0, 34, 0, 13, 10.5); winRing(x, y + 32.6 * k, z, 13.5 * k, 20, 1.5 * k, 2.2 * k);
    for (const [a, e] of [[0, 17], [0, -17], [18, 0], [-18, 0]]) dm(a, 26.5, e, 10.5, 7.5);
    for (const a of [-1, 1]) for (const e of [-1, 1]) { dm(a * 24, 21.5, e * 22, 5.4, 4.6); M.tube(x + a * 15 * k, y + 26 * k, z + e * 15 * k, 2.3 * k, 8 * k, c, 10); M.dome(x + a * 15 * k, y + 34 * k, z + e * 15 * k, 2.5 * k, 2.6 * k, lead, 10); }
    M.tube(x, y + 44 * k, z, .35 * k, 4 * k, gold, 6, .1);
    for (let i = 0; i < 9; i++) for (const h of [6, 13]) M.box(x + (i - 4) * 6.8 * k, y + h * k, z + 30.1 * k, 2 * k, 3.6 * k, .5 * k, '#57534f');
    for (const a of [-1, 1]) { minaret(x + a * 37 * k, y, z + 28 * k, 1.9 * k, 66 * k, [.42, .56, .7], c); minaret(x + a * 37 * k, y, z - 30 * k, 1.9 * k, 66 * k, [.42, .56, .7], c); if (six) minaret(x + a * 62 * k, y, z - 60 * k, 1.7 * k, 57 * k, [.5, .68], c); }
  }
  function hagiaSophia(x, z) { // broad shallow dome, heavy buttresses, four unmatched minarets
    const y = yT(x, SHORE - z) - 2, c = '#cb9279', c2 = '#bd8068', b = (a, h0, e, w, h, d, cc = c) => M.box(x + a, y + h0 + h / 2, z + e, w, h, d, cc);
    b(0, 0, 0, 80, 17, 72); b(0, 17, 0, 62, 11, 62); b(0, 28, 0, 42, 11, 40);
    for (const a of [-1, 1]) for (const e of [-1, 1]) { b(a * 24, 0, e * 22, 9, 40, 16, c2); M.gable(x + a * 24, y + 40, z + e * 22, 9.4, 3, 16.4, lead); }
    M.tube(x, y + 38, z, 18.6, 6.5, c, 40); winRing(x, y + 42, z, 18.6, 30, 1.5, 3.4); M.dome(x, y + 44.4, z, 18, 12, lead, 40); M.tube(x, y + 56, z, .4, 5, gold, 6, .1);
    M.tube(x, y + 25, z + 20, 16.6, 5, c, 32); M.dome(x, y + 30, z + 20, 16.4, 9.5, lead, 32);
    for (const a of [-1, 1]) { M.tube(x + a * 15, y + 15, z + 32, 8, 6, c, 20); M.dome(x + a * 15, y + 21, z + 32, 7.8, 5.4, lead, 20); b(a * 47, 0, 6, 16, 12, 30, '#c7b79b'); M.dome(x + a * 47, y + 12, z + 6, 7.4, 6, lead, 18); }
    M.tube(x, y, z + 36, 7.5, 19, c, 20); M.dome(x, y + 19, z + 36, 7.4, 5, lead, 20);
    for (let i = 0; i < 10; i++) M.box(x + (i - 4.5) * 7.6, y + 9, z + 36.2, 2.2, 4.4, .6, '#5b4a44');
    minaret(x - 46, y, z + 38, 3.1, 64, [.62], '#d8cbb4'); minaret(x + 46, y, z + 38, 2.5, 64, [.64], '#b0654e');
    minaret(x - 46, y, z - 38, 3.2, 64, [.62], '#d8cbb4'); minaret(x + 46, y, z - 38, 3.0, 63, [.62], '#d8cbb4');
  }
  function topkapi(x, z) { // long low roofs, kitchen chimneys and the Tower of Justice
    const c = '#dccfb0', y = Math.min(yT(x, SHORE - z), yT(x + 60, SHORE - z)) - 1;
    for (let i = 0; i < 7; i++) { const a = x - 125 + i * 36, h = 11 + (i % 3) * 2.5; M.box(a, y + h / 2 - 4, z + (i % 2) * 12, 34, h + 8, 24, c); M.hip(a, y + h, z + (i % 2) * 12, 38, 7, 28, lead);
      for (let k = 0; k < 5; k++) M.box(a + (k - 2) * 6.2, y + h * .55, z + (i % 2) * 12 + 12.1, 2, 4, .5, '#565049'); }
    for (let i = 0; i < 9; i++) { const a = x - 112 + i * 10.5; M.dome(a, y + 14, z + 18, 4.6, 3.6, lead, 14); M.tube(a, y + 14, z + 16, 2, 11, '#d0c2a4', 10, 1.2); M.dome(a, y + 25, z + 16, 1.7, 1.8, lead, 10); }
    M.box(x + 26, y + 14, z - 12, 11, 40, 11, c); M.box(x + 26, y + 34.5, z - 12, 13, 1.6, 13, '#eee4cc'); M.box(x + 26, y + 40, z - 12, 9, 10, 9, c);
    for (const a of [-2.4, 2.4]) M.box(x + 26 + a, y + 40, z - 7.4, 2.2, 6, .5, '#4d4a48');
    M.hip(x + 26, y + 45, z - 12, 11, 17, 11, '#5d6a76'); M.tube(x + 26, y + 61, z - 12, .3, 4, gold, 5, .1);
    M.box(x + 104, y + 6, z + 16, 18, 14, 16, c); M.dome(x + 104, y + 14, z + 16, 8, 6.5, lead, 20);
  }
  sultanahmet(-235, SHORE - 175); hagiaSophia(55, SHORE - 160); topkapi(345, SHORE - 150);
  // hazy far side: Suleymaniye above the Golden Horn
  const farMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const hf = x => 40 + 34 * noise1(x * .0028 + 1.3) + 24 * Math.exp(-Math.pow((x - 760) / 260, 2)) + 7 * noise1(x * .03);
  world.add(ridge(-2200, 3200, 24, -1500, WY, hf, '#76806f', farMat));
  world.add(ridge(-4000, 5000, 60, -2700, WY, x => 90 + 90 * noise1(x * .0013 + 7), '#76808a', farMat));
  {
    const x = 760, y = WY + hf(760) - 6, z = -1570, c = '#c4bfb2', k = 1.35;
    M.box(x, y + 10 * k, z, 64 * k, 24 * k, 50 * k, c); M.box(x, y + 25 * k, z, 36 * k, 10 * k, 36 * k, c); M.tube(x, y + 28 * k, z, 14 * k, 5 * k, c, 24); M.dome(x, y + 33 * k, z, 14 * k, 12 * k, lead, 24);
    for (const a of [-1, 1]) { M.dome(x + a * 22 * k, y + 22 * k, z, 9 * k, 7 * k, lead, 18); minaret(x + a * 38 * k, y, z, 2.2 * k, 72 * k, [.45, .6, .72], c); minaret(x + a * 54 * k, y, z - 20, 2 * k, 56 * k, [.5, .68], c); }
  }
  for (let i = 0; i < 520; i++) { const x = -1200 + r() * 3200, u = .08 + Math.pow(r(), 1.4) * .8; W.quad(x, WY + hf(x) * u, -1499 - 80 * u + 2, '+z', 3, 3.4, [0, 0, 18.7 + r() * .8, 99], r()); }
  world.add(B.mesh(cityMat, false, false), T.mesh(treeMat, false, false), M.mesh(monMat, false, false), W.mesh(env.U));

  // ---- passing boats
  function boat(kind) {
    const b = new Builder();
    if (kind === 'ferry') {
      b.box(0, 1.6, 0, 46, 3.4, 9, '#1f2a36'); b.box(0, 3.6, 0, 47, .7, 9.3, '#e9e6dc'); b.box(24.5, 2.2, 0, 7, 3, 6.4, '#1f2a36', { ry: Math.PI / 4 }); b.box(-24, 2.2, 0, 6, 3, 6, '#1f2a36', { ry: Math.PI / 4 });
      b.box(0, 5.6, 0, 40, 3.4, 8.4, '#efece2'); b.box(0, 9, 0, 32, 3, 7.6, '#efece2'); b.box(0, 7.4, 0, 42, .35, 9, '#c9c4b6'); b.box(0, 10.7, 0, 34, .35, 8.4, '#c9c4b6'); b.box(9, 12, 0, 6, 2.4, 5, '#efece2');
      for (let i = 0; i < 16; i++) { b.box(-17 + i * 2.27, 5.8, 4.25, 1.5, 1.5, .1, '#38505a'); if (i < 13) b.box(-13.6 + i * 2.27, 9.1, 3.85, 1.5, 1.3, .1, '#38505a'); }
      b.tube(-3, 10.8, 0, 1.7, 5, '#a8382e', 16, 1.6); b.tube(-3, 14.6, 0, 1.72, 1.4, '#1d1f22', 16); b.cyl([12, 13, 0], [12, 18, 0], .15, '#ddd', 5);
    } else { b.box(0, .5, 0, 7, 1.1, 2.4, '#3f6f8a'); b.box(3.6, .8, 0, 1.8, .9, 1.7, '#3f6f8a', { ry: .78 }); b.box(0, 1.1, 0, 7.4, .16, 2.6, '#f0ece0'); b.box(-1.2, 2, 0, 2, 1.7, 1.7, '#efe9da'); b.cyl([1.4, 1, 0], [1.4, 4.4, 0], .07, '#8a6a48', 5); }
    const m = b.mesh(cityMat, false, false); world.add(m); return m;
  }
  const boats = [[boat('ferry'), -300, 1, 60, 1.5], [boat('ferry'), -430, -1, 60, -1.1], [boat('small'), -120, 1, 20, .55], [boat('small'), -170, 1, -25, .4], [boat('small'), -150, -1, 40, -.6]];

  // ================================================= water
  const mirrorRT = new THREE.WebGLRenderTarget(960, 540, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const mirrorCam = new THREE.PerspectiveCamera(33.4, 16 / 9, 1, 5000);
  const wu = {
    tMir: { value: mirrorRT.texture }, uVP: { value: new THREE.Matrix4() }, uOff: { value: 0 }, uTime: { value: 0 }, uBody: { value: new THREE.Color() },
    uSun: { value: env.sunDir }, uSunC: { value: new THREE.Color() }, uFogC: env.U.uFogC, uFogD: env.U.uFogD, uDirn: { value: 1 }, uFoam: { value: new THREE.Color() }
  };
  const water = new THREE.Mesh(new THREE.PlaneGeometry(8000, 3400), new THREE.ShaderMaterial({
    uniforms: wu,
    vertexShader: 'varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `
      uniform sampler2D tMir; uniform mat4 uVP; uniform float uOff,uTime,uFogD,uDirn; uniform vec3 uBody,uSun,uSunC,uFogC,uFoam; varying vec3 vP;
      ${NOISE}
      vec2 gr(vec2 p){ float a=uaVn(p); return vec2(uaVn(p+vec2(.12,0.))-a, uaVn(p+vec2(0.,.12))-a)/.12; }
      void main(){
        vec3 V=vP-cameraPosition; float D=length(V.xz), foot=D*D*.0001+.02; vec2 p=vec2(vP.x+uOff,vP.z);
        vec2 n=vec2(0.);
        n+=gr(p*vec2(1.3,1.9)+vec2(uTime*1.3,uTime*.8))*.10*clamp(.5/foot,0.,1.);
        n+=gr(p*vec2(.33,.5)+vec2(-uTime*.5,uTime*.45)+9.)*.13*clamp(2.2/foot,0.,1.);
        n+=gr(p*vec2(.07,.12)+vec2(uTime*.12,-uTime*.1)+31.)*.12*clamp(10./foot,0.,1.);
        n+=gr(p*vec2(.012,.035)+vec2(uTime*.02,uTime*.03)+57.)*.09;
        vec4 c=uVP*vec4(vP,1.); vec2 uv=c.xy/c.w*.5+.5;
        uv.x+=n.x*.05; float up=abs(n.y)*.16+.004; vec3 re=vec3(0.);
        for(int i=0;i<5;i++) re+=min(texture2D(tMir,clamp(uv+vec2(0.,up*(.25+float(i)*.5)+float(i)*.007),.002,.998)).rgb,vec3(3.));
        re*=.2;
        float cs=clamp(-V.y/length(V)-n.y*.35,0.,1.), F=mix(.06,1.,pow(1.-cs,4.));
        vec3 col=mix(uBody*(.85+1.3*n.y+.8*n.x),re,clamp(F*.78,0.,1.));
        // sun path
        float da=acos(clamp(dot(normalize(V.xz),normalize(uSun.xz)),-1.,1.));
        float sp=smoothstep(.02,.22,n.y+n.x*.5+.06)+.25;
        col+=uSunC*exp(-da*da/(.0035+.0012*abs(n.x)*10.))*sp*.55;
        // wake drifting away from the hull
        float dz=-vP.z, along=vP.x*uDirn;
        float w1=dz-(21.+(14.-along)*.42), w2=dz-(34.+(20.-along)*.5);
        float tx=uaFbm(p*vec2(.8,1.3)+vec2(0.,uTime*.5));
        float fo=exp(-w1*w1*.10)*smoothstep(.36,.62,tx)+.7*exp(-w2*w2*.05)*smoothstep(.42,.66,tx)+.30*smoothstep(36.,16.,dz)*smoothstep(.5,.7,tx);
        col=mix(col,uFoam,clamp(fo,0.,.85));
        float fg=1.-exp(-uFogD*uFogD*D*D*.8); col=mix(col,uFogC,fg*.75);
        gl_FragColor=vec4(col,1.);
      }`
  }));
  water.rotation.x = -Math.PI / 2; water.position.set(0, WY, -1702); scene.add(water);

  // ================================================= ferry deck
  const F = new Builder(), white = '#ece9df', wood = '#8a5f3d';
  F.box(0, -.12, -.72, 14, .3, .22, white); F.box(0, -.45, -.8, 14, .5, .1, '#24425a');
  for (let i = -5; i <= 5; i++) { const x = i * 1.25 + .3; F.box(x, .52, -.62, .055, 1.08, .055, white); }
  for (const y of [.22, .43, .64, .85]) F.cyl([-7, y, -.62], [7, y, -.62], .017, white, 8);
  F.box(0, 1.085, -.62, 14, .055, .15, wood);
  for (const x of [-3.0, 3.3]) { F.box(x, 1.6, -.5, .13, 3.4, .13, white); F.box(x, 2.92, -.28, .08, .08, .55, white, { rx: -.7 }); }
  F.box(0, 3.27, .6, 14, .1, 2.9, '#d8d4c8'); F.box(0, 3.17, -.8, 14, .26, .07, white); F.box(0, 3.06, -.8, 14, .035, .09, '#24425a');
  for (let x = -6; x <= 6; x += 1.5) F.box(x, 3.18, .6, .07, .1, 2.8, '#c9c5b8');
  // bench on the right
  for (let i = 0; i < 4; i++) F.box(2.35, .46, .95 + i * .12, 1.9, .035, .095, wood);
  for (let i = 0; i < 3; i++) F.box(2.35, .62 + i * .14, 1.45 + i * .025, 1.9, .1, .03, wood);
  for (const x of [1.5, 3.2]) { F.box(x, .22, 1.0, .05, .46, .05, white); F.box(x, .45, 1.44, .05, .92, .05, white); }
  scene.add(ferry);
  const deckMat = worldMat('wear', .7); ferry.add(F.mesh(deckMat));
  const fl = new Builder(); fl.box(0, -.03, 2.8, 14, .06, 7.2, '#7c8a86'); ferry.add(fl.mesh(worldMat('planks', 1), false));
  // lifebuoy
  const ring = new THREE.Group(), rm = c => new THREE.MeshLambertMaterial({ color: c });
  for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(.27, .065, 12, 10, Math.PI / 4), rm(i % 2 ? '#f0ece2' : '#c23a2c')); m.rotation.z = i * Math.PI / 4; m.castShadow = true; ring.add(m); }
  ring.position.set(1.05, .6, -.52); ferry.add(ring);
  // deck lamps
  const bulb = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const x of [-2.1, .4, 2.9]) { const m = new THREE.Mesh(new THREE.SphereGeometry(.07, 14, 10), bulb); m.position.set(x, 3.08, -.1); ferry.add(m); }
  const lamp = new THREE.PointLight('#ffb56a', 0, 9, 2); lamp.position.set(-.55, 2.6, 1.3); scene.add(lamp);

  const crowd = makeCrowd(7, 8); ferry.add(crowd.group);
  const gulls = makeGulls(14); ferry.add(gulls.group);
  const worker = makeWorker(); ferry.add(worker.root);
  worker.root.position.set(-1.3, 0, -.12);

  function poseMorning(st) {
    const yaw = 2.02, bite = st % 7 === 3 || st % 7 === 4, look = st % 9 > 5;
    worker.root.rotation.y = yaw;
    const rail = toLocal(.34, 1.13, -.47, yaw);
    worker.pose(stand({
      hip: [.02 * Math.sin(st), .9, 0], lean: bite ? .07 : .02, twist: .1 + .04 * Math.sin(st * 1.7), headPitch: bite ? .1 : -.06, headYaw: look ? .45 : .12, bag: true,
      footL: [.13, 0, .12], footR: [-.12, 0, -.1],
      handL: rail, handR: bite ? [-.06, 1.44, .25] : [-.2, 1.2 + .02 * Math.sin(st * 2.3), .33], elbow: [.7, -1, -.1], props: ['simit']
    }));
  }
  function poseEvening(st) {
    const yaw = 2.12, sip = st % 8 === 4 || st % 8 === 5;
    worker.root.rotation.y = yaw;
    worker.pose(stand({
      hip: [0, .87, -.16], lean: sip ? .2 : .36, twist: .2, headPitch: sip ? -.12 : .02 + .05 * Math.sin(st), headYaw: st % 9 > 5 ? .1 : .4, bag: true,
      footL: [.13, 0, .1], footR: [-.13, 0, -.32, .35],
      handL: toLocal(.42, 1.16, -.46, yaw), handR: sip ? [-.05, 1.36, .4] : [-.12, 1.17, .5], elbow: [.6, -1, .0], props: ['tea']
    }));
  }

  function update(shot, lf, fi, j, sub) {
    const am = shot === 1, u = lf / 96, t = am ? 7.5 + .5 * u : 18.2 + 1.12 * u; // starts early enough to watch the sun go down
    env.apply(t, { dusk: am ? 0 : 1, cloud: am ? 12 + lf * .012 : 31 + lf * .012, cov: am ? .47 : .5, j: sub, ambient: am ? 1 : 1.12 });
    // homeward, the skyline runs the other way past the same rail
    const off = am ? lerp(-55, 150, u) : lerp(150, -55, u);
    world.position.x = -off;
    boats.forEach(([m, z, s, x0, v]) => { m.position.set((am ? x0 : -x0 + 90) + (am ? 1 : -1) * v * (lf - 48) + 50, WY, z); m.rotation.y = (v > 0) === am ? 0 : Math.PI; });
    ferry.rotation.z = .0075 * Math.sin(lf * .13 + (am ? 0 : 1.2)); ferry.position.y = .05 * Math.sin(lf * .1 + .7);

    const P = env.pal, night = smooth(18.85, 19.25, t);
    wu.uOff.value = off * 1; wu.uTime.value = lf * .35; wu.uDirn.value = am ? 1 : -1;
    wu.uBody.value.set('#2F7F86').multiply(P.amb).multiplyScalar(am ? 1.7 : lerp(.9, .42, night));
    wu.uSunC.value.copy(P.sun).multiplyScalar(am ? 0 : 1.9 * smooth(-3.5, 1, env.alt));
    wu.uFoam.value.lerpColors(P.hor, P.amb, am ? .3 : .6).multiplyScalar(am ? 1.05 : lerp(.8, .4, night));
    monMat.flood.value = am ? 0 : .5 * smooth(18.92, 19.18, t);

    const lampOn = am ? 0 : smooth(18.8, 18.84, t);
    bulb.color.setRGB(.5 + 3 * lampOn, .48 + 1.9 * lampOn, .44 + .9 * lampOn); lamp.intensity = 5.5 * lampOn;
    worker.jacket.emissiveIntensity = am ? .04 : .15;
    const st = Math.floor(fi / 3);
    if (am) poseMorning(st); else poseEvening(st);

    // fellow passengers: two restless at the rail, others rushing past
    for (let i = 0; i < 2; i++) { const q = Math.floor(lf / 5 + i * .4), w = hash(q * 3 + i * 17 + (am ? 0 : 50)); crowd.set(i, 1.95 + i * .72 + (w - .5) * .12, 0, -.2 + .1 * w, Math.PI + (w - .5) * 1.5, .3, .97 + i * .05); }
    for (let i = 2; i < crowd.n; i++) {
      const f0 = [0, 0, 6, 27, 45, 63, 80][i], dir = i % 2 ? 1 : -1, x = dir * (-6 + (lf - f0) * .95);
      if (Math.abs(x) > 6) crowd.hide(i); else crowd.set(i, x, 0, 1.0 + .25 * hash(i), dir * Math.PI / 2, lf * 3.6, 1);
    }
    crowd.commit();
    for (let i = 0; i < gulls.n; i++) {
      const h = hash(i + 2), k = hash(i * 5 + 1), v = (.05 + .1 * h) * (am ? 1 : -1) * (i % 4 === 0 ? -1 : 1), z = -5 - 20 * k, half = 5 + 14 * k;
      const x = -half + mod(h * 37 + lf * v * (1 + k), half * 2), y = 1.9 + (1.1 + 4.2 * k) * hash(i + 31) + .5 * Math.sin(lf * .06 + i * 2);
      gulls.set(i, x, y, z, v > 0 ? 1.35 : -1.35, .2 + .5 * Math.sin(lf * .55 + i * 1.9), .22 * Math.sin(lf * .05 + i), 1.1);
    }
    gulls.commit();
    setLens(camera, 0, -.086, j[0], j[1]);
  }

  const cp = new THREE.Vector3();
  function pre(renderer) { // one reflection per finished frame
    scene.updateMatrixWorld(true); camera.getWorldPosition(cp);
    mirrorCam.position.set(cp.x, 2 * WY - cp.y, cp.z); mirrorCam.updateMatrixWorld(true); setLens(mirrorCam, 0, -.9, 0, 0);
    wu.uVP.value.multiplyMatrices(mirrorCam.projectionMatrix, mirrorCam.matrixWorldInverse);
    ferry.visible = false; water.visible = false;
    renderer.setRenderTarget(mirrorRT); renderer.clear(); renderer.render(scene, mirrorCam);
    ferry.visible = true; water.visible = true;
  }
  return { scene, camera, update, pre };
}
