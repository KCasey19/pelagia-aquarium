import { aperture, doorZ } from './passage-layout.js';
import * as T from 'three';
import { lounge } from './lounge-layout.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, generator, shader, shared, color, water, vary } from './world.js';

const roomVertex =
  vary +
  `
attribute vec3 color;
attribute float kind;
void main(){
 vec4 world = modelMatrix * vec4(position,1.);
 pos=world.xyz; nrm=mat3(modelMatrix)*normal;
 st=uv; tint=color; id=kind;
 gl_Position=projectionMatrix*viewMatrix*world;
}`;
const roomFragment =
  water +
  `
uniform sampler2D tiles;
uniform vec4 bounds;
uniform vec3 furnishings;
float rect(vec2 p,vec2 size){
  vec2 d=abs(p)-size;
  return min(max(d.x,d.y),0.)+length(max(d,0.));
}
float grain(vec2 p){
 return fract(52.982*fract(dot(p,vec2(.06711,.00583))));
}
void main(){
  vec3 p=pos;
  vec3 n=normalize(nrm);
  vec3 view=normalize(cameraPosition-p);
  n=faceforward(n,-view,n);
  vec3 c=tint;
  vec3 amber=vec3(1.,.555,.255);
  vec3 blue=vec3(.042,.38,.70);
  float side=bounds.x-abs(p.x);
  float back=bounds.y-p.z;
  float windowDist=max(0.,p.z-bounds.z);
  float fromSofa=p.z-furnishings.x;
  float rim=pow(1.-sat(dot(view,n)),3.);
  float facing=sat(n.y*.69-n.z*.84);
  float grainAmt=grain(gl_FragCoord.xy)-.5;
  float ripple=caustic(p)*exp(-.24*windowDist);
  float surface=texture2D(tiles,(p.xz+vec2(.41,1.1)*p.y)*.27).r;
  if(id<.5){
    // Only dim, diffuse aquarium reflections fall across the viewing floor.
    vec2 f=abs(fract(p.xz/vec2(1.52,1.24)+.5)-.5);
    vec2 aa=fwidth(p.xz)*.49;
    vec2 seams=1.-smoothstep(.001-aa,.004+aa,f);
    float pattern=(.62+.63*surface)*(1.-.52*max(seams.x,seams.y));
    float edge=exp(-windowDist*.63);
    float reflected=pow(max(0.,view.z),.55)*smoothstep(.05,.64,windowDist);
    float waviness=noise3(vec2(.036*p.x,.115*p.z)+.0015*time);
    c=c*pattern*.54+blue*(.009+.177*edge+.132*ripple)*pattern;
    c+=vec3(.006,.065,.115)*reflected*exp(-.15*windowDist)*(.38+waviness)*pattern;
    c+=amber*.095*exp(-4.*back);
    c*=.56+.44*smoothstep(0.,.46,min(side,back));
    float plant=distance(vec2(abs(p.x),p.z),furnishings.yz);
    c*=.3+.7*smoothstep(.33,1.34,plant);
  }else if(id<1.5){
    float along=abs(n.x)>.5?p.z:p.x;
    vec2 uv=vec2(along*1.61,p.y*.066);
    float grainWood=noise3(uv)*.31+noise3(uv*vec2(2.52,1.23))*.33;
    float line=fract(along*6.8);
    float slat=smoothstep(.1,.17,line)*(1.-smoothstep(.94,1.,line));
    float relief=mix(.28,.84+.20*line,slat)+.52*exp(-100.*abs(line-.18));
    c*=vec3(.095,.118,.185)*(.66+grainWood);
    c+=blue*(.009+.049*exp(-.52*windowDist)+.041*ripple);
    if(back<.01){
      float delta=abs(p.x)-5.7;
      float sconces=exp(-delta*delta*1.44-.37*(p.y-2.11)*(p.y-2.11));
      float wash=.53*exp(-2.4*abs(p.y-.21))+.36*exp(-1.65*abs(p.y-bounds.w+.15));
      float art=exp(-.037*p.x*p.x-.72*(p.y-2.77)*(p.y-2.77));
      c+=amber*(wash*.56+sconces*.97+art*.195)*(.65+grainWood);
    }
    c*=relief*(1.-.93*smoothstep(20.,64.,p.y));
  }else if(id<2.5){
    c*=.095+.03*surface;
  }else if(id<3.5){
    float wood=.48+noise3(vec2(p.x*.18+p.z*.46,p.y*2.+p.z*.17))*.56;
    c*=wood*(.14+.19*facing);
    c+=blue*(.014+.053*rim+.018*ripple);
  }else if(id<4.5){
    vec3 r=reflect(-view,n);
    c*=.08+.10*facing+.13*rim;
    c+=blue*sat(-r.z)*.146;
    c+=amber*.31*exp(-3.*back);
  }else if(id<5.5){
    // A cool silhouette against the tank, with contact shadows at the seams.
    float fabric=1.+.151*grainAmt+.10*(surface-.5);
    vec3 mood=vec3(.098,.113,.157)+vec3(.122,.265,.391)*facing;
    float occlusion=.56+.44*smoothstep(.13,.58,p.y);
    float seatTop=1.-smoothstep(.541,.59,p.y);
    float join=abs(abs(p.x)-.584);
    float contact=exp(-35.*join)+seatTop*(exp(-13.*abs(fromSofa-.108))+exp(-17.*abs(abs(p.x)-1.74)));
    occlusion*=1.-.36*sat(contact)*smoothstep(.37,.54,p.y);
    c*=mood*fabric*occlusion;
    c+=blue*facing*(.039+.07*ripple)+vec3(.049,.151,.202)*rim;
  }else if(id<6.5){
    float d=rect(vec2(p.x,fromSofa),vec2(1.98,.56));
    float table=length(vec2(abs(p.x)-2.55,fromSofa-.04));
    float ao=.18+.82*smoothstep(-.1,.55,min(d,table-.26));
    float border=min(3.12-abs(p.x),.86-abs(fromSofa-.19));
    float braid=sin(fromSofa*282.)*.06+sin(p.x*373.)*.051;
    c*=vec3(.18,.22,.27)*(.92+grainAmt*.29+braid+.11*surface);
    c+=vec3(.02,.026,.039)*float(abs(border-.117)<.012||abs(border-.16)<.007);
    c*=ao;
  }else if(id<9.5){
    c*=.12+.20*facing+.11*rim;
    c+=blue*.035*rim;
  }
  // The upper wall and distant rear trim recede into the unlit ceiling.
  c=mix(c,vec3(.006,.008,.012),smoothstep(42.,bounds.w-.3,p.y));
  gl_FragColor=vec4(c,1.);
}
`;
const floor = 0,
  wall = 1,
  ceiling = 2,
  wood = 3,
  metal = 4,
  cloth = 5,
  rug = 6,
  ceramic = 7,
  leaf = 9,
  emission = 10;
