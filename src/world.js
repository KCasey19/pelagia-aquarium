import * as T from 'three';
import { lounge } from './lounge-layout.js';
export const TAU = Math.PI * 2,
  L = 144,
  R = 3.18,
  V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const clamp = (x, l = 0, h = 1) => Math.max(l, Math.min(h, x)),
  mod = (x, n = L) => ((x % n) + n) % n;
export function generator(seed = 217) {
  return (a = 0, b = 1) => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return a + ((b - a) * seed) / 4294967296;
  };
}
export const yaw = (s) => (s * TAU) / L - 0.197 * Math.sin((s * TAU) / 48),
  turn = (s) => TAU / L - ((0.197 * TAU) / 48) * Math.cos((s * TAU) / 48);
let route = [V()];
for (let i = 1; i <= L * 20; i++) {
  let a = yaw((i - 0.5) / 20);
  route.push(route[i - 1].clone().add(V(Math.sin(a) / 20, 0, -Math.cos(a) / 20)));
}
export function track(s, x = 0, y = 0) {
  let a = yaw(s),
    i = (mod(s) * 20) | 0,
    p = route[i];
  return V(
    p.x + x * Math.cos(a) + ((mod(s) * 20 - i) * Math.sin(a)) / 20,
    y,
    p.z + x * Math.sin(a) - ((mod(s) * 20 - i) * Math.cos(a)) / 20,
  );
}
export function color(c, f = 1) {
  return Array.isArray(c)
    ? c.map((k) => k * f)
    : [((c >> 16) * f) / 255, (((c >> 8) & 255) * f) / 255, ((c & 255) * f) / 255];
}
export class Shape {
  constructor() {
    this.p = [];
    this.c = [];
    this.uv = [];
    this.i = [];
    this.kind = [];
  }
  point(p, c = 0xffffff, u = 0, v = 0, k = 0) {
    let i = this.p.length / 3;
    this.p.push(p.x, p.y, p.z);
    this.c.push(...(typeof c === 'number' ? color(c) : c));
    this.uv.push(u, v);
    this.kind.push(k);
    return i;
  }
  grid(n, m, fn, closedU = false, closedV = false) {
    let start = this.p.length / 3,
      w = n + 1 - (closedU ? 1 : 0),
      h = m + 1 - (closedV ? 1 : 0);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) fn(i / n, j / m, i, j);
    for (let j = 0; j < m; j++)
      for (let i = 0; i < n; i++) {
        let a = start + j * w + i,
          b = start + j * w + ((i + 1) % w),
          c = start + ((j + 1) % h) * w + i,
          d = start + ((j + 1) % h) * w + ((i + 1) % w);
        this.i.push(a, b, c, b, d, c);
      }
    return this;
  }
  tube(points, radii, c, n = 8, k = 0) {
    let last;
    return this.grid(
      n,
      points.length - 1,
      (u, v, i, j) => {
        if (!i) {
          let d = points[Math.min(j + 1, points.length - 1)]
            .clone()
            .sub(points[Math.max(j - 1, 0)])
            .normalize();
          let a = last?.a || (Math.abs(d.x) < 0.9 ? V(1) : V(0, 0, 1));
          let b = d.clone().cross(a).normalize();
          last = { a: b.clone().cross(d), b };
        }
        let r = typeof radii === 'number' ? radii : radii[j];
        this.point(
          points[j]
            .clone()
            .addScaledVector(last.a, r * Math.cos(TAU * u))
            .addScaledVector(last.b, r * Math.sin(TAU * u)),
          typeof c === 'function' ? c(v, j) : c,
          u,
          v,
          k,
        );
      },
      true,
    );
  }
  oval(p, rx, ry, rz, c, n = 12, m = 7, k = 0) {
    this.grid(
      n,
      m,
      (u, v) => {
        let r = Math.sin(v * Math.PI);
        this.point(
          V(
            p.x + rx * r * Math.cos(u * TAU),
            p.y - ry * Math.cos(v * Math.PI),
            p.z + rz * r * Math.sin(u * TAU),
          ),
          c,
          u,
          v,
          k,
        );
      },
      true,
    );
  }
  geometry() {
    let g = new T.BufferGeometry();
    for (let [key, data, n] of [
      ['position', this.p, 3],
      ['color', this.c, 3],
      ['uv', this.uv, 2],
      ['kind', this.kind, 1],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(data, n));
    g.setIndex(this.i);
    g.computeVertexNormals();
    return g;
  }
  mesh(material, parent) {
    let m = new T.Mesh(this.geometry(), material);
    if (parent) parent.add(m);
    return m;
  }
}
export function shader(uniforms, vertexShader, fragmentShader, extra = {}) {
  return new T.ShaderMaterial({ uniforms, vertexShader, fragmentShader, side: T.DoubleSide, ...extra });
}
export const shared = {
  time: { value: 0 },
  wave: { value: null },
  lightmap: { value: null },
  stone: { value: null },
  sand: { value: null },
  tiles: { value: null },
  kelp: { value: 0 },
  deep: { value: 0 },
  preview: { value: 0 },
  gallery: { value: 0 },
};
export async function textures() {
  let load = new T.TextureLoader();
  await Promise.all(
    Object.entries({
      wave: 'water.png',
      lightmap: 'light.png',
      stone: 'reef.jpg',
      sand: 'sand.jpg',
      tiles: 'floor.jpg',
    }).map(async ([key, url]) => {
      let t = await load.loadAsync(window.pelagiaFiles?.[url] || url);
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = 1;
      shared[key].value = t;
    }),
  );
}
export const vary = `
varying vec3 pos,nrm,tint;
varying vec2 st;
varying float id;
uniform float time,kelp,deep,gallery;
`;
export const vertex =
  vary +
  `
attribute float kind;
attribute vec3 color;
void main(){
 pos=position;
 nrm=normal;
 tint=color;
 st=uv;
 id=kind;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;
export const water =
  vary +
  `
