import * as THREE from 'three';
import { COMMON, ENVIRONMENT, RIG, U } from '../glsl.js';
import { V, rng, weldSeam } from '../util.js';

export const CELL_W = 5.3; // across the flats, mm
export const ROW = (CELL_W * Math.sqrt(3)) / 2;
const TAU = Math.PI * 2;

// Radius of a hexagon with flats facing +-X, optionally eased toward a circle.
function hexR(a, ap, round) {
  const s = Math.PI / 3;
  const w = (((a + s / 2) % s) + s) % s - s / 2;
  return ap / Math.cos(w) + (ap * 1.06 - ap / Math.cos(w)) * round;
}

function polar(rings, m, fn, flip) {
  const pos = [];
  const uv = [];
  const idx = [];
  const n = rings - 1;
  for (let i = 0; i < rings; i++)
    for (let j = 0; j <= m; j++) {
      const a = (j / m) * TAU;
      const [r, z, rho] = fn(i, a);
      pos.push(Math.cos(a) * r, Math.sin(a) * r, z);
      uv.push(rho, j / m);
    }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = i * (m + 1) + j;
      const b = a + 1;
      const c = a + m + 1;
      const d = c + 1;
      if (flip) idx.push(a, b, c, b, d, c);
      else idx.push(a, c, b, b, c, d);
    }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  weldSeam(g, n, m);
  return g;
}

