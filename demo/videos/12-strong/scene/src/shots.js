import * as THREE from 'three';
import { COMMON, ENVIRONMENT, U } from './glsl.js';
import { CUT, mass, ramp, ripeness, water } from './timeline.js';
import { V, clamp, halton, lerp, rng, ss } from './util.js';
import { Bee, CROP, STANCE } from './models/bee.js';
import { makeFlower, petal0 } from './models/flower.js';
import { CELL_W, makeSection, makeWall } from './models/comb.js';
import { Dots, Liquid } from './models/liquid.js';

const TAU = Math.PI * 2;
const FOV = 16; // about an 85 mm lens
const WINGBEAT = 240; // Hz: a whole number of strokes per shutter, so blur is steady
const mix2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// ---------------------------------------------------------------- shared rig

const LOOK = {
  garden: {
    env: 0, envGain: 0.65,
    key: [0.45, 0.5, -0.74], keyCol: [1.55, 1.28, 0.9],
    rim: [-0.45, 0.65, 0.62], rimCol: [0.42, 0.5, 0.58],
    sky: [0.26, 0.34, 0.42], ground: [0.05, 0.085, 0.05],
  },
  hive: {
    env: 1, envGain: 0.75,
    key: [-0.5, 0.65, 0.57], keyCol: [0.72, 0.57, 0.4],
    rim: [0.25, 0.4, -0.88], rimCol: [1.7, 0.86, 0.3],
    sky: [0.075, 0.055, 0.042], ground: [0.035, 0.018, 0.008],
  },
};

function dome(env, gain, bokeh) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(1, 48, 32),
    new THREE.ShaderMaterial({
      defines: { ENV: env },
      uniforms: { uSample: U.uSample, uGain: { value: gain }, uShift: { value: 0 }, uBokeh: { value: bokeh } },
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: /* glsl */ `varying vec3 vD;
        void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position*3000.,1.); gl_Position=p; }`,
      fragmentShader: /* glsl */ `
        varying vec3 vD; uniform float uGain,uShift,uBokeh;
        ${COMMON}
        ${ENVIRONMENT}
        void main(){
          vec3 d=normalize(vD); vec3 c=envColor(d);
          #if ENV==0
          if(uBokeh>0.){
            // Out-of-focus dew and leaf glints.
            vec2 a=vec2(atan(d.x,-d.z)+uShift,asin(clamp(d.y,-1.,1.)));
            for(int k=0;k<2;k++){
              float s=k==0?.075:.052; vec2 g=a/s+float(k)*7.3; vec2 id=floor(g);
              for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
                vec2 j=id+vec2(x,y); vec3 h=vec3(j,float(k)*13.);
                vec2 o=j+vec2(hash31(h+1.7),hash31(h+5.1));
                float r=mix(.18,.52,hash31(h+9.2)), l=length(g-o);
                float b=hash31(h+3.3); b=b*b*b*b;
                vec3 t=mix(vec3(.34,.55,.22),vec3(.55,.75,1.),hash31(h+8.8));
                c+=t*b*(1.-smoothstep(r*.82,r,l))*(.7+.3*smoothstep(r*.4,r*.85,l))*uBokeh;
              }
            }
          }
          #endif
          gl_FragColor=vec4(c*uGain,1.);
        }`,
    })
  );
  m.frustumCulled = false;
  m.renderOrder = -10;
  return m;
}

function makeEnvironment(renderer, env) {
  const pm = new THREE.PMREMGenerator(renderer);
  const s = new THREE.Scene();
  s.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(50, 64, 48),
      new THREE.ShaderMaterial({
        defines: { ENV: env },
        uniforms: { uSample: U.uSample },
        side: THREE.BackSide,
        vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: `varying vec3 vD; ${COMMON} ${ENVIRONMENT} void main(){ gl_FragColor=vec4(envColor(normalize(vD)),1.); }`,
      })
    )
  );
  const t = pm.fromScene(s, 0.02).texture;
  pm.dispose();
  return t;
}

