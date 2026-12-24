// Sun position, sky, clouds, stars and light, all calculated from the story hour.
import * as THREE from 'three';
import { NOISE, clamp, lerp, smooth, col } from './util.js';

const LAT = 41 * Math.PI / 180, DEC = -1 * Math.PI / 180;
// East, North, Up components of the sun for late September in Istanbul
export function solar(t) {
  const H = (t - 12.9) / 24 * Math.PI * 2;
  return {
    E: -Math.cos(DEC) * Math.sin(H),
    N: Math.cos(LAT) * Math.sin(DEC) - Math.sin(LAT) * Math.cos(DEC) * Math.cos(H),
    U: Math.sin(LAT) * Math.sin(DEC) + Math.cos(LAT) * Math.cos(DEC) * Math.cos(H)
  };
}

const F = ['zen', 'mid', 'hor', 'glow', 'sun', 'amb', 'gnd', 'cl', 'cs'];
// altitude, colours in the order of F, sun intensity, ambient intensity
const DAWN = [
  [-18, '#0c1630', '#142240', '#1d3052', '#000000', '#ff7a3a', '#4a68b0', '#25304a', '#233457', '#131e38', 0, 1.15],
  [-12, '#101d3c', '#1b2e54', '#34486e', '#3a2030', '#ff7a3a', '#5470b4', '#2a344e', '#3a4a70', '#1a2745', 0, 1.2],
  [-6, '#22396a', '#52689a', '#c99a92', '#a04a34', '#ff7a3a', '#7288bc', '#4a4654', '#c48f92', '#465578', 0, 1.3],
  [-1, '#3f639c', '#98a2c0', '#f2bc94', '#d06a34', '#ff7a3a', '#98a8cc', '#6a5c58', '#f3b79c', '#77809e', .15, 1.4],
  [4, '#5084be', '#a6bfd4', '#f3d2a6', '#c87a3c', '#ffa860', '#a8bcd8', '#80705e', '#ffdcb4', '#93a0b4', 2.5, 1.35],
  [12, '#4283c4', '#8dbadc', '#e4dcc8', '#6a5030', '#ffcd96', '#b2cbe8', '#8a7a64', '#fff0dc', '#a4b2c2', 3.2, 1.35],
  [30, '#3a7cc6', '#78b0e0', '#c8dfea', '#20201c', '#fff0da', '#b4d0f0', '#94846c', '#ffffff', '#aebccb', 3.5, 1.4],
  [60, '#3a7cc6', '#78b0e0', '#c8dfea', '#20201c', '#fff4e4', '#b4d0f0', '#94846c', '#ffffff', '#aebccb', 3.6, 1.4]
];
const DUSK = DAWN.map(k => k.slice());
DUSK[1] = [-12, '#101a3a', '#231f4a', '#54324f', '#4a2030', '#ff7a3a', '#5a68ac', '#2e2f4a', '#46355c', '#1c2040', 0, 1.2];
DUSK[2] = [-6, '#222b5e', '#6B3A5B', '#d9603c', '#b04a22', '#ff6a30', '#7c78ac', '#50404c', '#b8566a', '#43305a', 0, 1.35];
DUSK[3] = [-1, '#3a4480', '#a8566a', '#ee7c44', '#e0602a', '#ff6a30', '#a892b4', '#6e5250', '#f58a62', '#6B3A5B', .3, 1.45];
DUSK[4] = [4, '#4c68a4', '#c99488', '#f4a75e', '#e08038', '#ff9448', '#b4aabf', '#806854', '#ffb884', '#8d6c80', 2.4, 1.4];
const toKeys = K => K.map(k => { const o = { a: k[0], sunI: k[10], ambI: k[11] }; F.forEach((n, i) => { o[n] = col(k[i + 1]); }); return o; });
const KD = toKeys(DAWN), KS = toKeys(DUSK);
const mk = () => { const o = {}; F.forEach(n => { o[n] = new THREE.Color(); }); return o; };
const tmpA = mk(), tmpB = mk();
function sample(K, alt, o) {
  let i = 0; while (i < K.length - 2 && alt > K[i + 1].a) i++;
  const a = K[i], b = K[i + 1], t = clamp((alt - a.a) / (b.a - a.a));
  F.forEach(n => o[n].lerpColors(a[n], b[n], t));
  o.sunI = lerp(a.sunI, b.sunI, t); o.ambI = lerp(a.ambI, b.ambI, t);
  return o;
}

