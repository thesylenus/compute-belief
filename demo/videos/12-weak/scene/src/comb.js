import * as THREE from 'three';
import { v3, rng, gridGeo } from './util.js';
import { detail, liquid } from './materials.js';

const S3 = Math.sqrt(3);

function hexPts(R) {
  return Array.from({ length: 6 }, (_, k) => {
    const a = Math.PI / 6 + k * Math.PI / 3;
    return new THREE.Vector2(R * Math.cos(a), R * Math.sin(a));
  });
}

// Hexagonal lid: rho runs 0 at the centre to 1 at the rim.
export function hexDome(R, height, power = 2, rings = 22, seg = 60) {
  const g = gridGeo(rings, seg, (u, v) => {
    const rho = Math.max(u, 0.002), th = v * Math.PI * 2;
    const phi = th - Math.round(th / (Math.PI / 3)) * (Math.PI / 3);
    const r = rho * R * (S3 / 2) / Math.cos(phi);
    return [r * Math.cos(th), r * Math.sin(th), height * (1 - Math.pow(rho, power))];
  }, { wrap: true });
  const uv = g.attributes.uv, rho = new Float32Array(uv.count);
  for (let i = 0; i < uv.count; i++) rho[i] = uv.getX(i);
  g.setAttribute('aRho', new THREE.BufferAttribute(rho, 1));
  return g;
}

export const WAX = { color: '#c78a35', roughness: 0.55 };
export const CAP = { color: '#dfae5e', roughness: 0.58 };
export const waxLook = (glow, extra = {}) => ({ scale: 5, amt: 0.2, bump: 0.22, sss: '#ff9a35', glow, ...extra });

// Flat comb facing +Z with its rims at z = 0. pick(x, y, random) -> 'cap' | 'honey' | 'empty' | 'none'
export function makeComb({ R = 1, cols = 8, rows = 6, pick, glow = 0.2, radial = 0, seed = 1, ripe = 0.95, depth = 0.8 }) {
  const rand = rng(seed), cells = [];
  for (let r = -rows; r <= rows; r++) for (let c = -cols; c <= cols; c++) {
    const x = (c + (r & 1) * 0.5) * S3 * R, y = r * 1.5 * R;
    cells.push({ x, y, type: pick(x, y, rand), j: [rand(), rand(), rand(), rand()] });
  }
  const group = new THREE.Group();
  const shape = new THREE.Shape(hexPts(R * 0.975));
  shape.holes.push(new THREE.Path(hexPts(R * 0.89).reverse()));
  const wall = new THREE.ExtrudeGeometry(shape, { depth: depth * R, bevelEnabled: true, bevelThickness: 0.035 * R, bevelSize: 0.03 * R, bevelSegments: 2 });
  wall.translate(0, 0, -(depth + 0.035) * R);
  const waxMat = detail(WAX, waxLook(glow, { radial }));
  const capMat = detail(CAP, waxLook(glow * 0.8, { radial, bump: 0.34, scale: 6 }));
  const honeyMat = liquid('hive', { ripe, thick: 0.75, glow: 0.45 });

  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = v3(1, 1, 1), p = v3(), col = new THREE.Color();
  const inst = (geo, mat, list, z, zj, sj, cj) => {
    if (!list.length) return null;
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((c, i) => {
      s.setScalar(1 - sj * c.j[0]); q.setFromAxisAngle(v3(0, 0, 1), (c.j[2] - 0.5) * 0.03);
      im.setMatrixAt(i, m.compose(p.set(c.x, c.y, z + zj * (c.j[1] - 0.5)), q, s));
      if (cj) im.setColorAt(i, col.setRGB(1 - cj * c.j[3], 1 - cj * 1.25 * c.j[3], 1 - cj * 1.6 * c.j[3]));
    });
    im.frustumCulled = false; im.castShadow = !!cj; im.receiveShadow = true; group.add(im);
    return im;
  };
  inst(wall, waxMat, cells, 0, 0.05 * R, 0.015, 0.22);
  inst(hexDome(R * 0.93, 0.13 * R, 2.4, 12, 48), capMat, cells.filter((c) => c.type === 'cap'), -0.07 * R, 0.05 * R, 0.01, 0.3);
  inst(hexDome(R * 0.915, 0.17 * R, 3, 10, 36), honeyMat, cells.filter((c) => c.type === 'honey'), -0.3 * R, 0.16 * R, 0, 0);

  const back = new THREE.Mesh(new THREE.PlaneGeometry((cols * 2 + 2.5) * S3 * R, (rows * 3 + 2.5) * R),
    detail({ color: '#6b3d12', roughness: 0.7 }, waxLook(glow * 0.45, { radial, amt: 0.3 })));
  back.position.z = -(depth - 0.02) * R; back.receiveShadow = true; group.add(back);
  return { group, cells, waxMat, capMat, honeyMat, setGlow(g) {
    waxMat.userData.u.uGlow.value = g; capMat.userData.u.uGlow.value = g * 0.8; back.material.userData.u.uGlow.value = g * 0.45;
  } };
}
