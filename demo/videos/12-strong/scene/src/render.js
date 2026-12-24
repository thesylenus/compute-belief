import * as THREE from 'three';
import { W, H, FPS, SHUTTER, CAPTIONS } from './timeline.js';
import { applyView, halton, ss } from './util.js';
import { U } from './glsl.js';

const VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;

export class FilmRenderer {
  constructor(canvas) {
    const r = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });
    r.setPixelRatio(1);
    r.setSize(W, H, false);
    r.toneMapping = THREE.NoToneMapping;
    r.outputColorSpace = THREE.LinearSRGBColorSpace;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    this.r = r;
    this.gl = r.getContext();
    r.extensions.has('EXT_color_buffer_float');

    const half = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    const full = {
      type: THREE.FloatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: false,
    };
    this.scenePass = new THREE.WebGLRenderTarget(W, H, half);
    this.scenePass.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType);
    this.liquidPass = new THREE.WebGLRenderTarget(W, H, half);
    this.acc = [new THREE.WebGLRenderTarget(W, H, full), new THREE.WebGLRenderTarget(W, H, full)];
    this.bloom = [0, 1].map(() => new THREE.WebGLRenderTarget(W / 4, H / 4, { ...half, depthBuffer: false }));

    this.cam = new THREE.PerspectiveCamera(16, W / H, 4, 6000);
    this.flatCam = new THREE.PerspectiveCamera(16, W / H, 4, 6000);

    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    tri.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    this.fsMesh = new THREE.Mesh(tri);
    this.fsMesh.frustumCulled = false;
    this.fsScene = new THREE.Scene();
    this.fsScene.add(this.fsMesh);
    this.fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const mat = (uniforms, fragmentShader) =>
      new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader, depthTest: false, depthWrite: false });

    this.mAdd = mat(
      { tPrev: { value: null }, tA: { value: null }, tL: { value: null }, uFirst: { value: 1 } },
      /* glsl */ `
      uniform sampler2D tPrev,tA,tL; uniform float uFirst;
      void main(){
        ivec2 p=ivec2(gl_FragCoord.xy);
        vec3 a=texelFetch(tA,p,0).rgb; vec4 l=texelFetch(tL,p,0);
        vec3 c=clamp(a*(1.-clamp(l.a,0.,1.))+l.rgb,0.,14.);
        vec3 prev=uFirst>.5?vec3(0.):texelFetch(tPrev,p,0).rgb;
        gl_FragColor=vec4(prev+c,1.);
      }`
    );
    this.mBright = mat(
      { tAcc: { value: null }, uScale: { value: 1 } },
      /* glsl */ `
      uniform sampler2D tAcc; uniform float uScale;
      void main(){
        ivec2 b=ivec2(gl_FragCoord.xy)*4; vec3 s=vec3(0.);
        for(int y=0;y<4;y++) for(int x=0;x<4;x++){
          vec3 c=texelFetch(tAcc,b+ivec2(x,y),0).rgb*uScale;
          float m=max(c.r,max(c.g,c.b)); s+=min(c*max(m-1.1,0.)/max(m,1e-4),vec3(6.));
        }
        gl_FragColor=vec4(s/16.,1.);
      }`
    );
    this.mBlur = mat(
      { tSrc: { value: null }, uDir: { value: new THREE.Vector2() } },
      /* glsl */ `
      uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
      void main(){
        vec3 s=vec3(0.); float w=0.;
        for(int i=-18;i<=18;i++){
          float f=float(i); float g=exp(-f*f/18.)+.22*exp(-f*f/110.);
          s+=texture2D(tSrc,vUv+uDir*f).rgb*g; w+=g;
        }
        gl_FragColor=vec4(s/w,1.);
      }`
    );
    this.mFinal = mat(
      {
        tAcc: { value: null },
        tBloom: { value: null },
        tText: { value: null },
        uScale: { value: 1 },
        uShade: { value: 0 },
        uSeed: { value: 0 },
      },
      /* glsl */ `
      uniform sampler2D tAcc,tBloom,tText; uniform float uScale,uShade,uSeed; varying vec2 vUv;
      const mat3 TO2020=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));
      const mat3 TO709=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));
      const mat3 INSET=mat3(vec3(.856627153315983,.137318972929847,.11189821299995),
        vec3(.0951212405381588,.761241990602591,.0767994186031903),
        vec3(.0482516061458583,.101439036467562,.811302368396859));
      const mat3 OUTSET=mat3(vec3(1.1271005818144368,-.1413297634984383,-.14132976349843826),
        vec3(-.11060664309660323,1.157823702216272,-.11060664309660294),
        vec3(-.016493938717834573,-.016493938717834257,1.2519364065950405));
      vec3 agxCurve(vec3 x){ vec3 a=x*x, b=a*a;
        return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232; }
      vec3 agx(vec3 c){
        c=INSET*(TO2020*c); c=log2(max(c,vec3(1e-10)));
        c=clamp((c+12.47393)/(4.026069+12.47393),0.,1.);
        c=agxCurve(c);
        // Restrained "punchy" look: a little contrast and saturation back.
        c=pow(max(c,vec3(0.)),vec3(1.12));
        float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*1.32;
        c=OUTSET*c; c=pow(max(c,vec3(0.)),vec3(2.2));
        return clamp(TO709*c,0.,1.);
      }
      float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){
        vec3 c=texelFetch(tAcc,ivec2(gl_FragCoord.xy),0).rgb*uScale;
        c+=texture2D(tBloom,vUv).rgb*.10;
        vec2 e=(vUv-.5)*vec2(1.,.9); c*=1.-.42*smoothstep(.12,.62,dot(e,e)*1.6);
        vec2 q=(vUv-vec2(.21,.10))/vec2(.33,.17); c*=1.-.72*uShade*exp(-dot(q,q));
        c=agx(c);
        c=mix(c*12.92,1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,step(.0031308,c));
        vec4 t=texture2D(tText,vUv); c=mix(c,t.rgb,t.a);
        float n=h12(gl_FragCoord.xy+uSeed*7.31)+h12(gl_FragCoord.xy+vec2(91.7,17.3)+uSeed*3.77)-1.;
        gl_FragColor=vec4(c+n/255.,1.);
      }`
    );

    this.text = document.createElement('canvas');
    this.text.width = W;
    this.text.height = H;
    this.ctx = this.text.getContext('2d');
    this.tText = new THREE.CanvasTexture(this.text);
    this.tText.colorSpace = THREE.NoColorSpace;
    this.tText.generateMipmaps = false;
    this.tText.minFilter = THREE.LinearFilter;
    this.tText.magFilter = THREE.LinearFilter;
  }

  pass(material, target) {
    this.fsMesh.material = material;
    this.r.setRenderTarget(target);
    this.r.render(this.fsScene, this.fsCam);
  }

  // Resolves once the GPU has finished everything submitted so far, so no
  // single stretch of work grows long enough to hit a driver timeout.
  sync() {
    const gl = this.gl;
    const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    return new Promise((done) => {
      const ch = new MessageChannel();
      ch.port1.onmessage = () => {
        if (gl.clientWaitSync(s, 0, 0) === gl.TIMEOUT_EXPIRED) ch.port2.postMessage(0);
        else {
          gl.deleteSync(s);
          ch.port1.close();
          done();
        }
      };
      ch.port2.postMessage(0);
    });
  }

  drawText(shot, t) {
    const c = this.ctx;
    c.clearRect(0, 0, W, H);
    let shade = 0;
    for (const cap of CAPTIONS) {
      const a = ss(cap.from, cap.from + 0.3, t) * (1 - ss(cap.to - 0.25, cap.to, t));
      if (a <= 0) continue;
      shade = a;
      c.save();
      c.globalAlpha = a;
      c.font = '700 64px Lato';
      c.textBaseline = 'alphabetic';
      c.textAlign = 'left';
      c.fillStyle = '#FFF6E5';
      c.shadowColor = 'rgba(0,0,0,0.5)';
      c.shadowBlur = 16;
      c.fillText(cap.text, 120, 956);
      c.restore();
    }
    if (shot.overlay) {
      applyView(this.flatCam, shot.view(t), 0, 0, 0, 0, W, H);
      shot.overlay(c, t, (p) => {
        const q = p.clone().project(this.flatCam);
        return [(q.x * 0.5 + 0.5) * W, (0.5 - q.y * 0.5) * H];
      });
    }
    this.tText.needsUpdate = true;
    return shade;
  }

  async render(shot, frame, samples) {
    const r = this.r;
    const cam = this.cam;
    for (let i = 0; i < samples; i++) {
      const t = (frame + halton(i + 1, 5) * SHUTTER) / FPS;
      U.uSample.value = i;
      const rad = Math.sqrt((i + 0.5) / samples);
      const th = i * 2.399963229728653;
      shot.update(t, i);
      applyView(
        cam,
        shot.view(t),
        rad * Math.cos(th),
        rad * Math.sin(th),
        (halton(i + 1, 2) - 0.5) * 1.3,
        (halton(i + 1, 3) - 0.5) * 1.3,
        W,
        H
      );

      r.setRenderTarget(this.scenePass);
      r.setClearColor(0x000000, 1);
      r.render(shot.scene, cam);

      for (const l of shot.liquids) {
        const u = l.material.uniforms;
        u.tScene.value = this.scenePass.texture;
        u.tDepth.value = this.scenePass.depthTexture;
        u.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      }
      r.setRenderTarget(this.liquidPass);
      r.setClearColor(0x000000, 0);
      r.render(shot.liquidScene, cam);

      const src = this.acc[i % 2];
      const dst = this.acc[(i + 1) % 2];
      const m = this.mAdd.uniforms;
      m.tPrev.value = src.texture;
      m.tA.value = this.scenePass.texture;
      m.tL.value = this.liquidPass.texture;
      m.uFirst.value = i === 0 ? 1 : 0;
      this.pass(this.mAdd, dst);
      if (i % 8 === 7) await this.sync();
    }

    const acc = this.acc[samples % 2].texture;
    const scale = shot.exposure / samples;
    this.mBright.uniforms.tAcc.value = acc;
    this.mBright.uniforms.uScale.value = scale;
    this.pass(this.mBright, this.bloom[0]);
    this.mBlur.uniforms.tSrc.value = this.bloom[0].texture;
    this.mBlur.uniforms.uDir.value.set(4 / W, 0);
    this.pass(this.mBlur, this.bloom[1]);
    this.mBlur.uniforms.tSrc.value = this.bloom[1].texture;
    this.mBlur.uniforms.uDir.value.set(0, 4 / H);
    this.pass(this.mBlur, this.bloom[0]);

    const f = this.mFinal.uniforms;
    f.uShade.value = this.drawText(shot, frame / FPS);
    f.tAcc.value = acc;
    f.tBloom.value = this.bloom[0].texture;
    f.tText.value = this.tText;
    f.uScale.value = scale;
    f.uSeed.value = frame % 61;
    this.pass(this.mFinal, null);
    await this.sync();
  }
}
