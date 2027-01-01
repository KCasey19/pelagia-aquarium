import { along, cross, point } from './passage-layout.js';
import * as T from 'three';
import {
  V,
  Shape,
  TAU,
  clamp,
  mod,
  L,
  shared,
  shader,
  water,
  vary,
  color,
  generator,
  track,
  yaw,
} from './world.js';

// All animals face local -X. Each station describes the height of the
// spine, vertical radius and lateral radius, in fractions of total length.
function body(m, sections, col, n = 28, steps = 3, kind = 0) {
  let a = sections;
  function sample(t, k) {
    let i = Math.min(a.length - 2, t | 0),
      f = t - i,
      x = a[i][k],
      y = a[i + 1][k];
    let p = (y - a[Math.max(0, i - 1)][k]) * 0.5,
      q = (a[Math.min(i + 2, a.length - 1)][k] - x) * 0.5;
    return x + (p + (3 * (y - x) - 2 * p - q + (2 * (x - y) + p + q) * f) * f) * f;
  }
  m.grid(
    n,
    steps * (a.length - 1),
    (u, v) => {
      let s = v * (a.length - 1),
        x = sample(s, 0),
        y = sample(s, 1),
        h = sample(s, 2),
        w = sample(s, 3);
      m.point(V(x, y + h * Math.cos(u * TAU), w * Math.sin(u * TAU)), col, v, u, kind);
    },
    true,
  );
}
function fin(m, lines, c, k = 1, n = 5) {
  m.grid(n, lines.length - 1, (u, v, i, j) => {
    let [x, y, z, x2, y2, z2] = lines[j];
    let p = V(x + (x2 - x) * u, y + (y2 - y) * u, z + (z2 - z) * u);
    if (Math.abs(z) + Math.abs(z2) < 0.005) p.z += 0.005 * Math.sin(u * Math.PI) * (1 - v);
    else p.y += 0.009 * Math.sin(u * Math.PI) * (1 - v);
    m.point(p, typeof c === 'function' ? c(u, v, j) : c, u, v, k);
  });
}
function eye(m, x, y, z, r, s = 1, large = true) {
  let at = (d) => V(x, y, (z + d * r) * s);
  if (large) m.oval(at(-0.18), r * 1.27, r * 1.18, r * 0.62, 0x152733, large ? 10 : 5, large ? 5 : 3, 2);
  m.oval(at(0.12), r * 0.96, r * 0.91, r * 0.55, 0xbea262, large ? 10 : 5, large ? 5 : 3, 2);
  m.oval(at(0.39), r * 0.685, r * 0.66, r * 0.48, 0x020512, large ? 10 : 5, large ? 5 : 3, 2);
  if (large)
    m.oval(
      V(x - r * 0.23, y + r * 0.28, (z + 0.82 * r) * s),
      r * 0.18,
      r * 0.16,
      r * 0.11,
      0xf5fbff,
      7,
      4,
      3,
    );
}
function shark(whale = true) {
  const m = new Shape(),
    skin = whale ? 0x477490 : 0x668b9d;
  body(
    m,
    whale
      ? [
          [-0.5, -0.002, 0.001, 0.014],
          [-0.499, 0, 0.023, 0.061],
          [-0.485, 0.002, 0.044, 0.096],
          [-0.446, 0.004, 0.066, 0.119],
          [-0.38, 0.004, 0.079, 0.126],
          [-0.3, 0.005, 0.091, 0.123],
          [-0.206, 0.006, 0.094, 0.106],
          [-0.07, 0.007, 0.09, 0.085],
          [0.04, 0.007, 0.079, 0.066],
          [0.14, 0.004, 0.063, 0.05],
          [0.265, 0.003, 0.036, 0.024],
          [0.338, 0.006, 0.024, 0.016],
          [0.376, 0.011, 0.021, 0.014],
          [0.405, 0.022, 0.005, 0.003],
        ]
      : [
          [-0.5, 0.002, 0.002, 0.002],
          [-0.485, 0.003, 0.018, 0.024],
          [-0.445, 0.004, 0.034, 0.042],
          [-0.39, 0.005, 0.053, 0.056],
          [-0.32, 0.004, 0.063, 0.062],
          [-0.235, 0.004, 0.069, 0.064],
          [-0.13, 0.002, 0.071, 0.06],
          [0.05, 0, 0.058, 0.044],
          [0.18, 0.003, 0.041, 0.029],
          [0.27, 0.007, 0.024, 0.014],
          [0.323, 0.013, 0.014, 0.01],
          [0.361, 0.021, 0.002, 0.001],
        ],
    skin,
    28,
    3,
  );
  const top = whale ? 0.03 : -0.095;
  function crest(x, y, w, h) {
    fin(
      m,
      [
        [x, y, 0, x + w, y - 0.016, 0],
        [x + 0.18 * w, y + 0.4 * h, 0, x + 0.78 * w, y + 0.22 * h, 0],
        [x + 0.51 * w, y + 0.83 * h, 0, x + 0.75 * w, y + 0.6 * h, 0],
        [x + 0.67 * w, y + h, 0, x + 0.735 * w, y + 0.98 * h, 0],
      ],
      skin,
    );
  }
  crest(top - 0.064, whale ? 0.08 : 0.058, 0.147, whale ? 0.103 : 0.121);
  crest(0.235, 0.03, 0.074, 0.043);
  fin(
    m,
    [
      [0.213, -0.029, 0, 0.295, -0.015, 0],
      [0.261, -0.06, 0, 0.284, -0.047, 0],
    ],
    skin,
  );
  let low = whale ? 0.36 : 0.32,
    high = whale ? 0.183 : 0.19;
  fin(
    m,
    [
      [low - 0.028, 0.003, 0, low + 0.04, 0.006, 0],
      [low - 0.002, 0.049, 0, low + 0.04, 0.047, 0],
      [low + 0.036, 0.108, 0, low + 0.067, 0.085, 0],
      [0.46, high - 0.015, 0, 0.469, high - 0.037, 0],
      [0.5, high, 0, 0.491, high - 0.013, 0],
    ],
    skin,
  );
  fin(
    m,
    [
      [low - 0.034, 0.012, 0, low + 0.049, 0.01, 0],
      [low - 0.012, -0.025, 0, low + 0.033, -0.02, 0],
      [low + 0.041, -0.1, 0, low + 0.058, -0.084, 0],
      [low + 0.089, -0.139, 0, low + 0.082, -0.122, 0],
    ],
    skin,
  );
  for (let side of [-1, 1]) {
    let z = side * (whale ? 0.092 : 0.053);
    fin(
      m,
      [
        [-0.263, -0.024, z * 0.78, -0.099, -0.032, z * 0.64],
        [-0.228, -0.053, z * 1.43, -0.123, -0.058, z * 1.45],
        [-0.16, -0.108, z + side * 0.12, -0.077, -0.114, z + side * 0.118],
        [-0.091, -0.168, z + side * 0.19, -0.041, -0.155, z + side * 0.174],
        [-0.015, -0.19, z + side * 0.209, -0.025, -0.187, z + side * 0.201],
      ],
      skin,
    );
    fin(
      m,
      [
        [0.078, -0.022, 0.032 * side, 0.182, -0.018, 0.035 * side],
        [0.135, -0.055, 0.081 * side, 0.177, -0.05, 0.074 * side],
        [0.195, -0.074, 0.098 * side, 0.184, -0.066, 0.093 * side],
      ],
      skin,
    );
    eye(m, whale ? -0.443 : -0.428, whale ? 0.004 : 0.005, whale ? 0.118 : 0.048, whale ? 0.009 : 0.01, side);
    for (let j = 0; j < 5; j++) {
      let a = whale ? -0.334 + j * 0.019 : -0.303 + j * 0.013;
      let b = whale ? 0.126 - (a + 0.35) * 0.083 : 0.065;
      let h = whale ? 0.045 : 0.029;
      m.tube(
        [
          V(a + 0.008, h + 0.01, (b - 0.016) * side),
          V(a + 0.001, h * 0.62, (b - 0.003) * side),
          V(a, 0, b * side),
          V(a + 0.007, -h * 0.72, (b - 0.009) * side),
          V(a + 0.013, -h, (b - 0.017) * side),
        ],
        [0.001, 0.0024, 0.0026, 0.002, 0.0008],
        0x132d41,
        5,
        2,
      );
    }
    if (!whale)
      m.tube(
        [
          V(-0.484, -0.012, 0.014 * side),
          V(-0.455, -0.016, 0.035 * side),
          V(-0.428, -0.017, 0.041 * side),
          V(-0.4, -0.011, 0.054 * side),
        ],
        [0.0005, 0.0026, 0.002, 0.0004],
        0x142639,
        5,
        2,
      );
  }
  if (whale) {
    const line = Array.from({ length: 25 }, (_, i) => {
      let a = (i / 24 - 0.5) * 2;
      return V(-0.502 + 0.064 * Math.pow(a, 4), -0.004 - 0.014 * a * a, a * 0.115);
    });
    m.tube(line, 0.0045, 0x071926, 8, 2);
    m.tube(
      line.map((v) => v.clone().add(V(0.001, -0.005, 0))),
      0.0024,
      0x9aaea8,
      6,
      2,
    );
  }
  return m.geometry();
}
function manta() {
  let m = new Shape(),
    top = 0x253c50;
  body(
    m,
    [
      [-0.177, 0.003, 0.002, 0.03],
      [-0.14, 0, 0.039, 0.077],
      [-0.076, 0, 0.052, 0.112],
      [0.02, 0, 0.046, 0.12],
      [0.122, 0.004, 0.024, 0.056],
      [0.19, 0.006, 0.008, 0.016],
      [0.23, 0.008, 0.003, 0.003],
    ],
    top,
  );
  for (let s of [-1, 1]) {
    let list = [
      [-0.148, 0, 0.063 * s, 0.205, 0.01, 0.016 * s],
      [-0.112, 0.007, 0.156 * s, 0.14, 0.003, 0.151 * s],
      [-0.06, 0.013, 0.256 * s, 0.104, 0.013, 0.242 * s],
      [0.02, 0.018, 0.366 * s, 0.088, 0.022, 0.367 * s],
      [0.096, 0.014, 0.474 * s, 0.119, 0.015, 0.469 * s],
      [0.134, 0.003, 0.507 * s, 0.136, 0.004, 0.506 * s],
    ];
    fin(m, list, top, 1, 16);
    m.tube(
      [
        V(-0.122, 0.005, 0.087 * s),
        V(-0.164, -0.012, 0.082 * s),
        V(-0.206, -0.03, 0.067 * s),
        V(-0.249, -0.041, 0.05 * s),
      ],
      [0.027, 0.023, 0.016, 0.002],
      top,
      10,
      1,
    );
    eye(m, -0.137, 0.004, 0.106, 0.009, s);
    for (let i = 0; i < 5; i++) {
      let x = -0.107 + 0.023 * i;
      m.tube(
        [V(x, -0.043, s * 0.023), V(x + 0.012, -0.039, s * 0.077), V(x + 0.011, -0.019, s * 0.11)],
        [0.001, 0.003, 0.0001],
        0x324655,
        5,
        2,
      );
    }
  }
  m.tube(
    [V(0.161, 0.003, 0), V(0.272, 0.007, 0), V(0.424, 0, 0.015), V(0.59, -0.012, 0.016)],
    [0.008, 0.004, 0.002, 0.0005],
    top,
    6,
    1,
  );
  fin(
    m,
    [
      [0.101, 0.02, 0, 0.178, 0.011, 0],
      [0.142, 0.063, 0, 0.157, 0.04, 0],
    ],
    top,
  );
  m.tube([V(-0.16, -0.003, -0.07), V(-0.174, -0.003, 0), V(-0.16, -0.003, 0.07)], 0.007, 0x0e1822, 8, 2);
  return m.geometry();
}
function tuna() {
  const m = new Shape(),
    blue = 0x295277,
    gold = 0xffcd50;
  body(
    m,
    [
      [-0.5, 0, 0.003, 0.004],
      [-0.437, 0.005, 0.053, 0.042],
      [-0.32, 0.006, 0.098, 0.072],
      [-0.16, 0.003, 0.121, 0.091],
      [0, 0, 0.098, 0.068],
      [0.18, 0, 0.046, 0.033],
      [0.31, 0, 0.018, 0.015],
      [0.38, 0, 0.012, 0.009],
    ],
    0xe0edf6,
    22,
  );
  fin(
    m,
    [
      [-0.22, 0.11, 0, -0.15, 0.114, 0],
      [-0.16, 0.19, 0, -0.04, 0.1, 0],
    ],
    blue,
  );
  for (const s of [-1, 1]) {
    eye(m, -0.399, 0.013, 0.055, 0.016, s);
    fin(
      m,
      [
        [-0.296, 0.002, 0.073 * s, -0.24, -0.03, 0.08 * s],
        [-0.168, -0.008, 0.127 * s, -0.139, -0.05, 0.131 * s],
        [0.033, -0.048, 0.194 * s, 0.033, -0.049, 0.194 * s],
      ],
      blue,
    );
    // Swept second dorsal and anal fins, finlets and a narrow crescent tail.
    fin(
      m,
      [
        [0.01, 0.092 * s, 0, 0.133, 0.057 * s, 0],
        [0.175, 0.149 * s, 0, 0.175, 0.149 * s, 0],
      ],
      gold,
    );
    for (let i = 0; i < 6; i++) {
      const x = 0.155 + 0.03 * i,
        y = s * (0.051 - 0.007 * i);
      fin(
        m,
        [
          [x, y, 0, x + 0.027, y - 0.007 * s, 0],
          [x + 0.027, y + 0.018 * s, 0, x + 0.027, y + 0.018 * s, 0],
        ],
        gold,
        1,
        2,
      );
    }
    fin(
      m,
      [
        [0.34, 0, 0, 0.418, 0, 0],
        [0.372, 0.057 * s, 0, 0.422, 0.057 * s, 0],
        [0.426, 0.114 * s, 0, 0.454, 0.114 * s, 0],
        [0.5, 0.171 * s, 0, 0.5, 0.171 * s, 0],
      ],
      blue,
    );
  }
  return m.geometry();
}
function tropical(species) {
  let m = new Shape(),
    idol = species === 4,
    anthias = species === 5,
    blue = species === 6;
  let c = [0, 0, 0, 0xffd417, 0xfff6d5, 0xff752d, 0x2261ec, 0x90bacc][species];
  let h = idol ? 0.334 : anthias ? 0.144 : blue ? 0.222 : species === 7 ? 0.105 : 0.275;
  let w = anthias ? 0.061 : 0.09;
  body(
    m,
    [
      [-0.5, -h * 0.23, 0.015, 0.015],
      [-0.421, -h * 0.075, h * 0.34, w * 0.52],
      [-0.344, 0.002, h * 0.65, w * 0.74],
      [-0.22, 0.015, h * 0.94, w * 0.97],
      [-0.081, 0.016, h, w],
      [0.08, 0, h * 0.94, w * 0.84],
      [0.19, 0, h * 0.65, w * 0.68],
      [0.263, 0.008, h * 0.28, w * 0.4],
      [0.314, 0.008, h * 0.17, w * 0.187],
    ],
    c,
    10,
    1,
  );
  let tail = blue ? 0xffde13 : c;
  let orange = 0xff633a;
  for (let s of [-1, 1]) {
    let d = anthias ? 0.177 : 0.197;
    fin(
      m,
      [
        [0.283, 0, 0, 0.422, 0, 0],
        [0.282, s * 0.032, 0, 0.433, s * d * 0.46, 0],
        [0.463, s * d * 0.917, 0, 0.468, s * d * 0.8, 0],
        [0.5, s * d, 0, 0.496, s * d, 0],
      ],
      tail,
      1,
      4,
    );
    if (species !== 7)
      fin(
        m,
        [
          [-0.304, h * 0.59 * s, 0, 0.119, h * 0.41 * s, 0],
          [-0.16, h * 1.08 * s, 0, 0.29, h * 0.5 * s, 0],
          [-0.045, h * 1.29 * s, 0, 0.242, h * 0.785 * s, 0],
          [0.066, h * 1.25 * s, 0, 0.176, h * 1.01 * s, 0],
        ],
        anthias ? orange : c,
        1,
        4,
      );
    if (species !== 7)
      fin(
        m,
        [
          [-0.202, -0.014, w * 0.94 * s, -0.182, -h * 0.29, w * 0.92 * s],
          [-0.072, -0.048, w * 1.46 * s, 0.03, -h * 0.56, w * 1.29 * s],
          [0.041, -0.064, w * 1.63 * s, 0.05, -0.092, w * 1.6 * s],
        ],
        blue ? 0x18348d : color(c, 0.83),
        2,
        3,
      );
    if (species !== 7) eye(m, -0.338, h * 0.226, w * 0.727, anthias ? 0.027 : 0.034, s, false);
  }
  if (idol)
    fin(
      m,
      [
        [-0.164, 0.274, 0, 0.071, 0.39, 0],
        [-0.09, 0.441, 0, 0.011, 0.482, 0],
        [0.076, 0.581, 0, 0.115, 0.58, 0],
        [0.267, 0.608, 0, 0.279, 0.601, 0],
        [0.536, 0.551, 0, 0.537, 0.55, 0],
      ],
      0xfff9eb,
      2,
    );
  return m.geometry();
}
const animalVert =
  vary +
  `
attribute vec3 color;
attribute float kind;
uniform float species,phase;
varying vec3 local;
void main(){
 vec3 p=position,n=normal;
 local=p;tint=color;id=kind;st=uv;
 float speed=species<2.?(species==0.?1.23:2.19):4.7;
 float amt=species<2.?.158:.203;
 if(species==8.){speed=3.3;amt=.112;}
 float ph=phase+time*speed-5.2*p.x;
 if(species==2.){
   float a=time*1.45+phase-abs(p.z)*3.6-1.6*p.x;
   p.y+=sin(a)*.216*pow(2.*abs(p.z),1.77);
   p.z*=1.-.17*abs(sin(a))*abs(p.z)*2.;
   p.z+=pow(max(0.,p.x-.17),2.)*.27*sin(time*1.73-4.*p.x);
 }else{
   float flex=pow(max(0.,p.x+.5),2.48);
   p.z+=sin(ph)*amt*flex+.012*sin(ph+2.)*(.5-p.x);
   n.x-=(2.48*pow(max(0.,p.x+.5),1.48)*sin(ph)-flex*5.2*cos(ph))*amt*n.z;
 }
 #ifdef USE_INSTANCING
 vec4 world=modelMatrix*instanceMatrix*vec4(p,1.);
 nrm=mat3(modelMatrix*instanceMatrix)*n;
 #else
 vec4 world=modelMatrix*vec4(p,1.);
 nrm=mat3(modelMatrix)*n;
 #endif
 pos=world.xyz;
 gl_Position=projectionMatrix*viewMatrix*world;
}`;
const animalFrag =
  water +
  `
uniform float species,preview;
varying vec3 local;
float spots(vec2 uv){
 vec2 c=floor(uv);
 vec2 off=fract(vec2(.895,.785)*dot(c,vec2(.721,1.73)));
 float d=length(fract(uv)-.5+.52*(off-.5));
 return 1.-smoothstep(.129,.211,d);
}
void main(){
 vec3 dir=normalize(pos-cameraPosition), n=normalize(nrm);
 n=faceforward(n,dir,n);
 float dist=distance(pos,cameraPosition);
 vec3 c=tint;
 vec3 p=local;
 float x=p.x,y=p.y,z=abs(p.z);
 if(id<1.9){
   if(species<2.){
     float salt=noise3(vec2(x+y*.6,z+y)*3.4);
     float h=y+.006*sin(32.*x)+.012*(salt-.5);
     float belly=1.-smoothstep(-.045,-.029,h);
     if(id>.5)belly=step(n.y,-.35)*.82;
     c*=.72+salt*.45;
     if(species==0.){
       float a=abs(atan(y,z));
       vec2 uv=vec2((x+.006*sin(a*6.+x*3.))*36.,a*3.45);
       if(id>.5)uv=vec2(x,y+z)*33.;
       float marks=spots(uv+vec2(.18*sin(44.*x),.17*sin(84.*z)));
       float bands=pow(abs(sin(x*57.+.53*sin(8.*a))),22.)*.17;
       c=mix(c,vec3(.88,.93,.895),marks*.91+bands);
       c*=.835+.148*smoothstep(-.28,.12,x);
     }else{
       c*=.85+.23*(1.-smoothstep(-.002,.055,y));
       if(id>.5&&(y>.13||y<-.106||z>.20))c*=.26;
     }
     c=mix(c,vec3(.71,.79,.8),belly);
     if(species==0.&&id>.5)c*=.84;
   }else if(species==2.){
     if(n.y<-.02&&x<.205){
       c=mix(vec3(.889,.95,.96),c,smoothstep(.32,.5,z)*.9);
       c*=1.-.51*spots(vec2(x,z)*39.)*(1.-smoothstep(.06,.154,z))*smoothstep(-.02,.04,x);
     }else c*=1.+(1.-smoothstep(.04,.18,z))*.28;
   }else{
     if(species==8.&&id<.5){
       float line=y-.012*cos(6.*x);
       c=mix(c,vec3(.05,.18,.35),smoothstep(-.011,.054,line));
       c=mix(c,vec3(.98,.79,.38),.7*(1.-smoothstep(.001,.006,abs(line)))*smoothstep(-.36,-.25,x));
     }
     if(species==4.){
       float f=x+.24*y*y-.24*y;
       if(abs(f+.295)<.072||abs(f-.002)<.096||x>.301)c=vec3(.044,.066,.104);
       else if(f>.075||f<-.433)c=vec3(1.,.74,.045);
     }
     if(species==6.&&x<.28){
       float f=length((vec2(x,y)-vec2(.03,.018))*vec2(1.,2.04));
       if((y>.115&&y<.18)||abs(f-.191)<.044||(x>.12&&y>-.1&&y<.09))c=vec3(.026,.061,.143);
     }
     if(species==3.)c*=vec3(1.12,1.03+.23*y,.72+abs(y));
     if(species==5.)c=mix(c,vec3(1.,.69,.396),(1.-smoothstep(-.14,.0,y)));
     if(id>.5)c*=.95+.07*sin(st.x*57.);
   }
 }
 float ndot=sat(dot(n,normalize(vec3(-.45,.76,.33))));
 float rim=pow(sat(1.-abs(dot(dir,n))),3.6);
 float ca=caustic(pos);
 vec3 lit=(vec3(.365,.48,.565)+max(.0,n.y)*vec3(.32,.31,.29)+ndot*.24);
 lit+=max(0.,-n.y)*vec3(.085,.128,.177);
 lit+=ca*(.13+.61*ndot);
 if(species>=3.)lit+=.295;
 if(preview>.5)lit+=.18;
 vec3 col=c*lit+rim*vec3(.18,.28,.29);
 col+=vec3(.75,.9,1.)*pow(sat(dot(reflect(dir,n),normalize(vec3(-.2,1.,-.3)))),34.)*.36;
 if(id>2.9)col=c;
 if(preview<.5)col=underwater(col,pos,dist);
 gl_FragColor=vec4(col,1.);
}`;