// Scene with matching light uniforms (for custom shaders) and real lights (for
// the standard materials). The key light wanders across its area per sample,
// which turns hard shadow maps into soft shadows.
function stage(look, envMap, { gain = 1, bokeh = 0, reach = 16, soft = 5 } = {}) {
  const L = LOOK[look];
  const v = (a) => ({ value: new THREE.Vector3(...a) });
  const n = (a) => ({ value: new THREE.Vector3(...a).normalize() });
  const rig = {
    uKeyDir: n(L.key), uKeyCol: v(L.keyCol), uRimDir: n(L.rim), uRimCol: v(L.rimCol), uSky: v(L.sky), uGround: v(L.ground),
  };
  const scene = new THREE.Scene();
  scene.environment = envMap;
  scene.environmentIntensity = L.envGain;
  const backdrop = dome(L.env, gain, bokeh);
  scene.add(backdrop);
  const sun = new THREE.DirectionalLight(new THREE.Color(...L.keyCol), Math.PI);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 160 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.04;
  const rim = new THREE.DirectionalLight(new THREE.Color(...L.rimCol), Math.PI);
  scene.add(sun, sun.target, rim, rim.target);
  const kd = rig.uKeyDir.value;
  const tx = V().crossVectors(kd, V(0, 1, 0)).normalize();
  const ty = V().crossVectors(tx, kd).normalize();
  const light = (c, i) => {
    sun.target.position.copy(c);
    sun.position
      .copy(c)
      .addScaledVector(kd, 70)
      .addScaledVector(tx, (halton(i + 1, 7) - 0.5) * 2 * soft)
      .addScaledVector(ty, (halton(i + 1, 11) - 0.5) * 2 * soft);
    rim.target.position.copy(c);
    rim.position.copy(c).addScaledVector(rig.uRimDir.value, 70);
  };
  return { look: L, rig, scene, backdrop, light, liquidScene: new THREE.Scene(), liquids: [] };
}

function addLiquid(st, opts) {
  const l = new Liquid({ env: st.look.env, ...opts });
  st.liquids.push(l);
  st.liquidScene.add(l.mesh);
  return l;
}

const finish = (st, exposure, rest) => ({
  scene: st.scene, liquidScene: st.liquidScene, liquids: st.liquids, exposure, ...rest,
});

// ---------------------------------------------------------------- 1. flower

function shotFlower(env) {
  const st = stage('garden', env.garden, { bokeh: 1.0, reach: 20 });
  st.scene.add(makeFlower(st.rig));
  for (const [x, y, z, a, b] of [
    [25, -25, -72, 0.75, 0.4],
    [-27, -34, -80, 0.6, 1.3],
    [-34, -17, -98, 0.8, 2.2],
    [44, -40, -96, 0.7, 0.9],
  ]) {
    const f = makeFlower(st.rig, false);
    f.position.set(x, y, z);
    f.rotation.set(a, b, 0);
    st.scene.add(f);
  }
  const bee = new Bee(st.rig, 1);
  st.scene.add(bee.root);
  bee.jaws(0.12);

  const DX = -4.2;
  const base = petal0(DX, 0);
  const feet = [[-7.8, 1.5], [-7.8, -1.5], [-10.1, 2.4], [-10.1, -2.4], [-13.1, 1.5], [-13.1, -1.5]].map(([x, z]) =>
    V(x, petal0(x, z) + 0.06, z)
  );
  const drop = addLiquid(st, { specDir: [-0.35, 0.8, 0.5], specCol: [1, 1, 1.05], lit: 0.5 });
  drop.u.uBehind.value = 1.7;
  drop.u.uK.value = 0.34;

  const radius = (t) => Math.cbrt(lerp(1.15 ** 3, 0.62 ** 3, clamp((t - 1.85) / 2.0)));
  const centre = (t) => V(DX, base + radius(t) * 0.7, 0);

  return finish(st, 1.0, {
    update(t, i) {
      const r = radius(t);
      const c = centre(t);
      const lean = ramp(0.35, 1.6, t);
      const out = ramp(0.95, 1.75, t);
      const sip = ss(1.75, 1.95, t) * (1 - ss(3.8, 4.0, t));
      const touch = c.clone().add(V(-0.74 * r, 0.42 * r, 0.1 * r));

      bee.root.rotation.set(0, -0.24, lerp(0.02, -0.14, lean) + 0.008 * Math.sin(t * 5));
      bee.head.rotation.z = lerp(0.2, 0.45, lean) + 0.015 * Math.sin(t * 17) * sip;
      bee.abd.rotation.z = 0.05 * Math.sin(t * 6.5);
      bee.antennae(t, 0.4, 0.25);
      bee.drink(2.25 + 0.05 * Math.sin(t * 17) * sip, 0.74);
      bee.align(bee.tip, touch.clone().add(V(-1.3, 0.55, 0.05).multiplyScalar(1 - lean)));
      bee.drink(lerp(0.7, 2.25, out) + 0.05 * Math.sin(t * 17) * sip, lerp(0.25, 0.74, out));
      bee.plant(feet);
      bee.root.updateMatrixWorld(true);
      bee.flap(0.035 * Math.sin(t * 9) ** 2 * (1 - lean), 0.4);

      const wob = 0.05 * Math.sin((t - 1.75) * 24) * Math.exp(-(t - 1.75) * 3.2) * (t > 1.75 ? 1 : 0) + 0.008 * Math.sin(t * 9);
      drop.blob(0, c, r, 1.05 - wob * 0.5, 0.84 + wob, 1.05 - wob * 0.5);
      drop.blob(1, touch, 0.17 * sip);
      drop.bounds(V(DX, base + 0.95, 0), V(1.55, 1.3, 1.45));
      st.light(V(-7, 2, 0), i);
    },
    view(t) {
      const e = ramp(0.1, 3.8, t);
      return {
        target: centre(t), ndc: mix2(CUT.open, CUT.s12, e), dist: lerp(32, 42, e),
        yaw: lerp(0.16, 0.05, e), pitch: lerp(0.42, 0.36, e), fov: FOV, aperture: 0.85,
      };
    },
  });
}

