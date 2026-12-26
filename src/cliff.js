import { Shape, V, clamp, generator } from './world.js';

// An unbroken rock face follows the back of the tank and curves around the
// swimming lanes. Sample offsets in metres along the face, so the strata
// and the fissures meet at the corners.
const noise = generator(72531);
const field = Float32Array.from({ length: 65536 }, () => noise(-1, 1));
function rockNoise(u, v) {
  const i = Math.floor(u),
    j = Math.floor(v);
  const n = (a, b) => field[(a & 255) + ((b & 255) << 8)];
  const mix = (a, b, t) => a + (b - a) * t;
  return mix(mix(n(i, j), n(i + 1, j), u - i), mix(n(i, j + 1), n(i + 1, j + 1), u - i), v - j);
}
function ridge(s) {
  const peak = (x, w) => Math.exp(-(((s - x) / w) ** 2));
  return (
    0.6 *
    Math.max(
      3.65,
      10.6 +
        4.8 * peak(-13, 6) +
        6.3 * peak(11, 7) -
        6.7 * peak(-2.3, 6.6) -
        4.4 * peak(29, 6.3) +
        2.3 * Math.sin(s * 0.23) +
        3.4 * rockNoise(s * 0.27, 3) +
        1.22 * rockNoise(s * 0.76, 87) +
        0.44 * rockNoise(s * 2.5, 18),
    )
  );
}
function pointOnWall(s, y, height) {
  const sign = Math.sign(s);
  const bend = Math.max(0, Math.abs(s) - 26);
  const angle = Math.min(Math.PI / 2, bend / 12);
  const x = Math.min(26, Math.abs(s)) + 12 * Math.sin(angle);
  // Extend the existing cleft behind the two peaks all the way past
  // the stern. Leave room for fish below the rocky overhangs.
  const edge = Math.abs(s + 1.22) + 0.26 * rockNoise(s * 0.72, y * 0.49);
  const rim = clamp((edge - 7.36 - 0.72 * clamp(6.0 - y)) / 2.85);
  const recess = 27 * (1 - rim * rim * (3 - 2 * rim));
  // Bring the flanking peaks level with the bow, so their apparent heights
  // from the sofa match their proportions on the sand.
  const shoulder = clamp((Math.abs(s) - 7.5) / 3) * clamp((23 - Math.abs(s)) / 6);
  const z = -14 - 12 * Math.cos(angle) + Math.max(0, bend - 6 * Math.PI) - recess + 6.75 * shoulder;
  // Sloping beds with narrow eroded seams and taller fractured buttresses.
  const a = s + 0.16 * y + 0.52 * rockNoise(s * 0.86, y * 0.32);
  const b = y + s * 0.075 + 0.27 * Math.sin(s * 0.67) + 0.22 * rockNoise(s * 0.51, y * 0.79);
  const bed = rockNoise(a * 0.14, b * 1.36);
  const scar = Math.pow(1 - Math.abs(rockNoise(a * 0.43, y * 0.07)), 6);
  const shelf = Math.tanh(bed * 5);
  const buttress = rockNoise(a * 0.26, y * 0.11);
  const joint = rockNoise(a * 0.76, b * 0.57);
  const grit = rockNoise(a * 2.1, b * 2.42);
  const roll = clamp((y - height + 0.55) / 0.55);
  const offset =
    0.42 +
    1.83 * buttress +
    0.57 * joint +
    0.53 * shelf -
    1.12 * scar +
    0.26 * grit +
    0.86 * rockNoise(a * 0.082, b * 0.37) -
    2.4 * roll * roll;
  const k = clamp(
    0.81 + 0.31 * buttress + 0.16 * joint + 0.15 * grit - 0.41 * scar + 0.18 * shelf,
    0.17,
    1.35,
  );
  const pt = V(sign * (x - offset * Math.sin(angle)), y + 0.115 * grit, z + offset * Math.cos(angle));
  return { pt, k };
}
export function cliffWall(scene, material, place) {
  const face = new Shape(),
    random = generator(689),
    width = 156;
  face.grid(720, 64, (u, v) => {
    const s = (u - 0.5) * width,
      height = ridge(s),
      y = (height + 1.8) * v - 1.8;
    const { pt, k } = pointOnWall(s, y, height);
    face.point(pt, [k, k, k], s, v, -1);
  });
  const cliff = face.mesh(material, scene);
  cliff.name = 'Reef escarpment';
  // Plate corals attached to exposed shelves. Avoid the paths of large rays.
  for (let i = 0; i < 50; i++) {
    const s = random(-73, 73),
      height = ridge(s);
    const y = random(1.5, height - 0.6);
    const { pt } = pointOnWall(s, y, height);
    const angle = Math.min(Math.PI / 2, Math.max(0, Math.abs(s) - 26) / 12);
    pt.x -= 0.33 * Math.sign(s) * Math.sin(angle);
    pt.z += 0.33 * Math.cos(angle);
    place(i % 3 === 0 ? 7 : 6, pt.x, pt.y, pt.z, random(1.15, 2.45), random(0, 6.28));
  }
}
