// Shared shader code. `U` holds uniforms that every material sees.
export const U = { uSample: { value: 0 } };

export const COMMON = /* glsl */ `
uniform float uSample;
float hash31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vnoise(vec3 p){
  vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
// Evenly spread threshold per pixel and sample. Comparing opacity against this
// gives order-independent transparency once the samples are averaged.
float ditherT(float k){
  float h=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  return fract(h*(1.+k)+uSample*fract(.61803399+k*.2763932)+k*.37);
}
`;

// Procedural surroundings, used for backdrops, reflections and image lighting.
// ENV 0: morning garden, low sun behind the subject. ENV 1: inside the hive.
export const ENVIRONMENT = /* glsl */ `
vec3 envColor(vec3 d){
#if ENV==0
  vec3 sky=mix(vec3(.60,.78,.84),vec3(.20,.40,.70),smoothstep(0.,.8,d.y));
  vec3 grn=mix(vec3(.035,.085,.050),vec3(.13,.24,.115),vnoise(d*5.+3.));
  vec3 c=mix(grn,sky,smoothstep(-.10,.24,d.y+.14*(vnoise(d*4.)-.5)));
  float s=max(dot(d,vec3(.45,.5,-.74)),0.);
  c+=vec3(1.,.9,.7)*(pow(s,6.)*.32+pow(s,320.)*16.);
  return c;
#else
  vec3 c=vec3(.020,.0115,.0065);
  float b=max(dot(d,normalize(vec3(.25,.35,-.9))),0.);
  c+=vec3(1.,.42,.10)*(pow(b,3.)*.26+pow(b,24.)*.9);
  float k=dot(d,normalize(vec3(-.5,.65,.57)));
  c+=vec3(1.,.86,.66)*(smoothstep(.92,.96,k)*3.2+smoothstep(.984,.989,k)*22.);
  float r=dot(d,normalize(vec3(.8,.1,.55)));
  c+=vec3(.35,.5,.8)*smoothstep(.92,.97,r)*.9;
  return c;
#endif
}
`;

// Light rig shared by fur, wings and wax.
export const RIG = /* glsl */ `
uniform vec3 uKeyDir,uKeyCol,uSky,uGround,uRimDir,uRimCol;
`;
