import * as THREE from 'three';
import { COMMON, RIG, U } from '../glsl.js';
import { V, clamp, curve1, lerp, loft, rng, ss, tube } from '../util.js';
import { furMaterial, furMesh, scatterFur, thin } from './fur.js';

// Honeybee, one unit = one millimetre. Head points along +X, up is +Y, and the
// origin is the centre of the thorax.

const DARK = [0.022, 0.013, 0.008];
const AMBER = [0.4, 0.17, 0.04];
const ABDOMEN = V(-1.65, -0.1, 0);
const HEAD = V(1.95, -0.2, 0);
const MOUTH = V(0.95, -1.85, 0);
export const CROP = V(-1.95, -0.08, 0); // honey stomach, in abdomen space

let CACHE = null;

function build() {
  const g = {};
  const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

  // --- thorax
  g.thorax = loft(
    56,
    56,
    (t) => {
      const x = -Math.cos(t * Math.PI);
      const r = Math.max(0.01, Math.pow(1 - x * x, 0.46));
      return { c: V(x * 2.05, 0.05, 0), u: V(0, 1.8 * r, 0), v: V(0, 0, 1.9 * r) };
    },
    () => DARK
  );

  // --- abdomen: overlapping plates, amber in front and dark behind
  const prof = curve1([[0, 0.36], [0.06, 1.0], [0.15, 1.6], [0.3, 1.98], [0.5, 1.98], [0.7, 1.68], [0.85, 1.12], [0.95, 0.5], [1, 0.02]]);
  const edges = [0, 0.17, 0.35, 0.52, 0.68, 0.83, 1.0001];
  const seg = (t) => {
    let i = 0;
    while (t >= edges[i + 1]) i++;
    return [i, (t - edges[i]) / (edges[i + 1] - edges[i])];
  };
  const abdC = (t) => V(-6.9 * t, 0.22 * Math.sin(Math.PI * t) - 1.05 * t * t, 0);
  g.abdomen = loft(
    190,
    72,
    (t) => {
      const [, f] = seg(t);
      const r = Math.max(0.01, prof(t) * (0.985 + 0.035 * Math.min(1, f * 1.2) * (1 - ss(0.93, 1, f))));
      const n = V(-0.15 * t, 1, 0).normalize();
      return { c: abdC(t), u: n.multiplyScalar(r * 0.94), v: V(0, 0, r) };
    },
    (t, a) => {
      const [i, f] = seg(t);
      const band = ss(0.42 - i * 0.05, 0.68 - i * 0.05, f);
      let c = mix3(AMBER, DARK, band * (i === 0 ? 0.6 : 1));
      if (i >= 5) c = mix3(c, DARK, 0.85);
      const belly = 1 - ss(-0.85, -0.45, Math.cos(a));
      return mix3(c, [0.2, 0.1, 0.04], belly * 0.7);
    }
  );

  // --- head: a rounded triangle seen from the front, flattened front to back
  const hw = curve1([[0, 0.05], [0.08, 0.55], [0.3, 1.02], [0.55, 1.48], [0.75, 1.52], [0.92, 1.05], [1, 0.05]]);
  const hd = curve1([[0, 0.05], [0.1, 0.45], [0.4, 0.8], [0.7, 0.86], [0.92, 0.55], [1, 0.05]]);
  g.head = loft(
    52,
    56,
    (t) => {
      const e = 0.5 - 0.5 * Math.cos(t * Math.PI);
      const k = lerp(t, e, 0.6);
      return { c: V(0.8, lerp(-1.9, 1.12, k), 0), u: V(hd(k), 0, 0), v: V(0, 0, hw(k)) };
    },
    () => [0.03, 0.017, 0.01]
  );
  g.eye = new THREE.SphereGeometry(1, 64, 48);
  g.bead = new THREE.SphereGeometry(1, 20, 14);

  // --- antenna, elbowed
  g.antenna = tube(
    [V(0, 0, 0), V(0.35, 0.42, 0.18), V(0.72, 0.86, 0.36), V(1.15, 0.78, 0.5), V(1.75, 0.42, 0.68), V(2.35, -0.05, 0.85)],
    (t) => (t < 0.02 ? 0.02 : 0.1) * (1 + 0.1 * Math.sin(t * 70) * ss(0.45, 0.5, t)) * (t > 0.985 ? 0.35 : 1),
    90,
    14,
    () => [0.035, 0.017, 0.009]
  );
  g.mandible = tube([V(0, 0, 0), V(0.12, -0.35, 0.02), V(0.22, -0.72, -0.16)], (t) => 0.19 * (1 - 0.45 * t) * (t > 0.97 ? 0.3 : 1), 18, 14, () => [0.12, 0.045, 0.016]);

  // --- tongue: a sheath and a slimmer, longer glossa, both unit length along -Y
  g.sheath = loft(
    24,
    16,
    (t) => {
      const r = lerp(0.2, 0.09, t) * (t > 0.96 ? 0.6 : 1);
      return { c: V(0, -0.58 * t, 0), u: V(r, 0, 0), v: V(0, 0, r * 0.85) };
    },
    () => [0.2, 0.075, 0.022]
  );
  g.glossa = loft(
    60,
    12,
    (t) => {
      const r = 0.072 * (1 - 0.25 * t) * (1 + 0.08 * Math.sin(t * 160)) + 0.035 * Math.exp(-(((t - 0.96) / 0.03) ** 2));
      return { c: V(0, -t, 0), u: V(r, 0, 0), v: V(0, 0, r) };
    },
    () => [0.3, 0.115, 0.035]
  );

  // --- leg segments along +Y with their nominal lengths
  const legSeg = (L, ru, rv) =>
    loft(26, 16, (t) => ({ c: V(0, L * t, 0), u: V(ru(t), 0, 0), v: V(0, 0, rv(t)) }), () => [0.05, 0.022, 0.011]);
  const cap = (t) => (t < 0.03 || t > 0.97 ? 0.6 : 1);
  const femur = curve1([[0, 0.17], [0.35, 0.27], [1, 0.17]]);
  const tib = curve1([[0, 0.13], [0.7, 0.21], [1, 0.17]]);
  const hindU = curve1([[0, 0.12], [0.8, 0.17], [1, 0.14]]);
  const hindV = curve1([[0, 0.15], [0.75, 0.46], [1, 0.38]]);
  const joints = (t) => 1 + 0.18 * Math.sin(t * 34) * ss(0.4, 0.5, t);
  const tar = curve1([[0, 0.17], [0.38, 0.15], [0.5, 0.085], [1, 0.07]]);
  const tarH = curve1([[0, 0.3], [0.38, 0.27], [0.5, 0.09], [1, 0.07]]);
  g.legs = [
    { L: [1.7, 1.55, 1.6], wide: false },
    { L: [1.9, 1.85, 1.8], wide: false },
    { L: [2.1, 2.4, 2.4], wide: true },
  ].map((k) => ({
    L: k.L,
    seg: [
      legSeg(k.L[0], (t) => femur(t) * cap(t), (t) => femur(t) * cap(t)),
      legSeg(k.L[1], (t) => (k.wide ? hindU : tib)(t) * cap(t), (t) => (k.wide ? hindV : tib)(t) * cap(t)),
      legSeg(k.L[2], (t) => tar(t) * cap(t) * joints(t), (t) => (k.wide ? tarH : tar)(t) * cap(t) * joints(t)),
    ],
  }));

  // --- coats
  const tawny = (r, d = 0) => {
    const k = r() * 0.8 + d;
    return mix3([0.5, 0.29, 0.1], [0.2, 0.1, 0.035], clamp(k));
  };
  const jitter = (v, r, a) => v.add(V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(a));
  g.fThorax = scatterFur(g.thorax, 86000, 11, (p, n, r) => ({
    len: lerp(0.55, 1.05, r()) * (n.y < -0.4 ? 0.8 : 1),
    w: lerp(0.011, 0.018, r()),
    dir: jitter(V(n.x * 0.8 - 0.35, n.y * 0.8 + 0.1, n.z * 0.8), r, 0.7),
    col: tawny(r, n.y > 0.75 ? 0.25 : 0),
  }));
  g.fAbdomen = scatterFur(g.abdomen, 70000, 12, (p, n, r) => {
    const t = clamp(-p.x / 6.9);
    const [i, f] = seg(t);
    const band = 1 - ss(0.18, 0.42, f);
    if (r() > 0.22 + 0.78 * band) return null;
    const pale = band * (i > 0 ? 1 : 0.5);
    return {
      len: lerp(0.22, 0.46, r()) * (i === 0 ? 1.7 : 1),
      w: lerp(0.009, 0.014, r()),
      dir: jitter(V(-1, n.y * 0.35, n.z * 0.35), r, 0.45),
      col: mix3(tawny(r), [0.58, 0.43, 0.24], pale * 0.7),
    };
  });
  g.fHead = scatterFur(g.head, 26000, 13, (p, n, r) => {
    if (Math.abs(p.z) > 1.0 && p.y > -0.75 && p.y < 0.95) return null;
    if (p.y < -1.35) return null;
    if (n.x > 0.6 && p.y < -0.5 && r() > 0.3) return null;
    return {
      len: lerp(0.2, 0.5, r()) * (p.y > 0.7 ? 1.5 : 1),
      w: lerp(0.009, 0.014, r()),
      dir: jitter(V(n.x, n.y + 0.35, n.z), r, 0.8),
      col: mix3(tawny(r), [0.5, 0.38, 0.22], 0.4),
    };
  });
  for (const [i, leg] of g.legs.entries())
    leg.fur = leg.seg.map((s, k) =>
      scatterFur(s, [900, 900, 1000][k], 20 + i * 3 + k, (p, n, r) => ({
        len: lerp(0.12, 0.34, r()) * (k === 0 ? 1.3 : 1) * (i === 2 && k === 1 ? 1.5 : 1),
        w: lerp(0.007, 0.011, r()),
        dir: jitter(V(n.x, 0.9, n.z), r, 0.4),
        col: mix3(tawny(r, 0.15), [0.42, 0.3, 0.16], 0.3),
      }))
    );

  // --- wings: flat outlines with a gentle camber. aWing = span, chord.
  const wing = (L, lead, trail) => {
    const pos = [];
    const aw = [];
    const idx = [];
    const n = 44;
    const m = 14;
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= m; j++) {
        const s = i / n;
        const c = j / m;
        const x = lerp(lead(s), trail(s), c);
        pos.push(x, 0.16 * Math.sin(Math.PI * c) * Math.sin(Math.PI * Math.min(1, s * 1.1)) + 0.05 * Math.sin(c * 17 + s * 4) * s, s * L);
        aw.push(s, c, lead(s) - trail(s));
      }
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        const a = i * (m + 1) + j;
        idx.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1);
      }
    const w = new THREE.BufferGeometry();
    w.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    w.setAttribute('aWing', new THREE.Float32BufferAttribute(aw, 3));
    w.setIndex(idx);
    w.computeVertexNormals();
    return w;
  };
  g.fore = wing(
    9.2,
    curve1([[0, 0.12], [0.3, 0.38], [0.6, 0.42], [0.85, 0.1], [0.96, -0.5], [1, -1.05]]),
    curve1([[0, -0.2], [0.2, -0.95], [0.5, -2.0], [0.75, -2.5], [0.9, -2.35], [1, -1.25]])
  );
  g.hind = wing(
    6.4,
    curve1([[0, 0.1], [0.4, 0.28], [0.8, 0.0], [1, -0.65]]),
    curve1([[0, -0.2], [0.3, -1.15], [0.6, -1.7], [0.85, -1.5], [1, -0.8]])
  );

  // --- faceted eye: one tile of a hexagonal lattice of little domes
  const tw = 128;
  const thh = 222;
  const data = new Uint8Array(tw * thh * 4);
  for (let y = 0; y < thh; y++)
    for (let x = 0; x < tw; x++) {
      const px = (x + 0.5) / tw;
      const py = ((y + 0.5) / thh) * Math.sqrt(3);
      let best = 9;
      let qx = 0;
      let qy = 0;
      for (let a = 0; a <= 1; a++)
        for (let b = 0; b <= 1; b++)
          for (const o of [0, 0.5]) {
            if (o && (a || b)) continue;
            const cx = o ? 0.5 : a;
            const cy = (o ? 0.5 : b) * Math.sqrt(3);
            const d = Math.hypot(px - cx, py - cy);
            if (d < best) {
              best = d;
              qx = px - cx;
              qy = py - cy;
            }
          }
      const v = V(qx * 1.5, qy * 1.5, 1).normalize();
      const k = (y * tw + x) * 4;
      data[k] = (v.x * 0.5 + 0.5) * 255;
      data[k + 1] = (v.y * 0.5 + 0.5) * 255;
      data[k + 2] = (v.z * 0.5 + 0.5) * 255;
      data[k + 3] = 255;
    }
  g.hex = new THREE.DataTexture(data, tw, thh);
  g.hex.wrapS = g.hex.wrapT = THREE.RepeatWrapping;
  g.hex.repeat.set(64, 22);
  g.hex.magFilter = THREE.LinearFilter;
  g.hex.minFilter = THREE.LinearMipmapLinearFilter;
  g.hex.generateMipmaps = true;
  g.hex.anisotropy = 8;
  g.hex.needsUpdate = true;
  return g;
}