uniform sampler2D wave,lightmap;
float sat(float a){return clamp(a,0.,1.);}
float noise3(vec2 a){return texture2D(wave,a).b;}
float caustic(vec3 p){
 vec2 uv=(p.xz+p.y*vec2(.27,-.25))*.105;
 float t=time*.016;
 vec2 displace=texture2D(wave,uv*.48+t*.22).rg-.5;
 float a=texture2D(lightmap,uv+displace*.023+vec2(t,t*.13)).r;
 float b=texture2D(lightmap,uv.yx*1.17+vec2(-t*.32,t*.52)-.016*displace).r;
 return a*b*1.6+.22*(a+b);
}
vec3 hue(vec3 rgb){
 return mix(mix(rgb,rgb*vec3(.63,.78,1.05),deep),rgb*vec3(.85,1.,.72)+vec3(.012,.053,.015),kelp);
}
// Distant water is a volume of blue haze. There is no surface plane.
vec3 haze(vec3 d){
 float up=smoothstep(-.34,.64,d.y);
 vec3 col=mix(vec3(.001,.038,.111),vec3(.002,.23,.445),up);
 float pool=pow(sat(dot(d,normalize(vec3(-.42,.8,-1.)))),6.);
 col+=vec3(.002,.182,.197)*pool;
 col+=vec3(.002,.06,.086)*smoothstep(-.23,.24,d.y);
 col*=1.-.41*smoothstep(.67,1.,d.y);
 col*=mix(vec3(1.),vec3(.82,.81,.92),gallery);
 return hue(col);
}
vec3 beams(vec3 d,float depth){
 // Slow shafts from the exhibit lights disperse into the water above.
 float f=.88+max(-.3,d.y);
 vec2 w=(d.xz+vec2(.23,-.28)*d.y)/f;
 w+=.029*sin(.22*time+cameraPosition.xz*.16);
 vec2 stripe=vec2(w.x*.46+.05*w.y,w.y*.017-.0015*time);
 float ray=pow(noise3(stripe)*.81+noise3(stripe*2.42+.0015*time)*.43,3.);
 float ray2=pow(noise3(vec2(w.y*.55,w.x*.045+time*.0016)),2.);
 float fade=smoothstep(-.41,.5,d.y)*(1.-smoothstep(.68,1.,d.y));
 return vec3(.19,.79,1.)*(.255*ray+.080*ray2)*fade*sat(depth*.10);
}
// Lift the three tunnel zones, rolling off highlights before they clip.
vec3 exhibitLight(vec3 col){
 if(gallery>.5)return col;
 vec3 raised=col*1.4;
 vec3 excess=max(raised-.82,0.);
 return min(raised,vec3(.82))+excess/(1.+excess/.18);
}
vec3 underwater(vec3 col,vec3 p,float dist){
 vec3 dir=normalize(p-cameraPosition);
 // Only the portion of the sight line beyond the glass absorbs light.
 float through=max(0.,dist-3.45);
 if(gallery>.5){
   through=min(32.,max(0.,${lounge.glass.toFixed(3)}-p.z)/max(.001,-dir.z));
 }
 vec3 absorb=vec3(.108,.070,.060)+deep*.014;
 vec3 trans=exp(-absorb*through);
 vec3 fog=haze(dir)*(.63+.37*smoothstep(2.,22.,through));
 vec3 tint=mix(vec3(.89,.955,1.),vec3(1.),gallery);
 return exhibitLight(mix(fog,col*tint,trans)+beams(dir,through));
}
`;
export function makeOcean(scene, gallery = false) {
  let sky = new T.Mesh(
    new T.SphereGeometry(110, 40, 24),
    shader(
      shared,
      vertex,
      water +
        `
 void main(){
   vec3 dir=normalize(pos-cameraPosition);
   vec3 col=haze(dir)+beams(dir,40.);
   float mottling=noise3(dir.xz*.134+dir.y*.107+.00085*time)-.5;
   col*=1.+.077*mottling;
   // Light dissipates toward the dark upper reaches of the lounge tank.
   if(gallery>.5){
      float rise = (cameraPosition.z-(${lounge.glass.toFixed(3)}))*dir.y/max(.001,-dir.z);
      float fade = smoothstep(39.,${lounge.height.toFixed(3)},rise+cameraPosition.y);
      col*=1.-.65*smoothstep(.88,.998,dir.y);
      col=mix(col,vec3(.006,.008,.012),fade);
   }
   gl_FragColor=vec4(exhibitLight(col),1.);
 }`,
      { depthWrite: false, side: T.BackSide },
    ),
  );
  sky.renderOrder = 5;
  sky.frustumCulled = false;
  scene.add(sky);
  let rng = generator(312),
    points = new Float32Array((gallery ? 1450 : 6000) * 3);
  for (let i = 0; i < points.length; i += 3) {
    let p = gallery
      ? V(rng(-27, 27), rng(-1, 19), rng(-21, -5.9))
      : track(rng(0, L), rng(-12, 12), rng(-1, 12));
    p.toArray(points, i);
  }
  let g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(points, 3));
  scene.add(
    new T.Points(
      g,
      shader(
        shared,
        `
 uniform float time,gallery;
 varying float amt;
 void main(){
  vec3 p=position;
  p.y=mod(p.y+1.+time*.078,13.+gallery*7.)-1.;
  p.x+=.21*sin(time*.45+p.z*2.);p.z+=.14*sin(time*.3+p.x*2.);
  vec4 viewPos=viewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*viewPos;
  float d=length(viewPos.xyz);
  amt=(.4+.35*sin(position.x*17.+.5*time))*smoothstep(3.35,5.,d)*(1.-smoothstep(8.,21.,d));
  gl_PointSize=clamp(18./d,1.,5.);
 }`,
        `
 varying float amt;
 void main(){gl_FragColor=vec4(.65,.97,1.,amt*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}
 `,
        { transparent: true, depthWrite: false, blending: T.AdditiveBlending },
      ),
    ),
  );
}
