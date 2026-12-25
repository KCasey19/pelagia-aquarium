import * as T from 'three';
import { Shape, V, TAU, color, generator, shader, shared, vary, water } from './world.js';

// The keel runs from the back of the ravine along +Z, directly toward
// the sofa. List to port about that axis, then dip the stem into the sand.
const scale = 1.47;
export const wreckPose = new T.Matrix4()
  .makeRotationFromEuler(new T.Euler(0.082, -Math.PI / 2, 0.135, 'XZY'))
  .scale(V(scale, scale, scale))
  .setPosition(0.4, 0.62, -30.1);

const wreckVertex =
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
 if(id>2.5){
    float flutter=sin(1.17*time+position.x*3.4+position.y*.93);
    pos.z+=.085*uv.y*flutter;
    pos.x+=.027*uv.y*uv.y*sin(time*.93+position.z*4.);
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;
const wreckFragment =
  water +
  `
uniform sampler2D stone;
void main(){
 vec3 d=normalize(pos-cameraPosition);
 vec3 n=normalize(nrm);
 n=faceforward(n,d,n);
 vec3 sun=normalize(vec3(-.37,.83,.42));
 float lit=sat(dot(n,sun));
 float light=caustic(pos);
 vec2 q=pos.xy+pos.z*vec2(.38,.23);
 float stain=texture2D(stone,q*.32).r;
 float fleck=texture2D(stone,q*1.36).g;
 vec3 c=tint;
 if(id<.5){
    // Horizontal grain follows the sweep of each strake of the hull.
    vec2 g=st*vec2(.14,1.04);
    g.y+=.18*noise3(g*.48)+.07*sin(g.x*12.);
    float grain=noise3(g*vec2(1.,2.))+.52*noise3(g*vec2(2.3,6.1));
    c*=.57+.61*grain+.52*stain;
    c*=.42+.58*smoothstep(.0,.13,min(st.y,1.-st.y));
 }else if(id>2.5){
    // Tanned canvas, darkened seams and water stains along the tears.
    float seam=abs(fract(st.x*10.+.5)-.5);
    c*=.56+.35*stain+.44*fleck+.1*cos(st.x*62.8);
    c*=1.+.82*smoothstep(9.,16.,pos.y);
    c*=.75+.25*smoothstep(.01,.065,seam);
    c*=1.-.34*smoothstep(.58,1.,st.y+.18*stain);
    lit=.46+.55*abs(dot(n,sun));
 }else if(id>1.5){
    c*=.6+.77*stain+.36*fleck;
    c+=vec3(.83,.73,.45)*pow(sat(dot(reflect(d,n),sun)),9.);
 }else{
    c*=.72+.86*fleck;
 }
 float algae=smoothstep(.66,.93,stain+.34*fleck+.1*n.y);
 c=mix(c,c*vec3(.49,.82,.64)+vec3(.0,.03,.022),algae*.8);
 c*=vec3(1.57,.87,.86);
 c*=.59+.7*lit+.44*light+.08*n.y;
 c*=.5+.5*smoothstep(-.4,2.2,pos.y);
 // Preserve a little directional light on distant canvas and timbers.
 vec3 submerged=underwater(c,pos,distance(pos,cameraPosition));
 float recovery=.092*smoothstep(12.,26.,-pos.z);
 gl_FragColor=vec4(mix(submerged,c*vec3(.39,.64,.75),recovery),1.);
}`;

const oak = 0x76432a,
  dark = 0x3b231a,
  brass = 0xc99655,
  rope = 0x38271f;
const stern = -8.4,
  bow = 6.8;
const deck = (x) => 2.72 + 1.26 * (Math.max(0, -x) / -stern) ** 3 + 0.83 * (Math.max(0, x) / bow) ** 4;
function hull(x, level, side) {
  const t = (x - stern) / (bow - stern);
  const width = 2.83 * (1 - 0.32 * (1 - t) ** 6 - 0.983 * t ** 7.3);
  return V(
    x + (1 - level) ** 2 * (1.37 - 3.68 * t),
    -1.55 + (deck(x) + 1.55) * level,
    side * width * Math.sqrt(Math.sin(2.05 * level)),
  );
}

function buildHull(m, rng, grow) {
  const boards = 18;
  // Jagged ends leave a real swim-through on both sides of the ship.
  const breaks = [
    [-0.22, 1.62],
    [-0.78, 1.96],
    [-1.17, 2.51],
    [-0.88, 2.19],
    [-1.39, 2.64],
    [-1.18, 2.22],
    [-0.74, 1.98],
    [-0.16, 1.62],
    [0.14, 1.06],
    [0.39, 1.28],
  ];
  for (const side of [-1, 1]) {
    for (let row = 0; row < boards; row++) {
      const gap = breaks[row - 8];
      const ranges = gap
        ? [
            [stern, gap[0]],
            [gap[1], bow],
          ]
        : [[stern, bow]];
      // A second impact exposed the ribs below the starboard ports.
      if (side < 0 && row >= 7 && row <= 12) {
        const [left, right] = [
          [5.45, 5.84],
          [4.97, 6.12],
          [4.56, 6.32],
          [4.88, 6.14],
          [5.14, 6.38],
          [5.66, 5.96],
        ][row - 7];
        const [start] = ranges.pop();
        ranges.push([start, left], [right, bow]);
      }
      for (const [a, b] of ranges) {
        const wood = color(row === 13 || row === 16 ? dark : oak, rng(0.79, 1.22));
        const split = rng(-0.35, 0.35);
        m.grid(Math.ceil((b - a) * 2.8), 1, (u, v) => {
          const dx = (a === stern ? 0 : 1 - u) + (b === bow ? 0 : u);
          const x = a + (b - a) * u + dx * (v - 0.5) * split;
          m.point(hull(x, (row + v) / boards, side), wood, x + row * 2.7, v);
        });
      }
    }
    // Swept wales, cap rail and gold beading.
    for (const [level, r, c] of [
      [0.48, 0.087, dark],
      [0.71, 0.09, dark],
      [0.73, 0.04, brass],
      [0.917, 0.065, brass],
      [1, 0.104, dark],
      [1.019, 0.052, brass],
    ]) {
      const [a, b] = breaks[Math.min(9, Math.floor(level * boards) - 8)];
      for (const [start, end] of [
        [stern, a],
        [b, bow],
      ]) {
        m.tube(
          Array.from({ length: 23 }, (_, i) => hull(start + ((end - start) * i) / 22, level, side)),
          r,
          c,
          7,
          c === brass ? 2 : 1,
        );
      }
    }
    // Portholes sit just proud of the planks and follow the bow's curvature.
    for (const x of [-7.66, -6.62, -5.56, -4.5, -3.44, -2.38, 3.1, 4.13, 5.14, 6.05]) {
      const p = hull(x, 0.825, side);
      const axis = hull(x + 0.01, 0.825, side)
        .sub(p)
        .normalize();
      const out = axis.clone().cross(V(0, 1)).multiplyScalar(side);
      p.addScaledVector(out, 0.045);
      const rim = Array.from({ length: 17 }, (_, i) => {
        const a = (i * TAU) / 16;
        return p
          .clone()
          .addScaledVector(axis, 0.206 * Math.cos(a))
          .add(V(0, 0.206 * Math.sin(a)));
      });
      m.grid(16, 1, (u, v, i) => m.point(p.clone().lerp(rim[i], v), 0x090f13, 0, 0, 1));
      m.tube(rim, 0.042, brass, 6, 2);
    }
    for (const [a, b, count] of [
      [-5.38, -2.32, 7],
      [-2.18, -1.37, 2],
      [2.65, 5.38, 6],
      [5.88, bow, 3],
    ]) {
      const rail = [];
      for (let i = 0; i <= count; i++) {
        const x = a + ((b - a) * i) / count,
          p = hull(x, 1, side);
        const q = p.clone().add(V(0, 0.45, 0));
        rail.push(q);
        m.tube([p, q], [0.066, 0.044], oak, 6, 1);
        if (i === 0 || i === count) m.oval(q, 0.084, 0.098, 0.084, brass, 8, 4, 2);
      }
      m.tube(rail, 0.061, oak, 6, 1);
    }
    // Exposed ribs either side of the broken deck.
    for (const x of [-1.44, 2.69, 4.55, 5.24, 6.38]) {
      const rib = Array.from({ length: 12 }, (_, i) =>
        hull(x, 0.29 + i * 0.065, side * (x > 4 ? 0.91 : 0.966)),
      );
      m.tube(rib, 0.125, dark, 7, 1);
    }
  }
  for (const [a, b] of [
    [stern, -0.35],
    [1.59, bow],
  ]) {
    m.grid(28, 8, (u, v) => m.point(hull(a + u * (b - a), 0.97, 2 * v - 1), dark, u, v, 1));
  }
  for (const x of [stern, bow]) {
    m.grid(8, boards, (u, v) => m.point(hull(x, v, 2 * u - 1), oak, 4 * u, 0, 1));
    m.tube([hull(x, 1, -1), hull(x, 1, 1)], 0.096, brass, 8, 2);
  }
  m.tube([V(5.75, 2.98), V(9.23, 4.68)], [0.17, 0.065], oak, 10, 1);
  for (const x of [-0.34, 0.2, 0.55, 1.44, 1.85]) {
    const p = hull(x, 0.44, 1);
    m.tube(
      [p, p.clone().add(V(rng(-0.44, 0.41), rng(0.26, 0.72), rng(-0.25, 0.22)))],
      [0.09, 0.016],
      oak,
      5,
      1,
    );
  }

  // Small shell colonies attached to the curved sides.
  for (const x of [-7.61, -5.41, -4.33, -2.18, -1.61, 2.88, 4.57, 5.66]) {
    const h = rng(0.57, 0.75);
    for (let i = 0; i < 22; i++) {
      const p = hull(x + rng(-0.38, 0.37), h + rng(-0.078, 0.084), 1);
      const r = rng(0.023, 0.076);
      m.tube(
        [p, p.clone().add(V(0, r * 0.48, r)), p.clone().add(V(0, r * 0.28, r * 0.75))],
        [r, r * 0.72, r * 0.31],
        (v) => color(0xded2ad, v === 1 ? 0.17 : 1),
        6,
        1,
      );
    }
  }
  for (const [x, h, i, s] of [
    [-7.8, 0.71, 7, 0.76],
    [-6.19, 0.57, 6, 0.86],
    [-5.55, 0.94, 0, 1.48],
    [-4.94, 0.98, 10, 0.93],
    [-3.3, 0.64, 7, 1.02],
    [-2.54, 0.96, 5, 1.04],
    [-1.27, 0.95, 11, 0.92],
    [0.35, 0.45, 7, 1.04],
    [1.45, 0.435, 10, 0.66],
    [2.22, 0.89, 2, 1.31],
    [2.85, 0.61, 6, 1.1],
    [3.25, 0.95, 10, 1.46],
    [4.7, 0.72, 7, 0.88],
    [5.67, 1, 0, 1.64],
    [6.13, 0.99, 11, 1.32],
  ]) {
    grow(i, hull(x, h, 1.018), s);
  }
}

// Heavy stem, paired head rails and a fouled iron anchor. The stem follows
// the rake of the very front plank from the buried keel to the bowsprit.
function prow(m, grow) {
  const iron = 0x443b2b;
  const stem = Array.from({ length: 18 }, (_, i) => hull(bow, 0.31 + i * 0.042, 0).add(V(0.06)));
  m.tube(stem, 0.135, dark, 10, 1);
  m.tube(
    stem.map((q) => q.clone().add(V(0.106))),
    0.048,
    brass,
    6,
    2,
  );
  for (const side of [-1, 1]) {
    for (const [level, lift] of [
      [0.72, 3.59],
      [0.91, 3.9],
      [1, 4.05],
    ]) {
      const base = hull(5.78, level, side);
      const curve = new T.QuadraticBezierCurve3(base, V(6.9, base.y - 0.27, 1.19 * side), V(7.55, lift, 0));
      m.tube(
        curve.getPoints(12),
        level === 1 ? 0.066 : 0.04,
        level === 1 ? oak : brass,
        6,
        level === 1 ? 1 : 2,
      );
    }
    for (const x of [3.85, 5.6, 6.55]) {
      const points = Array.from({ length: 14 }, (_, i) => hull(x, 0.4 + i * 0.046, side * 1.012));
      m.tube(points, 0.059, dark, 6, 1);
      for (const i of [1, 4, 7, 11]) m.oval(points[i], 0.069, 0.069, 0.069, brass, 6, 4, 2);
    }
  }
  const hoop = (p, r, thickness) => {
    m.tube(
      Array.from({ length: 15 }, (_, i) => {
        const a = (i * TAU) / 14;
        return p.clone().add(V(0, r * Math.sin(a), r * Math.cos(a)));
      }),
      thickness,
      iron,
      6,
      1,
    );
  };
  const at = (y, z = 0) => V(6.36, y, 1.59 + z - 0.39 * (y - 2));
  m.tube([hull(5.31, 1, 1), at(2.94)], 0.073, rope, 7, 1);
  hoop(at(2.83), 0.141, 0.04);
  m.tube([at(2.72), at(1.18)], [0.074, 0.106], iron, 8, 1);
  m.tube([at(2.54, -0.53), at(2.54, 0.53)], 0.087, oak, 7, 1);
  for (const side of [-1, 1]) {
    m.tube(
      [at(1.25), at(1.32, 0.28 * side), at(1.46, 0.49 * side), at(1.74, 0.61 * side)],
      [0.107, 0.097, 0.086, 0.023],
      iron,
      7,
      1,
    );
    m.tube(
      [at(1.46, 0.49 * side), at(1.61, 0.54 * side), at(1.83, 0.6 * side)],
      [0.048, 0.131, 0.006],
      iron,
      4,
      1,
    );
    m.tube([at(2.54, 0.42 * side), at(2.54, 0.49 * side)], 0.099, iron, 7, 1);
  }
  const growth = generator(133);
  for (let i = 0; i < 57; i++) {
    const origin = hull(growth(5.7, 6.6), growth(0.69, 0.79), -1);
    const r = growth(0.024, 0.065);
    m.tube([origin, origin.clone().add(V(r, 0.45 * r, -r))], [r, 0.69 * r], 0xa09170, 6, 1);
  }
  for (const [x, h, type, size] of [
    [6.31, 0.7, 6, 0.63],
    [5.63, 0.96, 11, 1.53],
    [4.38, 0.99, 0, 1.08],
    [4.76, 0.58, 7, 0.77],
    [5.32, 0.72, 10, 0.66],
    [6.57, 0.94, 10, 0.62],
  ]) {
    grow(type, hull(x, h, -1.019), size);
  }
}

// The stern follows the upsweep of the planking. Recess the windows
// under an overhanging quarterdeck and frame each pane separately.
function cabin(m, grow) {
  const at = (u, h, s) => hull(stern + u * 2.85, 1, s * 0.926).add(V(0, h, 0));
  for (const s of [-1, 1]) {
    for (let k = 0; k < 5; k++) {
      m.grid(14, 1, (u, v) => m.point(at(u, 0.213 * (v + k), s), oak, 2.85 * u, v));
    }
    const line = (h) => Array.from({ length: 16 }, (_, i) => at(i / 15, h, s * 1.04));
    m.tube(line(1.09), 0.11, dark, 8, 1);
    m.tube(line(1.17), 0.043, brass, 6, 2);
    m.tube(line(1.52), 0.05, oak, 6, 1);
    for (let i = 0; i <= 10; i++) {
      m.tube([at(i / 10, 1.1, s * 1.04), at(i / 10, 1.52, s * 1.04)], 0.038, oak, 6, 1);
    }
    for (let j = 0; j < 5; j++) {
      const pane = (u, v) =>
        at(
          (j + 0.5 + 0.371 * u) / 5,
          0.14 + v * (0.67 + 0.15 * Math.sqrt(Math.max(0, 1 - u * u))),
          1.025 * s,
        );
      m.grid(10, 1, (u, v) => m.point(pane(2 * u - 1, v), 0x101f22, 0, 0, 1));
      const arch = Array.from({ length: 11 }, (_, i) => pane(i * 0.2 - 1, 1));
      m.tube([pane(-1, 0), ...arch, pane(1, 0), pane(-1, 0)], 0.039, brass, 6, 2);
      for (const [a, b] of [
        [pane(-1, 0.5), pane(1, 0.5)],
        [pane(0, 0), pane(0, 1)],
      ]) {
        m.tube([a, b], 0.021, oak, 5, 1);
      }
    }
  }
  for (const u of [0, 1]) {
    m.grid(10, 1, (v, h) => m.point(at(u, 1.09 * h, 2 * v - 1), dark, 0, 0, 1));
    for (const h of [1.09, 1.52]) m.tube([at(u, h, -1.04), at(u, h, 1.04)], 0.054, brass, 6, 2);
  }
  m.grid(16, 8, (u, v) => m.point(at(u, 1.09, 2 * v - 1), oak, u, v, 1));
  grow(0, at(0.04, 1.08, 0.95), 1.19);
  grow(7, at(0.15, 1.08, 0.99), 0.65);
  grow(10, at(0.86, 1.08, 0.99), 1.35);
}

function rigging(m, rng, grow) {
  function stay(a, b, sag = 0.24, r = 0.024) {
    m.tube(
      Array.from({ length: 11 }, (_, i) => {
        const u = i / 10;
        return a
          .clone()
          .lerp(b, u)
          .add(V(0, -4 * sag * u * (1 - u)));
      }),
      r,
      rope,
      5,
      1,
    );
  }
  // Shrouds fan out to both rails with short horizontal ratlines.
  function mast(x, height, rake, basket) {
    const at = (y) => V(x + (y - 3) * rake, y);
    m.tube([at(2.47), at(basket), at(height)], [0.187, 0.14, 0.08], oak, 12, 1);
    for (let y = 3.62; y < height; y += 1.47) {
      const r = 0.213 - (0.103 * (y - 3)) / (height - 3);
      m.tube([at(y), at(y + 0.117)], r, dark, 10, 1);
    }
    m.tube(
      [at(basket - 0.43), at(basket - 0.08), at(basket), at(basket + 0.36), at(basket + 0.36)],
      [0.22, 0.55, 0.59, 0.65, 0.5],
      (v) => (v === 1 ? 0x271c19 : oak),
      16,
      1,
    );
    for (const y of [basket - 0.05, basket + 0.34]) {
      m.tube([at(y - 0.032), at(y + 0.034)], y > basket ? 0.68 : 0.62, brass, 16, 2);
    }
    for (const side of [-1, 1]) {
      const p = at(basket - 0.24);
      const attach = (u) => hull(x - 1.35 + 1.8 * u, 1, side);
      for (let i = 0; i <= 4; i++) m.tube([attach(i / 4), p], 0.023, rope, 5, 1);
      for (let v = 0.066; v < 0.81; v += 0.066) {
        m.tube([attach(0).lerp(p, v), attach(1).lerp(p, v)], 0.013, rope, 4, 1);
      }
    }
    m.oval(at(height), 0.112, 0.13, 0.112, brass, 8, 6, 2);
    return at;
  }

  // Each strip has its own frayed edge. Long V-shaped tears and holes
  // remove triangles so the cliff and distant animals show through.
  function sail(p, top, w, h, angle, slant, fabric, tears, holes, lowerYard) {
    const centre = p.clone().add(V(0.16, 0, 0));
    const dir = V(Math.sin(angle), slant, -Math.cos(angle));
    const wind = V(Math.cos(angle), 0, Math.sin(angle));
    const edge = (u) => centre.clone().addScaledVector(dir, w * (u - 0.5));
    m.tube([edge(-0.075), centre, edge(1.075)], [0.062, 0.118, 0.058], oak, 9, 1);
    for (const u of [-0.055, 1.055]) stay(top, edge(u), 0.12);
    // The weathered lifts and loose sheets hang down toward the rails.
    for (const side of [-1, 1]) {
      const end = edge(0.5 - 0.565 * side);
      if (lowerYard) stay(end, lowerYard(0.5 - side * 0.43), 0.46, 0.021);
      else if (p.y < 7) {
        stay(end, hull(4.72, 1, side), 0.7, 0.033);
        stay(end, hull(3.04, 0.99, side), 1.23, 0.022);
      } else stay(end, hull(-2.38, 1, side), 0.88, 0.029);
    }
    const cols = 68,
      rows = 32;
    const rag = Array.from({ length: cols + 1 }, (_, i) => {
      const u = i / cols;
      const cut = Math.max(...tears.map(([x, width, depth]) => depth * (1 - Math.abs(u - x) / width)), 0);
      return 0.97 + 0.07 * Math.cos(u * TAU) + rng(-0.065, 0.053) - cut;
    });
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const u = (i + (i > 0 && i < cols ? rng(-0.27, 0.27) : 0)) / cols;
        const v = (j + (j > 0 && j < rows ? rng(-0.28, 0.28) : 0)) / rows;
        const t = (v * rag[i]) / (1 + (0.58 * rag[i] - 0.58) * (1 - v));
        const billow = Math.sin(t * Math.PI * 0.89);
        const fold = 0.085 * Math.sin(u * 44 + t * 3) + 0.06 * Math.cos(u * 27 - t * 4);
        const q = edge(u).addScaledVector(dir, (u - 0.5) * (0.26 * t - 0.58 * billow));
        q.z += (slant < 0 ? 0.26 : -0.16) * billow + 0.2 * t * t + 0.055 * t * Math.sin(u * 39 + t * 11);
        q.y -= h * t + 0.081 * Math.sin(u * Math.PI);
        q.addScaledVector(
          wind,
          t * 0.32 + billow * (0.77 + 0.21 * Math.sin(u * Math.PI) + fold) + fold * t + 0.08,
        );
        const d = m.point(q, fabric, u, t, 3);
        if (!j || !i) continue;
        if (holes.some(([x, y, rx, ry]) => ((u - x) / rx) ** 2 + ((t - y) / ry) ** 2 < rng(0.69, 1.35)))
          continue;
        const a = d - cols - 2;
        m.i.push(a, a + 1, d - 1, a + 1, d, d - 1);
      }
    }
    return edge;
  }
  const main = mast(-1.94, 12.74, -0.098, 9.72);
  const fore = mast(3.59, 7.61, 0.058, 6.86);
  const lowerYard = sail(
    main(9.27),
    main(10.39),
    8.45,
    3.17,
    0.095,
    0.035,
    0xc5ac7e,
    [
      [0.06, 0.056, 0.26],
      [0.31, 0.107, 0.46],
      [0.364, 0.066, 0.34],
      [0.56, 0.045, 0.28],
      [0.77, 0.058, 0.39],
      [0.88, 0.086, 0.44],
    ],
    [
      [0.2, 0.24, 0.058, 0.041],
      [0.465, 0.42, 0.065, 0.12],
      [0.52, 0.31, 0.037, 0.046],
      [0.81, 0.21, 0.043, 0.065],
    ],
  );
  sail(
    main(12.05),
    main(12.74),
    5.88,
    2.13,
    0.18,
    -0.068,
    0xd9c393,
    [
      [0.03, 0.1, 0.28],
      [0.42, 0.061, 0.33],
      [0.76, 0.12, 0.38],
      [0.93, 0.103, 0.47],
    ],
    [
      [0.28, 0.33, 0.075, 0.09],
      [0.56, 0.54, 0.041, 0.16],
    ],
    lowerYard,
  );
  sail(
    fore(6.23),
    fore(7.61),
    7.13,
    2.24,
    -0.22,
    -0.31,
    0xe1c395,
    [
      [0.076, 0.106, 0.47],
      [0.21, 0.048, 0.51],
      [0.48, 0.065, 0.53],
      [0.76, 0.095, 0.55],
      [0.91, 0.109, 0.56],
    ],
    [
      [0.29, 0.47, 0.077, 0.096],
      [0.36, 0.37, 0.033, 0.073],
      [0.72, 0.2, 0.033, 0.075],
    ],
  );
  const tip = V(9.2, 4.67),
    stump = V(-6.94, 6.69, -0.38);
  stay(main(12.69), fore(7.61), 0.54);
  stay(main(9.75), fore(6.84), 0.68);
  stay(main(10.86), stump, 0.39);
  stay(main(9.74), hull(stern, 1, 1), 0.53);
  stay(fore(7.61), tip, 0.4, 0.034);
  stay(fore(6.84), tip, 0.37);
  for (const side of [-1, 1]) stay(tip, hull(5.49, 0.73, side), 0.36, 0.037);
  // A remnant of the triangular jib still caught on the forestay.
  const length = Array.from({ length: 39 }, (_, i) => {
    const f = i / 38;
    return Math.max(0, 2.72 * (1 - f) - 0.54 * Math.exp(-(((f - 0.36) * 18) ** 2)) + rng(-0.16, 0.1));
  });
  m.grid(38, 12, (u, v, i) => {
    const s = 0.31 + 0.65 * u;
    const p = fore(7.61).lerp(tip, s);
    p.y -= 4 * 0.4 * s * (1 - s) + length[i] * v;
    p.z += 0.02 + 0.54 * Math.sin(v * 2.65) * (1 - u);
    p.x += v * (1 - u) * (0.34 + 0.09 * Math.cos(11 * v)) + 0.16 * Math.sin(v * 4);
    m.point(p, 0xab936e, u, v, 3);
  });
  // Splintered mizzen and the fallen yard on its remaining stays.
  m.tube([V(-6.44, 4.16), stump], [0.192, 0.152], oak, 9, 1);
  for (let i = 0; i < 7; i++) {
    const p = stump.clone().add(V(rng(-0.12, 0.12), -0.17, rng(-0.09, 0.09)));
    m.tube([p, p.clone().add(V(-0.18, rng(0.26, 0.84), -0.11))], [0.075, 0.006], oak, 5, 1);
  }
  const yard = V(-8.35, 5.88, 0.33);
  m.tube([yard, stump, V(-5.34, 7.56, -1.2)], [0.072, 0.11, 0.027], oak, 8, 1);
  stay(yard, main(8.38), 0.81);
  stay(stump, hull(-5.34, 1, 1), 0.26);
  grow(10, main(10.01), 0.81);
  grow(11, fore(7.14), 0.95);
}

