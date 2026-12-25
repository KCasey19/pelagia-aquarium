import { along, cross, eyeRise, height } from './passage-layout.js';
import * as T from 'three';
import { lounge } from './lounge-layout.js';
import { cliffWall } from './cliff.js';
import { shipwreck } from './shipwreck.js';
import {
  L,
  V,
  track,
  yaw,
  generator,
  clamp,
  mod,
  Shape,
  color,
  TAU,
  shader,
  shared,
  water,
  vary,
} from './world.js';
const rng = generator(589);
const choose = (arr) => arr[Math.floor(rng() * arr.length)];
const colors = [0xd46043, 0xef884d, 0xc13d55, 0xb064c4, 0x7358cf, 0x39afb9, 0xffad42];
const reefVertex =
  vary +
  `
attribute float kind;
attribute vec3 color;
varying vec3 detail;
void main(){
 vec3 p=position,n=normal;
 detail=p;
 #ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(position,1.)).xyz;
 n=mat3(instanceMatrix)*normal;
 #endif
 pos=p;
 nrm=n;
 st=uv;
 id=kind;
 tint=color;
 if(kind>3.5){
    pos.x+=sin(p.y*.75+time*.75+p.z)*uv.y*.048;
    pos.z+=cos(p.y*.63+time*.84+p.x)*uv.y*.053;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;
const reefFragment =
  water +
  `