// ---------------------------------------------------------------- 2. flight

function shotFlight(env) {
  const st = stage('garden', env.garden, { bokeh: 1.1 });
  const bee = new Bee(st.rig, 1);
  st.scene.add(bee.root);
  const passing = [
    [-26, -17, -84], [16, -20, -96], [48, -13, -88], [82, -21, -104], [112, -15, -90],
  ].map(([x, y, z], i) => {
    const f = makeFlower(st.rig, false);
    f.rotation.set(0.7, i * 1.3, (i % 2) * 0.3);
    f.position.set(x, y, z);
    st.scene.add(f);
    return { f, x };
  });
  const drop = addLiquid(st, { specDir: [-0.35, 0.75, 0.55], specCol: [1.1, 1.1, 1.1], lit: 0.6 });
  drop.u.uBehind.value = 45;
  const R = 0.85;

  const r = rng(77);
  const ENZ = Array.from({ length: 24 }, (_, i) => ({
    t0: 4.5 + i * 0.075, z: (r() - 0.5) * 0.25, y: (r() - 0.5) * 0.22,
    a: r() * TAU, b: r() * TAU, rad: lerp(0.18, 0.62, Math.sqrt(r())), w: lerp(0.8, 1.7, r()),
  }));
  const SUG = Array.from({ length: 13 }, () => ({
    a: r() * TAU, b: Math.acos(2 * r() - 1), rad: lerp(0.15, 0.6, Math.cbrt(r())), w: lerp(0.3, 0.8, r()),
    t0: 5.45 + r() * 1.25, spin: r() * TAU,
  }));
  const dots = new Dots(ENZ.length + SUG.length * 2);
  st.liquidScene.add(dots.mesh);

  const crop = V();
  const target = V();
  return finish(st, 1.0, {
    update(t, i) {
      const k = t - 4;
      const bob = V(0, 0.4 * Math.sin((k / 1.75) * TAU), 0);
      bee.root.position.copy(bob);
      bee.root.rotation.set(0.05 * Math.sin((k / 1.75) * TAU + 1), -0.2, 0.1);
      bee.head.rotation.z = -0.05;
      bee.abd.rotation.z = 0.06 + 0.02 * Math.sin(k * 5);
      bee.antennae(t, 1, 0.3);
      bee.drink(0, 0);
      bee.tuck(1, Math.sin(k * 6) * 0.6);
      bee.flap(1, t * WINGBEAT * TAU);
      bee.setReveal(lerp(0.6, 1, ramp(4.05, 4.7, t)));
      bee.root.updateMatrixWorld(true);
      crop.copy(CROP);
      bee.abd.localToWorld(crop);
      target.copy(crop).sub(bob);

      passing.forEach((p) => (p.f.position.x = p.x - k * 19));
      st.backdrop.material.uniforms.uShift.value = k * 0.045;

      drop.u.uRipe.value = ripeness(t);
      const w = 0.03 * Math.sin(k * 11);
      drop.blob(0, crop, R, 1.03 + w, 0.97 - w, 1);
      drop.bounds(crop, V(1.05, 1.05, 1.05));

      let n = 0;
      const p = V();
      for (const e of ENZ) {
        const q = clamp((t - e.t0) / 0.75);
        const home = V(
          Math.cos(e.a + t * e.w) * e.rad * R,
          Math.sin(e.b + t * e.w * 0.8) * e.rad * R * 0.8,
          Math.sin(e.a + t * e.w) * e.rad * R
        ).add(CROP);
        if (q < 0.55) p.copy(V(0.15, 0.06 + e.y, e.z)).lerp(V(-1.15, e.y * 0.5, e.z), q / 0.55);
        else p.copy(V(-1.15, e.y * 0.5, e.z)).lerp(home, ss(0, 1, (q - 0.55) / 0.45));
        bee.abd.localToWorld(p);
        dots.set(n++, p, 0.085, [1.25, 0.74, 0.2], ss(0, 0.12, q));
      }
      for (const s of SUG) {
        const split = ramp(s.t0, s.t0 + 0.5, t);
        const a = s.a + t * s.w;
        const c = V(Math.sin(s.b) * Math.cos(a), Math.cos(s.b), Math.sin(s.b) * Math.sin(a)).multiplyScalar(s.rad * R).add(CROP);
        const g = lerp(0.058, 0.17, split);
        const o = V(Math.cos(s.spin + t * 1.5), Math.sin(s.spin + t * 1.5), 0).multiplyScalar(g);
        const alpha = 0.85 * ss(4.2, 4.6, t);
        for (const d of [1, -1]) {
          p.copy(c).addScaledVector(o, d);
          bee.abd.localToWorld(p);
          dots.set(n++, p, 0.062, d > 0 ? [1.15, 1.18, 1.2] : [0.95, 1.08, 1.25], alpha);
        }
      }
      dots.commit();
      st.light(V(0, 0, 0), i);
    },
    view(t) {
      const e = ramp(4.0, 7.5, t);
      return {
        target, ndc: mix2(CUT.s12, CUT.s23, e), dist: lerp(57.6, 50, e),
        yaw: lerp(-0.04, 0.04, e), pitch: 0.03, fov: FOV, aperture: 1.1,
      };
    },
  });
}