export class Env {
  // enu: maps (E,N,U) to a scene vector
  constructor(scene, { enu, moon, target, size, dist = 60, fog, cloudScale = 1 }) {
    this.scene = scene; this.enu = enu; this.moon = new THREE.Vector3(...moon).normalize();
    this.target = new THREE.Vector3(...target); this.dist = dist; this.fogD = fog;
    this.pal = mk();
    this.U = { uT: { value: 6 }, uFogC: { value: new THREE.Color() }, uFogD: { value: fog }, uGlass: { value: new THREE.Color() } };
    scene.fog = new THREE.FogExp2(0x000000, fog);
    this.sunDir = new THREE.Vector3(0, 1, 0);

    const sun = this.sun = new THREE.DirectionalLight(0xffffff, 1);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const c = sun.shadow.camera;
    c.left = -size; c.right = size; c.top = size; c.bottom = -size; c.near = 1; c.far = dist * 2.2;
    c.updateProjectionMatrix();
    sun.shadow.bias = -.0005; sun.shadow.normalBias = .03;
    sun.target.position.copy(this.target);
    scene.add(sun, sun.target);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
    scene.add(this.hemi);

    const u = this.sky = {
      uZen: { value: this.pal.zen }, uMid: { value: this.pal.mid }, uHor: { value: this.pal.hor }, uGlow: { value: this.pal.glow },
      uCl: { value: this.pal.cl }, uCs: { value: this.pal.cs }, uSunC: { value: this.pal.sun },
      uSun: { value: new THREE.Vector3() }, uDisc: { value: 0 }, uStar: { value: 0 }, uRot: { value: 0 }, uTrail: { value: 0 },
      uCloud: { value: 0 }, uCov: { value: .5 }, uCS: { value: cloudScale },
      uPole: { value: enu(0, Math.cos(LAT), Math.sin(LAT)) },
      uEqu: { value: enu(0, -Math.sin(LAT), Math.cos(LAT)) }, uWest: { value: enu(-1, 0, 0) }
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: u, side: THREE.BackSide, depthWrite: false,
      vertexShader: `varying vec3 vDir; void main(){ vDir=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=vec4(p.xy,p.w*.999999,p.w); }`,
      fragmentShader: `
        uniform vec3 uZen,uMid,uHor,uGlow,uCl,uCs,uSunC,uSun,uPole,uEqu,uWest;
        uniform float uDisc,uStar,uRot,uTrail,uCloud,uCov,uCS; varying vec3 vDir;
        ${NOISE}
        float stars(vec3 d,float N,float thr,float seed){
          float dec=asin(clamp(dot(d,uPole),-1.,1.)), H=atan(dot(d,uWest),dot(d,uEqu));
          float cell=6.2831853/N; vec2 g=vec2(fract((uRot-H)/6.2831853)*N, dec/cell);
          vec2 id=floor(g), f=fract(g); float r=uaH(id+seed);
          if(r<thr) return 0.;
          vec2 o=vec2(.3+.4*uaH(id+seed+7.3),.2+.6*uaH(id+seed+3.1));
          vec2 q=(f-o)*cell; q.x*=cos(dec); float tr=uTrail*.5*cos(dec);
          q.x=max(0.,abs(q.x)-tr); float mag=(r-thr)/(1.-thr);
          return exp(-dot(q,q)/(.0000007+.0000006*mag))*(.35+1.5*mag*mag*mag)/(1.+tr*260.);
        }
        void main(){
          vec3 d=normalize(vDir); float h=max(d.y,0.);
          vec3 c=mix(uHor,uMid,smoothstep(0.,.17,h)); c=mix(c,uZen,smoothstep(.08,.55,h));
          vec2 az=normalize(d.xz+1e-5), sz=normalize(uSun.xz+1e-5); float a=max(dot(az,sz)*.5+.5,0.);
          c+=uGlow*pow(a,7.)*exp(-h*8.)*.55;
          float s=max(dot(d,uSun),0.);
          if(uStar>.001) c+=vec3(.8,.88,1.)*uStar*(stars(d,150.,.45,0.)+.55*stars(d,290.,.5,41.))*smoothstep(.0,.12,h);
          vec2 p=d.xz/(h+.13)*uCS+vec2(uCloud,uCloud*.28);
          float n=uaFbm(p*vec2(1.,1.25));
          float n2=uaFbm(p*vec2(1.,1.25)+uSun.xz*.22);
          float m=smoothstep(1.-uCov,1.-uCov+.24,n)*smoothstep(.015,.11,h);
          vec3 cc=mix(uCs,uCl,clamp(.55+(n-n2)*3.2,0.,1.));
          cc+=uSunC*pow(s,24.)*.5*uDisc;
          c=mix(c,cc,m*.85);
          c+=uSunC*uDisc*(pow(s,900.)*.9+pow(s,70.)*.22)*(1.-.5*m);
          c+=(uSunC*3.+vec3(1.,.8,.5))*uDisc*smoothstep(.99968,.99982,s)*(1.-.75*m);
          gl_FragColor=vec4(c,1.);
        }`
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), mat);
    dome.frustumCulled = false; dome.renderOrder = 10;
    scene.add(dome);
  }

  // t: story hour (6..30). dt: hours covered by one sub-frame. j: tiny sun offset for soft shadows
  apply(t, { dusk = 0, cloud = 0, cov = .5, dt = 0, j = [0, 0], flick = 1, ambient = 1 } = {}) {
    const s = solar(t), alt = Math.asin(s.U) * 180 / Math.PI, P = this.pal;
    sample(KD, alt, tmpA); sample(KS, alt, tmpB);
    F.forEach(n => P[n].lerpColors(tmpA[n], tmpB[n], dusk));
    const sunI = lerp(tmpA.sunI, tmpB.sunI, dusk) * smooth(-1.2, 1.5, alt), ambI = lerp(tmpA.ambI, tmpB.ambI, dusk);
    this.alt = alt;
    this.sunDir.copy(this.enu(s.E, s.N, s.U)).normalize();
    const u = this.sky;
    u.uSun.value.copy(this.sunDir);
    u.uDisc.value = smooth(-3, 0, alt);
    u.uStar.value = smooth(-7, -13, alt);
    u.uRot.value = t / 24 * Math.PI * 2; u.uTrail.value = dt / 24 * Math.PI * 2;
    u.uCloud.value = cloud; u.uCov.value = cov;

    const night = alt < -2.5, L = this.sun;
    const dir = (night ? this.moon : this.sunDir).clone();
    if (!night) dir.y = Math.max(dir.y, .035);
    dir.x += j[0] * .008; dir.y += j[1] * .006; dir.z += j[1] * .008; dir.normalize();
    L.position.copy(this.target).addScaledVector(dir, this.dist);
    if (night) { L.color.set('#8fb0ff'); L.intensity = .45 * smooth(-4, -9, alt); } else { L.color.copy(P.sun); L.intensity = sunI * flick; }
    this.hemi.color.copy(P.amb); this.hemi.groundColor.copy(P.gnd); this.hemi.intensity = ambI * ambient;

    const f = this.scene.fog;
    f.color.lerpColors(P.hor, P.mid, .3);
    this.U.uFogC.value.copy(f.color); this.U.uT.value = t;
    this.U.uGlass.value.copy(P.mid).multiplyScalar(.3);
    this.sunI = L.intensity * (night ? 0 : 1);
  }
}
