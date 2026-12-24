import * as T from 'three';
import { Shape, shared, shader, vertex, water, V } from './world.js';
import { t } from './languages.js';
import { lounge } from './lounge-layout.js';
import {
  aperture,
  doorZ,
  half,
  heading,
  origin,
  run,
  rise,
  count,
  bottom,
  top,
  height,
  offset,
} from './passage-layout.js';

const localVertex = vertex
  .replace('pos=position;', 'pos=(modelMatrix*vec4(position,1.)).xyz;')
  .replace('nrm=normal;', 'nrm=mat3(modelMatrix)*normal;');
const metal = shader(
  shared,
  localVertex,
  water +
    `
uniform sampler2D tiles;
void main(){
 vec3 view=normalize(cameraPosition-pos);
 vec3 n=faceforward(normalize(nrm),-view,normalize(nrm));
 float glitter=pow(sat(reflect(-view,n).y),12.);
 float rim=pow(1.-abs(dot(n,view)),3.);
 float light=caustic(pos);
 float grain=texture2D(tiles,(pos.xz+pos.y)*.57).r;
 vec3 c=tint*(.54+.32*n.y+.48*light+.28*grain);
 c+=vec3(.13,.36,.47)*(glitter+rim*.45);
 if(id>1.5)c=tint;
 else if(id>.5)c=tint*(.62+.6*grain+.25*n.y+light*.62)+vec3(.02,.048,.075)*rim;
 gl_FragColor=vec4(c,1.);
}`,
);
const clear = shader(
  shared,
  localVertex,
  water +
    `
void main(){
 vec3 v=normalize(pos-cameraPosition);
 float f=1.-abs(dot(normalize(nrm),v));
 float band=abs(reflect(v,normalize(nrm)).y-.38);
 gl_FragColor=vec4(.43,.87,.99,.042+.17*pow(f,4.)+.088*exp(-band*46.));
}`,
  { transparent: true, depthWrite: false },
);

const steel = 0x6093a8,
  dark = 0x112639,
  aqua = 0x86e8ec,
  gold = 0xf7cd90;