function bubbles(scene, rng) {
  const pos = [],
    seeds = [];
  for (const [x, y, z, n] of [
    [-0.71, 1.29, 2.29, 38],
    [5.74, 3.22, 1.01, 28],
    [4.85, 2.89, -1.87, 22],
  ]) {
    for (let i = 0; i < n; i++) {
      const p = V(x + rng(-0.067, 0.067), y, z).applyMatrix4(wreckPose);
      pos.push(...p.toArray());
      seeds.push(rng(), rng(0.56, 0.97), rng(0.33, 1.16));
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('seed', new T.Float32BufferAttribute(seeds, 3));
  const plume = new T.Points(
    g,
    shader(
      shared,
      `
    attribute vec3 seed;
    uniform float time;
    varying float visibility;
    void main(){
      float u=fract(seed.x+time*seed.y*.13);
      vec3 p=position;
      p.y+=u*7.6;
      p.x+=.055*sin(seed.x*43.+time*2.85)+u*(.4*sin(seed.z*34.+time*.8)+.5);
      p.z+=.13*u*sin(6.*u+seed.y*14.);
      vec4 v=viewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp((48.+34.*u)*seed.z/(-v.z),1.3,10.);
      visibility=.61*smoothstep(.0,.04,u)*(1.-smoothstep(.49,1.,u));
    }`,
      `
    varying float visibility;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float r=length(p);
      float outline=smoothstep(.41,.79,r)*(1.-smoothstep(.77,1.,r));
      float glint=1.-smoothstep(.08,.54,length(p+vec2(.35,.42)));
      gl_FragColor=vec4(.57,.9,1.,visibility*(glint+.71*outline));
    }`,
      { transparent: true, depthWrite: false, blending: T.AdditiveBlending },
    ),
  );
  plume.name = 'Air escaping from wreck';
  plume.frustumCulled = false;
  scene.add(plume);
}

export function shipwreck(scene, place) {
  const m = new Shape(),
    rng = generator(1654);
  function grow(kind, p, size) {
    const q = p.applyMatrix4(wreckPose);
    place(kind, q.x, q.y, q.z, size * scale);
  }
  buildHull(m, rng, grow);
  prow(m, grow);
  cabin(m, grow);
  rigging(m, rng, grow);
  const ship = m.mesh(shader(shared, wreckVertex, wreckFragment), scene);
  ship.name = 'Sunken galleon';
  ship.geometry.applyMatrix4(wreckPose);
  bubbles(scene, rng);
  return ship;
}
