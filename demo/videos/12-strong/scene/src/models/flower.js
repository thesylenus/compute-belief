import * as THREE from 'three';
import { V, clamp, curve1, lerp, loft, rng, ss, tube } from '../util.js';
import { furMaterial, furMesh, scatterFur } from './fur.js';

// Borage: five pointed blue petals, a white throat, a dark cone of anthers and
// hairy sepals. The bloom lies in the XZ plane; petal 0 points along -X.
const R0 = 0.9;
const R1 = 16;

export function petalHeight(r, l) {
  return (
    1.0 * ss(0, 7, r) -
    0.9 * ss(9, 16, r) +
    0.045 * l * l * ss(1, 6, r) -
    0.14 * Math.exp(-((l / 0.35) ** 2)) +
    0.1 * Math.sin(r * 0.9 + l * 1.5) * ss(3, 9, r)
  );
}
// Height of petal 0 under a world point (flower at the origin).
export const petal0 = (x, z) => petalHeight(-x, -z);

const halfWidth = curve1([[0, 0.9], [0.2, 2.8], [0.45, 4.6], [0.7, 3.9], [0.88, 1.7], [1, 0.03]]);

let CACHE = null;
function build() {
  const g = {};
  const n = 110;
  const m = 60;
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const t = i / n;
      const q = (j / m) * 2 - 1;
      const r = lerp(R0, R1, t);
      const ruffle = 1 + 0.035 * Math.sin(t * 23 + (q > 0 ? 1 : 0)) * Math.abs(q);
      const l = q * halfWidth(t) * ruffle;
      pos.push(r, petalHeight(r, l), l);
      uv.push(t, j / m);
    }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = i * (m + 1) + j;
      idx.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1);
    }
  g.petal = new THREE.BufferGeometry();
  g.petal.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.petal.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.petal.setIndex(idx);
  g.petal.computeVertexNormals();

  // Petal colour: borage blue, pale throat, violet edges, branching veins.
  const S = 512;
  const data = new Uint8Array(S * S * 4);
  const r = rng(5);
  const grain = Array.from({ length: 64 }, () => r());
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const t = x / S;
      const q = (y / S) * 2 - 1;
      const a = Math.abs(q);
      const throat = 1 - ss(0.02, 0.2, t);
      const edge = ss(0.5, 1, a) * 0.5 + ss(0.75, 1, t) * 0.4;
      let c = [75, 99, 201];
      c = c.map((v, k) => lerp(v, [104, 84, 200][k], edge));
      c = c.map((v, k) => lerp(v, [206, 214, 243][k], throat * 0.85));
      // Veins leave the midrib and sweep toward the tip.
      const f = (t - a * 0.34) * 17;
      const side = Math.abs((((f % 1) + 1) % 1) - 0.5) * 2;
      const fine = Math.abs(((((t - a * 0.2) * 61) % 1) + 1) % 1 - 0.5) * 2;
      const vein = Math.max(
        1 - ss(0, 0.028, a),
        (1 - ss(0, 0.16, side)) * 0.62 * (1 - ss(0.75, 1, a)),
        (1 - ss(0, 0.3, fine)) * 0.2
      );
      const g0 = grain[(x >> 3) & 63] * 0.03 + grain[((y >> 2) + 17) & 63] * 0.03;
      const k = (y * S + x) * 4;
      for (let b = 0; b < 3; b++) data[k + b] = clamp(c[b] * (1 - vein * [0.42, 0.4, 0.2][b]) * (0.97 + g0), 0, 255);
      data[k + 3] = 255;
    }
  g.map = new THREE.DataTexture(data, S, S);
  g.map.colorSpace = THREE.SRGBColorSpace;
  g.map.magFilter = THREE.LinearFilter;
  g.map.minFilter = THREE.LinearMipmapLinearFilter;
  g.map.generateMipmaps = true;
  g.map.anisotropy = 8;
  g.map.needsUpdate = true;

  g.petalHair = scatterFur(g.petal, 9000, 41, (p, nn, rr) => {
    const t = (p.x - R0) / (R1 - R0);
    const edge = Math.abs(p.z) / Math.max(0.1, halfWidth(t));
    if (rr() > 0.25 + 0.75 * ss(0.75, 1, edge)) return null;
    return {
      len: lerp(0.12, 0.34, rr()),
      w: lerp(0.007, 0.011, rr()),
      dir: V(0.4 + rr() * 0.4, 0.8, Math.sign(p.z) * edge * 0.8 + rr() - 0.5),
      col: [0.55, 0.6, 0.85],
    };
  });

  g.anther = loft(
    40,
    18,
    (t) => {
      const w = lerp(0.62, 0.1, Math.pow(t, 1.3)) * (t > 0.98 ? 0.4 : 1);
      return { c: V(lerp(0.85, 0.12, Math.pow(t, 0.85)), lerp(0.4, 6.2, t), 0), u: V(w * 0.75, 0, 0), v: V(0, 0, w) };
    },
    (t) => [lerp(0.07, 0.018, t), lerp(0.03, 0.01, t), lerp(0.13, 0.035, t)]
  );
  g.scale = loft(
    20,
    16,
    (t) => {
      const w = 0.72 * Math.pow(Math.sin(Math.PI * clamp(t * 0.93 + 0.05)), 0.7) + 0.01;
      return { c: V(1.25 + 0.75 * Math.sin(t * 1.9), 0.25 + 1.55 * t, 0), u: V(w * 0.35, 0, 0), v: V(0, 0, w) };
    },
    () => [0.8, 0.8, 0.86]
  );
  g.sepal = loft(
    50,
    18,
    (t) => {
      const w = 0.95 * Math.pow(Math.sin(Math.PI * clamp(t * 0.8 + 0.2)), 0.8) + 0.01;
      return { c: V(1 + 13.5 * t, -0.75 + 0.9 * t - 1.8 * t * t, 0), u: V(0, w * 0.3, 0), v: V(0, 0, w) };
    },
    (t) => [lerp(0.08, 0.12, t), lerp(0.19, 0.14, t), lerp(0.055, 0.07, t)]
  );
  g.stem = tube([V(0, -0.4, 0), V(0.3, -6, -0.5), V(2.5, -16, -3), V(6, -42, -7)], () => 0.8, 40, 16, () => [0.12, 0.2, 0.07]);
  const bristles = (len) => (p, nn, rr) => ({
    len: lerp(0.4, 1, rr()) * len,
    w: lerp(0.012, 0.02, rr()),
    dir: V(nn.x + 0.4, nn.y, nn.z).add(V(rr() - 0.5, rr() - 0.5, rr() - 0.5).multiplyScalar(0.5)),
    col: [0.62, 0.68, 0.55],
  });
  g.sepalHair = scatterFur(g.sepal, 2600, 42, bristles(1.5));
  g.stemHair = scatterFur(g.stem, 7000, 43, bristles(1.7));
  return g;
}

