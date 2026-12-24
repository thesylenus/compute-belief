// Shot 3: a day on the scaffold. The facade faces south; Galata Tower stands behind.
// Scene axes: +X = east, -Z = north.
import * as THREE from 'three';
import { Builder, WindowSet, worldMat, inject, makeCrowd, makeGulls, setLens, rng, hash, noise1, smooth, clamp, mod } from './util.js';
import { Env } from './env.js';
import { makeWorker, stand, walk, toLocal } from './worker.js';

const DECK = [0, 2.1, 4.2];
// first frame, x, level, activity
const SEGS = [
  [0, 3.0, 0, 'carry'], [9, 2.3, 1, 'scrape'], [20, -.3, 1, 'plaster'], [31, -3.6, 1, 'plaster'], [42, -4.3, 2, 'scrape'],
  [51, -1.2, 2, 'plaster'], [60, .75, 2, 'tea'], [76, 2.25, 2, 'paint'], [86, -1.2, 2, 'paint'], [96, -4.4, 2, 'paint'],
  [106, -4.4, 1, 'paint'], [116, -1.2, 1, 'paint'], [126, 2.25, 1, 'paint'], [136, 2.9, 0, 'admire'], [144]
];
const WORK = SEGS.map((s, i) => ({ s, i })).filter(o => ['scrape', 'plaster', 'paint'].includes(o.s[3]));