// ---------------------------------------------------------------- 3. hand-over

function shotShare(env) {
  const st = stage('hive', env.hive, { gain: 0.35 });
  const A = V(-0.95, 0, 0);
  const B = V(0.95, 0, 0);
  const left = new Bee(st.rig, 0.8);
  const right = new Bee(st.rig, 0.8);
  st.scene.add(left.root, right.root);

  const pose = (t) => {
    const br = 0.02 * Math.sin(t * 4.4);
    left.root.rotation.set(0, -0.12, 0.1 + br);
    left.head.rotation.z = 0.6;
    left.align(left.mouth, V(A.x - 0.62, 0.3, 0));
    right.root.rotation.set(0, Math.PI + 0.14, 0.1 - br);
    right.head.rotation.z = 0.6 + 0.02 * Math.sin(t * 8);
    right.align(right.mouth, V(B.x + 0.55, 0.36 + 0.04 * Math.sin(t * 5), 0));
  };
  pose(7.5);
  const floorY = left.root.position.y - 3.3;
  const planted = [left, right].map((b) => {
    const out = [];
    for (const s of STANCE) for (const d of [1, -1]) {
      const p = b.root.localToWorld(V(s.x - 0.2, s.y, s.z * d));
      p.y = floorY + 0.05;
      out.push(p);
    }
    return out;
  });

  const floor = makeWall(st.rig, 8, 7, (x, y, r) => ({ cap: r() < 0.45 ? -100 : 1e4, fill: r() < 0.75 ? 1 : 0, glow: 0.8 }), 5);
  floor.group.rotation.x = -Math.PI / 2;
  floor.group.position.y = floorY;
  floor.set('uBackPos', V(3, floorY, -18));
  floor.set('uBackR', 15);
  floor.set('uBack', 0.55);
  floor.set('uBackBase', 0.03);
  st.scene.add(floor.group);
  const spots = floor.mats[0].uniforms.uShad.value;
  [left, right].forEach((b, i) => {
    const s = i ? -1 : 1;
    spots[i * 2].set(b.root.position.x, floorY, 0, 3.4);
    spots[i * 2 + 1].set(b.root.position.x - 5 * s, floorY, 0, 3.4);
  });
  floor.set('uShad', spots);

  const back = makeWall(st.rig, 10, 8, (x, y, r) => ({ cap: r() < 0.35 ? -100 : 1e4, fill: r() < 0.85 ? 1 : 0, glow: 0.6 + 0.5 * r() }), 9);
  back.group.position.set(0, 6, -30);
  back.set('uBackPos', V(5, 9, -30));
  back.set('uBackR', 19);
  back.set('uBack', 0.62);
  back.set('uBackBase', 0.035);
  st.scene.add(back.group);

  const extras = [[-10, -15, 0.5, 1], [13, -19, 2.7, 2]].map(([x, z, yaw, s]) => {
    const b = new Bee(st.rig, 0.14);
    b.root.position.set(x, floorY + 3.35, z);
    b.root.rotation.set(0, yaw, 0.04);
    st.scene.add(b.root);
    return { b, x, z, yaw, s };
  });

  const drop = addLiquid(st, { specDir: [-0.45, 0.7, 0.55], specCol: [1.2, 1.05, 0.85], lit: 0.55 });
  drop.u.uBehind.value = 9;
  drop.u.uK.value = 0.5;
  drop.bounds(V(0, 0, 0), V(2.1, 1.1, 1.1));

  const share = (t) => ramp(8.15, 10.35, t);
  return finish(st, 1.35, {
    update(t, i) {
      pose(t);
      left.plant(planted[0]);
      right.plant(planted[1]);
      left.jaws(0.42 - 0.2 * ramp(10.2, 10.8, t));
      right.jaws(0.3 + 0.05 * Math.sin(t * 9));
      left.drink(0.55, 0.55);
      right.drink(lerp(0.6, 2.05, ramp(7.55, 8.15, t)) * lerp(1, 0.45, ramp(10.0, 10.8, t)) + 0.05 * Math.sin(t * 14), 0.74);
      left.antennae(t, 0.2, 0.5);
      right.antennae(t * 1.1, 2.7, 0.62);
      left.abd.rotation.z = 0.05 * Math.sin(t * 7);
      right.abd.rotation.z = 0.04 * Math.sin(t * 6 + 1);
      left.flap(0, 0);
      right.flap(0, 0);
      extras.forEach((e) => {
        const d = Math.sin(t * 0.7 + e.s) * 1.6;
        e.b.root.position.set(e.x + d * Math.cos(e.yaw), floorY + 3.35, e.z - d * Math.sin(e.yaw));
        e.b.walk(d);
        e.b.antennae(t, e.s);
      });

      const q = share(t);
      const ra = 0.75 * Math.cbrt(Math.max(0, 1 - q));
      const rb = 0.75 * Math.cbrt(q);
      const wob = 0.025 * Math.sin(t * 13) * (1 - Math.abs(2 * q - 1));
      drop.blob(0, A, ra < 0.05 ? 0 : ra, 1 + wob, 0.98 - wob, 1);
      drop.blob(1, B, rb < 0.05 ? 0 : rb, 1 - wob, 0.98 + wob, 1);
      const strand = 0.23 * Math.sin(Math.PI * clamp(q * 1.04)) ** 0.7;
      drop.u.uCapA.value.set(A.x, 0.02, 0, q > 0.002 && q < 0.95 ? strand : 0);
      drop.u.uCapB.value.set(B.x, 0.02, 0);
      drop.u.uRipe.value = ripeness(t);
      st.light(V(0, 0, 0), i);
    },
    view(t) {
      const e = ramp(7.9, 11.0, t);
      return {
        target: A.clone().lerp(B, share(t)), ndc: mix2(CUT.s23, CUT.s34, e), dist: 44,
        yaw: lerp(-0.05, 0.05, e), pitch: lerp(0.12, 0.16, e), fov: FOV, aperture: 0.8,
      };
    },
  });
}