export function makeFlower(rig, detailed = true) {
  const G = (CACHE = CACHE || build());
  const o = new THREE.Group();
  const petal = new THREE.MeshPhysicalMaterial({
    map: G.map,
    emissiveMap: G.map,
    emissive: new THREE.Color(0.1, 0.11, 0.17), // light coming through the petal
    roughness: 0.62,
    side: THREE.DoubleSide,
    sheen: 0.4,
    sheenRoughness: 0.5,
    sheenColor: new THREE.Color(0.4, 0.5, 1),
  });
  const solid = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, side: THREE.DoubleSide });
  const hair = furMaterial(rig, 1);
  const add = (g, mat, parent) => {
    const k = new THREE.Mesh(g, mat);
    k.castShadow = k.receiveShadow = true;
    parent.add(k);
    return k;
  };
  for (let i = 0; i < 5; i++) {
    const a = Math.PI + (i * Math.PI * 2) / 5;
    const p = new THREE.Group();
    p.rotation.y = a;
    o.add(p);
    add(G.petal, petal, p);
    if (detailed) p.add(furMesh(G.petalHair, hair));
    add(G.anther, solid, p);
    const s = new THREE.Group();
    s.rotation.y = a + Math.PI / 5;
    o.add(s);
    add(G.scale, solid, s);
    add(G.sepal, solid, s);
    s.add(furMesh(G.sepalHair, hair));
  }
  add(G.stem, solid, o);
  o.add(furMesh(G.stemHair, hair));
  return o;
}