export function makeScaffold() {
  const scene = new THREE.Scene();
  const env = new Env(scene, {
    enu: (E, N, U) => new THREE.Vector3(E, U, -N), moon: [.3, .8, .5], target: [-.5, 3, 0], size: 12, dist: 50, fog: .0016, cloudScale: 1.15
  });
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, .5, 3000);
  camera.position.set(1.5, 3.2, 15.5);
  const r = rng(303);

  // ---- facade: vertex colours are the finished state, the shader ages whatever is not yet restored
  const uW = { value: WORK.map(() => new THREE.Vector4()) };
  const facadeMat = inject(new THREE.MeshLambertMaterial({ vertexColors: true }), 'facade', { uW }, `uniform vec4 uW[${WORK.length}];\n`, `
  { vec3 fin=diffuseColor.rgb; float lum=dot(fin,vec3(.3,.6,.1)); vec2 q=vObjP.xy;
    float n1=uaFbm(q*1.3), n2=uaFbm(q*vec2(6.,3.)+9.);
    vec3 dirty=mix(vec3(lum),fin,.28)*vec3(.60,.61,.63)*(.55+.8*n1);
    dirty*=1.-.4*smoothstep(.45,.72,uaFbm(vec2(q.x*4.,q.y*.45)+3.));
    if(vObjP.z<.02){
      float b=smoothstep(.55,.585,uaFbm(q*.8+4.4)+.05*(n2-.5));
      vec2 bq=q/vec2(.24,.085); bq.x+=.5*mod(floor(bq.y),2.); vec2 bf=fract(bq); vec2 be=min(bf*vec2(1.,1.),1.-bf);
      float mj=smoothstep(.02,.1,min(be.x*2.6,be.y));
      vec3 br=mix(vec3(.30,.28,.25),vec3(.36,.145,.09)*(.7+.6*uaH(floor(bq))),mj);
      dirty=mix(dirty,br,b);
      float cr=abs(uaVn(q*1.15+n2*1.1)-.5), cr2=abs(uaVn(q*2.7+n1*2.+30.)-.5);
      dirty*=1.-.8*(1.-smoothstep(.004,.02,cr))*(1.-b);
      dirty*=1.-.55*(1.-smoothstep(.006,.024,cr2))*(1.-b)*smoothstep(.4,.6,n1);
    }
    float pl=0., pa=0.;
    for(int i=0;i<${WORK.length};i++){ vec4 w=uW[i]; vec2 a=abs(q-w.xy)/vec2(2.05,w.y>4.?2.25:2.75);
      float d=pow(pow(a.x,8.)+pow(a.y,8.),.125);
      float m=smoothstep(0.,.045,w.z*1.27-.13-d+(n2-.5)*.22);
      if(w.w<.5) pl=max(pl,m); else pa=max(pa,m); }
    vec3 raw=vec3(.50,.47,.42)*(.82+.36*n2)*(.5+.75*lum);
    diffuseColor.rgb=mix(mix(dirty,raw,pl),fin*(.94+.13*n1),pa);
  }`);
  const A = new Builder(), W = new WindowSet();
  const X0 = -9, X1 = 3.6, wallC = '#e0c391', trim = '#f3e9d6', stone = '#cbb594';
  A.box((X0 + X1) / 2, 4.2, -.3, X1 - X0, 9.6, .6, wallC);
  // rusticated base
  for (let i = 0; i < 4; i++) A.box((X0 + X1) / 2, .2 + i * .47, .03, X1 - X0 + .04, .43, .1, stone);
  A.box((X0 + X1) / 2, 2.02, .08, X1 - X0 + .16, .14, .24, trim);
  A.box((X0 + X1) / 2, 4.28, .06, X1 - X0 + .12, .16, .2, trim);
  A.box((X0 + X1) / 2, 6.72, .08, X1 - X0 + .16, .12, .22, trim); A.box((X0 + X1) / 2, 7.02, .2, X1 - X0 + .4, .2, .5, trim); A.box((X0 + X1) / 2, 7.3, .1, X1 - X0 + .2, .4, .25, trim);
  for (let x = X0 + .3; x < X1; x += .34) A.box(x, 6.85, .22, .14, .16, .32, trim);
  for (const x of [X1 - .16, .85, -1.65, -4.15, -6.7]) {
    A.box(x, 4.3, .05, .3, 4.5, .1, trim);
    for (const y of [2.2, 4.1, 4.46, 6.55]) A.box(x, y, .07, .42, .14, .16, trim);
  }
  for (const x of [2.1, -.4, -2.9, -5.4, -7.9]) {
    for (const [y, h, arch] of [[3.12, 1.36, false], [5.44, 1.46, true]]) {
      for (const s of [-1, 1]) A.box(x + s * .56, y, .09, .16, h + .2, .18, trim);
      A.box(x, y + h / 2 + .1, .1, 1.28, .16, .2, trim); A.box(x, y - h / 2 - .1, .15, 1.42, .12, .32, trim);
      if (arch) A.gable(x, y + h / 2 + .18, .11, 1.4, .3, .24, trim); else A.box(x, y + h / 2 + .23, .14, 1.46, .09, .3, trim);
      W.quad(x, y, .035, '+z', .98, h, [0, 0, r() < .5 ? 17 + r() * .8 : 0, 99].map((v, i, a) => (i === 3 && !a[2] ? 0 : v)), r());
      for (const s of [-1, 1]) A.box(x + s * .84, y, .07, .36, h + .02, .07, '#5b8a80');
    }
    A.box(x, .95, .09, 1.35, 1.75, .14, trim);
    if (x === -.4) A.box(x, .9, .13, 1.0, 1.65, .12, '#3f6b60'); else W.quad(x, .98, .175, '+z', 1.05, 1.4, [0, 0, 16.8 + r(), 99], r());
  }
  scene.add(A.mesh(facadeMat));

  // ---- surroundings
  const B = new Builder(), cols = ['#cfae8d', '#b98d78', '#9fb0a6', '#d3c29a', '#a8847a', '#8fa1b0', '#c9b7a2'];
  B.box((X0 + X1) / 2, 4, -5.8, X1 - X0 - .05, 9, 10.3, '#b7a588');
  // neighbour on the right edge
  B.box(12.4, 1, -8, 8, 7.4, 12, '#a97f6c'); B.box(12.4, 2.15, -8, 8.2, .14, 12.2, '#d8cab4'); B.box(12.4, 4.72, -8, 8.4, .16, 12.4, '#d8cab4'); B.gable(12.4, 4.8, -8, 8.5, 1.2, 12.4, '#B4553A');
  for (const y of [1.0, 3.35]) for (const x of [9.5, 11.5]) { B.box(x, y, -1.97, 1.1, 1.7, .1, '#e0d5c1'); W.quad(x, y, -1.9, '+z', .86, 1.45, [0, 0, 17 + r() * .8, 99], r()); }
  for (const z of [-4, -6.5, -9]) for (const y of [1.0, 3.35]) { B.box(8.38, y, z, .1, 1.7, 1.1, '#e0d5c1'); W.quad(8.31, y, z, '-x', .86, 1.45, [0, 0, 17 + r() * .8, 99], r()); }
  B.box(7.8, 2.12, -5.5, 1.3, .07, 5, '#7e3a36', { rz: .3 });
  // off-camera blocks whose shadows sweep the facade in the morning and evening
  B.box(16.5, 3.4, 6, 8, 7.2, 8, '#a8937a'); B.box(-14.5, 2.2, 5.6, 8, 4.8, 7.4, '#a8937a'); B.gable(-14.5, 4.6, 5.6, 8, 1.3, 7.4, '#B4553A');
  scene.add(B.mesh(worldMat('wear', .55)));

  // rooftops climbing towards the tower
  const T = new Builder();
  const row = (z, y, n, x0, x1, hh) => {
    for (let i = 0; i < n; i++) {
      const x = x0 + (x1 - x0) * (i + r() * .7) / n, w = (x1 - x0) / n * (1.05 + r() * .3), top = y + (r() - .5) * hh, d = w * .9, c = cols[Math.floor(r() * 7)];
      T.box(x, top / 2 - 2, z, w, top + 4, d, c);
      if (r() < .75) T.gable(x, top, z, w * 1.04, w * .22, d * 1.04, '#B4553A', { ry: r() < .5 ? 0 : Math.PI / 2 }); else T.box(x, top + w * .02, z, w * 1.04, w * .05, d * 1.04, '#cbbba4');
      T.box(x + w * .2, top + w * .16, z + d * .2, w * .07, w * .22, w * .07, '#8f5e4a');
      const nw = 3; for (let a = 0; a < nw; a++) for (let b = 0; b < 3; b++)
        W.quad(x + (a - 1) * w * .28, top - w * (.17 + b * .27), z + d / 2 + .03, '+z', w * .12, w * .17, [0, 0, r() < .6 ? 16.9 + r() * 1.2 : 98, 99], r());
    }
  };
  row(-30, 3.7, 4, 3, 27, 1.2); row(-52, 5.4, 5, 3, 42, 1.8); row(-82, 7.6, 6, 4, 58, 2.4); row(-120, 10.2, 8, 6, 82, 3); row(-158, 12.6, 11, 8, 104, 3);
  for (let i = 0; i < 16; i++) { const z = -40 - r() * 100, x = 8 + r() * (12 - z * .32); T.ball(x, 2.2 - z * .06, z, 1.6 + r() * 1.5, 2.2 + r() * 2, 1.6 + r() * 1.5, '#4b6440', 9); }
  // Galata Tower
  {
    const s = .8, x = 52, y = -5.5, z = -182, st = '#c2ad8c', dk = '#5d5346', lead = '#5c6875';
    const tb = (h0, h1, r0, r1, c, seg = 40) => T.tube(x, y + h0 * s, z, r0 * s, (h1 - h0) * s, c, seg, r1 * s);
    tb(0, 36, 8.6, 8.1, st); tb(12, 12.8, 8.8, 8.8, '#d6c3a4'); tb(24, 24.7, 8.6, 8.6, '#d6c3a4'); tb(35.5, 37, 8.3, 9, '#d6c3a4');
    tb(37, 43.5, 8.2, 8.2, st); tb(43.5, 44.4, 9.4, 9.6, '#d6c3a4'); tb(44.4, 45.3, 9.5, 9.5, '#4a4f55'); tb(44.4, 50.5, 7, 7, st); tb(50.5, 51.4, 7.9, 8, '#d6c3a4');
    tb(51.4, 64, 7.9, .25, lead); tb(64, 68.5, .28, .08, '#d0b060', 8);
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2, sx = Math.sin(a), cz = Math.cos(a);
      T.box(x + sx * 8.2 * s, y + 40 * s, z + cz * 8.2 * s, 1.5 * s, 4 * s, .5 * s, dk, { ry: a });
      T.box(x + sx * 7 * s, y + 47.6 * s, z + cz * 7 * s, 1.3 * s, 3.2 * s, .5 * s, dk, { ry: a });
      if (i % 2 === 0) for (const h of [17, 29]) T.box(x + sx * 8.35 * s, y + h * s, z + cz * 8.35 * s, 1.1 * s, 2.4 * s, .5 * s, dk, { ry: a });
    }
  }
  const cityMat = worldMat('wear', .1);
  scene.add(T.mesh(cityMat, false, false));
  scene.add(W.mesh(env.U));

  const G = new Builder(); G.box(0, -.1, -10, 90, .2, 60, '#8f8a82'); scene.add(G.mesh(worldMat('cobble', .35), false));
  const G2 = new Builder(); G2.box((X0 + X1) / 2, .02, .9, X1 - X0 + .4, .12, 1.9, '#aaa294'); scene.add(G2.mesh(worldMat('wear', .9), false));

  // ---- scaffold
  const S = new Builder(), pipe = '#959da4', xs = [-7, -4.9, -2.8, -.7, 1.4, 3.35];
  for (const x of xs) for (const z of [.38, 1.34]) { S.tube(x, .05, z, .032, 6.75, pipe, 8); S.box(x, .1, z, .18, .04, .18, '#6a5a48'); }
  for (const y of [2.02, 4.12, 6.3]) {
    for (const z of [.38, 1.34]) S.cyl([-7.2, y, z], [3.55, y, z], .026, pipe, 6);
    for (const x of xs) { S.cyl([x, y, .3], [x, y, 1.42], .026, pipe, 6); S.box(x, y, 1.34, .09, .09, .09, '#5b6268'); }
  }
  for (const d of [2.1, 4.2]) for (const h of [.55, 1.02]) S.cyl([-7.2, d + h, 1.36], [3.55, d + h, 1.36], .02, pipe, 6);
  for (const [a, b, y] of [[0, 1, 0], [4, 5, 0], [2, 3, 2.02], [0, 1, 4.12], [4, 5, 4.12]]) S.cyl([xs[a], y + .1, 1.4], [xs[b], y + 2.0, 1.4], .02, '#7d858c', 6);
  for (const y of [.35, .65, .95, 1.25, 1.55, 1.85, 2.15, 2.45, 2.75]) S.cyl([-6.35, y, .62 - y * .05 + .35], [-5.95, y, .62 - y * .05 + .35], .016, '#a08050', 5);
  for (const x of [-6.35, -5.95]) S.cyl([x, .05, 1.0], [x, 3, .82], .024, '#a08050', 6);
  for (const [x, y, z, c] of [[-2.2, 2.13, .6, '#54606c'], [-.0, 4.23, .62, '#54606c'], [-5.6, 4.23, 1.1, '#7a4038'], [3.0, 2.13, 1.1, '#e6dcc8'], [-3.0, 4.23, 1.12, '#e6dcc8']]) { S.tube(x, y, z, .1, .24, c, 14, .13); S.tube(x, y + .235, z, .115, .012, '#e9d8b4', 14); }
  for (let i = 0; i < 5; i++) S.box(-4.0 + (i % 3) * .1, .13 + i * .11, 1.05, .62, .1, .34, '#c9c0b0', { ry: (r() - .5) * .3 });
  scene.add(S.mesh(new THREE.MeshLambertMaterial({ vertexColors: true })));
  const D = new Builder();
  for (const y of [2.1, 4.2]) D.box(-1.82, y - .02, .86, 10.7, .05, .92, '#a88257');
  scene.add(D.mesh(worldMat('planks', 1)));

  // hoist bucket riding up and down beside the scaffold
  const H = new Builder(); H.tube(0, -.24, 0, .12, .24, '#54606c', 14, .15); const hoist = H.mesh(cityMat); scene.add(hoist);
  const ropeB = new Builder(); ropeB.cyl([0, 0, 0], [0, 1, 0], .012, '#cbb88e', 5); const rope = ropeB.mesh(cityMat); scene.add(rope);

  const crowd = makeCrowd(66, 12); scene.add(crowd.group);
  const gulls = makeGulls(9); scene.add(gulls.group);
  const worker = makeWorker(); scene.add(worker.root);

  function workerState(fi) {
    let i = 0; while (i < SEGS.length - 2 && fi >= SEGS[i + 1][0]) i++;
    const [f0, sx, lv, act] = SEGS[i], st = Math.floor((fi - f0) / 3), R = hash(i * 13 + st * 7.7), alt = st % 2;
    let x = sx, y = DECK[lv] + (lv ? .005 : .08), z = .88, yaw = Math.PI, p;
    const wallHand = (dx, dy, dz) => toLocal(dx, dy, dz, yaw);
    if (act === 'carry') { x = 4.6 - st * .75; z = 1.75; yaw = -Math.PI / 2; y = 0; p = walk(st * 2.2 + .6, { props: ['bucket'], handL: [.34, .8, .02], bag: true, roll: -.06 }); }
    else if (act === 'tea') {
      z = 1.12; yaw = .25; const sip = st % 3 === 1;
      p = { hip: [0, .13, 0], lean: sip ? -.12 : .06, headPitch: sip ? -.15 : .12, headYaw: st >= 3 ? -.45 : .2, knee: [0, .6, 1],
        footL: [.13, -.46 + .03 * alt, .42, .2], footR: [-.13, -.46, .34 + .07 * alt, .2], handL: [.27, .24, .22],
        handR: sip ? [-.07, .67, .22] : [-.19, .4, .3], props: ['tea'] };
    } else if (act === 'admire') {
      x = 2.75; z = 2.05; y = 0; yaw = Math.PI + .35;
      p = stand({ lean: -.07, headPitch: -.28, headYaw: st ? .25 : -.2, handL: [.25, 1.0, .04], handR: [-.25, 1.0, .04], elbow: [1, -.1, -.5] });
    } else {
      yaw = Math.PI + (alt ? .42 : -.34) + (R - .5) * .25;
      x += (st % 4 - 1.5) * .17;
      const hi = act === 'paint' ? [1.62, .98, 1.45, .8][st % 4] : [1.5, 1.2, 1.38, 1.0][st % 4], dx = (alt ? .42 : -.02) + (R - .5) * .2;
      const low = hi < 1 ? .14 : 0;
      p = stand({
        hip: [0, .9 - low, -.02], lean: .1 + low, twist: alt ? -.16 : .12, headPitch: hi > 1.3 ? -.2 : .12,
        footL: [.2, 0, .1], footR: [-.17, 0, -.1],
        handR: wallHand(dx, hi, act === 'paint' ? -.5 : -.56), handL: act === 'plaster' ? wallHand(-.32, 1.08, -.3) : act === 'paint' ? [.34, .84, .12] : wallHand(-.36, 1.3, -.52),
        propRotR: [act === 'paint' ? -.05 : (hi - 1.2) * -.6, Math.PI - yaw, act === 'scrape' ? .3 : 0],
        props: act === 'scrape' ? ['scraper'] : act === 'plaster' ? ['trowel', 'hawk'] : ['roller', 'bucket']
      });
    }
    return { x, y, z, yaw, p };
  }

  function update(shot, lf, fi, j, sub) {
    const t = 8.5 + 9.5 * lf / 144;
    env.apply(t, { dusk: smooth(14, 17, t), cloud: 5 + lf * .021, cov: .5, dt: 0, j: sub, flick: .74 + .3 * noise1(lf * .13 + 4) });
    WORK.forEach(({ s, i }, n) => {
      const u = clamp((lf - s[0]) / (SEGS[i + 1][0] - s[0]));
      const paint = s[3] === 'paint', cx = paint ? [-4.75, -1.2, 2.25][s[1] < -3 ? 0 : s[1] < 0 ? 1 : 2] : s[1];
      uW.value[n].set(cx, s[2] === 2 ? 5.95 : 1.9, 1 - Math.pow(1 - u, 1.35), paint ? 1 : 0);
    });
    const s = workerState(fi);
    worker.root.position.set(s.x, s.y, s.z); worker.root.rotation.y = s.yaw; worker.pose(s.p);
    worker.jacket.emissiveIntensity = .09;

    const hy = 1.1 + 4.4 * (.5 - .5 * Math.cos(lf * .13));
    hoist.position.set(3.95, hy, 1.0); rope.position.set(3.95, hy, 1.0); rope.scale.set(1, 9 - hy, 1);

    for (let i = 0; i < crowd.n; i++) {
      const a = hash(i + .3), b = hash(i * 3.1 + 2), dir = i % 2 ? 1 : -1;
      if (i < 40) { // across the frame
        const sp = i % 9 === 0 ? .3 : .95 + a * .75, x = -13 + mod(b * 30 + lf * sp * dir, 30), z = 2.7 + a * 2.9;
        crowd.set(i, x, 0, z, dir > 0 ? Math.PI / 2 : -Math.PI / 2, lf * sp * 4.4 + i, .94 + b * .1);
      } else { // up the side street
        const sp = .6 + a * .6, z = -26 + mod(b * 27 + lf * sp * dir, 27), x = 4.4 + a * 2.9;
        crowd.set(i, x, 0, z, dir > 0 ? 0 : Math.PI, lf * sp * 4.4 + i, .94 + b * .1);
      }
    }
    crowd.commit();
    for (let i = 0; i < gulls.n; i++) {
      const a = lf * (.05 + .02 * hash(i)) + i * 2.1, R = 10 + 9 * hash(i + 5);
      gulls.set(i, 40 + Math.cos(a) * R, 26 + 10 * hash(i + 8) + Math.sin(a * 1.3) * 2, -125 + Math.sin(a) * R, -a, Math.sin(lf * .9 + i) * .5, .35, 2.6);
    }
    gulls.commit();
    setLens(camera, 0, 0, j[0], j[1]);
  }
  return { scene, camera, update };
}
