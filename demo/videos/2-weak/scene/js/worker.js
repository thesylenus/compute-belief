// The worker. Faces local +Z, left side is +X. Limbs are solved with two-bone IK
// from hand and foot targets given in his own local space.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const lam = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });

function ik(a, target, l1, l2, pole) {
  const dir = target.clone().sub(a);
  const L = Math.min(Math.max(dir.length(), Math.abs(l1 - l2) + .03), (l1 + l2) * .999);
  dir.normalize();
  const end = a.clone().addScaledVector(dir, L);
  const c = Math.min(1, Math.max(-1, (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L)));
  const perp = pole.clone().addScaledVector(dir, -pole.dot(dir));
  if (perp.lengthSq() < 1e-6) perp.set(0, 0, 1);
  perp.normalize();
  const mid = a.clone().addScaledVector(dir, l1 * c).addScaledVector(perp, l1 * Math.sqrt(1 - c * c));
  return { mid, end, dir: end.clone().sub(mid).normalize() };
}
// world-aligned offset -> local offset for a body turned by yaw
export function toLocal(wx, wy, wz, yaw) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return [wx * c - wz * s, wy, wx * s + wz * c];
}

export function makeWorker() {
  const root = new THREE.Group();
  const M = {
    jacket: lam('#F2A51E', { emissive: '#F2A51E', emissiveIntensity: 0 }), trim: lam('#b9770f'),
    skin: lam('#c78c66'), pants: lam('#2c3650'), boot: lam('#4a3426'), hat: lam('#2a3d58'), hatRim: lam('#36506f'),
    dark: lam('#1c1512'), bag: lam('#56604a'), wood: lam('#8a5a34'), steel: lam('#b9c0c6'), cream: lam('#f1e2c4'),
    simit: lam('#a9632a'), tea: lam('#b33a14', { emissive: '#8a2408', emissiveIntensity: .5 }), glass: lam('#e6f0f0'), bucket: lam('#54606c')
  };
  const mesh = (g, m, p = root) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; p.add(o); return o; };
  const limb = (r0, r1, m) => mesh(new THREE.CylinderGeometry(r1, r0, 1, 16), m);
  const ball = (r, m, p) => mesh(new THREE.SphereGeometry(r, 18, 14), m, p);
  const setLimb = (o, a, b) => {
    const d = b.clone().sub(a), L = d.length();
    o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(UP, d.divideScalar(L)); o.scale.set(1, L, 1);
  };

  // torso and head
  const chest = new THREE.Group(); root.add(chest);
  const prof = [[.165, -.1], [.185, -.09], [.18, .0], [.172, .1], [.185, .22], [.205, .34], [.2, .42], [.165, .47], [.09, .505], [.0, .51]].map(p => new THREE.Vector2(p[0], p[1]));
  const torso = mesh(new THREE.LatheGeometry(prof, 28), M.jacket, chest); torso.scale.set(1.06, 1, .7);
  const collar = mesh(new THREE.TorusGeometry(.075, .026, 10, 22), M.jacket, chest); collar.rotation.x = Math.PI / 2; collar.position.y = .505;
  const hem = mesh(new THREE.TorusGeometry(.183, .013, 8, 28), M.trim, chest); hem.rotation.x = Math.PI / 2; hem.position.y = -.085; hem.scale.set(1.06, .72, 1);
  const zip = mesh(new THREE.BoxGeometry(.014, .5, .012), M.trim, chest); zip.position.set(0, .18, .137); zip.rotation.x = .03;
  for (const s of [-1, 1]) { const p = mesh(new THREE.BoxGeometry(.09, .014, .012), M.trim, chest); p.position.set(s * .1, .05, .118); p.rotation.y = s * .3; }
  const bag = new THREE.Group(); chest.add(bag);
  const bg = mesh(new THREE.SphereGeometry(1, 18, 14), M.bag, bag); bg.scale.set(.15, .21, .1); bg.position.set(0, .22, -.2);
  const bf = mesh(new THREE.BoxGeometry(.2, .12, .05), M.bag, bag); bf.position.set(0, .13, -.28);
  for (const s of [-1, 1]) { const p = mesh(new THREE.TorusGeometry(.15, .013, 6, 20, Math.PI), M.dark, bag); p.position.set(s * .12, .28, 0); p.rotation.set(0, Math.PI / 2, 0); }

  const head = new THREE.Group(); head.position.y = .5; head.scale.setScalar(1.08); chest.add(head);
  const neck = mesh(new THREE.CylinderGeometry(.045, .05, .1, 14), M.skin, head); neck.position.y = .04;
  const sk = ball(1, M.skin, head); sk.scale.set(.092, .118, .104); sk.position.y = .15;
  const beard = mesh(new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, Math.PI * .6, Math.PI * .4), M.dark, head); beard.scale.set(.095, .12, .108); beard.position.set(0, .15, .002);
  const hair = ball(1, M.dark, head); hair.scale.set(.097, .09, .09); hair.position.set(0, .165, -.022);
  const hat = mesh(new THREE.SphereGeometry(1, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.hat, head); hat.scale.set(.11, .115, .12); hat.position.set(0, .185, -.004); hat.rotation.x = -.12;
  const rim = mesh(new THREE.TorusGeometry(.107, .019, 8, 26), M.hatRim, head); rim.rotation.x = Math.PI / 2 - .12; rim.position.set(0, .19, -.004); rim.scale.set(1, 1.08, 1);
  const nose = ball(1, M.skin, head); nose.scale.set(.015, .024, .024); nose.position.set(0, .142, .108);
  for (const s of [-1, 1]) {
    const e = ball(.0095, M.dark, head); e.position.set(s * .034, .163, .096);
    const b = mesh(new THREE.BoxGeometry(.034, .008, .01), M.dark, head); b.position.set(s * .036, .181, .096); b.rotation.y = s * .3;
    const r = ball(1, M.skin, head); r.scale.set(.014, .028, .02); r.position.set(s * .094, .148, -.004);
  }

  const pelvis = ball(1, M.pants); pelvis.scale.set(.165, .12, .12);
  const arm = [], leg = [];
  for (let i = 0; i < 2; i++) {
    arm.push({ up: limb(.068, .056, M.jacket), lo: limb(.056, .046, M.jacket), sh: ball(.074, M.jacket), el: ball(.057, M.jacket), hand: ball(1, M.skin), prop: new THREE.Group() });
    arm[i].hand.scale.set(.036, .052, .04); root.add(arm[i].prop);
    const boot = new THREE.Group(); root.add(boot);
    const b1 = mesh(new THREE.SphereGeometry(1, 16, 12), M.boot, boot); b1.scale.set(.054, .05, .135); b1.position.set(0, -.04, .05);
    const b2 = mesh(new THREE.CylinderGeometry(.052, .055, .12, 14), M.boot, boot); b2.position.y = .01;
    const b3 = mesh(new THREE.BoxGeometry(.095, .022, .25), M.dark, boot); b3.position.set(0, -.079, .045);
    leg.push({ up: limb(.088, .066, M.pants), lo: limb(.066, .054, M.pants), kn: ball(.067, M.pants), boot });
  }

  // props, all built with +Z pointing away from his body
  const P = {}, prop = (name, side, build) => { const g = new THREE.Group(); build(g); g.visible = false; arm[side].prop.add(g); P[name] = g; };
  prop('simit', 1, g => {
    const t = mesh(new THREE.TorusGeometry(.082, .024, 12, 30), M.simit, g); t.rotation.y = Math.PI / 2; t.position.set(0, .075, .03);
    for (let i = 0; i < 26; i++) { const a = i * 2.4, s = ball(.0055, M.cream, g); s.position.set(-.022, .075 + Math.sin(a) * (.074 + (i % 3) * .008), .03 + Math.cos(a) * (.074 + (i % 3) * .008)); }
  });
  const teaGlass = g => {
    const pts = [[.0, 0], [.027, 0], [.029, .02], [.022, .05], [.026, .075], [.036, .1]].map(p => new THREE.Vector2(p[0], p[1]));
    const o = mesh(new THREE.LatheGeometry(pts, 18), M.tea, g); o.position.y = .03;
    const r = mesh(new THREE.TorusGeometry(.036, .004, 6, 20), M.glass, g); r.rotation.x = Math.PI / 2; r.position.y = .132;
    const s = mesh(new THREE.CylinderGeometry(.06, .04, .012, 20), M.glass, g); s.position.y = .024;
    g.position.z = .05; g.scale.setScalar(1.25);
  };
  prop('tea', 1, teaGlass);
  prop('scraper', 1, g => {
    const h = mesh(new THREE.CylinderGeometry(.016, .016, .16, 10), M.wood, g); h.rotation.x = Math.PI / 2; h.position.z = .06;
    const b = mesh(new THREE.BoxGeometry(.13, .01, .13), M.steel, g); b.position.z = .2;
  });
  prop('trowel', 1, g => {
    const h = mesh(new THREE.CylinderGeometry(.016, .016, .14, 10), M.wood, g); h.position.z = .05;
    const b = mesh(new THREE.BoxGeometry(.13, .3, .015), M.steel, g); b.position.z = .13;
    const n = mesh(new THREE.BoxGeometry(.02, .05, .1), M.steel, g); n.position.z = .09;
  });
  prop('roller', 1, g => {
    const h = mesh(new THREE.CylinderGeometry(.014, .014, .34, 10), M.wood, g); h.position.set(0, .13, .04); h.rotation.x = .3;
    const a = mesh(new THREE.BoxGeometry(.02, .02, .14), M.steel, g); a.position.set(0, .3, .14);
    const r = mesh(new THREE.CylinderGeometry(.042, .042, .27, 16), M.cream, g); r.rotation.z = Math.PI / 2; r.position.set(0, .3, .22);
  });
  prop('hawk', 0, g => {
    const h = mesh(new THREE.CylinderGeometry(.016, .016, .12, 10), M.wood, g); h.position.y = .06;
    const b = mesh(new THREE.BoxGeometry(.28, .016, .28), M.wood, g); b.position.y = .12;
    const l = ball(1, M.cream, g); l.scale.set(.1, .045, .09); l.position.y = .13;
  });
  prop('bucket', 0, g => {
    const b = mesh(new THREE.CylinderGeometry(.13, .1, .24, 20), M.bucket, g); b.position.y = -.34;
    const p = mesh(new THREE.CylinderGeometry(.118, .118, .01, 20), M.cream, g); p.position.y = -.222;
    const r = mesh(new THREE.TorusGeometry(.128, .006, 6, 24, Math.PI), M.steel, g); r.position.y = -.22; r.scale.y = 1.7;
  });

  const X = V(), sh = V(), hp = V();
  function pose(p) {
    chest.position.set(...p.hip); chest.rotation.set(p.lean || 0, p.twist || 0, p.roll || 0, 'YXZ'); chest.updateMatrix();
    pelvis.position.set(p.hip[0], p.hip[1] - .06, p.hip[2]);
    head.rotation.set(p.headPitch || 0, p.headYaw || 0, 0, 'YXZ');
    bag.visible = !!p.bag;
    [p.handL, p.handR].forEach((h, i) => {
      const s = i ? -1 : 1, A = arm[i];
      sh.set(s * .2, .425, 0).applyMatrix4(chest.matrix);
      const pole = p.elbow ? V(s * p.elbow[0], p.elbow[1], p.elbow[2]) : V(s * .6, -1, -.35);
      const k = ik(sh, X.set(...h), .3, .27, pole);
      setLimb(A.up, sh, k.mid); setLimb(A.lo, k.mid, k.end); A.sh.position.copy(sh); A.el.position.copy(k.mid);
      A.hand.position.copy(k.end).addScaledVector(k.dir, .035); A.hand.quaternion.setFromUnitVectors(UP, k.dir);
      A.prop.position.copy(A.hand.position);
      const r = i ? p.propRotR : p.propRotL; A.prop.rotation.set(...(r || [0, 0, 0]));
    });
    [p.footL, p.footR].forEach((f, i) => {
      const s = i ? -1 : 1, L = leg[i];
      hp.set(s * .09, -.05, 0).applyAxisAngle(UP, (p.twist || 0) * .4).add(X.set(...p.hip));
      const k = ik(hp, X.set(f[0], f[1] + .09, f[2]), .43, .43, p.knee ? V(...p.knee) : V(s * .12, 0, 1));
      setLimb(L.up, hp, k.mid); setLimb(L.lo, k.mid, k.end); L.kn.position.copy(k.mid);
      L.boot.position.copy(k.end); L.boot.rotation.set(f[3] || 0, s * .15, 0);
    });
    for (const n in P) P[n].visible = !!(p.props && p.props.includes(n));
  }
  return { root, pose, jacket: M.jacket };
}

export const stand = (o = {}) => ({
  hip: [0, .9, 0], footL: [.12, 0, .04], footR: [-.12, 0, -.04], handL: [.3, .92, .06], handR: [-.3, .92, .06], ...o
});
// one held step of a walk
export function walk(ph, o = {}) {
  const s = Math.sin(ph), c = Math.cos(ph);
  return {
    hip: [0, .885 - .025 * Math.abs(s), 0], lean: .07, twist: -.12 * s,
    footL: [.1, Math.max(0, c) * .1, .33 * s, s < 0 ? -s * .45 : -s * .25],
    footR: [-.1, Math.max(0, -c) * .1, -.33 * s, s > 0 ? s * .45 : s * .25],
    handL: [.29, .96, -.26 * s + .06], handR: [-.29, .96, .26 * s + .06], ...o
  };
}