// ---------------------------------------------------------------- 4. drying

function vapour() {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const r = rng(31);
  const n = 44;
  const s = new Float32Array(n * 4).map(() => r());
  g.setAttribute('aRnd', new THREE.InstancedBufferAttribute(s, 4));
  g.instanceCount = n;
  const m = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      uniforms: { uSample: U.uSample, uTime: { value: 0 }, uAmt: { value: 0 }, uLevel: { value: 5 } },
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        attribute vec4 aRnd; uniform float uTime,uLevel; varying vec2 vQ; varying float vA,vS;
        void main(){
          float k=fract(uTime*mix(.32,.55,aRnd.y)+aRnd.x);
          vec3 p=vec3((aRnd.z-.5)*3.6,uLevel+.1+k*8.,-.4-aRnd.w*2.);
          p.x+=sin(k*5.+aRnd.x*20.)*.5*k+k*k*1.6; vQ=position.xy; vS=aRnd.x*40.+uTime*.35;
          vA=smoothstep(0.,.16,k)*(1.-smoothstep(.4,1.,k));
          float z=mix(.5,1.7,k);
          vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*vec2(z*.72,z*1.35); gl_Position=projectionMatrix*v;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uAmt; varying vec2 vQ; varying float vA,vS;
        ${COMMON}
        void main(){
          float r=length(vQ); if(r>1.) discard;
          float n=vnoise(vec3(vQ*vec2(2.4,1.3)+vec2(0.,-vS),vS))*.65+vnoise(vec3(vQ*vec2(5.5,2.6)+vec2(3.,-vS*2.),vS))*.35;
          float a=pow(1.-r,1.6)*smoothstep(.32,.78,n)*vA*uAmt*.34;
          gl_FragColor=vec4(vec3(.95,.80,.62),a);
        }`,
    })
  );
  m.frustumCulled = false;
  m.renderOrder = 5;
  return m;
}

function shotDry(env) {
  const st = stage('hive', env.hive, { gain: 0.22, reach: 20 });
  const HEIGHT = 7;
  const L0 = 5.9;
  const comb = makeSection(st.rig, { height: HEIGHT, ap: 2.37, cells: 5 });
  const cu = comb.mat.uniforms;
  cu.uBackPos.value.set(0, 2.6, -2.6);
  cu.uBackR.value = 5.2;
  cu.uBackBase.value = 0.035;
  cu.uRim.value = HEIGHT;
  st.scene.add(comb.group);

  const back = makeWall(st.rig, 14, 10, (x, y, r) => ({ cap: r() < 0.4 ? -100 : 1e4, fill: r() < 0.8 ? 1 : 0, glow: 0.6 + 0.5 * r() }), 14);
  back.group.position.set(0, 8, -62);
  back.set('uBackPos', V(-16, 20, -62));
  back.set('uBackR', 24);
  back.set('uBack', 0.5);
  back.set('uBackBase', 0.012);
  st.scene.add(back.group);

  const fans = [
    { b: new Bee(st.rig, 0.4), x: -6.4, z: -7.2, yaw: -0.3, s: 1 },
    { b: new Bee(st.rig, 0.3), x: -0.7, z: -11.2, yaw: Math.PI + 0.42, s: 2.6 },
  ];
  const walker = new Bee(st.rig, 0.14);
  fans.forEach((f) => st.scene.add(f.b.root));
  st.scene.add(walker.root);
  const mist = vapour();
  st.scene.add(mist);

  const liquid = addLiquid(st, { cell: true, specDir: [-0.45, 0.72, 0.53], specCol: [1.1, 0.95, 0.75], lit: 0.5 });
  liquid.u.uAp.value = 2.31;
  liquid.u.uBehind.value = 0.25;
  liquid.u.uK.value = 0.4;
  liquid.bounds(V(0, 5, -1.5), V(2.6, 5.05, 1.8));
  const level = (t) => L0 * mass(t);
  const HIT = 11.5;

  return finish(st, 1.35, {
    update(t, i) {
      const q = clamp((t - 11.06) / (HIT - 11.06));
      const y = 9 - (9 - L0 + 0.1) * q * q;
      const r = 0.75 * (1 - ss(HIT, HIT + 0.22, t));
      const st1 = 0.12 * q * (1 - ss(HIT - 0.05, HIT, t));
      liquid.blob(0, V(0, y, -1.3), r < 0.03 ? 0 : r, 1 - st1 * 0.5, 0.98 + st1, 1 - st1 * 0.5);
      const age = Math.max(0, t - HIT);
      const amp = t > HIT ? 0.24 * Math.exp(-age * 2.3) * ss(0, 0.08, age) : 0;
      // A faint shiver from the fanned air, fading as the honey thickens.
      const air = 0.014 * ss(12, 12.5, t) * (1 - ripeness(t) * 0.9);
      liquid.u.uRipple.value.set(0, -1.3, amp + air, age * 15);
      liquid.u.uLevel.value = level(t);
      liquid.u.uRipe.value = ripeness(t);

      const dry = ramp(12.1, 12.7, t) * (1 - ramp(14.8, 15.6, t));
      mist.material.uniforms.uTime.value = t;
      mist.material.uniforms.uAmt.value = dry;
      mist.material.uniforms.uLevel.value = level(t);
      // Days passing: the glow of the hive swells and dims.
      cu.uBack.value = 1.05 * (1 + 0.13 * Math.sin((t - 12.2) * 4.05) * dry);

      fans.forEach((f) => {
        // Quick small shuffles read as time-lapse.
        const jx = 0.35 * Math.sin(t * 5.3 + f.s) + 0.2 * Math.sin(t * 12.1 + f.s * 3);
        f.b.root.position.set(f.x + jx, HEIGHT + 3.38, f.z + 0.2 * Math.sin(t * 7.7 + f.s));
        f.b.root.rotation.set(0.02 * Math.sin(t * 9), f.yaw + 0.06 * Math.sin(t * 6.1 + f.s), -0.1);
        f.b.abd.rotation.z = -0.1;
        f.b.head.rotation.z = -0.1;
        f.b.tuck(0);
        f.b.antennae(t * 2, f.s);
        f.b.flap(1, t * WINGBEAT * TAU + f.s, true);
      });
      // A third bee hurries in from the left, turns and leaves again.
      const pass = clamp((t - 12.3) / 2.8);
      const wx = -27 + 17 * Math.sin(Math.PI * pass);
      walker.root.position.set(wx, HEIGHT + 3.35, -14.6);
      walker.root.rotation.set(0, Math.PI * ramp(0.38, 0.62, pass), 0);
      walker.walk(wx);
      walker.antennae(t * 2, 4);
      st.light(V(-1, 7, -5), i);
    },
    view(t) {
      const a = ramp(11.02, 12.5, t);
      const b = ramp(14.1, 15.9, t);
      const target = V(0, 9, -1.3).lerp(V(0, 5, 0), a).lerp(V(0, 1.08, 0), b);
      return {
        target, ndc: mix2(mix2(CUT.s34, [-0.07, 0], a), CUT.s45, b), dist: lerp(lerp(44, 60, a), 54, b),
        yaw: lerp(lerp(0.05, 0.02, a), 0, b), pitch: lerp(0.16, 0.13, a), fov: FOV, aperture: 0.75,
      };
    },
    overlay(c, t, project) {
      const alpha = ss(11.7, 12.1, t) * (1 - ss(15.7, 15.95, t));
      if (alpha <= 0) return;
      const [edge, top] = project(V(CELL_W / 2 + 0.25, HEIGHT - 0.3, 0.08));
      const [, bottom] = project(V(CELL_W / 2 + 0.25, 0.05, 0.08));
      const [, my] = project(V(CELL_W / 2 + 0.25, level(t), 0.08));
      const x = edge + 64;
      c.save();
      c.globalAlpha = alpha;
      c.shadowColor = 'rgba(0,0,0,0.55)';
      c.shadowBlur = 14;
      c.lineCap = 'round';
      c.strokeStyle = 'rgba(255,246,229,0.38)';
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(x, top);
      c.lineTo(x, bottom);
      c.stroke();
      c.strokeStyle = '#F0A330';
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(x, my);
      c.lineTo(x, bottom);
      c.stroke();
      c.strokeStyle = '#FFF6E5';
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(edge + 14, my);
      c.lineTo(x + 26, my);
      c.stroke();
      c.fillStyle = '#FFF6E5';
      c.textAlign = 'left';
      c.textBaseline = 'alphabetic';
      c.font = '700 88px Lato';
      c.fillText(`${Math.round(water(t) * 100)}%`, x + 48, my + 31);
      c.font = '700 42px Lato';
      c.fillText('Water', x + 51, my - 54);
      c.restore();
    },
  });
}

// ---------------------------------------------------------------- 5. sealed comb

function shotSeal(env) {
  const st = stage('hive', env.hive, { gain: 0.3, reach: 40 });
  const wall = makeWall(
    st.rig, 14, 10,
    (x, y, r, i, j) => {
      const a = r();
      const b = r();
      const c = r();
      const glow = 0.62 + 0.5 * c;
      if (i === 0 && j === 0) return { cap: 16.18, fill: 1, glow: 1 };
      const near = Math.hypot(x, y) < 12;
      if (near) return { cap: a < 0.7 ? 16.7 + b * 1.1 : 1e4, fill: 1, glow };
      const field = Math.sin(x * 0.085 + 1.1) + Math.sin(y * 0.13 + 0.4 + x * 0.03) + a * 1.1;
      if (field > 0.35) return { cap: b < 0.3 ? 17.0 + c * 0.9 : -100, fill: 1, glow };
      return { cap: 1e4, fill: b < 0.84 ? 1 : 0, glow };
    },
    21
  );
  wall.set('uBackPos', V(9, 5, -2));
  wall.set('uBackR', 46);
  wall.set('uBack', 0.88);
  wall.set('uBackBase', 0.05);
  st.scene.add(wall.group);

  const crew = [
    [10.2, 1.7, Math.PI + 0.12, 0.45, 0.5],
    [23, 14, 2.5, 0.25, 1.1],
    [-13, 14, 0.5, 0.25, 2.3],
    [33, -9, 1.9, 0.25, 3.4],
    [6, -16, 0.2, 0.25, 4.6],
    [-32, 5, -0.7, 0.2, 5.2],
  ].map(([x, y, h, detail, s], i) => {
    const b = new Bee(st.rig, detail);
    // Stand the bee on the wall: its up is +Z, its heading lies in the plane.
    const X = V(Math.cos(h), Math.sin(h), 0);
    const Y = V(0, 0, 1);
    const Z = V().crossVectors(X, Y);
    b.root.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
    st.scene.add(b.root);
    return { b, x, y, X, s, busy: i === 0 };
  });
  const spots = Array.from({ length: 12 }, () => new THREE.Vector4());
  wall.set('uShad', spots);

  return finish(st, 1.35, {
    update(t, i) {
      wall.set('uTime', t);
      crew.forEach((c, k) => {
        const d = c.busy ? 0.25 * Math.sin(t * 2.2) - 1.6 * ramp(17.3, 18.6, t) : 2.2 * Math.sin((t - 16) * 0.55 + c.s) + 0.5 * (t - 16);
        c.b.root.position.set(c.x + c.X.x * d, c.y + c.X.y * d, 3.36);
        c.b.walk(d);
        c.b.head.rotation.z = c.busy ? -0.25 + 0.05 * Math.sin(t * 9) : -0.05;
        c.b.jaws(c.busy ? 0.2 + 0.15 * Math.sin(t * 15) : 0.05);
        c.b.abd.rotation.z = 0.045 * Math.sin(t * 6 + c.s);
        c.b.antennae(t, c.s, -0.1);
        const p = c.b.root.position;
        spots[k * 2].set(p.x - 0.6, p.y - 0.8, 0, 3.3);
        spots[k * 2 + 1].set(p.x - c.X.x * 5.2 - 0.6, p.y - c.X.y * 5.2 - 0.8, 0, 3.4);
      });
      st.light(V(5, 0, 0), i);
    },
    view(t) {
      // Settles by 18.5 s, then holds for the last 1.5 s.
      const e = ramp(16.55, 18.5, t);
      return {
        target: V(0, 0, -0.6), ndc: mix2(CUT.s45, [-0.02, 0.1], e), dist: 54 * Math.pow(185 / 54, e),
        yaw: lerp(0, -0.24, e), pitch: lerp(0, 0.07, e), fov: FOV, aperture: lerp(0.7, 1.5, e),
      };
    },
  });
}

export function buildShots(renderer) {
  const env = { garden: makeEnvironment(renderer, 0), hive: makeEnvironment(renderer, 1) };
  return [shotFlower, shotFlight, shotShare, shotDry, shotSeal].map((f) => f(env));
}