export function wildlife(scene) {
  const rng = generator(1492);
  const geometries = [
    shark(),
    shark(false),
    manta(),
    ...Array.from({ length: 5 }, (_, i) => tropical(i + 3)),
    tuna(),
  ];
  const materials = geometries.map((_, i) =>
    shader(
      { ...shared, species: { value: i }, phase: { value: i === 8 ? 2.4 : rng() * 6 } },
      animalVert,
      animalFrag,
    ),
  );
  const near = [],
    herds = [],
    small = [],
    proxy = new T.Object3D();
  const large = (kind, size, path, base) => {
    let mesh = new T.Mesh(geometries[kind], materials[kind]);
    scene.add(mesh);
    mesh.scale.setScalar(size);
    mesh.userData = { species: kind, base };
    near.push(mesh);
    herds.push({ path, mesh, base });
  };
  function crossing(kind, size, s, h, a, f, r, z) {
    large(
      kind,
      size,
      (t) => {
        let b = a + t * f;
        return track(
          s + z * (1 - Math.cos(b)) + (kind === 0 ? 3.4 * Math.sin(b) : 0),
          r * Math.sin(b),
          h + 0.29 * Math.sin(b * 2.5),
        );
      },
      s,
    );
  }
  function circle(kind, size, s, x, h, phase, ds, dx, f) {
    large(
      kind,
      size,
      (t) => {
        let a = t * f + phase;
        return track(s + ds * Math.sin(a), x + dx * Math.cos(a), h + 0.38 * Math.sin(1.7 * a));
      },
      s,
    );
  }
  crossing(0, 8.8, 7.56, 5.99, 0.014, -0.049, 10.1, 6.2);
  crossing(2, 5.7, 15.1, 5.32, -0.78, 0.097, 8.7, 9);
  circle(1, 3.25, 7.2, -6.42, 3.34, -0.15, 8, 1.8, -0.144);
  circle(2, 3.83, 10.85, 6.84, 4.16, -0.86, 6, 2.15, 0.14);
  for (let s = 24; s < 144; s += 24) {
    let ray = s === 48;
    crossing(ray ? 2 : 1, ray ? 7.4 : 4.5, s + 7.8, ray ? 5.87 : 5.4, 0.07, -0.083, 9.4, 6.4);
    crossing(s === 96 ? 2 : 1, 4.8, s + 11.4, 6.15, 1.87, 0.098, 9, 5.6);
    circle(1, 3.32, s + 6, -6.56, 3.32, rng(-2, 2), 9, 2, -0.145);
    circle(2, 4.31, s + 7, 7.2, 4.02, rng(1, 5), 7, 1.55, 0.103);
  }
  function school(kind, num, s, x, h, spread, size, phase = rng(-2, 2), rate = rng(0.15, 0.25)) {
    let batch = new T.InstancedMesh(geometries[kind], materials[kind], num);
    scene.add(batch);
    batch.frustumCulled = true;
    batch.userData = { species: kind, base: s };
    let members = Array.from({ length: num }, () => ({
      offset: rng(-spread, spread),
      level: rng(-1, 1) * spread * 0.58,
      scale: size * rng(0.74, 1.21),
      alpha: rng(0, 6),
      distance: rng(-0.72, 0.72),
    }));
    small.push({ batch, members, s, x, h, phase, rate, kind });
  }
  for (let s = 0; s < L; s += 12) {
    let flip = (s / 12) % 2 ? 1 : -1;
    school(3, 7, s + 6.27, flip * 5.16, 2.08, 1.34, 0.535, 0, -0.22);
    school(4, 4, s + 6.42, -flip * 4.7, 2.26, 1.28, 0.651, 0.18, 0.18);
    school(6, 5, s + 7.89, -flip * 5.09, 1.69, 1.5, 0.58);
    school(5, 17, s + 7.82, flip * 5.27, 2.35, 2.27, 0.299);
    school(5, 11, s + 5.8, -flip * 5.13, 2.55, 1.13, 0.29, 0, -0.24);
    school(7, 32, s + 10, flip * 9.35, 5.7, 2.29, 0.381, 0, 0.16);
  }
  // Two small shoals cruise alongside the glass stairs.
  const flights = [-1, 1].map((sign, i) => {
    const kind = i ? 6 : 3;
    const mesh = new T.InstancedMesh(geometries[kind], materials[kind], 12);
    mesh.userData = { species: kind, base: 141 };
    scene.add(mesh);
    near.push(mesh);
    return { sign, mesh };
  });
  const all = near.concat(small.filter((o) => o.kind < 7).map((o) => o.batch));
  function update(t, s) {
    for (const { mesh, sign } of flights) {
      mesh.visible = Math.abs(mod(141 - s + L / 2) - L / 2) < 19;
      if (!mesh.visible) continue;
      for (let i = 0; i < mesh.count; i++) {
        const a = t * 0.32 + i * 1.73 + sign;
        const at = (a) =>
          point(
            5.3 + 2.6 * Math.sin(a) + 0.48 * Math.sin(i * 43),
            sign * (3.1 + 0.59 * Math.cos(a) + 0.32 * Math.sin(i)),
            3.08 + 1.06 * Math.sin(a) + 0.45 * Math.cos(i * 3) + 0.22 * Math.sin(3 * a),
          );
        proxy.position.copy(at(a));
        const dir = at(a + 0.01)
          .sub(proxy.position)
          .normalize();
        proxy.rotation.set(0, Math.atan2(dir.z, -dir.x), -Math.asin(dir.y), 'YZX');
        proxy.scale.setScalar(0.38 + 0.08 * Math.sin(i * 43));
        proxy.updateMatrix();
        mesh.setMatrixAt(i, proxy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.boundingSphere = null;
    }
    for (let { mesh, path, base } of herds) {
      mesh.visible = Math.abs(mod(base - s + L / 2) - L / 2) < 32;
      if (!mesh.visible) continue;
      let p = path(t),
        d = path(t + 0.02)
          .sub(p)
          .normalize();
      const clearance =
        clamp((5.4 - Math.abs(cross(p))) / 2.1) * clamp((along(p) - 0.5) / 2.5) * clamp((14 - along(p)) / 2);
      p.y += clearance * Math.max(0, 4.6 - p.y);
      mesh.position.copy(p);
      mesh.rotation.set(0.08 * Math.sin(t * 0.81 + base), Math.atan2(d.z, -d.x), -Math.asin(d.y), 'YZX');
    }
    for (let { batch, members, s: base, x, h, phase, rate } of small) {
      batch.visible = Math.abs(mod(base - s + L / 2) - L / 2) < 19;
      if (!batch.visible) continue;
      let a = phase + t * rate;
      for (let i = 0; i < members.length; i++) {
        let { offset, level, scale, alpha, distance } = members[i];
        let b = a + offset * 0.19;
        let u = base + Math.sin(b) * 3.46 + offset + 0.14 * Math.cos(t + alpha);
        let v = x + Math.sign(x) * (0.79 * (1 - Math.cos(b)) + distance + 0.16 * Math.sin(t + alpha));
        proxy.position.copy(
          track(u, v, Math.max(1.14, h + level + 0.155 * Math.sin(1.1 * t + alpha) + 0.28 * Math.cos(a * 3))),
        );
        const d = along(proxy.position);
        if (d > 2 && d < 13.4) {
          const lift =
            clamp((4.5 - Math.abs(cross(proxy.position))) / 2.15) *
            clamp((d - 2) / 2) *
            clamp((13.4 - d) / 1.5);
          proxy.position.y += lift * Math.max(0, 3.94 - proxy.position.y);
        }
        let rot = Math.atan2(-3.46 * Math.cos(b), -Math.sign(x) * 0.79 * Math.sin(b));
        proxy.rotation.set(
          0.06 * Math.cos(alpha + t * 3),
          -yaw(u) + rot + (rate < 0 ? Math.PI : 0) + 0.22 * Math.sin(t + alpha),
          0.18 * Math.sin(alpha + t * 1.28),
          'YZX',
        );
        proxy.scale.setScalar(scale);
        proxy.updateMatrix();
        batch.setMatrixAt(i, proxy.matrix);
      }
      batch.instanceMatrix.needsUpdate = true;
      batch.boundingSphere = null;
    }
  }
  return { update, all, materials, geometries };
}