// kind 0: wax walls, 1: wax cap, 2: cell contents.
export function waxMaterial(rig, kind, { inst = true, section = false } = {}) {
  return new THREE.ShaderMaterial({
    defines: { ENV: 1, KIND: kind, ...(inst ? { INST: 1 } : {}), ...(section ? { SECTION: 1 } : {}) },
    uniforms: {
      uSample: U.uSample,
      ...rig,
      uTime: { value: 0 },
      uBackPos: { value: V() },
      uBackR: { value: 40 },
      uBack: { value: 1 },
      uBackBase: { value: 0.1 },
      uRim: { value: 7 },
      uShad: { value: Array.from({ length: 12 }, () => new THREE.Vector4(0, 0, 0, 0)) },
    },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      #ifdef INST
      attribute vec4 aOff,aDat;
      #endif
      varying vec3 vP,vN,vL; varying vec4 vD; varying vec2 vQ; varying float vSeed;
      void main(){
        vec3 p=position; vL=p; vQ=uv; vD=vec4(0.); vSeed=0.;
        #ifdef INST
          vD=aDat; vSeed=aOff.w; p+=aOff.xyz;
          #if KIND==2
            p.z+=mix(-4.6,-1.05,aDat.y);
          #endif
        #endif
        vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vP,vN,vL; varying vec4 vD; varying vec2 vQ; varying float vSeed;
      uniform vec4 uShad[12];
      uniform vec3 uBackPos; uniform float uTime,uBackR,uBack,uBackBase,uRim;
      ${RIG}
      ${COMMON}
      ${ENVIRONMENT}
      float relief(vec3 p){ return vnoise(p*1.4)*.62+vnoise(p*4.3)*.26+vnoise(p*12.)*.07; }
      void main(){
        vec3 N=normalize(vN),V=normalize(cameraPosition-vP);
        if(dot(N,V)<0.) N=-N;
        vec3 bp=vP-uBackPos;
        float back=uBackBase+uBack*exp(-dot(bp,bp)/(uBackR*uBackR));
        float edge=0.;
        #if KIND==1
          // Wax is drawn in from the rim until the opening closes.
          float cover=clamp((uTime-vD.x)/1.35,0.,1.); cover=cover*cover*(3.-2.*cover);
          float ang=vQ.y*6.2832;
          float wob=vnoise(vec3(cos(ang)*2.2+vSeed*9.,sin(ang)*2.2,vSeed*31.))-.5;
          float open=1.12*(1.-cover);
          float r=vQ.x+.22*wob*smoothstep(0.,.25,1.-cover)*step(.001,1.-cover);
          if(cover<.999&&r<open) discard;
          if(cover<.002) discard;
          edge=cover<.999?1.-smoothstep(0.,.10,r-open):0.;
        #endif
        #if KIND==2
          float wet=smoothstep(.02,.2,vD.y);
          vec3 rr=reflect(-V,N);
          float F=.035+.965*pow(1.-max(dot(N,V),0.),5.);
          float shade=.72+.5*vnoise(vP*.35+vSeed*3.)-.55*smoothstep(.62,1.,vQ.x);
          vec3 honey=vec3(.98,.285,.010)*mix(1.,.55,smoothstep(.3,1.,vQ.x))*back*shade*vD.z*1.5;
          honey+=vec3(.30,.075,.004)*(uKeyCol*max(dot(N,uKeyDir),0.)+uSky)*.5;
          honey=mix(honey,envColor(rr),F);
          vec3 dry=vec3(.55,.27,.075)*back*.55+vec3(.22,.12,.045)*uSky;
          gl_FragColor=vec4(mix(dry,honey,wet),1.);
          return;
        #else
        float e=.05; float h0=relief(vP);
        vec3 g=vec3(relief(vP+vec3(e,0,0))-h0,relief(vP+vec3(0,e,0))-h0,relief(vP+vec3(0,0,e))-h0)/e;
        g-=dot(g,N)*N;
        N=normalize(N-g*(KIND==1?.20:.10));
        float tone=vnoise(vP*.42+vSeed*2.)*.6+vnoise(vP*2.7)*.4;
        vec3 alb=mix(vec3(.60,.35,.105),vec3(.84,.60,.24),tone);
        float ao=1.;
        #if KIND==0
          #ifdef SECTION
            ao=mix(.30,1.,smoothstep(-.5,uRim,vP.y));
            if(vP.z>-.02) ao=mix(ao,1.,.55);
          #else
            ao=mix(.22,1.,smoothstep(-4.5,.0,vL.z));
          #endif
        #else
          ao=mix(1.,.62,smoothstep(.80,1.,vQ.x)); alb=mix(alb,vec3(.86,.66,.33),.35);
        #endif
        float nl=dot(N,uKeyDir);
        vec3 H=normalize(uKeyDir+V);
        vec3 c=alb*(uKeyCol*smoothstep(-.35,1.,nl)*.9+mix(uGround,uSky,N.y*.5+.5))*ao;
        c+=alb*uRimCol*max(dot(N,uRimDir),0.)*.7;
        c+=uKeyCol*(pow(max(dot(N,H),0.),38.)*.16+pow(max(dot(N,H),0.),240.)*.35)*ao;
        // Light carried through the wax: thin parts glow, thick parts stay dark.
        float thin=mix(.55,1.25,tone);
        #if KIND==1
          thin*=mix(.42,.75,smoothstep(.55,.95,vQ.x))+edge*.55;
        #elif defined(SECTION)
          thin*=mix(1.,.45,step(-.02,vP.z));
        #else
          thin*=mix(.55,1.1,smoothstep(-3.5,-.1,vL.z));
        #endif
        c+=vec3(1.,.47,.115)*back*thin*.62;
        // Soft contact shadows under the bees standing on the comb.
        for(int i=0;i<12;i++) if(uShad[i].w>0.){
          vec3 q=vP-uShad[i].xyz; c*=1.-.62*exp(-dot(q,q)/(uShad[i].w*uShad[i].w));
        }
        gl_FragColor=vec4(c,1.);
        #endif
      }`,
  });
}

let SHARED = null;
function parts() {
  if (SHARED) return SHARED;
  const walls = [
    [2.652, -0.17, 0], [2.6, -0.07, 0.04], [2.54, -0.015, 0.1], [2.48, 0, 0.18], [2.42, -0.04, 0.28],
    [2.37, -0.14, 0.38], [2.34, -0.32, 0.42], [2.32, -0.9, 0.42], [2.3, -2.4, 0.42], [2.28, -4.8, 0.42],
  ];
  SHARED = {
    ring: polar(walls.length, 72, (i, a) => [hexR(a, walls[i][0], walls[i][2]), walls[i][1], i / 9], true),
    cap: polar(22, 72, (i, a) => {
      const r = Math.max(0.002, i / 21);
      return [hexR(a, 2.36, 0.4) * r, -0.13 + 0.26 * (1 - r * r), r];
    }, false),
    pool: polar(22, 72, (i, a) => {
      const r = Math.max(0.002, i / 21);
      return [hexR(a, 2.35, 0.42) * r, 0.34 * Math.pow(r, 7), r];
    }, false),
  };
  return SHARED;
}

const share = (g) => {
  const o = new THREE.InstancedBufferGeometry();
  for (const k in g.attributes) o.setAttribute(k, g.attributes[k]);
  o.setIndex(g.index);
  return o;
};

// A sheet of comb facing +Z. pick(x, y, rand, col, row) returns
// { cap: time the cap starts closing, fill: 0..1, glow }.
export function makeWall(rig, cols, rows, pick, seed = 1) {
  const r = rng(seed);
  const off = [];
  const dat = [];
  for (let j = -rows; j <= rows; j++)
    for (let i = -cols; i <= cols; i++) {
      const x = (i + (Math.abs(j) % 2) * 0.5) * CELL_W;
      const y = j * ROW;
      const p = pick(x, y, r, i, j);
      off.push(x, y, 0, r());
      dat.push(p.cap, p.fill, p.glow, 0);
    }
  const P = parts();
  const group = new THREE.Group();
  const mats = [];
  const aOff = new THREE.InstancedBufferAttribute(new Float32Array(off), 4);
  const aDat = new THREE.InstancedBufferAttribute(new Float32Array(dat), 4);
  [P.ring, P.cap, P.pool].forEach((g, kind) => {
    const h = share(g);
    h.setAttribute('aOff', aOff);
    h.setAttribute('aDat', aDat);
    h.instanceCount = off.length / 4;
    const m = waxMaterial(rig, kind);
    const mesh = new THREE.Mesh(h, m);
    mesh.frustumCulled = false;
    group.add(mesh);
    mats.push(m);
  });
  return { group, mats, set: (name, v) => mats.forEach((m) => (m.uniforms[name].value = v)) };
}

// Upright comb sliced through its front row, so the cells read as a section.
// The hero cell is centred on x = 0 and is the last one on the right.
export function makeSection(rig, { height, ap, cells }) {
  const h = CELL_W / 2;
  const xL = -(cells - 0.5) * CELL_W;
  const xR = h + 0.12;
  const depth = 17.5;
  const k = ap / Math.sqrt(3);
  const s = new THREE.Shape();
  s.moveTo(xL, 0);
  for (let i = cells - 1; i >= 0; i--) {
    const c = -i * CELL_W;
    s.lineTo(c - ap, 0);
    s.lineTo(c - ap, k);
    s.lineTo(c, 2 * k);
    s.lineTo(c + ap, k);
    s.lineTo(c + ap, 0);
  }
  s.lineTo(xR, 0);
  s.lineTo(xR, depth);
  s.lineTo(xL, depth);
  s.closePath();
  for (let j = 1; j <= 3; j++)
    for (let i = 0; i < cells + 1; i++) {
      const cx = -i * CELL_W + (j % 2 ? -h : 0);
      const cy = j * ROW;
      if (cx + ap > xR - 0.15 || cx - ap < xL + 0.15 || cy + 2 * k > depth - 0.15) continue;
      const hole = new THREE.Path();
      for (let q = 0; q < 6; q++) {
        const a = Math.PI / 6 + (q * Math.PI) / 3;
        const x = cx + Math.cos(a) * 2 * k;
        const y = cy + Math.sin(a) * 2 * k;
        if (q) hole.lineTo(x, y);
        else hole.moveTo(x, y);
      }
      hole.closePath();
      s.holes.push(hole);
    }
  const g = new THREE.ExtrudeGeometry(s, {
    depth: height - 0.1,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.08,
    bevelSegments: 4,
    curveSegments: 1,
    steps: 1,
  });
  g.rotateX(-Math.PI / 2);
  const group = new THREE.Group();
  const mat = waxMaterial(rig, 0, { inst: false, section: true });
  const body = new THREE.Mesh(g, mat);
  body.castShadow = false;
  group.add(body);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(xR - xL + 0.16, 7, depth), mat);
  floor.position.set((xL + xR) / 2, -3.48, -depth / 2 + 0.08);
  group.add(floor);
  return { group, mat };
}