function quad(shape, a, b, c, d, color, kind = 0) {
  shape.grid(1, 1, (u, v) => shape.point(v ? (u ? d : c) : u ? b : a, color, u, v, kind));
}
function box(s, x, y, z, w, h, l, c, k = 0) {
  const vertices = Array.from({ length: 8 }, (_, i) =>
    V(x + (i & 1 ? w : -w) / 2, y + (i & 2 ? h : -h) / 2, z + (i & 4 ? l : -l) / 2),
  );
  for (const [a, b, d, e] of [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [0, 4, 1, 5],
    [2, 6, 3, 7],
    [0, 4, 2, 6],
    [1, 5, 3, 7],
  ]) {
    quad(s, vertices[a], vertices[b], vertices[d], vertices[e], c, k);
  }
}
function buildStairs(group) {
  const deck = new Shape(),
    glass = new Shape();
  const mouth = offset - 2.7,
    lip = offset - 2.25;
  const slab = (x1, x2, y) => {
    box(deck, (x1 + x2) / 2, y - 0.125, 0, x2 - x1, 0.25, 2 * half, 0x203e54, 1);
    for (let d = x1 + 0.86; d < x2; d += 0.86) box(deck, d, y + 0.001, 0, 0.012, 0.004, 2 * half, dark);
  };
  slab(0.64, bottom, 0);
  slab(top, lip, height + 0.005);
  for (let i = 0; i < count; i++) {
    const d = bottom + i * run,
      h = (i + 1) * rise;
    box(deck, d + run / 2, h - 0.165, 0, run, 0.33, 2 * half, 0x25465d, 1);
    box(deck, d + 0.018, h - 0.009, 0, 0.05, 0.023, 2 * half, steel);
    box(deck, d - 0.004, h - 0.035, 0, 0.008, 0.014, 2 * half - 0.13, i % 5 === 0 ? gold : 0x82c3cc, 2);
    box(deck, d + 0.043, h + 0.002, 0, 0.013, 0.004, 2 * half - 0.13, 0x92bfcb);
  }
  const sections = [
    [0.64, 0],
    [bottom, 0],
    [top, height],
    [mouth, height],
  ];
  for (const side of [-1, 1]) {
    const z = side * half;
    for (let j = 1; j < sections.length; j++) {
      const [a, b] = sections[j - 1],
        [c, d] = sections[j];
      const line = (y, sidePos = z) => [V(a, b + y, sidePos), V(c, d + y, sidePos)];
      quad(glass, ...line(0), ...line(3.07), 0xffffff);
      if (side === 1) quad(glass, ...line(3.07, -z), ...line(3.07, z), 0xffffff);
      for (const [y, r, col, inset] of [
        [0.102, 0.093, dark, 0.06],
        [0.19, 0.019, gold, 0.11],
        [1.04, 0.042, 0xb7d3d6, 0.15],
        [0.56, 0.013, steel, 0.15],
        [3.06, 0.064, steel, 0],
      ]) {
        deck.tube(line(y, z - side * inset), r, col, 10, y === 0.19 ? 2 : 0);
      }
    }
    for (const [d, y] of [
      [0.68, 0],
      [bottom, 0],
      ...[1, 2, 3, 4].map((i) => [bottom + i * run * 5, rise * i * 5]),
      [mouth - 0.08, height],
    ]) {
      const path = [
        V(d, y, z),
        V(d, y + 2.78, z),
        V(d, y + 2.96, z * 0.966),
        V(d, y + 3.06, z * 0.84),
        V(d, y + 3.06, 0),
      ];
      deck.tube(path, 0.061, steel, 10);
      deck.tube(
        path.map((p) => V(p.x + 0.044, p.y - 0.023, p.z * 0.982)),
        0.013,
        aqua,
        6,
        2,
      );
      deck.tube([V(d, y + 0.13, z - side * 0.06), V(d, y + 1.04, z - side * 0.15)], 0.031, steel, 9);
    }
    box(deck, mouth, height + 1.42, z, 0.93, 2.84, 0.15, dark);
    box(deck, mouth + 0.47, height + 1.4, z, 0.034, 2.8, 0.052, aqua, 2);
  }
  box(deck, mouth, height + 2.92, 0, 1.05, 0.52, 3.28, dark);
  box(deck, mouth + 0.53, height + 2.68, 0, 0.03, 0.02, 3.05, aqua, 2);
  deck.mesh(metal, group).name = 'Twenty steps';
  glass.mesh(clear, group).renderOrder = 4;
}
function placard(group, x, y, side, zone) {
  const canvas = document.createElement('canvas');
  if (!canvas.getContext?.('2d')) return () => {};
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d'),
    map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const sign = new T.Mesh(new T.PlaneGeometry(2.59, 0.405), new T.MeshBasicMaterial({ map }));
  sign.position.set(x, y, 0);
  sign.rotation.y = (side * Math.PI) / 2;
  group.add(sign);
  let last;
  return () => {
    if (last === t) return;
    last = t;
    ctx.fillStyle = '#0b2130';
    ctx.fillRect(0, 0, 1024, 160);
    ctx.fillStyle = '#8aeade';
    ctx.font = 'bold 82px system-ui';
    ctx.textBaseline = 'middle';
    ctx.fillText('0' + (zone + 1), 44, 80);
    ctx.fillRect(186, 35, 3, 90);
    ctx.fillStyle = '#f3faff';
    ctx.font = '600 64px system-ui';
    ctx.fillText(t.zones[zone], 226, 80, 760);
    map.needsUpdate = true;
  };
}
function makeFrame(group, isRoom) {
  const frame = new Shape();
  for (const sign of [-1, 1]) {
    box(frame, 0.325, 1.44, sign * (aperture + 0.18), 0.65, 2.88, 0.36, dark);
    box(frame, -0.05, 1.45, sign * (aperture + 0.085), 0.12, 2.9, 0.17, steel);
    box(frame, -0.118, 1.36, sign * (aperture + 0.04), 0.017, 2.72, 0.023, aqua, 2);
    box(frame, 0.659, 1.36, sign * (aperture + 0.04), 0.025, 2.72, 0.027, aqua, 2);
  }
  box(frame, 0.325, 2.93, 0, 0.65, 0.42, 3.35, dark);
  box(frame, -0.056, 2.975, 0, 0.14, 0.51, 2.98, dark);
  box(frame, 0.325, -0.064, 0, 0.65, 0.13, 2.7, steel);
  frame.mesh(metal, group);
  const leaves = [-1, 1].map((sign) => {
    const panel = new Shape();
    box(panel, 0.103, 1.36, (sign * aperture) / 2, 0.074, 2.72, aperture, 0x163348, 1);
    for (const x of [0.062, 0.144]) {
      box(panel, x, 1.36, sign * 0.026, 0.009, 2.7, 0.036, steel);
      box(panel, x, 1.36, sign * 0.062, 0.012, 2.7, 0.009, aqua, 2);
      for (const h of [0.28, 0.315, 2.405, 2.44]) box(panel, x, h, sign * 0.68, 0.011, 0.009, 1.24, 0x548895);
      for (const z of [0.27, 0.4])
        panel.tube(
          [V(x, 1.19, sign * z), V(x, 1.34, sign * (z + 0.13)), V(x, 1.49, sign * z)],
          0.019,
          aqua,
          8,
          2,
        );
    }
    const leaf = panel.mesh(metal, group);
    leaf.name = 'Automatic sliding door';
    return { leaf, sign };
  });
  const label = isRoom
    ? placard(group, -0.13, 2.975, -1, 0)
    : placard(group, offset - 2.16, height + 2.925, 1, 3);
  return (open) => {
    label();
    for (const { leaf, sign } of leaves) leaf.position.z = sign * open * (aperture + 0.04);
  };
}
function frame(room) {
  const g = new T.Group();
  g.rotation.y = room ? Math.PI : -heading;
  if (room) g.position.set(-lounge.halfWidth, 0, doorZ);
  else g.position.copy(origin);
  return g;
}
export function passage(scene, room) {
  const stairs = frame(false),
    lobby = frame(true);
  scene.add(stairs);
  room.add(lobby);
  buildStairs(stairs);
  const move = [makeFrame(stairs, false), makeFrame(lobby, true)];
  // Each end of the short door recess can show the camera view beyond it.
  // The shared recess keeps the visible plane safely behind the near clip.
  const target = new T.WebGLRenderTarget(1, 1);
  const portalMaterial = shader(
    { doorView: { value: target.texture } },
    `varying vec4 clipPos;
 void main(){clipPos=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=clipPos;}`,
    `uniform sampler2D doorView;varying vec4 clipPos;
 void main(){gl_FragColor=texture2D(doorView,clipPos.xy/clipPos.w*.5+.5);}`,
  );
  const screens = [lobby, stairs].map((parent, i) => {
    const plane = new T.Mesh(new T.PlaneGeometry(aperture * 2, 2.72), portalMaterial);
    plane.rotation.y = Math.PI / 2;
    plane.position.set(i ? 0 : 0.64, 1.36, 0);
    plane.visible = false;
    parent.add(plane);
    return plane;
  });
  const size = new T.Vector2();
  return {
    update(open, near) {
      stairs.visible = near;
      move.forEach((f) => f(open));
    },
    draw(renderer, fromRoom, otherCamera, drawOther, drawHere) {
      renderer.getDrawingBufferSize(size);
      target.setSize(size.x, size.y);
      const screen = screens[fromRoom ? 0 : 1];
      renderer.setRenderTarget(target);
      drawOther(otherCamera);
      renderer.setRenderTarget(null);
      screen.visible = true;
      drawHere();
      screen.visible = false;
    },
  };
}