const brass = 0xb08050,
  oak = 0x673f2a,
  trim = 0x15202c,
  linen = 0xf1d4b1;
export function interior(scene) {
  const { halfWidth: W, rear: B, glass: Z, height: H, sofa: S, planterX, planterZ } = lounge;
  const rng = generator(991);
  const material = shader(
    {
      ...shared,
      bounds: { value: new T.Vector4(W, B, Z, H) },
      furnishings: { value: V(S, planterX, planterZ) },
    },
    roomVertex,
    roomFragment,
  );
  const seat = new T.Group(),
    decor = new T.Group();
  scene.add(decor, seat);
  let group = decor;
  function part(g, x, y, z, c, k) {
    let rgb = color(c),
      len = g.getAttribute('position').count;
    const tint = new T.BufferAttribute(new Float32Array(3 * len), 3);
    for (let i = 0; i < len; i++) tint.setXYZ(i, ...rgb);
    g.setAttribute('color', tint);
    g.setAttribute('kind', new T.BufferAttribute(new Float32Array(len).fill(k), 1));
    const obj = new T.Mesh(g, material);
    obj.position.set(x, y, z);
    group.add(obj);
    return obj;
  }
  function box(x, y, z, w, h, d, c, k = wood, r = 0) {
    return part(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), x, y, z, c, k);
  }
  function round(x, y, z, top, base, h, c, k = metal, sides = 32) {
    return part(new T.CylinderGeometry(top, base, h, sides), x, y, z, c, k);
  }
  function wire(points, r, c, k) {
    const curve = new T.CatmullRomCurve3(points);
    return part(new T.TubeGeometry(curve, points.length * 2, r, 6, false), 0, 0, 0, c, k);
  }
  // The full front plane opens onto the tank, including at the floor.
  // Only the wall behind the visitor carries any light fixtures.
  const depth = B - Z,
    middle = (Z + B) * 0.5;
  box(0, -0.085, middle, W * 2 + 0.4, 0.17, depth + 0.01, 0x111825, floor);
  box(0, H + 0.08, middle, W * 2 + 0.4, 0.16, depth + 0.01, 0x10121a, ceiling);
  box(0, H * 0.5, B + 0.1, W * 2 + 0.4, H, 0.2, oak, wall);
  box(0, 0.125, B - 0.07, W * 2, 0.25, 0.14, trim);
  box(0, 0.264, B - 0.07, W * 2, 0.024, 0.14, 0xcf965a, emission);
  box(0, H - 0.14, B - 0.045, W * 2, 0.024, 0.09, 0xbf8c58, emission);
  for (const i of [-1, 1]) {
    const walls =
      i < 0
        ? [
            [Z, doorZ - aperture],
            [doorZ + aperture, B],
          ]
        : [[Z, B]];
    for (const [start, end] of walls) {
      box(i * (W + 0.1), H / 2, (start + end) / 2, 0.2, H, end - start, oak, wall);
      box(i * (W - 0.07), 0.12, (start + end) / 2, 0.14, 0.24, end - start, trim);
    }
    if (i < 0) box(-W - 0.1, (H + 2.72) / 2, doorZ, 0.2, H - 2.72, 2 * aperture, oak, wall);
    const x = i * 5.7,
      z = B - 0.08;
    box(x, 2.14, z, 0.21, 2.21, 0.134, 0x4d3220, metal);
    round(x, 2.14, z, 0.093, 0.093, 1.86, 0xffce91, emission, 14);
    for (let y of [1.22, 3.06]) round(x, y, z, 0.104, 0.104, 0.092, brass, metal);
  }
  box(0, 0.017, S + 0.19, 6.24, 0.034, 1.72, 0x494859, rug, 0.015);
  // A sculpted sofa with separate lofted cushions, piping, and seat supports.
  group = seat;
  seat.position.z = S;
  box(0, 0.118, 0.028, 3.72, 0.176, 0.927, 0x322016, wood, 0.04);
  box(0, 0.194, 0.028, 3.81, 0.035, 0.98, brass, metal, 0.014);
  box(0, 0.284, 0.018, 4.08, 0.194, 1.17, 0xccaa86, cloth, 0.068);
  box(0, 0.527, 0.438, 3.96, 0.51, 0.29, 0xe3c39f, cloth, 0.083).rotation.x = 0.064;
  function cushion(x, y, z, w, h, d, c, roll = 0, tilt = 0) {
    const g = new RoundedBoxGeometry(w, h, d, 4, Math.min(0.105, w * 0.34, h * 0.34, d * 0.34));
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let vx = p.getX(i),
        vy = p.getY(i),
        vz = p.getZ(i);
      let f = 1 - ((2 * vx) / w) ** 2,
        b = 1 - ((2 * vy) / h) ** 2,
        t = 1 - ((2 * vz) / d) ** 2;
      p.setXYZ(i, vx * (1 + 0.05 * b * t), vy * (1 + 0.089 * f * t), vz * (1 + 0.25 * b * f));
    }
    g.computeVertexNormals();
    const o = part(g, x, y, z, c, cloth);
    o.rotation.set(tilt, 0, roll);
    return o;
  }
  for (let i = -1; i <= 1; i++) {
    cushion(i * 1.169, 0.443, -0.096, 1.167, 0.197, 0.936, linen);
    cushion(i * 1.171, 0.777, 0.296, 1.175, 0.687, 0.32, linen, 0.013 * i, 0.196);
    const x = i * 1.171;
    wire(
      [
        V(x - 0.508, 1.059, 0.306),
        V(x - 0.476, 1.102, 0.343),
        V(x, 1.136, 0.359),
        V(x + 0.476, 1.102, 0.343),
        V(x + 0.508, 1.059, 0.306),
      ],
      0.007,
      0xe4c7aa,
      cloth,
    );
  }
  for (const i of [-1, 1]) {
    box(1.902 * i, 0.522, 0.018, 0.316, 0.399, 1.178, linen, cloth, 0.106);
    cushion(
      1.444 * i,
      0.795,
      0.01,
      0.54,
      0.555,
      0.216,
      i === 1 ? 0x2a7982 : 0xc67942,
      -0.19 * i,
      0.19,
    ).rotation.y = 0.32 * i;
    cushion(1.18 * i, 0.689, -0.174, 0.464, 0.32, 0.184, 0xf2cfa0, -0.17 * i, 0.15).rotation.y = 0.26 * i;
  }
  group = decor;
  for (let i of [-1, 1]) {
    const x = i * 2.55,
      z = S + 0.04;
    round(x, 0.077, z, 0.307, 0.32, 0.074, 0x382c21);
    round(x, 0.289, z, 0.274, 0.3, 0.355, oak, wood);
    round(x, 0.483, z, 0.383, 0.383, 0.051, brass, metal);
    round(x, 0.528, z, 0.403, 0.403, 0.062, 0x714330, wood);
    const book = box(x - i * 0.18, 0.58, z - 0.162, 0.168, 0.038, 0.237, 0x40727a, ceramic, 0.004);
    book.rotation.y = i * 0.23;
    box(x - i * 0.18, 0.58, z - 0.164, 0.169, 0.021, 0.235, 0xebdbba, cloth).rotation.y = i * 0.23;
    planter(i * planterX, planterZ);
  }
  function planter(x, z) {
    round(x, 0.067, z, 0.474, 0.464, 0.102, brass);
    round(x, 0.564, z, 0.619, 0.456, 0.934, 0x66554c, ceramic);
    round(x, 1.025, z, 0.622, 0.622, 0.034, brass);
    round(x, 1.044, z, 0.593, 0.593, 0.012, 0x211816, wood);
    for (let j = 0; j < 22; j++) {
      let a = j * 2.399,
        h = rng(1.45, 2.93),
        reach = rng(0.41, 1.26);
      let c = [0x398073, 0x276251, 0x62a879, 0x406a50][j % 4];
      const dir = V(Math.cos(a), 0, Math.sin(a)),
        left = V(-dir.z, 0, dir.x);
      const pt = (v) =>
        V(x, 1.026 + h * (v - 0.47 * v * v * v), z).addScaledVector(dir, 0.095 + reach * v * v);
      wire([pt(0), pt(0.2), pt(0.4)], 0.014, c, leaf);
      const data = [],
        idx = [];
      for (let k = 0; k <= 12; k++) {
        let f = k / 12,
          center = pt(0.29 + f * 0.71),
          r = 0.19 * Math.sin(f * Math.PI) ** 0.74;
        for (let l = -1; l <= 1; l++) {
          let p = center.clone().addScaledVector(left, l * r);
          p.y += Math.abs(l) * r * (0.46 + 0.17 * Math.sin(k * 2));
          data.push(p.x, p.y, p.z);
        }
        if (k)
          for (let n = 0; n < 2; n++) {
            let b = k * 3 + n;
            idx.push(b - 3, b, b + 1, b - 3, b + 1, b - 2);
          }
      }
      let g = new T.BufferGeometry();
      g.setIndex(idx);
      g.setAttribute('position', new T.Float32BufferAttribute(data, 3));
      g.computeVertexNormals();
      g.setAttribute('uv', new T.BufferAttribute(new Float32Array(78), 2));
      part(g, 0, 0, 0, c, leaf);
    }
  }
  // A back-lit metal wall sculpture of flowing shoals on the rear wall.
  for (let j = 0; j < 10; j++) {
    let points = [];
    for (let i = 0; i <= 30; i++) {
      const x = (i / 30 - 0.5) * (8 - 0.14 * Math.abs(4 - j));
      const y =
        2.77 + (j - 5) * 0.159 + 0.42 * Math.sin(x * 1.38 + j * 0.21) + 0.21 * Math.sin(1.78 * x - j * 0.23);
      points.push(V(x, y, B - 0.066 - 0.044 * Math.cos(i * 0.32)));
    }
    wire(points, 0.015, j % 3 === 0 ? 0xf8c489 : 0x9c896f, j % 3 === 0 ? emission : metal);
  }
  // Consolidate permanent furnishings so mobile devices draw two batches.
  function bake(objects) {
    const buffers = { position: [], normal: [], uv: [], kind: [], color: [] },
      indices = [];
    for (const obj of objects.children) {
      obj.updateMatrix();
      let g = obj.geometry;
      g.applyMatrix4(obj.matrix);
      const start = buffers.position.length / 3;
      for (const name in buffers) buffers[name].push(...g.attributes[name].array);
      if (g.index) {
        for (let index of g.index.array) indices.push(start + index);
      } else for (let j = 0; j < g.attributes.position.count; j++) indices.push(start + j);
      g.dispose();
    }
    objects.clear();
    const g = new T.BufferGeometry();
    for (const name in buffers)
      g.setAttribute(
        name,
        new T.Float32BufferAttribute(buffers[name], name === 'kind' ? 1 : name === 'uv' ? 2 : 3),
      );
    g.setIndex(indices);
    const mesh = new T.Mesh(g, material);
    mesh.renderOrder = -4;
    objects.add(mesh);
    return mesh;
  }
  const sofa = bake(seat);
  bake(decor);
  return { sofa };
}