uniform sampler2D stone,sand;
varying vec3 detail;
void main(){
 float dist=distance(pos,cameraPosition);
 vec3 dir=normalize(pos-cameraPosition);
 vec3 n=normalize(nrm);
 n=faceforward(n,dir,n);
 vec3 c=tint;
 float sun=sat(dot(n,normalize(vec3(-.41,.82,.35))));
 float light=texture2D(lightmap,(pos.xz+pos.y*.31)*.112+time*.012).r*.82;
 float amb=max(0.,.5+n.y*.5);
 if(id<-.5){
    // Veins of sediment and patches of blue-green growth on the escarpment.
    vec2 q=vec2(st.x + min(0.,pos.z+29.)*sign(st.x), pos.y)*.149;
    vec3 stoneColor=texture2D(stone,q+pos.zx*.024).rgb;
    float grit=texture2D(stone,q*3.6+pos.zy*.04).g;
    float growth=noise3(q*.66);
    float layer=sin((pos.y+.15*sin(st.x*.68)+.073*st.x)*13.+2.9*growth);
    float trace=smoothstep(.7,.99,layer)*.12;
    vec3 facet=normalize(cross(dFdx(pos),dFdy(pos)));
    n=normalize(mix(n,facet,.28));
    float downLight=sat(dot(n,normalize(vec3(-.34,.92,.27))));
    c*=vec3(.32,.52,.64)*(.16+stoneColor*1.47+grit*.48+trace);
    c*=.57+.58*smoothstep(.14,.61,stoneColor.g+.32*grit);
    c*=mix(vec3(1.),vec3(.51,1.14,.73),smoothstep(.3,.74,growth)*amb);
    c*=.21+downLight*(.92+.41*light)+.22*amb+.14*sun;
    c*=.56+.44*smoothstep(.3,7.,pos.y);
 }else if(id<.5){
    
    vec3 p=pos*.38;
    vec3 tex=texture2D(stone,p.xz+vec2(.42,.95)*p.y).rgb;
    float pat=.5+sin(2.*pos.x+pos.y)*sin(pos.z*2.)*.18;
    c*=tex*vec3(.88,1.21,1.38)*(.55+pat*.59);
    c=mix(c,c*vec3(.59,1.15,1.01),smoothstep(.38,.73,pat)*amb);
    c*=vec3(.26,.393,.56)*(.23+sun*.53+amb*.49+light*sun);
 }else if(id<1.5){
    float tex=texture2D(sand,pos.xz*.26).r;
    float r=sin(39.*pos.x+3.5*sin(2.2*pos.z)+4.*noise3(pos.xz*.07));
    c*=vec3(.64,.88,.97)*tex*(.73+light*.75+.086*r);
 }else{
    float tex=texture2D(stone,(pos.xz+pos.y*.75)*1.67).g;
    float rim=pow(sat(1.+dot(dir,n)),2.5);
    c*=.68+.83*tex;
    c*=vec3(.493,.37,.42)+(.34*amb+.24*sun)+light*(sun*.76+.15);
    c+=rim*vec3(.059,.081,.088);
    c*=.65+.35*smoothstep(-.75,.57,pos.y);
 }
 gl_FragColor=vec4(underwater(c,pos,dist),1.);
}`;
function boulder(m, p, rx, ry, rz, res = 12) {
  let seed = rng() * 175,
    c = choose([0x777d8c, 0xaea5b6, 0x92808b, 0xb2a1a6, 0xc6c2bb]);
  m.grid(
    res,
    Math.ceil(res * 0.67),
    (u, v) => {
      let a = u * TAU,
        b = v * Math.PI,
        r = Math.sin(b);
      let x = r * Math.cos(a),
        z = r * Math.sin(a),
        y = -Math.cos(b);
      let n =
        Math.sin(x * 8 + seed) * Math.cos(z * 5.7 - seed) * 0.125 +
        Math.cos(z * 11 + y * 13) * 0.048 +
        Math.sin(y * 7 + seed) * 0.092 +
        rng(-0.055, 0.055);
      let k = 1 + n * (1 - Math.pow(y, 6));
      m.point(
        V(
          p.x + x * rx * k,
          p.y + (Math.sign(y) * Math.pow(Math.abs(y), 0.78) + 0.41 * n * r) * ry,
          p.z + z * rz * k,
        ),
        color(c, (0.52 + 0.48 * v) * (1.05 + n * 1.36)),
        u,
        v,
      );
    },
    true,
  );
}
// A dichotomous sea fan and a denser branching staghorn
function branch(c, fan) {
  let m = new Shape(),
    n = fan ? 3 : 4;
  function grow(p, d, w, depth, a) {
    let next = p.clone().add(d),
      tip = depth === 0 ? 1.65 : 1;
    let mid = p
      .clone()
      .lerp(next, 0.53)
      .add(V(rng(-0.04, 0.04), rng(-0.023, 0.023), rng(-0.027, 0.027)));
    m.tube(
      depth < 3 ? [p, next] : [p, mid, next],
      depth < 3 ? [w, w * 0.69] : [w, w * 0.86, w * 0.69],
      (v) => color(c, (0.68 + 0.53 * next.y) * (1 + (tip - 1) * v)),
      n,
      2,
    );
    if (!depth) return;
    for (let side of [-1, 1]) {
      let dir;
      if (fan) {
        let b = (a + side * rng(0.27, 0.77)) * 0.89;
        dir = V(Math.sin(b), Math.cos(b), rng(-0.16, 0.16)).multiplyScalar(d.length() * rng(0.68, 0.86));
        grow(next.clone().lerp(mid, 0.136), dir, w * 0.72, depth - 1, b);
      } else {
        let b = a + side * rng(0.55, 2.25);
        dir = V(Math.sin(b) * 0.88 + d.x, 0.94 + rng(-0.47, 0.31), Math.cos(b) * 0.88 + d.z)
          .normalize()
          .multiplyScalar(d.length() * rng(0.57, 0.93));
        grow(next.clone().lerp(mid, 0.24), dir, w * 0.67, depth - 1, b);
      }
    }
  }
  if (fan) {
    for (let i = -1; i <= 1; i++) grow(V(), V(i * 0.172, 0.219 - Math.abs(i) * 0.11, 0), 0.034, 6, i * 1.22);
  } else {
    for (let i = 0; i < 7; i++) {
      let a = i * 2.426;
      grow(V(), V(Math.sin(a) * 0.201, rng(0.11, 0.32), Math.cos(a) * 0.201), 0.063, 3, a);
    }
  }
  return m.geometry();
}
function plates(c) {
  let m = new Shape();
  for (let i = 0; i < 9; i++) {
    let a = i * 2.39,
      r = (1 - i / 16) * rng(0.34, 0.59),
      k = i * 0.051;
    let p = V(Math.sin(a) * r * 0.73, k, Math.cos(a) * r * 0.73);
    m.grid(
      17,
      3,
      (u, v) => {
        let b = u * TAU,
          radius = v * r * (1 + 0.076 * Math.sin(5 * b + i) + 0.066 * Math.sin(7 * b + i * 4));
        let h = 0.18 * radius + 0.052 * Math.sin(b * 3 + i) * v + 0.028 * Math.cos(b * 6 - i) * v;
        m.point(
          p.clone().add(V(Math.cos(b) * radius, h, Math.sin(b) * radius)),
          color(v === 1 ? 0xffdfad : c, v === 1 ? 0.84 : 0.39 + v * 0.67 + k * 0.43),
          u,
          v,
          2,
        );
      },
      true,
    );
  }
  return m.geometry();
}
function tubeCluster(c) {
  let m = new Shape();
  for (let i = 0; i < 10; i++) {
    let a = i * 2.4,
      r = rng(0.057, 0.13),
      h = (1 - i * 0.053) * rng(0.45, 1.13);
    let p = V(i * 0.041 * Math.sin(a), 0, i * 0.041 * Math.cos(a));
    let widths = [0.63, 0.88, 1, 0.98, 0.71, 0.5],
      ys = [0, 0.55, 0.92, 1, 1, 0.58],
      sh = [0.42, 0.77, 0.96, 1.3, 0.94, 0.15];
    m.grid(
      8,
      5,
      (u, v, j, k) => {
        let w = widths[k] * r * (1 + 0.078 * Math.sin(u * TAU * 3 + i));
        let b = ys[k];
        m.point(
          V(
            p.x * (0.45 + b) + w * Math.sin(u * TAU),
            h * b + w * 0.24 * Math.sin(u * TAU),
            p.z * (0.45 + b) + w * Math.cos(u * TAU),
          ),
          color(c, sh[k]),
          u,
          v,
          2,
        );
      },
      true,
    );
  }
  return m.geometry();
}
function weeds(tall) {
  let m = new Shape();
  if (tall) {
    for (let l = 0; l < 3; l++) {
      let x = rng(-0.19, 0.19),
        z = rng(-0.22, 0.22),
        h = rng(0.65, 1.05);
      const stem = (v) => V(x + 0.08 * Math.sin(v * 5 + l), h * v, z + 0.065 * Math.sin(v * 4.7 + l));
      m.tube(
        Array.from({ length: 12 }, (_, i) => stem(i / 11)),
        0.004,
        0x868033,
        4,
        4,
      );
      for (let i = 0; i < 19; i++) {
        let t = i / 22,
          a = i * 2.47,
          z0 = stem(t),
          c = choose([0x66722e, 0x6f9134, 0x98a341, 0x427847]);
        m.grid(1, 8, (u, v) => {
          let w = (u - 0.5) * (0.016 + 0.023 * Math.sin(v * 7)) + 0.014 * Math.sin(10 * v);
          let r = 0.107 * Math.sin(v * 2);
          m.point(
            z0
              .clone()
              .add(V(r * Math.sin(a) - w * Math.cos(a), 0.195 * v, r * Math.cos(a) + w * Math.sin(a))),
            color(c, 0.51 + v * 0.69),
            u,
            t + v * 0.195,
            4,
          );
        });
      }
    }
  } else
    for (let i = 0; i < 27; i++) {
      let a = i * 2.41,
        h = rng(0.23, 0.93),
        c = choose([0x54a667, 0x3e9269, 0x588442, 0x9da24f]);
      m.grid(1, 5, (u, v) => {
        let w = (u - 0.5) * 0.062 * (1 - v * v);
        let r = 0.4 * v * v + h * 0.12;
        m.point(
          V(Math.sin(a) * r + Math.cos(a) * w, v * h, Math.cos(a) * r - Math.sin(a) * w),
          color(c, 0.22 + v * 0.86),
          u,
          v,
          4,
        );
      });
    }
  return m.geometry();
}
export function makeReef(scene) {
  const mats = shader(shared, reefVertex, reefFragment);
  const solid = shader(shared, reefVertex, reefFragment, { side: T.BackSide });
  const templates = [
    branch(0xff2414, true),
    branch(0xfa3927, true),
    branch(0xff8f1c, false),
    branch(0xb480ff, false),
    branch(0xff4036, false),
    branch(0xf56826, false),
    plates(0xe3782c),
    plates(0xd3502d),
    tubeCluster(0xad5be4),
    tubeCluster(0xf58b37),
    weeds(false),
    weeds(true),
  ];
  const batches = templates.map(() => []),
    proto = new T.Object3D();
  const blocks = [];
  // Lower the seabed around the stairs, retaining the coral banks on both sides.
  function seabed(p) {
    const d = along(p);
    if (d < -6 || d > 12) return p;
    const weight = 1 - clamp((Math.abs(cross(p)) - 3.9) / 3.7);
    p.y -= weight * (height - eyeRise(d) + 3.8 * clamp((12 - d) / 4));
    return p;
  }
  function plant(kind, s, x, y, scale, angle) {
    proto.position.copy(seabed(track(s, x, y)));
    proto.rotation.set(rng(-0.18, 0.18), angle ?? rng(0, 6.28), rng(-0.19, 0.19));
    proto.scale.set(scale * rng(0.86, 1.2), scale * rng(0.83, 1.17), scale);
    proto.updateMatrix();
    batches[kind].push({ s, m: proto.matrix.clone() });
  }
  for (let step = 0; step < L; step += 6) {
    for (let side of [-1, 1]) {
      let rocks = new Shape();
      const at = (s, x, y) => seabed(track(step + s, x * side, y));
      rocks.grid(8, 5, (u, v) => {
        let p = at((side > 0 ? u : 1 - u) * 6, 3 + v * 14, -0.58);
        rocks.point(p, color(0xd9d9ce, 0.45 + 0.53 * Math.sin(v * Math.PI)), u, v, 1);
      });
      for (let j = 0; j < 4; j++) {
        let d = j * 1.5;
        let h = 2.5 + 1.94 * Math.sin(0.39 * (step + d)) ** 2 + rng(0, 2.2);
        boulder(rocks, at(d, rng(14.1, 16.6), h * 0.21 - 1), 3.4, h, 3.12, 12);
        boulder(rocks, at(d, rng(10.4, 12.3), 0.33), 2.05, h * 0.35, 2.21, 10);
      }
      for (let j = 0; j < 6; j++) {
        let d = j + rng(-0.28, 0.28),
          s = d + step;
        let h = 0.38 + 0.92 * Math.pow(Math.sin(s * 0.48 + side * 0.82), 2);
        let x = rng(6.9, 8.1);
        boulder(rocks, at(d, x, -0.27), 1.52, h, 1.42);
        plant(
          choose([0, 1, 2, 3, 4, 5, 6, 7, 8]),
          s,
          x * side,
          h - 0.43,
          rng(0.76, 1.68),
          -yaw(s) + side * rng(0.15, 1.45),
        );
        if (j % 2 === 0) {
          let h2 = rng(0.34, 0.92),
            x2 = rng(4.32, 5.19);
          boulder(rocks, at(d, x2, -0.42), 0.81, h2, 0.96, 10);
          plant(choose([6, 7, 8, 9, 10, 10, 3, 4]), s, x2 * side, h2 - 0.51, rng(0.65, 1.08));
        }
        if (j % 2 === 0) plant(10, s, side * rng(5.33, 6.27), -0.39, rng(0.73, 1.43));
        if (j % 2 === 1) {
          let x3 = rng(9.24, 10.67),
            h3 = rng(1.4, 2.71);
          boulder(rocks, at(d, x3, 0.097), 1.13, h3, 1.33);
          plant(
            choose([0, 1, 5, 7, 3, 4]),
            s,
            x3 * side,
            h3 - 0.21,
            rng(1.26, 2.32),
            -yaw(s) + side * rng(0.18, 1.25),
          );
        }
        if (step >= 78 && step < 126) {
          plant(11, s, side * rng(7.85, 10.8), -0.51, rng(4, 9.4));
          plant(10, s, side * rng(4.71, 6.65), -0.41, rng(0.75, 2.36));
        }
      }
      for (let i = 0; i < 25; i++) {
        let r = rng(0.03, 0.33);
        boulder(rocks, at(rng(0, 6), rng(3.58, 6.2), -0.55), r, r * rng(0.5, 1), r * 0.92, 5);
      }
      // The outer boulders can extend several metres beyond their centres.
      // Lower their inner edges below the glass and the doorway sightline.
      const corner = V();
      for (let k = 0; k < rocks.p.length; k += 3) {
        corner.fromArray(rocks.p, k);
        const d = along(corner),
          width = Math.abs(cross(corner));
        if (d < -7 || d > 11 || width >= 5) continue;
        const floor = eyeRise(d) - height - 0.42;
        rocks.p[k + 1] -= Math.max(0, corner.y - floor) * clamp((5 - width) / 2.25);
      }
      let mesh = rocks.mesh(solid, scene);
      blocks.push({ mesh, s: step + 3 });
    }
  }
  // A few foreground colonies sit just above the handrail in the entrance view.
  for (let [kind, s, x, y, h] of [
    [0, 7.6, 8.9, 0.76, 2.53],
    [8, 6.68, 7.64, 0.34, 1.39],
    [9, 6.42, -7.69, 0.45, 1.55],
    [4, 8.53, 9.56, 0.53, 1.21],
    [1, 7.85, -7.64, 0.44, 1.96],
    [2, 9.42, -7.67, 0.66, 1.42],
  ]) {
    plant(kind, s, x, y, h, x > 0 ? 0.56 : -0.98);
  }
  const clusters = batches.map((list, i) => {
    const mesh = new T.InstancedMesh(templates[i], mats, list.length);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { list, mesh, i };
  });
  const frustum = new T.Frustum(),
    mt = new T.Matrix4(),
    sph = new T.Sphere();
  function cull(s, camera) {
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(mt.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (let b of blocks) b.mesh.visible = Math.abs(mod(b.s - s + L / 2) - L / 2) < 27;
    for (let { list, mesh, i } of clusters) {
      let count = 0;
      for (let b of list) {
        if (Math.abs(mod(b.s - s + L / 2) - L / 2) > (i === 11 ? 24 : 15)) continue;
        let f = b.m.elements;
        sph.center.set(f[12], f[13], f[14]);
        sph.radius = i === 11 ? 10 : 1.84;
        if (frustum.intersectsSphere(sph)) mesh.setMatrixAt(count++, b.m);
      }
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
    }
  }
  return { cull, templates, mats, solid };
}

// The lounge tank has a continuous sand bed and a stepped reef behind
// the open swimming lanes. Its corals share geometry with the tunnel.
export function galleryReef(scene, { templates, mats, solid }) {
  const sand = new Shape();
  // The same sand profile supports the debris scattered around the bow.
  function bed(x, z) {
    const bank = Math.exp(-(((x + 0.31 * Math.sin(z * 1.55)) / 3.83) ** 2 + ((z + 20.3) / 3.34) ** 2));
    const y = -0.32 + 1.28 * bank + 0.095 * Math.sin(x * 0.79 + z * 0.43) + 0.07 * Math.cos(z * 1.35);
    return { bank, y };
  }
  sand.grid(112, 72, (u, v) => {
    const x = (u - 0.5) * 106,
      z = lounge.glass - 0.01 - v * 50;
    const { bank, y } = bed(x, z);
    sand.point(V(x, y, z), color(0xd1d9ce, 0.68 + 0.14 * Math.cos(x + z) + 1.1 * bank), u, v, 1);
  });
  sand.mesh(mats, scene).name = 'Lounge sand';
  const rocks = new Shape(),
    proto = new T.Object3D(),
    plants = templates.map(() => []);
  function place(i, x, y, z, size, angle = rng(-0.75, 0.75)) {
    proto.position.set(x, y, z);
    proto.rotation.set(rng(-0.12, 0.12), angle, rng(-0.16, 0.16));
    proto.scale.set(size * rng(0.85, 1.16), size * rng(0.92, 1.22), size);
    proto.updateMatrix();
    plants[i].push(proto.matrix.clone());
  }
  for (let x = -22; x <= 22; x += 1.8) {
    const y = 2.1 + 1.17 * Math.sin(0.41 * x) + rng(0.75, 2.2);
    const edge = clamp((Math.abs(x) - 3.5) / 4.7);
    boulder(rocks, V(x, -0.62, rng(-25, -22)), 3.5, 0.43 + edge * y, 3.5);
    boulder(rocks, V(x, 0, rng(-21, -18.7)), 2.4, rng(0.54, 1.55) * (0.09 + 0.91 * edge), 2.1);
  }
  // Low foreground colonies frame the schools without obstructing the view.
  for (let j = -13; j <= 13; j++) {
    const x = j * 1.05 + rng(-0.34, 0.34);
    const h = 0.21 + Math.min(2.9, Math.max(0, (Math.abs(x) - 4.3) * 0.47)) * (0.71 + rng(0, 0.35));
    const z = -14.5 + Math.min(5, Math.abs(x) * 0.53) + rng(-0.25, 0.25);
    boulder(rocks, V(x, -0.48, z), 1.43, h + 0.39, 1.36);
    place(
      choose([0, 1, 5, 2, 6, 7, 8, 3, 10]),
      x,
      h - 0.27,
      z,
      rng(0.96, 1.81) * (Math.abs(x) < 5 ? 0.58 : 1),
    );
    boulder(rocks, V(x - 0.31, -0.26, z + 1.14), 1.1, h * 0.59, 1.24);
    place(choose([9, 6, 4, 8, 10, 7, 5]), x - 0.28, h * 0.59 - 0.38, z + 1.12, rng(0.64, 1.17));
  }
  for (let i = 0; i < 80; i++) {
    const x = rng(-12, 12),
      z = rng(-10.4, -6.38),
      r = rng(0.05, 0.36);
    boulder(rocks, V(x, -0.35, z), r, r * 0.72, r * 0.82, 6);
    if (i % 4 === 0) place(i % 3 === 0 ? 7 : 10, x, -0.31, z, rng(0.5, 1.18));
  }
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      let x = sign * (5.2 + j * 0.89),
        h = 0.24 + j * 0.19;
      boulder(rocks, V(x, -0.22, -7.21), 1.04, h, 0.84, 10);
      place([10, 3, 9, 0, 4, 8][j], x, h - 0.37, -7.12, rng(1, 1.62));
    }
    for (let i = 0; i < 4; i++) place(11, sign * (10 + i * 0.9), -0.3, -12 - i * 0.25, rng(5.3, 8.3));
  }
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 13; i++) {
      const x = sign * (14.3 + i * 1.67),
        h = 0.76 + 1.42 * Math.cos(i * 0.56) ** 2;
      boulder(rocks, V(x, -0.25, -12.18), 1.97, h, 1.72, 10);
      boulder(rocks, V(x, 0, -19), 3.7, rng(1.84, 3.51), 3.59, 9);
      place(choose([0, 1, 3, 5, 6, 7, 8, 10]), x, h - 0.43, -12.07, rng(0.94, 1.64));
      if (i < 7) {
        const y = rng(0.35, 1.22);
        boulder(rocks, V(x, -0.25, -7.22), 1.26, y, 1.23, 9);
        place(choose([2, 4, 6, 9, 10]), x, y - 0.36, -7.09, 0.94);
      }
    }
  }
  cliffWall(scene, mats, place);
  const wreck = shipwreck(scene, place);
  // A ledge on the left braces the leaning hull just forward of the breach.
  boulder(rocks, V(-6.55, -0.17, -24.88), 3.31, 5.91, 2.41, 18);
  boulder(rocks, V(-5.25, -0.32, -22.38), 2.08, 3.87, 2.31, 15);
  boulder(rocks, V(6.65, -0.12, -24.4), 2.53, 4.71, 2.33, 16);
  boulder(rocks, V(5.75, -0.3, -22.38), 1.92, 2.94, 2.11, 14);
  place(7, -5.43, 3.37, -21.63, 1.4);
  place(6, -5.21, 2.62, -21.13, 1.35);
  place(0, -4.42, 2.94, -21.74, 1.49);
  place(10, 4.76, 1.73, -21.47, 1.68);
  place(7, 5.72, 2.42, -21.54, 1.3);
  for (let i = 0; i < 42; i++) {
    const x = (i % 2 ? 1 : -1) * rng(1.46, 4.44);
    const z = rng(-20.74, -17.6);
    const r = rng(0.08, 0.39);
    const { y } = bed(x, z);
    boulder(rocks, V(x, y - 0.035, z), r, r * 0.61, r * 0.82, 7);
    if (i % 9 === 0) place(10, x, y - 0.08, z, rng(0.58, 0.96));
  }
  rocks.mesh(solid, scene).name = 'Lounge rocks';
  plants.forEach((list, i) => {
    if (!list.length) return;
    const mesh = new T.InstancedMesh(templates[i], mats, list.length);
    list.forEach((m, j) => mesh.setMatrixAt(j, m));
    scene.add(mesh);
  });
  return wreck;
}