// Glossy shell material whose front can fade to a rim-lit x-ray view.
function shell(reveal, extra = {}) {
  const m = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.42,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
    side: reveal ? THREE.DoubleSide : THREE.FrontSide,
    ...extra,
  });
  if (reveal) {
    m.onBeforeCompile = (s) => {
      s.uniforms.uReveal = reveal;
      s.uniforms.uSample = U.uSample;
      s.fragmentShader = s.fragmentShader.replace(
        'void main() {',
        `uniform float uReveal;
        ${COMMON}
        void main() {
          if(uReveal>.001){
            float fr=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
            float op=gl_FrontFacing?.13+.87*fr*fr*fr:.34+.5*fr*fr;
            if(ditherT(gl_FrontFacing?0.:1.)>mix(1.,op,uReveal)) discard;
          }`
      );
    };
    m.customProgramCacheKey = () => 'reveal';
  }
  return m;
}

function wingMaterial(rig) {
  return new THREE.ShaderMaterial({
    uniforms: { uSample: U.uSample, ...rig, uHind: { value: 0 }, uFade: { value: 1 } },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec3 aWing; varying vec3 vWg,vP,vN;
      void main(){ vWg=aWing; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz;
        vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */ `
      varying vec3 vWg,vP,vN; uniform float uHind,uFade;
      ${RIG}
      ${COMMON}
      float vein(float d,float w){ return 1.-smoothstep(w*.5,w*1.3,abs(d)); }
      void main(){
        float s=vWg.x,c=vWg.y,w=vWg.z;
        float v=vein((c-.012)*w,.085);
        v=max(v,vein((c-.10-.03*s)*w,.05)*step(s,.9));
        v=max(v,vein((c-.30-.16*sin(s*2.6))*w,.038)*step(s,.93));
        v=max(v,vein((c-.55-.20*sin(s*2.2+.3))*w,.034)*step(s,.86)*(1.-uHind));
        v=max(v,vein((c-.80+.10*s)*w,.030)*step(s,.62));
        // Cross veins closing the cells.
        v=max(v,vein((s-.34-.10*c)*8.,.036)*step(.10,c)*step(c,.80));
        v=max(v,vein((s-.56+.14*c)*8.,.034)*step(.12,c)*step(c,.74));
        v=max(v,vein((s-.74+.20*c)*8.,.032)*step(.12,c)*step(c,.62)*(1.-uHind));
        v=max(v,vein((s-.86+.05*c)*8.,.030)*step(.10,c)*step(c,.42)*(1.-uHind));
        vec3 N=normalize(vN),V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=-N;
        float nv=dot(N,V), fr=pow(1.-nv,3.);
        float th=.9+.5*vnoise(vec3(s*7.,c*4.,2.))+.4*s;
        vec3 film=.5+.5*cos(6.2832*(th*mix(1.,.6,1.-nv)*vec3(1.,1.22,1.45)+vec3(0.,.1,.25)));
        vec3 H=normalize(uKeyDir+V),H2=normalize(uRimDir+V);
        vec3 amb=mix(uGround,uSky,.5+.5*N.y);
        vec3 col=amb*(.45+.35*film)+uKeyCol*(.10+pow(abs(dot(N,H)),60.)*1.2*film)
          +uRimCol*(.10+pow(abs(dot(N,H2)),40.)*.9*film)
          +(uKeyCol*pow(max(dot(-V,uKeyDir),0.),4.)+uRimCol*pow(max(dot(-V,uRimDir),0.),4.))*.35;
        vec3 vc=vec3(.10,.045,.018)*(amb+uKeyCol*.5+uRimCol*.4);
        col=mix(col,vc,v);
        float a=mix(.15+.45*fr,.88,v)*uFade;
        if(ditherT(3.)>a) discard;
        gl_FragColor=vec4(col,1.);
      }`,
  });
}

const UP = V(0, 1, 0);
const HIPS = [V(1.2, -1.25, 0.75), V(0.1, -1.5, 0.95), V(-1.0, -1.4, 0.85)];
// Default stance and tucked flight pose, for the +Z side.
export const STANCE = [V(2.5, -3.35, 1.8), V(0.3, -3.35, 3.2), V(-3.0, -3.35, 2.8)];
const TUCK = [V(1.7, -2.6, 0.9), V(-0.5, -3.3, 1.4), V(-3.5, -3.75, 1.35)];

export class Bee {
  // rig: light uniforms. detail: fraction of the full coat.
  constructor(rig, detail = 1) {
    const G = (CACHE = CACHE || build());
    const width = detail >= 0.9 ? 1 : Math.min(2.4, 1 / Math.sqrt(detail));
    this.reveal = { value: 0 };
    this.root = new THREE.Group();
    this.root.rotation.order = 'YZX';
    const skin = shell(null);
    const abdSkin = shell(this.reveal);
    this.fur = furMaterial(rig, width);
    this.abdFur = furMaterial(rig, width);
    const coat = (g, m, parent) => {
      const f = furMesh(detail >= 0.99 ? g : thin(g, detail), m);
      parent.add(f);
      return f;
    };
    const add = (g, m, parent) => {
      const o = new THREE.Mesh(g, m);
      o.castShadow = o.receiveShadow = true;
      parent.add(o);
      return o;
    };

    add(G.thorax, skin, this.root);
    coat(G.fThorax, this.fur, this.root);

    this.abd = new THREE.Group();
    this.abd.position.copy(ABDOMEN);
    this.root.add(this.abd);
    add(G.abdomen, abdSkin, this.abd);
    coat(G.fAbdomen, this.abdFur, this.abd);
    // Gullet leading to the honey stomach, only seen in the x-ray view.
    this.gullet = add(
      tube([V(0.3, 0.05, 0), V(-0.4, 0.1, 0), V(-0.9, 0.05, 0), V(-1.25, -0.02, 0)], (t) => lerp(0.11, 0.24, t * t), 30, 16, () => [0.55, 0.26, 0.14]),
      shell({ value: 1 }),
      this.abd
    );
    this.gullet.castShadow = false;

    this.head = new THREE.Group();
    this.head.position.copy(HEAD);
    this.root.add(this.head);
    add(G.head, skin, this.head);
    coat(G.fHead, this.fur, this.head);
    const eyeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0.02, 0.012, 0.009),
      roughness: 0.28,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2,
      normalMap: G.hex,
      normalScale: new THREE.Vector2(0.55, 0.55),
    });
    const black = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(0.015, 0.01, 0.008), roughness: 0.15, clearcoat: 1 });
    this.ant = [];
    this.mand = [];
    for (const s of [1, -1]) {
      const e = add(G.eye, eyeMat, this.head);
      e.position.set(0.82, 0.12, 1.24 * s);
      e.scale.set(0.6, 1.08, 0.42);
      e.rotation.x = -0.16 * s;
      const a = new THREE.Group();
      a.position.set(1.52, -0.05, 0.32 * s);
      a.scale.z = s;
      this.head.add(a);
      add(G.antenna, shell(null, { side: THREE.DoubleSide }), a);
      this.ant.push(a);
      const j = new THREE.Group();
      j.position.set(0.98, -1.42, 0.42 * s);
      j.scale.z = s;
      this.head.add(j);
      add(G.mandible, shell(null, { side: THREE.DoubleSide }), j);
      this.mand.push(j);
    }
    for (const p of [V(1.12, 1.0, 0), V(0.86, 1.1, 0.26), V(0.86, 1.1, -0.26)]) {
      const o = add(G.bead, black, this.head);
      o.position.copy(p);
      o.scale.setScalar(0.1);
    }
    this.mouth = new THREE.Object3D();
    this.mouth.position.copy(MOUTH);
    this.head.add(this.mouth);
    this.tongue = new THREE.Group();
    this.mouth.add(this.tongue);
    add(G.sheath, skin, this.tongue);
    add(G.glossa, skin, this.tongue);
    this.tip = new THREE.Object3D();
    this.tip.position.set(0, -1, 0);
    this.tongue.add(this.tip);

    this.legs = [];
    for (let i = 0; i < 3; i++)
      for (const s of [1, -1]) {
        const meshes = G.legs[i].seg.map((g, k) => {
          const o = add(g, skin, this.root);
          if (detail > 0.12) coat(G.legs[i].fur[k], this.fur, o);
          return o;
        });
        this.legs.push({ i, s, L: G.legs[i].L, meshes, hip: V(HIPS[i].x, HIPS[i].y, HIPS[i].z * s), foot: V() });
      }

    this.wings = [];
    for (const s of [1, -1]) {
      const side = new THREE.Group();
      side.scale.z = s;
      this.root.add(side);
      const pair = [];
      for (const k of [0, 1]) {
        const m = wingMaterial(rig);
        m.uniforms.uHind.value = k;
        const w = new THREE.Mesh(k ? G.hind : G.fore, m);
        w.frustumCulled = false;
        const h = new THREE.Group();
        h.rotation.order = 'YXZ';
        h.position.set(k ? -0.55 : 0.3, k ? 1.3 : 1.45, k ? 1.0 : 0.95);
        h.add(w);
        side.add(h);
        pair.push(h);
      }
      this.wings.push(pair);
    }
    this.setReveal(0);
    this.drink(0, 0);
    this.tuck(0);
    this.flap(0, 0);
  }

  // amount 0 = folded over the back, 1 = full stroke; phase in radians.
  flap(amount, phase, fanning = false) {
    const sn = Math.sin(phase);
    const cs = Math.cos(phase);
    for (const pair of this.wings)
      pair.forEach((h, k) => {
        const lag = k ? 0.12 : 0;
        const up = fanning ? -0.42 - 0.62 * sn : -0.3 - 0.95 * sn;
        const sweep = (fanning ? -0.55 : -0.12) + 0.3 * cs - lag;
        h.rotation.set(
          lerp(k ? -0.06 : -0.11, up, amount),
          lerp(k ? -1.12 : -1.24, sweep, amount),
          lerp(0.04, 0.6 * cs, amount)
        );
      });
  }

  tuck(k, sway = 0) {
    for (const l of this.legs) {
      const a = STANCE[l.i];
      const b = TUCK[l.i];
      l.foot.set(lerp(a.x, b.x, k) + sway * (l.i - 1) * 0.3, lerp(a.y, b.y, k) + sway * l.s * 0.15, lerp(a.z, b.z, k) * l.s);
    }
    this.solveLegs();
  }

  // Walking gait in body space. dist is the distance covered.
  walk(dist) {
    for (const l of this.legs) {
      const a = STANCE[l.i];
      const tri = (l.i + (l.s > 0 ? 0 : 1)) % 2;
      const ph = (((dist / 2.4 + tri * 0.5) % 1) + 1) % 1;
      const swing = ph < 0.35;
      const q = swing ? ss(0, 1, ph / 0.35) : 1 - (ph - 0.35) / 0.65;
      l.foot.set(a.x + (q - 0.5) * 1.5, a.y + (swing ? 0.55 * Math.sin((ph / 0.35) * Math.PI) : 0), a.z * l.s);
    }
    this.solveLegs();
  }

  // Plant feet at world positions, ordered front/mid/hind, +Z side first.
  plant(points) {
    this.root.updateMatrixWorld(true);
    this.legs.forEach((l, i) => this.root.worldToLocal(l.foot.copy(points[i])));
    this.solveLegs();
  }

  solveLegs() {
    const dir = V();
    const pole = V();
    const flat = V();
    for (const l of this.legs) {
      const [a, b, c] = l.L;
      flat.copy(l.hip).sub(l.foot);
      flat.y = 0;
      const fl = flat.length() || 1;
      const ankle = l.foot.clone().addScaledVector(flat, (0.72 * c * Math.min(1, fl / 1.2)) / fl);
      ankle.y += 0.62 * c;
      dir.copy(ankle).sub(l.hip);
      const max = (a + b) * 0.985;
      const d = clamp(dir.length(), Math.abs(a - b) + 0.05, max);
      dir.normalize();
      ankle.copy(l.hip).addScaledVector(dir, d);
      const x = (a * a - b * b + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, a * a - x * x));
      pole.set(l.i === 0 ? 0.5 : l.i === 2 ? -0.5 : 0, 1, 0.9 * l.s);
      pole.addScaledVector(dir, -pole.dot(dir)).normalize();
      const knee = l.hip.clone().addScaledVector(dir, x).addScaledVector(pole, h);
      this.seg(l.meshes[0], l.hip, knee, a);
      this.seg(l.meshes[1], knee, ankle, b);
      this.seg(l.meshes[2], ankle, l.foot, c);
    }
  }

  seg(mesh, a, b, L) {
    const d = V().copy(b).sub(a);
    const len = Math.max(0.05, d.length());
    mesh.position.copy(a);
    mesh.quaternion.setFromUnitVectors(UP, d.divideScalar(len));
    mesh.scale.set(1, len / L, 1);
  }

  // Tongue length in mm and swing angle (0 = straight down, + = forward).
  drink(length, angle) {
    const l = Math.max(0.05, length);
    this.tongue.scale.set(1, l, 1);
    this.tongue.rotation.z = angle;
    this.tongue.visible = length > 0.06;
  }

  antennae(t, seed = 0, lift = 0) {
    this.ant.forEach((a, i) => {
      const k = seed + i * 2.1;
      a.rotation.z = lift + 0.13 * Math.sin(t * 3.1 + k) + 0.06 * Math.sin(t * 7.3 + k * 2);
      a.rotation.y = 0.1 * Math.sin(t * 2.3 + k * 1.7);
    });
  }

  jaws(open) {
    this.mand.forEach((j, i) => (j.rotation.x = i ? open : -open));
  }

  setReveal(k) {
    this.reveal.value = k;
    this.abdFur.uniforms.uOpacity.value = 1 - 0.86 * k;
    this.gullet.visible = k > 0.01;
  }

  // Move the whole bee so that one of its points sits at a world position.
  align(part, target) {
    this.root.position.set(0, 0, 0);
    this.root.updateMatrixWorld(true);
    const p = part.getWorldPosition(V());
    this.root.position.copy(target).sub(p);
    this.root.updateMatrixWorld(true);
  }
}
